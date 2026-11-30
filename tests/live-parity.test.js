/**
 * tests/live-parity.test.js — 与 Apifox 运行时实测值对齐的断言
 *
 * 独立运行：node tests/live-parity.test.js
 * lead 接线：tests/run.js 里 optionalSuite('live-parity.test.js', 'tests') 后逐条 await t.fn()。
 *
 * 唯一权威依据：docs/apifox-research/live-measure.md
 * （playwright-cli 接管用户真实登录的 Apifox，getBoundingClientRect + getComputedStyle 实测，视口 2560×1223）。
 * 每条断言在注释里注明依据章节，值冲突时以该文档为准。
 *
 * 依赖：仅 node 内置模块 + esbuild（与 build.mjs 同款解析），不新增依赖、不写临时文件。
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
const ENV_FILE = path.join(PAGES, 'env.jsx')
const PARAM_FILE = path.join(COMPONENTS, 'ParamTable.jsx')
const SHIM = path.join(REPO, 'src', 'client', 'jsx-shim.js')

const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '')
const assert = (cond, message) => { if (!cond) throw new Error(message) }

/* ============================ CSS 规则解析 ============================ */

/** 正则转义：只转义非字母数字字符（对正则而言多转义是安全的），避开模板插值序列。 */
const escapeRe = (s) => String(s).replace(/[^A-Za-z0-9_]/g, (c) => '\\' + c)

