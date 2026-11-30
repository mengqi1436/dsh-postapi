/**
 * tests/debug-parity.test.js — 调试台与 Apifox 2.8.55 结构对齐断言
 *
 * 独立运行：node tests/debug-parity.test.js
 * lead 接线：tests/run.js 里 optionalSuite('debug-parity.test.js', 'tests') 后逐条 await t.fn()。
 *
 * 期望值全部来自 .tmp/apifox-debug-evidence.md（Apifox 2.8.55 原文实测，新版 .container-ZbOHiC）：
 *   .apiCase           width/height 100% / padding 10px / 无页头 / 无外层卡片
 *   .main-input-bar    position sticky / top 0 / z-index 9 / padding 12px 20px
 *   .url-col           32px 高 / padding 4 / gap 4 / radius 8 / 灰底 / 聚焦换主色
 *   .action-col        min-width 75 / margin-left 8；.send-btn 主按钮 calc(100% - 28px) + 28px
 *   .topBar            绝对定位右上 / height 54 / top 0 / right 10 / z-index 9
 *   .tabBar            高 40 / border-bottom 1px
 *   .group-title       border-left 3px 主色 / margin-left 2 / padding-left 10 / font-size 16
 *   .responseTable     未发送态 .ui-empty-image display none（我们的做法是 icon={null}）
 *
 * 依赖：仅 node 内置模块 + esbuild（与 build.mjs 同款解析：工作区 node_modules 优先，
 * 回落 .research/sidebar），不新增依赖；临时产物写仓库内 .tmp/。
 */
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const here = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.join(here, '..')
const PAGES = path.join(REPO, 'src', 'client', 'pages')
const COMPONENTS = path.join(PAGES, 'components')
const CSS_FILE = path.join(PAGES, 'design-tokens.css')
const DEBUG_FILE = path.join(PAGES, 'debug.jsx')
const RESPONSE_FILE = path.join(COMPONENTS, 'ResponsePanel.jsx')
const SHIM = path.join(REPO, 'src', 'client', 'jsx-shim.js')

const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '')
const assert = (cond, message) => { if (!cond) throw new Error(message) }

/* ============================ CSS 规则解析 ============================ */

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * 扫描 CSS 顶层规则（跳过 @media / @container / @supports 块内部），
 * 返回 [{ sel, body }]，sel 已折叠连续空白。
 */
function allRules(source) {
  // 注释里出现选择器文字（如「Apifox .url-col」）会把 sel 粘成一段注释，
  // 精确选择器匹配就会全部落空，所以先剥掉注释再扫规则。
  const css = String(source).replace(/\/\*[\s\S]*?\*\//g, '')
  const out = []
  let i = 0
  let depth = 0
  let selStart = 0
  while (i < css.length) {
    const ch = css[i]
    if (ch === '{') {
      const sel = css.slice(selStart, i).trim().replace(/\s+/g, ' ')
      if (depth === 0 && sel && sel[0] !== '@') {
        let d = 1
        let j = i + 1
        while (j < css.length && d > 0) {
          if (css[j] === '{') d += 1
          else if (css[j] === '}') d -= 1
          j += 1
        }
        out.push({ sel, body: css.slice(i + 1, j - 1) })
        i = j
        selStart = i
        continue
      }
      depth += 1
      selStart = i + 1
    } else if (ch === '}') {
      depth -= 1
      selStart = i + 1
    }
    i += 1
  }
  return out
}

/** 选择器组（.pp-tabs-lg, .pp-tabs.pp-tabs-lg {…}）按逗号拆开逐个比对。 */
function selectorParts(sel) {
  return String(sel).split(',').map((s) => s.trim().replace(/\s+/g, ' ')).filter(Boolean)
}

/** 选择器完全相等的全部规则体（同名规则可能被重复定义，全部要查）。 */
function ruleBodies(rules, selector) {
  return rules.filter((r) => selectorParts(r.sel).indexOf(selector) >= 0).map((r) => r.body)
}

/** 单个选择器的规则体（取第一个，缺失返回 null）。 */
function ruleBody(rules, selector) {
  const hits = ruleBodies(rules, selector)
  return hits.length ? hits[0] : null
}

/** 以某选择器为根的规则族（本体 + 后代/子代/状态选择器），用于整体核对。 */
function ruleFamily(rules, selector) {
  return rules
    .filter((r) => r.sel === selector || r.sel.startsWith(selector + ' ') ||
      r.sel.startsWith(selector + '>') || r.sel.startsWith(selector + ':') ||
      r.sel.startsWith(selector + '['))
    .map((r) => r.body)
}

/** 取 CSS 变量值（首次出现处），用于把 token 还原成实际像素核对。 */
function cssVarValue(css, name) {
  const re = new RegExp('(?:^|[;{\\s])' + escapeRe(name) + '\\s*:\\s*([^;}]*)')
  const m = re.exec(css)
  return m ? m[1].trim() : null
}

/** 把单层 var(--x) 还原成实际值；非 var 原样返回。 */
function resolveLen(css, raw) {
  const v = String(raw || '').trim()
  const m = /^var\(\s*(--[\w-]+)\s*\)$/.exec(v)
  return m ? (cssVarValue(css, m[1]) || v) : v
}

/** 某规则体里第一个 width 声明的实际值。 */
function widthOf(css, body) {
  if (body === null) return null
  const m = /(?:^|[;\s])width\s*:\s*([^;]+)/.exec(body)
  return m ? resolveLen(css, m[1]) : null
}

/* ============================ 渲染冒烟：esbuild + vm ============================ */

function loadEsbuild() {
  const candidates = [path.join(REPO, 'node_modules'), path.join(REPO, '.research', 'sidebar')]
  for (const dir of candidates) {
    if (existsSync(path.join(dir, 'node_modules', 'esbuild'))) {
      return createRequire(path.join(dir, 'noop.js'))('esbuild')
    }
  }
  return createRequire(path.join(REPO, 'noop.js'))('esbuild')
}

/** 可控 react stub：useState 有真实 slot 与重渲染，useEffect 按 deps 去重。 */
function makeStub() {
  const log = { setState: [], effects: [], slots: [], effectSlots: [], dirty: false, cursor: 0, effectCursor: 0 }
  const stub = {
    createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
    Fragment: 'Fragment',
    useState: (init) => {
      const i = log.cursor++
      if (i >= log.slots.length) log.slots[i] = { value: typeof init === 'function' ? init() : init }
      const slot = log.slots[i]
      const set = (nv) => {
        const next = typeof nv === 'function' ? nv(slot.value) : nv
        log.setState.push(next)
        if (next !== slot.value) { slot.value = next; log.dirty = true }
      }
      return [slot.value, set]
    },
    useEffect: (fn, deps) => {
      const i = log.effectCursor++
      const prev = log.effectSlots[i]
      const same = prev && Array.isArray(deps) && Array.isArray(prev.deps) &&
        deps.length === prev.deps.length && deps.every((d, k) => d === prev.deps[k])
      if (same) return
      log.effectSlots[i] = { deps: Array.isArray(deps) ? deps.slice() : null }
      const x = fn()
      if (x && typeof x.then === 'function') log.effects.push(x)
    },
    useRef: (v) => ({ current: v }),
    useMemo: (fn) => fn(),
    useCallback: (fn) => fn(),
    useLayoutEffect: () => {},
    useSyncExternalStore: (_s, get) => get(),
    log,
  }
  stub.default = stub
  return stub
}

let activeStub = null
const requireShim = (n) => {
  if (n === 'react') return activeStub
  throw new Error('意外的 require: ' + n)
}

/** 打包 debug.jsx 并在 vm 中加载，返回 { exports, queue }。 */
async function loadDebugPage() {
  const esbuild = loadEsbuild()
  const built = await esbuild.build({
    entryPoints: [DEBUG_FILE],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'browser',
    target: ['es2022'],
    jsx: 'transform',
    jsxFactory: 'createElement',
    jsxFragment: 'Fragment',
    inject: [SHIM],
    loader: { '.js': 'jsx' },
    external: ['react'],
    logLevel: 'silent',
  })
  const code = built.outputFiles[0].text
  const mod = { exports: {} }
  const win = { __postapiQueue: [] }
  vm.runInNewContext(code, {
    window: win,
    module: mod,
    exports: mod.exports,
    require: requireShim,
    console,
    setTimeout,
    clearTimeout,
    setImmediate,
  })
  return { exports: mod.exports, queue: win.__postapiQueue }
}

function collectNodes(node, acc = []) {
  if (node === null || node === undefined || node === false) return acc
  if (Array.isArray(node)) { for (const n of node) collectNodes(n, acc); return acc }
  if (typeof node !== 'object') return acc
  acc.push(node)
  if (node.children) collectNodes(node.children, acc)
  return acc
}

function classSet(node) {
  return String((node.props && node.props.className) || '').split(/\s+/).filter(Boolean)
}

async function renderOnce(Page, props, stub) {
  stub.log.cursor = 0
  stub.log.effectCursor = 0
  stub.log.effects = []
  const tree = Page(props)
  let last = -1
  for (let i = 0; i < 24; i++) {
    const n = stub.log.setState.length
    await Promise.allSettled(stub.log.effects)
    await new Promise((res) => setImmediate(res))
    await new Promise((res) => setTimeout(res, 0))
    if (stub.log.setState.length === n && n === last) break
    last = n
  }
  return tree
}

async function settle(Page, props, stub) {
  let tree = null
  for (let round = 0; round < 8; round++) {
    tree = await renderOnce(Page, props, stub)
    if (!stub.log.dirty) break
    stub.log.dirty = false
  }
  return tree
}

/** 无 api 渲染 debug 页（不注入 window.__postapiApi，走文件内 mock）。 */
async function renderDebugWithoutApi() {
  const stub = makeStub()
  activeStub = stub
  const mod = await loadDebugPage()
  const entry = Object.entries(mod.exports).find(([k, v]) => /Page$/.test(k) && typeof v === 'function')
  if (!entry) throw new Error('debug.jsx 无 *Page 导出')
  const Page = entry[1]
  const props = { route: { name: 'debug', arg: '', query: '' } }
  const tree = await settle(Page, props, stub)
  return { tree, stub, queue: mod.queue, exports: mod.exports }
}

/* ============================ 用例 ============================ */

export const tests = []
const t = (name, fn) => tests.push({ name: 'debug-parity: ' + name, fn })

t('无页头：debug.jsx 不含 .pp-page-head（Apifox .apiCase 没有页头）', () => {
  const src = read(DEBUG_FILE)
  assert(src.length > 0, 'debug.jsx 不存在')
  assert(!src.includes('pp-page-head'), 'debug.jsx 仍有 .pp-page-head 页头（Apifox 调试台整页就是 .apiCase，无页头）')
})

t('topBar 存在：debug.jsx 含 .pp-debug-topbar（Apifox .topBar 右上角绝对定位）', () => {
  const src = read(DEBUG_FILE)
  assert(src.includes('pp-debug-topbar'), 'debug.jsx 缺 .pp-debug-topbar（Apifox .topBar：top 0 / right 10 / height 54 / z-index 9）')
})

t('请求行无固定高度：CSS .pp-url-row 不含 height 声明（32px 由胶囊承担）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rules = allRules(css)
  const bodies = ruleBodies(rules, '.pp-url-row')
  assert(bodies.length > 0, '.pp-url-row 规则缺失')
  for (const body of bodies) {
    assert(!/(?:^|;)\s*height\s*:/.test(body), '.pp-url-row 不应有固定 height（Apifox .main-input-bar 无高度，32px 由 .url-col 承担）：' + body.trim().slice(0, 120))
  }
})