/** 扫描 CSS 顶层规则（跳过 @media/@container/@supports 块内部），返回 [{ sel, body }]。 */
function allRules(source) {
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

/** 选择器组（.pp-tabs-lg, .pp-tabs.pp-tabs-lg {…}）要按逗号拆开逐个比对，否则整组匹配不到。 */
const selectorParts = (sel) => String(sel).split(',').map((s) => s.trim().replace(/\s+/g, ' ')).filter(Boolean)
const ruleBodies = (rules, selector) =>
  rules.filter((r) => selectorParts(r.sel).indexOf(selector) >= 0).map((r) => r.body)
const ruleBody = (rules, selector) => {
  const hits = ruleBodies(rules, selector)
  return hits.length ? hits[0] : null
}

/** 取 CSS 变量首次声明值。 */
function cssVarValue(css, name) {
  const re = new RegExp('(?:^|[;{\\s])' + escapeRe(name) + '\\s*:\\s*([^;}]*)')
  const m = re.exec(css)
  return m ? m[1].trim() : null
}

/** 把单层 var(--x) 还原为实际值；非 var 原样返回。 */
function resolveLen(css, raw) {
  const v = String(raw || '').trim()
  const m = /^var\(\s*(--[\w-]+)\s*\)$/.exec(v)
  return m ? (cssVarValue(css, m[1]) || v) : v
}

/** 某规则体里指定属性的实际值（已解析 token）；缺失返回 null。 */
function propOf(css, body, prop) {
  if (body === null) return null
  const m = new RegExp('(?:^|[;\\s])' + escapeRe(prop) + '\\s*:\\s*([^;]+)').exec(body)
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

/** 打包一个入口并在 vm 中加载，返回 { exports, queue }。 */
async function loadPage(entry) {
  const esbuild = loadEsbuild()
  const built = await esbuild.build({
    entryPoints: [entry],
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
  // doc.jsx 顶层读 window.location.hash 解析路由参数，夹具必须给 location，
  // 否则冒烟会在 doc 页抛 TypeError（不是页面缺陷，是夹具缺字段）。
  // doc.jsx 顶层读 window.location.hash 解析路由参数、并在 useEffect 里挂 hashchange，
  // 夹具必须给 location 与 add/removeEventListener，否则冒烟会抛 TypeError
  // （不是页面缺陷，是夹具缺浏览器 API）。
  const win = {
    __postapiQueue: [],
    location: { hash: '', search: '', pathname: '/' },
    addEventListener: () => {},
    removeEventListener: () => {},
  }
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

/** 展开函数组件节点（stub 的 createElement 只造元素、不执行组件，统计前需展开）。
 *  只展开到 8 层，够覆盖 PageSidebar 这类无 hooks 的纯展示外壳。 */
function expandComponents(node, depth = 0) {
  if (depth > 8 || node === null || node === undefined || node === false) return node
  if (Array.isArray(node)) return node.map((n) => expandComponents(n, depth + 1))
  if (typeof node !== 'object') return node
  if (typeof node.type === 'function') {
    try {
      return expandComponents(node.type(node.props || {}), depth + 1)
    } catch {
      return node
    }
  }
  if (node.children) return Object.assign({}, node, { children: expandComponents(node.children, depth + 1) })
  return node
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

/** 无 api 渲染某页（不注入 window.__postapiApi，走文件内 mock）。 */
async function renderWithoutApi(entry, pageName) {
  const stub = makeStub()
  activeStub = stub
  const mod = await loadPage(entry)
  const hit = Object.entries(mod.exports).find(([k, v]) => /Page$/.test(k) && typeof v === 'function')
  if (!hit) throw new Error(path.basename(entry) + ' 无 *Page 导出')
  const Page = hit[1]
  const tree = await settle(Page, { route: { name: pageName, arg: '', query: '' } }, stub)
  return { tree, queue: mod.queue }
}

/* ============================ 用例 ============================ */

export const tests = []
const t = (name, fn) => tests.push({ name: 'live-parity: ' + name, fn })

t('顶栏 40：--topbar-h 解析为 40px（live-measure.md §1 .webTitleBar 高 40）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const raw = cssVarValue(css, '--topbar-h')
  assert(raw !== null, '--topbar-h 未定义')
  const actual = resolveLen(css, raw)
  assert(actual === '40px', '--topbar-h 应为 40px（live-measure.md §1「.webTitleBar 高 40」/ §4#1），实际 ' + actual)
})

t('左面板 270：--sider-w 解析为 270px（live-measure.md §1 左面板宽 270）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const raw = cssVarValue(css, '--sider-w')
  assert(raw !== null, '--sider-w 未定义')
  const actual = resolveLen(css, raw)
  assert(actual === '270px', '--sider-w 应为 270px（live-measure.md §1「左面板 270px」/ §4#2），实际 ' + actual)
})

t('树行 29 / 分组 35：--tree-row-h 与 --tree-group-h（live-measure.md §1 树行）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rowRaw = cssVarValue(css, '--tree-row-h')
  assert(rowRaw !== null, '--tree-row-h 未定义')
  const row = resolveLen(css, rowRaw)
  assert(row === '29px', '--tree-row-h 应为 29px（live-measure.md §1「普通行高 29px」/ §4#4），实际 ' + row)
  const groupRaw = cssVarValue(css, '--tree-group-h')
  assert(groupRaw !== null, '--tree-group-h 未定义（live-measure.md §1「分组行高 35px」）')
  const group = resolveLen(css, groupRaw)
  assert(group === '35px', '--tree-group-h 应为 35px（live-measure.md §1 分组行 35px），实际 ' + group)
})

t('外层底色 #f2f4f7：--bg-app（live-measure.md §1 bg rgb(242,244,247) / §4#12）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const raw = cssVarValue(css, '--bg-app')
  assert(raw !== null, '--bg-app 未定义')
  assert(String(raw).toLowerCase() === '#f2f4f7',
    '--bg-app 应为 #f2f4f7（rgb(242,244,247)，live-measure.md §1 外层容器底色），实际 ' + raw)
})

t('树行文字：.pp-tree-row 字号 var(--fs-14) + 颜色 var(--fg)（live-measure.md §1 字号 14 / rgb(52,64,84)）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const bodies = ruleBodies(rules, '.pp-tree-row')
  assert(bodies.length > 0, '.pp-tree-row 规则缺失')
  const joined = bodies.join('\n')
  assert(/font-size\s*:\s*var\(--fs-14\)/.test(joined), '.pp-tree-row 缺 font-size: var(--fs-14)（live-measure.md §1「字号 14px」/ §4#5）')
  assert(/color\s*:\s*var\(--fg\)(?![\w-])/.test(joined), '.pp-tree-row 缺 color: var(--fg)（live-measure.md §1「文字色 rgb(52,64,84)」）')
})

// 五轮修正（live-measure §7 §9）：早前记的「头部 56」其实是左面板顶部整体的高度
//   56 = padding-top 8 + 项目名行 40（.container-Bxjone）+ gap 8
// 搜索行本身只有 32（Apifox .px-2 y97 h32 = --ctl-h），项目名行由 .pp-sider-title 单独承担 40。
t('侧栏搜索行 32 + 项目名行 40：.pp-sider-head 解析为 32px、.pp-sider-title 解析为 40px（live-measure §7 §9 五轮修正）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rules = allRules(css)
  const head = ruleBody(rules, '.pp-sider-head')
  assert(head !== null, '.pp-sider-head 规则缺失（live-measure §9 搜索行 .px-2 y97 h32）')
  const h = propOf(css, head, 'height') || propOf(css, head, 'min-height')
  assert(h !== null, '.pp-sider-head 缺 height/min-height')
  assert(h === '32px',
    '.pp-sider-head 高度应为 32px（= --ctl-h，live-measure §9 搜索行 y97 h32；' +
    '56 是「8 padding + 40 项目名行 + 8 gap」的整体，不是搜索行本身），实际 ' + h)
  // 项目名行仍必须是 40（原第 21 条断言保留，这里再确认一次，两条互不替代）
  const title = ruleBody(rules, '.pp-sider-title')
  assert(title !== null, '.pp-sider-title 规则缺失（live-measure §7 .container-Bxjone 254 × 40）')
  const th = propOf(css, title, 'height') || propOf(css, title, 'min-height')
  assert(th !== null, '.pp-sider-title 缺 height/min-height')
  assert(th === '40px', '.pp-sider-title 高度应为 40px（= --ctl-h-lg，live-measure §7），实际 ' + th)
})

t('二级页签 48：.pp-tabs-lg 覆盖 --tabs-h 为 var(--tabbar-lg)=48px（live-measure.md §2 二级页签 48）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const body = ruleBody(rules, '.pp-tabs-lg')
  assert(body !== null, '.pp-tabs-lg 规则缺失（live-measure.md §2 二级页签 48 档 / §4#7）')
  // 两档共用 --tabs-h：48 档只覆盖变量，不另写一套 nav/tab 规格（否则两档长得不一样）
  assert(/--tabs-h\s*:\s*var\(--tabbar-lg\)/.test(body), '.pp-tabs-lg 应只声明 --tabs-h: var(--tabbar-lg)（48 档），实际：' + body.trim().slice(0, 120))
  const token = /--tabbar-lg\s*:\s*([0-9.]+)px/.exec(css)
  assert(token && Number(token[1]) === 48, '--tabbar-lg 应为 48px（live-measure.md §2 .httpApi_tabConfig_container 48），实际 ' + (token ? token[1] : 'missing'))
})