t('请求行 sticky：.pp-url-row 含 position: sticky + top: 0（live-measure.md §3 .main-input-bar sticky）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rules = allRules(css)
  const bodies = ruleBodies(rules, '.pp-url-row')
  assert(bodies.length > 0, '.pp-url-row 规则缺失')
  const joined = bodies.join('\n')
  assert(/position\s*:\s*sticky/.test(joined), '.pp-url-row 缺 position: sticky（live-measure.md §3：.main-input-bar 实测 position sticky）')
  assert(/(?:^|;)\s*top\s*:\s*0/.test(joined), '.pp-url-row 缺 top: 0（sticky 无 top 不生效）')
})

t('url-bar 是 32px 灰底容器：height: var(--ctl-h) + background + border-radius', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const body = ruleBody(rules, '.pp-url-bar')
  assert(body !== null, '.pp-url-bar 规则缺失（Apifox .url-col）')
  assert(/height\s*:\s*var\(--ctl-h\)/.test(body), '.pp-url-bar 缺 height: var(--ctl-h)（Apifox .url-col height 32）')
  assert(/(?:^|;)\s*background\s*:/.test(body), '.pp-url-bar 缺 background（Apifox .url-col bg --ui-fill-3 灰底）')
  assert(/border-radius\s*:/.test(body), '.pp-url-bar 缺 border-radius（Apifox .url-col radius 8）')
})