t('请求行 sticky：.pp-url-row 含 position: sticky 且 top: 0（live-measure.md §3 .main-input-bar sticky）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const bodies = ruleBodies(rules, '.pp-url-row')
  assert(bodies.length > 0, '.pp-url-row 规则缺失')
  const joined = bodies.join('\n')
  assert(/position\s*:\s*sticky/.test(joined), '.pp-url-row 缺 position: sticky（live-measure.md §3 / §4#9）')
  assert(/(?:^|;)\s*top\s*:\s*0/.test(joined), '.pp-url-row 缺 top: 0（sticky 无 top 不生效）')
})

t('发送区三按钮等宽：.pp-send-bar 存在且含 min-width: var(--debug-action-w)（live-measure.md §3 发送区三按钮）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const bodies = ruleBodies(rules, '.pp-send-bar')
  assert(bodies.length > 0, '.pp-send-bar 规则缺失（live-measure.md §3「发送 · 暂存 · 保存为用例」三按钮 / §4#10）')
  const joined = bodies.join('\n')
  assert(/min-width\s*:\s*var\(--debug-action-w\)/.test(joined),
    '.pp-send-bar 缺 min-width: var(--debug-action-w)（三按钮等宽约束），实际规则体：' + joined.trim().slice(0, 160))
  const children = rules.filter((r) => r.sel.indexOf('.pp-send-bar') === 0 && r.sel !== '.pp-send-bar')
  assert(children.length > 0, '.pp-send-bar 下缺子规则（按钮样式）')
})

t('参数表 5 列：DEFAULT_COLUMNS = enabled/key/value/type/description，不含 required（live-measure.md §3 四列 + 行首复选框 / §4#11）', async () => {
  const src = read(PARAM_FILE)
  assert(src.length > 0, 'components/ParamTable.jsx 不存在')
  const stub = makeStub()
  activeStub = stub
  const mod = await loadPage(PARAM_FILE)
  const cols = mod.exports.DEFAULT_COLUMNS
  assert(Array.isArray(cols), 'ParamTable 未导出 DEFAULT_COLUMNS 数组')
  assert(cols.length === 5, 'DEFAULT_COLUMNS 应为 5 列（enabled/key/value/type/description），实际 ' + cols.length + '：' + JSON.stringify(cols))
  assert(cols.indexOf('required') < 0, 'DEFAULT_COLUMNS 不应含 required（live-measure.md §3 实测列头只有 参数名/参数值/类型/说明）')
  for (const need of ['enabled', 'key', 'value', 'type', 'description']) {
    assert(cols.indexOf(need) >= 0, 'DEFAULT_COLUMNS 缺列 ' + need + '：' + JSON.stringify(cols))
  }
})

t('参数表列宽按 Apifox 实测比例：参数名 20% / 参数值 26%（432:561 ≈ 1:1.30），类型固定 --col-lg（live-measure.md §3「列宽 4/32/432/561/120/982/32」）', async () => {
  const stub = makeStub()
  activeStub = stub
  const mod = await loadPage(PARAM_FILE)
  const meta = mod.exports.COLUMN_META
  assert(meta && typeof meta === 'object', 'ParamTable 未导出 COLUMN_META')
  const num = (v) => {
    const m = /^([\d.]+)%$/.exec(String(v == null ? '' : v))
    return m ? Number(m[1]) : null
  }
  const key = num(meta.key && meta.key.width)
  const value = num(meta.value && meta.value.width)
  assert(key !== null, '参数名列宽应为百分比（Apifox 432/1960），实际 ' + (meta.key && meta.key.width))
  assert(value !== null, '参数值列宽应为百分比（Apifox 561/1960），实际 ' + (meta.value && meta.value.width))
  // Apifox 实测 432 : 561 = 1 : 1.2986；百分比口径 20 : 26 = 1 : 1.30，误差 < 0.02
  const ratio = value / key
  assert(Math.abs(ratio - 561 / 432) < 0.02,
    '参数值/参数名 列宽比应约 1.30（Apifox 561/432），实际 ' + ratio.toFixed(3) + '（' + key + '% / ' + value + '%）')
  assert(value > key, '参数值列必须比参数名列宽（Apifox 561 > 432），实际 ' + value + '% vs ' + key + '%')
  assert(String(meta.type && meta.type.width) === 'var(--col-lg)',
    '类型列宽应为 var(--col-lg)（Apifox 120px），实际 ' + (meta.type && meta.type.width))
  assert(String(meta.description && meta.description.width) === 'auto',
    '说明列应吃剩余宽度（Apifox 982 = 剩余），实际 ' + (meta.description && meta.description.width))
})

t('8 页签内容区按 Apifox 原文：.pp-request-none padding 24 / .pp-table-head padding 7 12 / 首元素不叠加上边距 / .pp-debug-tabbody 不叠 margin-top（live-measure.md §12）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const declOf = (sel, prop) => {
    for (const b of ruleBodies(rules, sel)) {
      const at = b.indexOf(prop + ':')
      if (at < 0) continue
      const rest = b.slice(at + prop.length + 1)
      const end = rest.indexOf(';')
      return (end < 0 ? rest : rest.slice(0, end)).trim()
    }
    return null
  }
  // .request-body-none-wrap { text-align:center; padding:24px } —— 取原值，不做补偿
  const none = declOf('.pp-request-none', 'padding')
  assert(none !== null, '.pp-request-none 缺 padding')
  assert(none.includes('--sp-6') || none === '24px',
    '.pp-request-none 的 padding 应为 24px（Apifox .request-body-none-wrap 原文），实际 ' + none)
  // .headerLabel { border-bottom:1px solid; padding:7px 12px } —— 7 = 8 - 1
  const head = declOf('.pp-table-head', 'padding')
  assert(head !== null, '.pp-table-head 缺 padding')
  assert(head.includes('- 1px') || head.includes('7px'),
    '.pp-table-head 的 padding 应为 7px 12px（Apifox .headerLabel 原文），实际 ' + head)
  // .subTitle 自带 margin-top:16，但页签内容区已有 padding-top:16，首元素必须清零，否则叠成 32
  // 选择器组要按逗号拆开计数：一条规则可能同时覆盖 .pp-subtitle / .pp-group-title 等 4 个首元素
  const firstSelectors = []
  for (const x of rules) {
    for (const part of selectorParts(x.sel)) {
      if (part.indexOf('.pp-tab-pane >') === 0 && part.indexOf(':first-child') > 0) {
        // 逐条声明比对，避开正则转义：把规则体按 ; 切开再 trim
        const decls = x.body.split(';').map((s) => s.trim())
        assert(decls.indexOf('margin-top: 0') >= 0,
          part + ' 应清零 margin-top，实际：' + x.body.trim().slice(0, 100))
        firstSelectors.push(part)
      }
    }
  }
  assert(firstSelectors.length >= 2,
    '.pp-tab-pane 缺首元素 margin-top:0 规则（.pp-subtitle / .pp-group-title 的 Apifox margin-top 会与内容区 padding-top 叠加），实际命中 ' + firstSelectors.length + ' 条')
  // .pp-debug-tabbody 不能再叠 margin-top（顶部间距由 .pp-tab-pane padding-top 提供）
  const tabbody = ruleBodies(rules, '.pp-debug-tabbody').join(String.fromCharCode(10))
  assert(tabbody.length > 0, '.pp-debug-tabbody 规则缺失')
  assert(tabbody.split(';').map((s) => s.trim()).every((s) => s.indexOf('margin-top') !== 0),
    '.pp-debug-tabbody 不应再叠 margin-top（会与 .pp-tab-pane 的 padding-top 叠加成 24），实际：' + tabbody.trim().slice(0, 100))
})

t('debug 接线：debug.jsx 含 .pp-tabs-lg（请求页签 48 档）与 .pp-send-bar', () => {
  const src = read(DEBUG_FILE)
  assert(src.length > 0, 'debug.jsx 不存在')
  assert(src.includes('pp-tabs-lg'), 'debug.jsx 未使用 .pp-tabs-lg（live-measure.md §2 请求页签 48 档）')
  assert(src.includes('pp-send-bar'), 'debug.jsx 未使用 .pp-send-bar（live-measure.md §3 发送区三按钮）')
})

t('渲染冒烟：debug.jsx 与 env.jsx 无 api 不崩，根 data-page 正确', async () => {
  const targets = [[DEBUG_FILE, 'debug'], [ENV_FILE, 'env']]
  for (const pair of targets) {
    const entry = pair[0]
    const name = pair[1]
    const out = await renderWithoutApi(entry, name)
    assert(out.queue.some((e) => e[0] === name), path.basename(entry) + ' 未 push 到 __postapiQueue')
    const nodes = collectNodes(out.tree)
    assert(nodes.length > 0, name + ' 页渲染为空')
    const root = nodes.find((n) => n.props && n.props['data-page'] === name)
    assert(Boolean(root), name + ' 页根节点缺 data-page="' + name + '"')
    assert(classSet(root).indexOf('pp-scope') >= 0, name + ' 页根节点缺 .pp-scope')
  }
})

/* ============ 外层 80px 图标轨 + 侧栏三层树（live-measure.md §6 §7 §8#13~17） ============ */

const BODY_FILE = path.join(REPO, 'src', 'client', 'shell', 'Body.js')
const FOLDER_TREE_FILE = path.join(COMPONENTS, 'FolderTree.jsx')

/** 取 fromKey 首次出现处到其后首个 toKey 之间的源码片段（toKey 缺失则取到末尾）。 */
function sliceBetween(src, fromKey, toKey) {
  const at = src.indexOf(fromKey)
  if (at < 0) return ''
  const end = src.indexOf(toKey, at)
  return end < 0 ? src.slice(at) : src.slice(at, end)
}

t('图标轨 56：--rail-w 解析为 56px（刻意偏离 Apifox 的 80，见 live-measure.md §6 注）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const raw = cssVarValue(css, '--rail-w')
  assert(raw !== null, '--rail-w 未定义（图标轨宽，Apifox 80 / dsh 收窄为 56）')
  const actual = resolveLen(css, raw)
  assert(actual === '56px', '--rail-w 应为 56px（收窄后的图标轨宽），实际 ' + actual)
})