t('聚焦态：.pp-url-bar[data-focused="true"] 换主色边框', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const bodies = ruleBodies(rules, '.pp-url-bar[data-focused="true"]')
  assert(bodies.length > 0, '.pp-url-bar[data-focused="true"] 规则缺失（Apifox 聚焦时 border 换主色 + bg 换白）')
  const joined = bodies.join('\n')
  assert(joined.includes('var(--accent)'), '.pp-url-bar[data-focused="true"] 未引用 var(--accent)：' + joined.trim().slice(0, 160))
})

t('发送区唯一形态：.pp-send-bar 三文字按钮，旧 .pp-send-group 已删除（live-measure §3 / 用户要求完全统一复用）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const bar = ruleBodies(rules, '.pp-send-bar')
  assert(bar.length > 0, '.pp-send-bar 规则缺失（Apifox 实测：发送 · 暂存 · 保存为用例 三文字按钮）')
  const btn = ruleBodies(rules, '.pp-send-bar > .pp-btn')
  assert(btn.length > 0, '.pp-send-bar > .pp-btn 规则缺失（三按钮等宽 --debug-action-w）')
  assert(btn.join('\n').includes('min-width'), '.pp-send-bar > .pp-btn 缺 min-width（三按钮应等宽）')
  // 旧发送组已无使用点，必须删除，避免同一功能两套实现
  const legacy = ruleFamily(rules, '.pp-send-group')
  assert(legacy.length === 0, '.pp-send-group 应已删除（已无页面使用），实际仍有 ' + legacy.length + ' 条规则')
})

t('apiCase padding 10：.pp-debug-page 用 --page-pad（=10px）或 10px', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const body = ruleBody(rules, '.pp-debug-page')
  assert(body !== null, '.pp-debug-page 规则缺失')
  const pad = /(?:^|;)\s*padding\s*:\s*([^;]+)/.exec(body)
  assert(pad !== null, '.pp-debug-page 缺 padding')
  const actual = resolveLen(css, pad[1])
  assert(actual === '10px', '.pp-debug-page padding 应为 10px（Apifox .apiCase padding 10px），实际 ' + actual)
})

t('无外层卡片：.pp-debug-split 不含 border 声明（Apifox 整页没有卡片）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const bodies = ruleBodies(rules, '.pp-debug-split')
  assert(bodies.length > 0, '.pp-debug-split 规则缺失')
  for (const body of bodies) {
    assert(!/(?:^|;)\s*border\s*:/.test(body), '.pp-debug-split 出现 border（Apifox 调试台无外层卡片）：' + body.trim().slice(0, 120))
  }
})