t('图标轨项 48 高：.pp-rail-item 的 height 解析为 48px（随轨宽 56 同步收窄）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rules = allRules(css)
  const body = ruleBody(rules, '.pp-rail-item')
  assert(body !== null, '.pp-rail-item 规则缺失（live-measure.md §6 nav-item 72×64）')
  const h = propOf(css, body, 'height')
  assert(h !== null, '.pp-rail-item 缺 height')
  assert(h === '48px', '.pp-rail-item 高度应为 48px（var(--rail-item-h)），实际 ' + h)
})

t('图标轨文字 12：.pp-rail-label 字号解析为 12px（live-measure.md §6「文字 12px / 17px 行高」）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rules = allRules(css)
  const body = ruleBody(rules, '.pp-rail-label')
  assert(body !== null, '.pp-rail-label 规则缺失（live-measure.md §6 图标下 12px 文字）')
  const fs = propOf(css, body, 'font-size')
  assert(fs !== null, '.pp-rail-label 缺 font-size')
  assert(fs === '12px', '.pp-rail-label 字号应为 12px（var(--fs-12)，live-measure.md §6），实际 ' + fs)
})

t('顶栏从 x=80 起：.pp-workbench-v2 首列 var(--rail-w) + .pp-workbench-main 居第二列（live-measure.md §6「顶栏从 x=80 开始」/ §8#14）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rules = allRules(css)
  const shell = ruleBody(rules, '.pp-workbench-v2')
  assert(shell !== null, '.pp-workbench-v2 规则缺失')
  const cols = propOf(css, shell, 'grid-template-columns')
  assert(cols !== null, '.pp-workbench-v2 缺 grid-template-columns')
  assert(/var\(\s*--rail-w\s*\)/.test(cols),
    '.pp-workbench-v2 首列应为 var(--rail-w)（图标轨 80px），实际 ' + cols)
  assert(/minmax\(\s*0\s*,\s*1fr\s*\)/.test(cols),
    '.pp-workbench-v2 第二列应为 minmax(0, 1fr)（主体列），实际 ' + cols)
  const main = ruleBody(rules, '.pp-workbench-main')
  assert(main !== null, '.pp-workbench-main 规则缺失（图标轨右侧的主体列）')
  assert(/grid-template-rows\s*:\s*var\(--topbar-h\)/.test(main),
    '.pp-workbench-main 首行应为 var(--topbar-h)（顶栏 40px 在轨右侧）')
  // DOM 顺序：.pp-rail 必须在 .pp-workbench-main 之前，否则 grid 首列装的是主体。
  // 只在根节点渲染处之后比对，避开文件顶部注释里的类名说明。
  const src = read(BODY_FILE)
  assert(src.length > 0, 'shell/Body.js 不存在')
  const rootAt = src.lastIndexOf('pp-workbench-v2')
  assert(rootAt >= 0, 'Body.js 未渲染 .pp-workbench-v2 根节点')
  const jsx = src.slice(rootAt)
  const railAt = jsx.indexOf('pp-rail')
  const mainAt = jsx.indexOf('pp-workbench-main')
  assert(railAt >= 0, 'Body.js 未渲染 .pp-rail（live-measure.md §8#13 外层图标轨缺失 → 新增）')
  assert(mainAt >= 0, 'Body.js 未渲染 .pp-workbench-main')
  assert(railAt < mainAt, 'Body.js 里 .pp-rail 必须排在 .pp-workbench-main 之前（grid 第一列）')
})

t('图标轨 5 项：Body.js 含 .pp-rail / .pp-rail-item / .pp-rail-label，且轨内遍历 NAV_GROUPS（live-measure.md §6 五项 / §8#13）', () => {
  const src = read(BODY_FILE)
  assert(src.length > 0, 'shell/Body.js 不存在')
  for (const need of ['pp-rail', 'pp-rail-item', 'pp-rail-label']) {
    assert(src.includes(need), 'Body.js 未使用 .' + need + '（live-measure.md §6 外层图标轨）')
  }
  const rootAt = src.lastIndexOf('pp-workbench-v2')
  assert(rootAt >= 0, 'Body.js 未渲染 .pp-workbench-v2 根节点')
  const railSeg = sliceBetween(src.slice(rootAt), 'pp-rail', 'pp-workbench-main')
  assert(railSeg.length > 0, 'Body.js 找不到「图标轨 → 主体列」源码段（轨必须排在主体列之前）')
  assert(/NAV_GROUPS\s*\.\s*map\s*\(/.test(railSeg),
    '图标轨段未用 NAV_GROUPS.map 渲染五项（live-measure.md §6「接口管理 / 自动化测试 / 分享文档 / 请求历史 / 项目设置」）')
})

t('两层骨架：Body.js 含 .pp-rail-item（层 1，button 标签）+ rail 浮层复用 .pp-menu（层 2），且不再有常驻 .pp-sider（live-measure.md §10）', () => {
  const src = read(BODY_FILE)
  assert(src.length > 0, 'shell/Body.js 不存在')
  // 层 1：外层 80px 图标轨项，live-measure.md §10 起是 <button>（点击开浮层，不再是 <a href> 直跳）
  assert(src.includes('pp-rail-item'), 'Body.js 缺 .pp-rail-item（层 1 图标轨项）')
  assert(/className="pp-rail-item"[\s\S]{0,80}type="button"/.test(src),
    'Body.js 的 .pp-rail-item 应为 <button> 标签（live-measure.md §10 rail 项点击开二级浮层）')
  // 层 2：12 条路由改为 rail 项点击后的二级浮层，复用 MenuTree 的 .pp-menu
  assert(src.includes('pp-menu'), 'Body.js 缺 .pp-menu（层 2 浮层容器，复用 MenuTree）')
  const railSeg = sliceBetween(src, 'pp-rail', 'pp-workbench-main')
  assert(railSeg.length > 0, 'Body.js 找不到「图标轨 → 主体列」源码段')
  assert(railSeg.includes('MenuTree'),
    '图标轨段未挂 MenuTree 浮层（live-measure.md §10「复用现有 MenuTree 三级浮层实现」）')
  assert(railSeg.includes('railMenuItems'),
    '图标轨段未用 railMenuItems 把该组路由折成浮层叶子（live-measure.md §10）')
  // 防回潮：常驻侧栏整列已删除，Body.js 不得再出现这三个类（live-measure.md §10「删掉 .pp-sider 那一列」）
  for (const gone of ['pp-sider"', 'pp-sider ', 'pp-sider-group', 'pp-sider-item']) {
    assert(!src.includes(gone), 'Body.js 仍有常驻侧栏类 ' + gone.trim() + '（live-measure.md §10 已删除，防回潮）')
  }
  // 注意：.pp-sider-title / .pp-sider-head / .pp-sider-tree 仍由 pages/components/PageSidebar.jsx 使用，
  // 属于页面左面板（唯一那列 270），不在本条的删除范围内。
})

t('树缩进 16px：FolderTree.jsx 带 data-depth，缩进步长解析为 16px（live-measure.md §7「缩进步长 16px」/ §8#16）', () => {
  const src = read(FOLDER_TREE_FILE)
  assert(src.length > 0, 'components/FolderTree.jsx 不存在')
  assert(src.includes('data-depth'), 'FolderTree.jsx 缺 data-depth（live-measure.md §7 三层树需带层级）')
  assert(/paddingLeft/.test(src), 'FolderTree.jsx 缺 paddingLeft 缩进（live-measure.md §7 缩进步长 16px）')
  assert(/calc\(/.test(src), 'FolderTree.jsx 的缩进应为 calc(...)（16px 步长 × 层级）')
  const css = read(CSS_FILE)
  const stepTok = (/INDENT_STEP\s*=\s*'var\(\s*(--[\w-]+)\s*\)'/.exec(src)
    || /paddingLeft[^\n]*var\(\s*(--[\w-]+)\s*\)/.exec(src) || [])[1]
  assert(stepTok, 'FolderTree.jsx 未用 var(--sp-N) 表达缩进步长')
  const px = resolveLen(css, 'var(' + stepTok + ')')
  assert(px === '16px',
    '缩进步长应为 16px（live-measure.md §7「tX 93 → 109 → 141 → 157」/ §8#16），' + stepTok + ' 解析为 ' + px)
})

t('计数拼进标题：FolderTree.jsx 不用独立计数元素 .pp-tree-row-count（live-measure.md §7「计数 名称(数字) 直接拼在标题里」）', () => {
  const src = read(FOLDER_TREE_FILE)
  assert(src.length > 0, 'components/FolderTree.jsx 不存在')
  // 只看代码行：顶部注释里保留旧类名说明不算违规（注释不是渲染）
  const code = src.split('\n').filter((line) => !/^\s*(\/\/|\*|\/\*)/.test(line)).join('\n')
  assert(code.indexOf('pp-tree-row-count') < 0,
    'FolderTree.jsx 仍用独立计数元素 .pp-tree-row-count（Apifox 实测计数直接拼进标题文本，live-measure.md §7）')
  // 「名称(N)」：标题里出现括号字面量或模板插值括号，说明计数已拼进文本
  const joined = /['"]\(['"]/.test(code) || /\(\s*\$\{/.test(code) || /\(\s*'\s*\+/.test(code)
  assert(joined, 'FolderTree.jsx 未见「名称(N)」拼接（live-measure.md §7 计数拼进标题）')
})

t('项目名行 40：.pp-sider-title 高度解析为 40px（live-measure.md §7「.container-Bxjone 254 × 40」/ §8#17）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const rules = allRules(css)
  const body = ruleBody(rules, '.pp-sider-title')
  assert(body !== null, '.pp-sider-title 规则缺失（live-measure.md §7 侧栏第 1 行项目名 40 高 / §8#17）')
  const h = propOf(css, body, 'height') || propOf(css, body, 'min-height')
  assert(h !== null, '.pp-sider-title 缺 height/min-height')
  assert(h === '40px', '.pp-sider-title 高度应为 40px（live-measure.md §7 254 × 40），实际 ' + h)
})

/* ============ 12 页左面板统一（live-measure.md §9） ============ */

/** 12 条工作台路由（与 shell/Body.js 的 NAV_ROUTES 一致；sequence 不在导航里）。 */
const ALL_PAGES = ['overview', 'doc', 'debug', 'mock', 'schema', 'env', 'history', 'test', 'import', 'flow', 'search', 'settings']
const SIDEBAR_FILE = path.join(COMPONENTS, 'PageSidebar.jsx')

t('PageSidebar 组件：导出 PageSidebar，源码含项目名行 / 滚动区 / 搜索行三段（live-measure.md §9「左面板结构恒定」）', () => {
  const src = read(SIDEBAR_FILE)
  assert(src.length > 0, 'components/PageSidebar.jsx 不存在')
  assert(/export\s+function\s+PageSidebar\s*\(/.test(src), 'PageSidebar.jsx 未导出 PageSidebar 函数')
  for (const cls of ['pp-sider-title', 'pp-sider-tree', 'pp-sider-head']) {
    assert(src.includes(cls),
      'PageSidebar.jsx 缺 .' + cls + '（live-measure.md §9：左面板 = 项目名行 40 + 滚动区 + 搜索行 32）')
  }
})

t('12 页左面板统一：每页 import PageSidebar 或含 .pp-sider-title（live-measure.md §9「每个页面都是三段式，左面板结构恒定」）', () => {
  const fails = []
  for (const name of ALL_PAGES) {
    const file = path.join(PAGES, name + '.jsx')
    if (!existsSync(file)) { fails.push(name + '.jsx 不存在'); continue }
    const src = read(file)
    if (!/PageSidebar/.test(src) && !src.includes('pp-sider-title')) {
      fails.push(name + '.jsx 无左面板（缺 PageSidebar 引用与 .pp-sider-title 项目名行）')
    }
  }
  assert(fails.length === 0, fails.join(' | '))
})

t('.pp-panel 是 flex 纵向容器：display:flex + flex-direction:column（live-measure.md §9「.item1-A9VOau 只有 2 个直接子元素」上下两段）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const bodies = ruleBodies(allRules(css), '.pp-panel').join('\n')
  assert(bodies.length > 0, '.pp-panel 规则缺失')
  assert(/display\s*:\s*flex/.test(bodies), '.pp-panel 应为 display:flex（项目名行 + 滚动区纵向排列）')
  assert(/flex-direction\s*:\s*column/.test(bodies), '.pp-panel 应为 flex-direction:column（上下两段）')
})

t('.pp-sider-tree 独立滚动：overflow-y:auto + flex:1（live-measure.md §9 滚动区 y97→1214 吃满项目名行以下）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const bodies = ruleBodies(allRules(css), '.pp-sider-tree').join('\n')
  assert(bodies.length > 0, '.pp-sider-tree 规则缺失')
  assert(/overflow-y\s*:\s*auto/.test(bodies), '.pp-sider-tree 缺 overflow-y:auto（树/列表独立滚动）')
  assert(/flex\s*:\s*1\b/.test(bodies), '.pp-sider-tree 缺 flex:1（吃满项目名行以下剩余高度）')
})

t('搜索行吸顶：.pp-sider-tree > .pp-sider-head 为 position:sticky + top:0（live-measure.md §9 搜索行 32 在滚动区顶部）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const body = ruleBody(allRules(css), '.pp-sider-tree > .pp-sider-head')
  assert(body !== null, '.pp-sider-tree > .pp-sider-head 规则缺失')
  const pos = propOf(css, body, 'position')
  assert(pos === 'sticky', '搜索行应为 position:sticky（滚动时吸顶），实际 ' + pos)
  const top = propOf(css, body, 'top')
  assert(top === '0' || top === '0px', '搜索行应为 top:0，实际 ' + top)
})