t('页签分档：两档共用 --tabs-h 单变量，三级 40（--ctl-h-lg）/ 二级 48（--tabbar-lg）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  // live-measure.md §2：二级页签（Params/Body/Headers）48，三级页签（响应区 Body/Headers）40。
  // 两档只换 --tabs-h，tab 规格（撑满条高 / 14px / 左右 8px / 6px 间距 / 2px 圆角指示条）完全共用。
  const body = ruleBody(rules, '.pp-tabs')
  assert(body !== null, '.pp-tabs 规则缺失')
  assert(/--tabs-h\s*:\s*var\(--ctl-h-lg\)/.test(body), '.pp-tabs 缺 --tabs-h: var(--ctl-h-lg)（三级 40 档）')
  assert(/min-height\s*:\s*var\(--tabs-h\)/.test(body), '.pp-tabs 缺 min-height: var(--tabs-h)（高度由单变量驱动）')
  const lg = ruleBody(rules, '.pp-tabs-lg')
  assert(lg !== null, '.pp-tabs-lg 规则缺失（请求页签 48 档，live-measure.md §2）')
  assert(/--tabs-h\s*:\s*var\(--tabbar-lg\)/.test(lg), '.pp-tabs-lg 应只覆盖 --tabs-h: var(--tabbar-lg)（48px 档），不得另写一套 display/padding')
  // tab 必须撑满条高，否则两档会各长一样（这正是此前「页签不一致」的根因）
  const tab = ruleBody(rules, '.pp-tab')
  assert(tab !== null, '.pp-tab 规则缺失')
  assert(/height\s*:\s*var\(--tabs-h\)/.test(tab), '.pp-tab 应 height: var(--tabs-h)（撑满页签条，与 nav 同高）')
})

t('group-title 规格：border-left 3px 主色 + font-size 16px', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const body = ruleBody(rules, '.pp-group-title')
  assert(body !== null, '.pp-group-title 规则缺失')
  assert(/border-left\s*:\s*3px\s+solid\s+var\(--accent\)/.test(body), '.pp-group-title 缺 border-left: 3px solid var(--accent)（Apifox .group-title border-left 3px 主色）')
  assert(/font-size\s*:\s*var\(--fs-16\)/.test(body), '.pp-group-title 缺 font-size: var(--fs-16)（Apifox .group-title font-size 16px）')
})

t('响应空态无图标：ResponsePanel 未发送态 icon={null} 或 CSS 隐藏 .pp-empty-icon', () => {
  const resp = read(RESPONSE_FILE)
  assert(resp.length > 0, 'ResponsePanel.jsx 不存在')
  const noIcon = /icon=\{null\}/.test(resp)
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const hidden = ruleBodies(rules, '.pp-debug-response .pp-empty-icon').some((b) => /display\s*:\s*none/.test(b))
  assert(noIcon || hidden, '未发送态仍带大图标（Apifox .responseTable 的 .ui-empty-image 是 display:none）')
})

t('渲染冒烟：无 api 时 debug 页不崩，根 data-page="debug" 且含 .pp-debug-topbar', async () => {
  const { tree, queue } = await renderDebugWithoutApi()
  assert(queue.some((e) => e[0] === 'debug'), 'debug.jsx 未 push 到 __postapiQueue')
  const nodes = collectNodes(tree)
  assert(nodes.length > 0, 'debug 页渲染为空')
  const root = nodes.find((n) => n.props && n.props['data-page'] === 'debug')
  assert(Boolean(root), 'debug 页根节点缺 data-page="debug"')
  const hasTopbar = nodes.some((n) => classSet(n).includes('pp-debug-topbar'))
  assert(hasTopbar, '渲染结果缺 .pp-debug-topbar')
  const hasUrlBar = nodes.some((n) => classSet(n).includes('pp-url-bar'))
  assert(hasUrlBar, '渲染结果缺 .pp-url-bar（Apifox .url-col）')
})

/* ---------------- mini runner ---------------- */

const isMain = (() => {
  try {
    const argv1 = process.argv[1]
    return Boolean(argv1) && path.resolve(argv1) === fileURLToPath(import.meta.url)
  } catch {
    return false
  }
})()

if (isMain) {
  let passed = 0
  let failed = 0
  for (const item of tests) {
    try {
      await item.fn()
      passed += 1
      console.log('PASS ' + item.name)
    } catch (err) {
      failed += 1
      console.log('FAIL ' + item.name)
      console.log('     ' + (err && err.message ? err.message : err))
    }
  }
  console.log('\ndebug-parity.test：通过 ' + passed + '，失败 ' + failed + '，共 ' + (passed + failed))
  process.exit(failed === 0 ? 0 : 1)
}