t('12 页渲染冒烟：每页根 data-page 存在，有左面板的页 .pp-panel 恰好 1 个（live-measure.md §9「左面板永远存在」）', async () => {
  const fails = []
  for (const name of ALL_PAGES) {
    const entry = path.join(PAGES, name + '.jsx')
    if (!existsSync(entry)) { fails.push(name + '.jsx 不存在'); continue }
    let out
    try {
      out = await renderWithoutApi(entry, name)
    } catch (err) {
      fails.push(name + ' 渲染抛错：' + (err && err.message ? err.message : err))
      continue
    }
    const nodes = collectNodes(out.tree)
    const root = nodes.find((n) => n.props && n.props['data-page'] === name)
    if (!root) { fails.push(name + ' 根节点缺 data-page="' + name + '"'); continue }
    // 尚无左面板的页本轮由 side-a / side-b 补，这里只对已有左面板的页校验唯一性
    if (!/PageSidebar|pp-panel/.test(read(entry))) continue
    // 左面板现在由子组件 PageSidebar 渲染，stub 的 createElement 不展开组件，
    // 故先把函数组件节点展开一层（PageSidebar 无 hooks，展开安全）再统计 .pp-panel。
    const expanded = collectNodes(expandComponents(out.tree))
    const panels = expanded.filter((n) => classSet(n).indexOf('pp-panel') >= 0).length
    if (panels !== 1) fails.push(name + ' 的 .pp-panel 数量为 ' + panels + '（应为 1）')
  }
  assert(fails.length === 0, fails.join(' | '))
})
t('控件等高：按钮 / 输入框 / 下拉共用 --ctl-h，--ctl-h-sm 与 --hit 已收敛为同值（用户要求「输入框和按钮一样大，完全统一复用」）', () => {
  const css = read(CSS_FILE)
  assert(css.length > 0, 'design-tokens.css 不存在')
  const tok = (name) => {
    const m = new RegExp('--' + name + '\\s*:\\s*([0-9.]+)px').exec(css)
    return m ? Number(m[1]) : null
  }
  const ctl = tok('ctl-h')
  const sm = tok('ctl-h-sm')
  const hit = tok('hit')
  assert(ctl === 32, '--ctl-h 应为 32px，实际 ' + ctl)
  assert(sm === ctl, '--ctl-h-sm 应与 --ctl-h 同值（' + ctl + '），实际 ' + sm + '——紧凑控件不能再缩高度')
  assert(hit === ctl, '--hit 应与 --ctl-h 同值（' + ctl + '），实际 ' + hit + '——图标按钮必须与同行按钮等高')
})

t('控件等高：.pp-btn / .pp-input / .pp-select 三条规则的高度 / 内边距 / 圆角完全一致', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  // 取某选择器第一条含该声明的规则体（不依赖正则转义，用 indexOf 切分更稳）
  const declOf = (sel, prop) => {
    for (const b of ruleBodies(rules, sel)) {
      const at = b.indexOf(prop + ':')
      if (at < 0) continue
      const rest = b.slice(at + prop.length + 1)
      const end = rest.indexOf(';')
      return (end < 0 ? rest : rest.slice(0, end)).trim()
    }
    return null
  }
  const inputSel = '.pp-input,\\n.pp-select'
  const pickInput = (prop) => declOf('.pp-input', prop) || declOf(inputSel, prop)
  const btnH = declOf('.pp-btn', 'height')
  const inputH = pickInput('height')
  assert(btnH && btnH.includes('var(--ctl-h)'), '.pp-btn 高度应为 var(--ctl-h)，实际 ' + btnH)
  assert(inputH && inputH.includes('var(--ctl-h)'), '.pp-input 高度应为 var(--ctl-h)，实际 ' + inputH)
  const btnPad = declOf('.pp-btn', 'padding')
  const inputPad = pickInput('padding')
  assert(btnPad === inputPad, '按钮与输入框的 padding 应完全一致，按钮 ' + btnPad + ' / 输入框 ' + inputPad)
  const btnRadius = declOf('.pp-btn', 'border-radius')
  const inputRadius = pickInput('border-radius')
  assert(btnRadius === inputRadius, '按钮与输入框的圆角应完全一致，按钮 ' + btnRadius + ' / 输入框 ' + inputRadius)
})

t('紧凑变体只缩内边距不缩高度：.pp-btn-sm / .pp-input-sm 的 height 仍是 var(--ctl-h)', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  for (const sel of ['.pp-btn-sm', '.pp-input-sm']) {
    const bodies = ruleBodies(rules, sel)
    assert(bodies.length > 0, sel + ' 规则缺失')
    const joined = bodies.join('\n')
    const at = joined.indexOf('height:')
    assert(at >= 0, sel + ' 缺 height')
    const rest = joined.slice(at + 7)
    const end = rest.indexOf(';')
    const val = (end < 0 ? rest : rest.slice(0, end)).trim()
    assert(val.includes('var(--ctl-h)'), sel + ' 高度应为 var(--ctl-h)（与主控件等高），实际 ' + val)
  }
})

t('复选框统一 16×16：input[type=checkbox] 走 --icon（浏览器默认 13px 与 32px 控件不齐）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const bodies = rules.filter((r) => r.sel.includes('input[type="checkbox"]')).map((r) => r.body).join('\n')
  assert(bodies.length > 0, '缺少复选框尺寸规则')
  assert(bodies.includes('width: var(--icon)'), '复选框宽度应为 var(--icon)（16px）')
  assert(bodies.includes('height: var(--icon)'), '复选框高度应为 var(--icon)（16px）')
})

t('唯一例外：胶囊 .pp-url-bar（32）内嵌控件高 24 = calc(--ctl-h - --sp-1*2)，仍由 token 推导（Apifox .url-col padding 4 同构）', () => {
  const css = read(CSS_FILE)
  const rules = allRules(css)
  const declOf = (sel, prop) => {
    for (const b of ruleBodies(rules, sel)) {
      const at = b.indexOf(prop + ':')
      if (at < 0) continue
      const rest = b.slice(at + prop.length + 1)
      const end = rest.indexOf(';')
      return (end < 0 ? rest : rest.slice(0, end)).trim()
    }
    return null
  }
  // 胶囊本体仍是 --ctl-h(32)：与按钮/输入框同高
  const bar = declOf('.pp-url-bar', 'height')
  assert(bar && bar.includes('var(--ctl-h)'), '.pp-url-bar 高度应为 var(--ctl-h)，实际 ' + bar)
  // 内嵌控件必须是「由 token 推导」而不是字面量，且等于 32 - 4*2 = 24
  const inner = declOf('.pp-url-row > .pp-url-bar > .pp-input', 'height')
  assert(inner, '.pp-url-row > .pp-url-bar > .pp-input 缺 height')
  assert(inner.includes('calc(') && inner.includes('var(--ctl-h)') && inner.includes('var(--sp-1)'),
    '胶囊内嵌控件高度应由 token 推导（calc(var(--ctl-h) - var(--sp-1) * 2)），实际 ' + inner)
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
  console.log('\nlive-parity.test：通过 ' + passed + '，失败 ' + failed + '，共 ' + (passed + failed))
  process.exit(failed === 0 ? 0 : 1)
}
