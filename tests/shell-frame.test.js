/**
 * shell-frame 套件：Apifox 工作台骨架（顶栏 + 三段式 + 页签条）。
 *
 * 独立运行：node tests/shell-frame.test.js
 * lead 接线：tests/run.js 里 import { tests } from './shell-frame.test.js' 后逐条 await t.fn()。
 *
 * 覆盖三层：
 *  1) 静态纪律：只用 .pp-* 类且类必须在 design-tokens.css 定义、无内联颜色/字号字面量、
 *     无 alert/confirm/prompt、不引第三方依赖；
 *  2) 纯函数：parseHash / routeHref / searchHash / nextTheme / readSetting / writeSetting；
 *  3) esbuild 真实打包（与 build.mjs 同配置）+ node:vm 加载 + react stub 渲染骨架，
 *     断言三段式容器、左树 12 条路由、顶栏元素、搜索回车跳转、主题切换写 localStorage、
 *     两段式页面、页面组件从注册表取且 props 为 { route, api }。
 *
 * 依赖：仅 node 内置模块 + esbuild（与 build.mjs 同款解析），不新增依赖。
 * 临时产物写仓库内 .tmp/（Windows 上 esbuild 写系统临时目录会被拒绝）。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const here = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.join(here, '..')
const SHELL = path.join(REPO, 'src', 'client', 'shell')
const CSS = path.join(REPO, 'src', 'client', 'pages', 'design-tokens.css')
const SHIM = path.join(REPO, 'src', 'client', 'jsx-shim.js')
const TMP = path.join(REPO, '.tmp', 'shell-frame-test')

/** esbuild 解析：与 build.mjs 同款（工作区 node_modules 优先，回落 .research/sidebar）。 */
function loadEsbuild() {
  const candidates = [path.join(REPO, 'node_modules'), path.join(REPO, '.research', 'sidebar')]
  for (const dir of candidates) {
    if (existsSync(path.join(dir, 'node_modules', 'esbuild'))) {
      return createRequire(path.join(dir, 'noop.js'))('esbuild')
    }
  }
  return createRequire(path.join(REPO, 'noop.js'))('esbuild')
}

const esbuild = loadEsbuild()

/* ---------------- react stub（委托式：模块绑定固定对象，hook 转发到当前 stub） ---------------- */

/**
 * 有状态 stub：useState 有真实 slot（同一 stub 重渲染读最新值），useEffect 不执行
 * （骨架只在 hashchange 订阅里用它，渲染断言不需要真实事件循环）。
 */
function makeStub() {
  const log = { slots: [], cursor: 0, setState: [] }
  const stub = {
    useState: (init) => {
      const i = log.cursor++
      if (i >= log.slots.length) log.slots[i] = { value: typeof init === 'function' ? init() : init }
      const slot = log.slots[i]
      const set = (nv) => {
        const next = typeof nv === 'function' ? nv(slot.value) : nv
        log.setState.push(next)
        slot.value = next
      }
      return [slot.value, set]
    },
    useEffect: () => {},
    useRef: (v) => ({ current: v }),
    useMemo: (fn) => fn(),
    useCallback: (fn) => fn(),
    useLayoutEffect: () => {},
    log,
  }
  stub.default = stub
  return stub
}

let activeStub = makeStub()

// 打包后的模块在求值时绑定一次 require('react') 的返回值，因此这里返回固定的委托对象，
// hook 调用时再转发给当前 activeStub —— 否则后续用例只能看到首个 stub 的 slot（stale state）。
const reactFacade = {
  createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
  Fragment: 'Fragment',
  useState: (...a) => activeStub.useState(...a),
  useEffect: (...a) => activeStub.useEffect(...a),
  useRef: (...a) => activeStub.useRef(...a),
  useMemo: (...a) => activeStub.useMemo(...a),
  useCallback: (...a) => activeStub.useCallback(...a),
  useLayoutEffect: (...a) => activeStub.useLayoutEffect(...a),
}
reactFacade.default = reactFacade

const requireShim = (n) => {
  if (n === 'react') return reactFacade
  throw new Error('意外的 require: ' + n)
}

/* ---------------- 沙箱环境（location / localStorage / document） ---------------- */

const store = new Map()
const lsStub = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => { store.set(k, String(v)) },
  removeItem: (k) => { store.delete(k) },
}
const themed = []
const docStub = { querySelectorAll: () => themed }
const win = { __postapiQueue: [], addEventListener() {}, removeEventListener() {} }
const loc = { hash: '' }

/* ---------------- 打包 + vm 加载 ---------------- */

/**
 * 临时入口：重新导出 Body.js 全部导出 + 注册表（页面注册与骨架解耦，
 * 测试需要往注册表塞假页面，故显式带上 registry）。
 */
const ENTRY_SRC = [
  "export * from '../../src/client/shell/Body.js'",
  "export { pageRegistry } from '../../src/client/shell/registry.js'",
  "export { zh, en } from '../../src/client/shell/locales.js'",
  "export { ApiTitle } from '../../src/client/shell/ApiTitle.js'",
  '',
].join('\n')

let modCache = null
async function loadShell() {
  if (modCache) return modCache
  if (!existsSync(TMP)) mkdirSync(TMP, { recursive: true })
  const entry = path.join(TMP, 'entry.js')
  writeFileSync(entry, ENTRY_SRC)
  const outfile = path.join(TMP, 'shell-frame.cjs')
  await esbuild.build({
    entryPoints: [entry],
    outfile,
    bundle: true,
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
  const code = readFileSync(outfile, 'utf8')
  const mod = { exports: {} }
  vm.runInNewContext(code, {
    window: win, module: mod, exports: mod.exports, require: requireShim,
    console, location: loc, localStorage: lsStub, document: docStub,
  })
  modCache = { exports: mod.exports, code }
  return modCache
}

/* ---------------- 渲染树工具 ---------------- */

/**
 * 展平渲染树。函数组件（ContextAside / Placeholder / 测试注册的假页面）按 React 语义
 * 就地求值展开——stub 的 createElement 不做渲染，不展开就看不到子树的类名与文本。
 * 只用于本套件内无 hook 的展示型组件；带 hook 的页面组件不在此展开。
 */
function collectNodes(node, acc = []) {
  if (node === null || node === undefined || node === false) return acc
  if (Array.isArray(node)) { for (const n of node) collectNodes(n, acc); return acc }
  if (typeof node !== 'object') return acc
  acc.push(node)
  if (typeof node.type === 'function') {
    collectNodes(node.type(node.props || {}), acc)
    return acc
  }
  if (node.children) collectNodes(node.children, acc)
  return acc
}

function collectText(node) {
  if (node === null || node === undefined || node === false) return ''
  if (Array.isArray(node)) return node.map(collectText).join('')
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (typeof node !== 'object') return ''
  if (typeof node.type === 'function') return collectText(node.type(node.props || {}))
  return collectText(node.children)
}

const cls = (n) => String((n.props && n.props.className) || '')
const byClass = (tree, name) => collectNodes(tree).filter((n) => cls(n).split(/\s+/).includes(name))

function assert(cond, message) {
  if (!cond) throw new Error(message)
}

/**
 * 渲染一轮。传入同一 stub 即复用 hook slot（模拟重渲染：读最新 state）。
 * @param stub - 可选的复用 stub；缺省新建（首次渲染）。
 * @param props - 传给 PostApiBody 的 props。
 */
async function render(stub, props) {
  const mod = await loadShell()
  const s = stub || makeStub()
  activeStub = s
  s.log.cursor = 0
  const tree = mod.exports.PostApiBody(props || {})
  return { tree, stub: s, mod }
}

/* ---------------- 用例 ---------------- */

export const tests = []
const t = (name, fn) => tests.push({ name: 'shell-frame: ' + name, fn })

t('12 条路由齐全且顺序与契约 §3 一致', async () => {
  const { exports: ex } = await loadShell()
  const names = ex.ROUTES.map((r) => r.name)
  const expected = ['overview', 'doc', 'debug', 'mock', 'schema', 'env',
    'history', 'test', 'import', 'flow', 'search', 'settings']
  assert(names.length === 12, '路由条数应为 12，实际 ' + names.length)
  assert(names.join(',') === expected.join(','), '路由顺序偏离契约：' + names.join(','))
  for (const r of ex.ROUTES) {
    assert(r.hash === '#/' + r.name, r.name + ' 的 hash 应为 #/' + r.name)
    assert(typeof r.labelKey === 'string' && r.labelKey.indexOf('nav.') === 0, r.name + ' 缺少 nav.* 文案键')
  }
  assert(ex.PARAM_ROUTES.join(',') === 'doc,schema,debug', 'PARAM_ROUTES 应为 doc,schema,debug')
  // v2 不再按页切换列数（TWO_COL_ROUTES 已移除），改为断言 5 个导航分组覆盖全部 12 条路由
  assert(Array.isArray(ex.NAV_GROUPS) && ex.NAV_GROUPS.length === 5, 'NAV_GROUPS 应有 5 个分组')
  const covered = ex.NAV_GROUPS.reduce((acc, g) => acc.concat(g.routes), [])
  assert(covered.length === 12, '5 个分组应覆盖 12 条路由，实际 ' + covered.length)
  const dup = covered.filter((name, i) => covered.indexOf(name) !== i)
  assert(dup.length === 0, '路由不得重复出现在多个分组：' + dup.join(','))
})

t('静态纪律：只用 .pp-* 类且类都在 design-tokens.css 定义', async () => {
  const css = readFileSync(CSS, 'utf8')
  const defined = new Set((css.match(/\.pp-[a-z0-9-]+/g) || []).map((s) => s.slice(1)))
  for (const file of ['Body.js', 'ApiTitle.js']) {
    const src = readFileSync(path.join(SHELL, file), 'utf8')
    const used = new Set(src.match(/pp-[a-z0-9-]+/g) || [])
    const missing = [...used].filter((c) => !defined.has(c))
    assert(missing.length === 0, file + ' 使用了 design-tokens.css 未定义的类：' + missing.join(','))
  }
})

t('静态纪律：无内联颜色/字号字面量、无 alert/confirm/prompt', async () => {
  for (const file of ['Body.js', 'ApiTitle.js', 'locales.js']) {
    const src = readFileSync(path.join(SHELL, file), 'utf8')
    const colorHits = src.match(/#[0-9a-fA-F]{3,8}\b|rgba?\s*\(/g)
    assert(!colorHits, file + ' 出现内联颜色字面量：' + [...new Set(colorHits || [])].join(','))
    assert(!/font-?[sS]ize\s*:\s*['"\d]/.test(src), file + ' 出现内联字号字面量')
    assert(!/font-?[wW]eight\s*:\s*\d/.test(src), file + ' 出现内联字重字面量')
    assert(!/\balert\s*\(/.test(src), file + ' 出现 alert(')
    assert(!/\bconfirm\s*\(/.test(src), file + ' 出现 confirm(')
    assert(!/\bprompt\s*\(/.test(src), file + ' 出现 prompt(')
  }
})

t('静态纪律：不引第三方依赖（只允许 react 与本地相对路径）', async () => {
  for (const file of ['Body.js', 'ApiTitle.js', 'locales.js']) {
    const src = readFileSync(path.join(SHELL, file), 'utf8')
    const specs = [...src.matchAll(/from\s+'([^']+)'/g)].map((m) => m[1])
    for (const s of specs) {
      assert(s === 'react' || s.startsWith('./') || s.startsWith('../'), file + ' 引入了非本地模块：' + s)
    }
  }
})

t('纯函数 parseHash：普通路由 / 参数路由 / query / 未知回落', async () => {
  const { exports: ex } = await loadShell()
  let r = ex.parseHash('#/debug')
  assert(r.name === 'debug' && r.arg === '' && r.query === '', '普通路由解析错误：' + JSON.stringify(r))
  r = ex.parseHash('#/doc/ep_1001')
  assert(r.name === 'doc' && r.arg === 'ep_1001', '参数路由解析错误：' + JSON.stringify(r))
  r = ex.parseHash('#/search?q=order%20list')
  assert(r.name === 'search' && r.query === 'q=order%20list', 'query 解析错误：' + JSON.stringify(r))
  r = ex.parseHash('#/nope')
  assert(r.name === 'overview', '未知路由应回落 overview：' + JSON.stringify(r))
  r = ex.parseHash('')
  assert(r.name === 'overview', '空 hash 应回落 overview')
})

t('纯函数 routeHref / searchHash：参数路由保留 arg、搜索做 URL 编码', async () => {
  const { exports: ex } = await loadShell()
  const docRoute = ex.ROUTES.find((r) => r.name === 'doc')
  assert(ex.routeHref(docRoute, { name: 'doc', arg: 'ep_1' }) === '#/doc/ep_1', '参数路由应带 arg')
  assert(ex.routeHref(docRoute, { name: 'doc', arg: '' }) === '#/doc', '无 arg 时用静态 hash')
  const envRoute = ex.ROUTES.find((r) => r.name === 'env')
  assert(ex.routeHref(envRoute, { name: 'env', arg: '' }) === '#/env', '普通路由用静态 hash')
  assert(ex.searchHash('order list') === '#/search?q=order%20list', '搜索应 URL 编码')
  assert(ex.searchHash('  ') === '#/search', '空关键字回落 #/search')
  assert(ex.searchHash(undefined) === '#/search', 'undefined 回落 #/search')
})

t('纯函数 nextTheme / readSetting / writeSetting：localStorage 读写与缺键兜底', async () => {
  const { exports: ex } = await loadShell()
  assert(ex.nextTheme('light') === 'dark', 'light 应切到 dark')
  assert(ex.nextTheme('dark') === 'light', 'dark 应切到 light')
  assert(ex.readSetting('postapi.settings.missing', 'fallback') === 'fallback', '缺键应回落默认值')
  ex.writeSetting('postapi.settings.probe', 'v1')
  assert(store.get('postapi.settings.probe') === 'v1', 'writeSetting 应写入 localStorage')
  assert(ex.readSetting('postapi.settings.probe', 'fallback') === 'v1', 'readSetting 应读到写入值')
  store.delete('postapi.settings.probe')
})

t('骨架容器 v5：.pp-workbench-v2 包 .pp-rail + .pp-workbench-main（.pp-topbar + .pp-shell 单列主区）', async () => {
  loc.hash = '#/overview'
  const { tree } = await render()
  assert(cls(tree).split(/\s+/).includes('pp-scope'), '根元素应带 pp-scope')
  assert(cls(tree).split(/\s+/).includes('pp-workbench-v2'), '根元素应带 pp-workbench-v2')
  // v5（live-measure.md §10）：外层图标轨 80 是 .pp-workbench-v2 第一列，主体列居第二列
  assert(byClass(tree, 'pp-rail').length === 1, '应渲染 1 个 .pp-rail 外层图标轨')
  assert(byClass(tree, 'pp-workbench-main').length === 1, '应渲染 1 个 .pp-workbench-main 主体列')
  assert(byClass(tree, 'pp-topbar').length === 1, '应渲染 1 个 .pp-topbar')
  assert(byClass(tree, 'pp-shell').length === 1, '应渲染恰好 1 个 .pp-shell（单列主区，不再切列数）')
  // 常驻侧栏整列已删：Apifox 实测只有「rail 80 + 页面左面板 270 + 主区」一列 270
  assert(byClass(tree, 'pp-sider').length === 0,
    '常驻侧栏 .pp-sider 已删除（live-measure.md §10「删掉 .pp-sider 那一列」，两列 270 合计 540px 压主区）')
  assert(byClass(tree, 'pp-main-v2').length === 1, '应有主区 .pp-main-v2')
  // 主页签条 44px 必须存在（Apifox .layoutTabBar）
  assert(byClass(tree, 'pp-tabbar').length === 1, '应有主页签条 .pp-tabbar')
  // 已废弃骨架类必须彻底消失（pp-rail 于 v4 按 live-measure.md §6 复活为外层 80px 图标轨，
  // 已从本清单移出，改在下方「外层 80px 图标轨」用例里正向断言）
  for (const gone of ['pp-flyout', 'pp-body-3col', 'pp-col-right', 'pp-col-left', 'pp-tabs']) {
    assert(byClass(tree, gone).length === 0, 'v3 不应再有 ' + gone)
  }
  // v3 删掉了独立说明行 .pp-page-head：顶栏面包屑 + 页签条 + 页面内页头已经两层，
  // 再加一行说明就是四层标题叠在一起（用户报的「布局错乱」之一）。
  assert(byClass(tree, 'pp-page-head').length === 0, 'v3 不应再有 .pp-page-head 说明行')
})

t('rail 浮层菜单：点 rail 项后出现 .pp-menu[data-depth="1"]，内含该组全部路由链接（live-measure.md §10 二级浮层）', async () => {
  loc.hash = '#/history'
  const first = await render()
  const ex = first.mod.exports
  // 12 条路由不再常驻：未点 rail 项时没有任何浮层
  assert(byClass(first.tree, 'pp-menu').length === 0, '未点 rail 项时不应有浮层（12 条路由已不常驻）')
  const group = ex.groupOfRoute('history')
  const groupIdx = ex.NAV_GROUPS.findIndex((g) => g.id === group.id)
  assert(groupIdx >= 0, 'history 应归属某个 NAV_GROUPS 分组，实际 ' + group.id)
  const second = await activateRail(first.stub, first.tree, groupIdx)
  const menus = byClass(second.tree, 'pp-menu')
  assert(menus.length === 1, '点 rail 项后应恰好 1 个 .pp-menu 浮层，实际 ' + menus.length)
  assert(String(menus[0].props['data-depth']) === '1',
    '浮层应为 data-depth="1"（rail 下第一级浮层，live-measure.md §10），实际 ' + String(menus[0].props['data-depth']))
  const items = byClass(menus[0], 'pp-menu-item').filter((n) => n.type === 'a')
  const hashes = items.map((n) => String(n.props.href))
  for (const name of group.routes) {
    assert(hashes.some((h) => h.indexOf('#/' + name) === 0),
      '浮层缺当前分组（' + group.id + '）路由 ' + name + '，实际 ' + hashes.join(','))
  }
  assert(items.length === group.routes.length,
    '浮层条目数应等于该组路由数 ' + group.routes.length + '，实际 ' + items.length)
  // 当前路由在浮层里可定位（href 命中）
  const activeHash = '#/' + ex.parseHash(loc.hash).name
  assert(hashes.some((h) => h.indexOf(activeHash) === 0),
    '当前路由 ' + activeHash + ' 应能在浮层里定位，实际 ' + hashes.join(','))
  // 路由条目必须是 <a> 且带 hash，直接可读文字（不靠 title）
  for (const n of items) assert(n.type === 'a' && String(n.props.href).indexOf('#/') === 0, '路由条目应为带 hash 的 <a>')
  const quality = ex.NAV_GROUPS.find((g) => g.id === 'quality')
  assert(quality && quality.routes.indexOf('history') >= 0, 'history 应归入 quality 分组')
})

t('rail 浮层：未点击时不存在，点击后一次显示该组全部路由（live-measure.md §10「12 条路由改为 rail 项点击后的二级浮层」）', async () => {
  loc.hash = '#/history'
  const first = await render()
  const ex = first.mod.exports
  // 常驻侧栏已删：路由不再「始终可见」，只有点开 rail 项才出现
  assert(byClass(first.tree, 'pp-menu').length === 0, '未点击时不应有浮层（常驻侧栏已删，live-measure.md §10）')
  const group = ex.groupOfRoute('history')
  const idx = ex.NAV_GROUPS.findIndex((g) => g.id === group.id)
  const second = await activateRail(first.stub, first.tree, idx)
  const menu = byClass(second.tree, 'pp-menu')[0]
  assert(menu, '点 rail 项后应出现浮层')
  const items = byClass(menu, 'pp-menu-item').filter((n) => n.type === 'a')
  assert(items.length === group.routes.length,
    '浮层应一次显示当前分组全部 ' + group.routes.length + ' 条路由，实际 ' + items.length)
  const labels = items.map((n) => collectText(n))
  for (const name of group.routes) {
    const label = ex.zh['nav.' + name]
    assert(label, '缺少文案键 nav.' + name)
    assert(labels.some((l) => l.indexOf(label) >= 0), '浮层应显示「' + label + '」文字标签，实际 ' + labels.join('|'))
  }
  assert(byClass(second.tree, 'pp-main-v2').length === 1, '主区应存在')
})

t('rail 浮层跳转：每个 .pp-menu-item 都带 #/ 开头的 hash 链接，点条目即跳转（live-measure.md §10）', async () => {
  loc.hash = '#/overview'
  const first = await render()
  const ex = first.mod.exports
  const apiIdx = ex.NAV_GROUPS.findIndex((g) => g.id === 'api')
  assert(apiIdx >= 0, 'NAV_GROUPS 应有 api 分组')
  const second = await activateRail(first.stub, first.tree, apiIdx)
  const menu = byClass(second.tree, 'pp-menu')[0]
  assert(menu, '点 rail 项后应出现浮层')
  const items = byClass(menu, 'pp-menu-item').filter((n) => n.type === 'a')
  assert(items.length > 0, '浮层不应为空')
  // 浮层条目是原生 <a href="#/...">：浏览器直接改 hash，不需要额外的路由表
  for (const n of items) {
    const href = String(n.props.href)
    assert(href.indexOf('#/') === 0, '浮层条目 href 应以 #/ 开头，实际 ' + href)
  }
  const routeHashes = ex.ROUTES.map((r) => r.hash)
  for (const n of items) {
    const href = String(n.props.href)
    assert(routeHashes.some((h) => href.indexOf(h) === 0), '浮层条目 ' + href + ' 不是 ROUTES 里的路由')
  }
  const debugItem = items.find((n) => String(n.props.href) === '#/debug')
  assert(debugItem, 'api 组浮层应有「调试」条目')
  const testItem = items.find((n) => String(n.props.href) === '#/test')
  assert(!testItem, 'api 组浮层不应含其他分组的 #/test 条目')
  // 点条目 → onPick → goto：hash 跳到该条目
  debugItem.props.onClick({ preventDefault() {} })
  assert(loc.hash === '#/debug', '点浮层条目应跳到 #/debug，实际 ' + loc.hash)
})

t('帮助卡片：顶栏 ? 按钮是唯一入口，展开当前页说明', async () => {
  loc.hash = '#/flow'
  const first = await render()
  // 入口只有顶栏 ? 一个：左下角曾有一个同样调 toggleHelp 的「当前页面」按钮，已删
  const helpBtns = collectNodes(first.tree).filter((n) => n.type === 'button'
    && n.props.title === first.mod.exports.zh['aside.about'])
  assert(helpBtns.length === 1, '帮助入口应只有顶栏 1 个，实际 ' + helpBtns.length)
  // 常驻侧栏条目已删（live-measure.md §10）：路由叶子只在 rail 浮层里以 <a> 出现
  assert(byClass(first.tree, 'pp-sider-item').length === 0,
    '不应再有常驻侧栏条目 .pp-sider-item（12 条路由已迁到 rail 浮层，「当前页面」按钮也已删）')
  helpBtns[0].props.onClick()
  const second = await render(first.stub)
  const card = byClass(second.tree, 'pp-help-card')[0]
  assert(card, '点 ? 应展开帮助卡片')
  const text = collectText(card)
  assert(text.includes(second.mod.exports.zh['aside.page.flow']), '帮助卡片应含当前页说明')
  // 快捷入口已删：那 4 条与侧栏 12 条路由重复
  const links = collectNodes(card).filter((n) => n.type === 'a' && String(n.props.href).indexOf('#/') === 0)
  assert(links.length === 0, '帮助卡片不应再有快捷入口（与侧栏重复），实际 ' + links.length + ' 条')
})

t('顶栏 v2：面包屑 + 搜索 + 新建接口 + 环境 + 三个图标动作', async () => {
  loc.hash = '#/test'
  const { tree, mod } = await render()
  const bar = byClass(tree, 'pp-topbar')[0]
  const nodes = collectNodes(bar)
  // v3 顶栏左侧是产品标识，当前页名移进面包屑（分组 / 当前页），不再单独一行标题
  const brand = nodes.find((n) => cls(n).split(/\s+/).includes('pp-topbar-brand'))
  assert(brand && collectText(brand).includes(mod.exports.zh['type.label']), '顶栏左侧应为产品标识')
  const crumb = nodes.find((n) => cls(n).split(/\s+/).includes('pp-crumb'))
  const crumbText = crumb ? collectText(crumb) : ''
  assert(crumbText.includes(mod.exports.zh['group.quality']), '面包屑应显示当前分组（test 属质量组）')
  assert(crumbText.includes(mod.exports.zh['nav.test']), '面包屑应含当前路由 labelKey')
  const input = nodes.find((n) => n.type === 'input')
  assert(input, '顶栏应有搜索输入框')
  assert(cls(input).split(/\s+/).includes('pp-topbar-search'), '搜索框应带 .pp-topbar-search')
  assert(input.props.placeholder === mod.exports.zh['topbar.searchPlaceholder'], '搜索框占位文案应取字典')
  const buttons = nodes.filter((n) => n.type === 'button')
  assert(buttons.length >= 4, '顶栏至少 4 个按钮（新建接口 + 主题/设置/帮助），实际 ' + buttons.length)
  // 主按钮保留 .pp-btn，图标动作走 .pp-icon-btn（28px 命中区，不再挤压窄栏）
  const iconBtns = buttons.filter((b) => cls(b).split(/\s+/).includes('pp-icon-btn'))
  assert(iconBtns.length === 3, '应有 3 个图标按钮（主题 / 设置 / 帮助），实际 ' + iconBtns.length)
  const sel = nodes.find((n) => n.type === 'select')
  assert(sel && cls(sel).split(/\s+/).includes('pp-select'), '顶栏应有环境选择 .pp-select')
})

t('搜索回车跳转 #/search?q=<keyword>（空关键字 / 非回车不跳）', async () => {
  loc.hash = '#/overview'
  const first = await render()
  const input1 = collectNodes(first.tree).find((n) => n.type === 'input')
  input1.props.onChange({ target: { value: '订单 order' } })
  // 同一 stub 重渲染：受控 input 读到最新 state
  const second = await render(first.stub)
  const input2 = collectNodes(second.tree).find((n) => n.type === 'input')
  assert(input2.props.value === '订单 order', '输入值应回填到受控 input，实际 ' + JSON.stringify(input2.props.value))
  input2.props.onKeyDown({ key: 'Enter' })
  assert(loc.hash === '#/search?q=' + encodeURIComponent('订单 order'), '回车应跳搜索，实际 ' + loc.hash)
  // 非回车键不跳
  loc.hash = '#/env'
  const third = await render()
  const input3 = collectNodes(third.tree).find((n) => n.type === 'input')
  input3.props.onKeyDown({ key: 'a' })
  assert(loc.hash === '#/env', '非回车键不应跳转，实际 ' + loc.hash)
  // 空关键字不跳
  input3.props.onKeyDown({ key: 'Enter' })
  assert(loc.hash === '#/env', '空关键字不应跳转，实际 ' + loc.hash)
})

t('主题切换：写 localStorage postapi.settings.theme、切 data-theme、同步页面根', async () => {
  store.clear()
  themed.length = 0
  const el = { attrs: {}, setAttribute(k, v) { this.attrs[k] = v } }
  themed.push(el)
  loc.hash = '#/overview'
  const first = await render()
  assert(first.tree.props['data-theme'] === 'light', '默认主题应为 light，实际 ' + first.tree.props['data-theme'])
  // v2 主题按钮是图标（☀/☾），文案在 title 上，按 title 定位
  const themeBtn = collectNodes(first.tree).find((n) => n.type === 'button'
    && n.props.title === first.mod.exports.zh['topbar.themeHint'])
  assert(themeBtn, '未找到主题切换按钮')
  themeBtn.props.onClick()
  assert(store.get('postapi.settings.theme') === 'dark', '应写入 localStorage，实际 ' + store.get('postapi.settings.theme'))
  assert(el.attrs['data-theme'] === 'dark', '应同步已挂载 .pp-scope 的 data-theme')
  const second = await render(first.stub)
  assert(second.tree.props['data-theme'] === 'dark', '重渲染后 data-theme 应为 dark')
  const back = collectNodes(second.tree).find((n) => n.type === 'button'
    && n.props.title === second.mod.exports.zh['topbar.themeHint'])
  assert(back, '重渲染后未找到主题切换按钮')
  back.props.onClick()
  assert(store.get('postapi.settings.theme') === 'light', '再切回应写回 light')
  const third = await render(first.stub)
  assert(third.tree.props['data-theme'] === 'light', '再切后 data-theme 应回 light')
  store.clear()
})

t('所有路由都用同一 v2 骨架（rail + 单列主区，无按页切换列数）', async () => {
  for (const item of ['overview', 'doc', 'debug', 'mock', 'schema', 'env', 'history', 'test', 'import', 'flow', 'search', 'settings']) {
    loc.hash = '#/' + item
    const { tree } = await render()
    assert(byClass(tree, 'pp-rail').length === 1, item + ' 应有外层图标轨 .pp-rail')
    assert(byClass(tree, 'pp-workbench-main').length === 1, item + ' 应有主体列 .pp-workbench-main')
    // 常驻侧栏整列已删（live-measure.md §10）：12 条路由都只有 rail + 页面 panel 一列 270
    assert(byClass(tree, 'pp-sider').length === 0, item + ' 不应再有常驻侧栏 .pp-sider')
    assert(byClass(tree, 'pp-tabbar').length === 1, item + ' 应有页签条')
    assert(byClass(tree, 'pp-main-v2').length === 1, item + ' 应有主区')
    assert(byClass(tree, 'pp-body-3col').length === 0, item + ' 不应有 v1 三段式')
    assert(byClass(tree, 'pp-body-2col').length === 0, item + ' 不应有 v1 两段式')
  }
})

t('页面渲染：从注册表取组件，props 为 { route, api }；未注册时给 .pp-empty 占位', async () => {
  const { exports: ex } = await loadShell()
  loc.hash = '#/schema/sch_1'
  let seen = null
  ex.pageRegistry.register('schema', (props) => {
    seen = props
    return reactFacade.createElement('div', { 'data-page': 'schema' }, 'SCHEMA_PAGE')
  })
  const { tree } = await render()
  // stub 的 createElement 不渲染子组件：先展平（展开函数组件即触发其调用）再断言。
  const text = collectText(tree)
  assert(seen, '页面组件未被调用')
  assert(seen.route && seen.route.name === 'schema' && seen.route.arg === 'sch_1', 'route 传参错误：' + JSON.stringify(seen.route))
  assert('api' in seen, 'props 应含 api 字段')
  assert(text.includes('SCHEMA_PAGE'), '注册的页面应渲染到 .pp-main')
  assert(byClass(tree, 'pp-empty').length === 0, '已注册页面不应出现空态占位')

  loc.hash = '#/nope' // 未知路由回落 overview；overview 未注册 → 占位
  const second = await render()
  assert(byClass(second.tree, 'pp-empty').length >= 1, '未注册页面应渲染 .pp-empty 占位')
  assert(collectText(second.tree).includes(ex.zh['placeholder.title']), '占位应带「页面未注册」文案')
})

t('页面说明：收进帮助卡片，不再常驻占一行高度', async () => {
  loc.hash = '#/flow'
  const first = await render()
  // 常驻区域不应出现说明文案（说明只在帮助卡里）
  assert(!collectText(first.tree).includes(first.mod.exports.zh['aside.page.flow']),
    '页面说明不应常驻显示（v3 已收进帮助卡）')
  const helpBtn = collectNodes(first.tree).find((n) => n.type === 'button'
    && n.props.title === first.mod.exports.zh['aside.about'])
  assert(helpBtn, '顶栏应有 ? 帮助按钮')
  helpBtn.props.onClick()
  const second = await render(first.stub)
  const card = byClass(second.tree, 'pp-help-card')[0]
  assert(card && collectText(card).includes(second.mod.exports.zh['aside.page.flow']),
    '帮助卡应展示当前页面说明')
})

t('locales：zh/en 键集对齐，topbar / aside 文案齐全', async () => {
  const { exports: ex } = await loadShell()
  const zhKeys = Object.keys(ex.zh).sort()
  const enKeys = Object.keys(ex.en).sort()
  assert(zhKeys.join(',') === enKeys.join(','), 'zh/en 键集不一致：'
    + zhKeys.filter((k) => !enKeys.includes(k)).join(',') + ' | '
    + enKeys.filter((k) => !zhKeys.includes(k)).join(','))
  const need = ['topbar.search', 'topbar.searchPlaceholder', 'topbar.newEndpoint', 'topbar.env',
    'topbar.theme', 'topbar.themeDark', 'topbar.themeLight', 'topbar.settings',
    'aside.nav', 'aside.about', 'aside.shortcuts', 'aside.noContext']
  for (const k of need) {
    assert(ex.zh[k] && ex.en[k], '缺少文案键：' + k)
  }
  for (const name of ['overview', 'doc', 'debug', 'mock', 'schema', 'env', 'history', 'test', 'import', 'flow', 'search', 'settings']) {
    assert(ex.zh['aside.page.' + name] && ex.en['aside.page.' + name], '缺少右栏说明键 aside.page.' + name)
  }
})

t('ApiTitle：渲染 tab.title 且用 token 类（不写死颜色/字号）', async () => {
  const { exports: ex } = await loadShell()
  const stub = makeStub()
  activeStub = stub
  const tree = ex.ApiTitle({ useTabInfo: () => ({ tab: { title: 'PostAPI' } }) })
  assert(collectText(tree).includes('PostAPI'), 'ApiTitle 应渲染 tab.title')
  assert(cls(tree).split(/\s+/).includes('pp-topbar-title'), 'ApiTitle 应带 .pp-topbar-title')
  const svg = collectNodes(tree).find((n) => n.type === 'svg')
  assert(svg && cls(svg).split(/\s+/).includes('pp-accent'), '图标应走 .pp-accent（currentColor）')
  const gap = String((tree.props && tree.props.style && tree.props.style.gap) || '')
  assert(gap.indexOf('var(--') === 0, '内联间距应引用 token，实际 ' + gap)
})

t('打包产物：无裸 React.createElement、不 require react/jsx-runtime', async () => {
  const { code } = await loadShell()
  assert(!code.includes('React.createElement'), '产物出现裸 React.createElement（应走 jsx-shim 工厂）')
  assert(!code.includes('react/jsx-runtime'), '产物不应 require react/jsx-runtime')
})

/* ---------------- v4：外层 80px 图标轨 + 侧栏三层（live-measure.md §6 §7 §8#13~17） ---------------- */

/** 点第 index 个图标轨项（rail 项是 <button>，只走 onClick），返回重渲染结果。 */
async function activateRail(stub, tree, index) {
  const items = byClass(tree, 'pp-rail-item')
  const item = items[index]
  assert(item, '找不到第 ' + index + ' 个 .pp-rail-item（实际 ' + items.length + ' 个）')
  // live-measure.md §10：rail 一级项是 <button>，点击在该项右侧开二级浮层，不再用 <a href> 直跳
  assert(item.type === 'button', '图标轨项应为 <button>（点击开二级浮层），实际 ' + item.type)
  const onClick = item.props && item.props.onClick
  assert(typeof onClick === 'function', '图标轨项缺 onClick（浮层开关，live-measure.md §10）')
  onClick({ preventDefault() {}, stopPropagation() {}, currentTarget: null, target: null })
  return render(stub)
}

t('外层 80px 图标轨：5 项全部渲染，图标在上文字在下（live-measure.md §6 五项 / §8#13）', async () => {
  loc.hash = '#/overview'
  const { tree, mod } = await render()
  const items = byClass(tree, 'pp-rail-item')
  assert(items.length === 5, '图标轨应有 5 项（接口管理/自动化测试/分享文档/请求历史/项目设置），实际 ' + items.length)
  assert(byClass(tree, 'pp-rail').length === 1, '应有 1 个 .pp-rail 容器')
  assert(mod.exports.NAV_GROUPS.length === 5, 'NAV_GROUPS 应为 5 组，实际 ' + mod.exports.NAV_GROUPS.length)
  // 每项内部：Icon 在前、.pp-rail-label 在后（CSS 已 flex column）
  for (const item of items) {
    const inner = collectNodes(item)
    const iconAt = inner.findIndex((n) => cls(n).split(/\s+/).includes('pp-rail-icon') || n.type === 'svg')
    const labelAt = inner.findIndex((n) => cls(n).split(/\s+/).includes('pp-rail-label'))
    assert(iconAt >= 0, '图标轨项缺图标（.pp-rail-icon 或 svg）')
    assert(labelAt >= 0, '图标轨项缺文字 .pp-rail-label（live-measure.md §6 图标下 12px 文字）')
    assert(iconAt < labelAt, '图标轨项内顺序应为图标在前、文字在后')
  }
  // 当前分组恰好 1 项激活（实现可用 data-active 或 aria-current）
  const isActive = (n) => String(n.props['data-active']) === 'true'
    || n.props['aria-current'] === 'page' || n.props['aria-current'] === 'true'
  const actives = items.filter(isActive)
  assert(actives.length === 1, '当前分组应恰好 1 项激活，实际 ' + actives.length)
})

t('图标轨切换分组：点第 N 项后浮层里只有该组的路由（数量 === routesOfGroup(N).length）（live-measure.md §6 五项 / §10 浮层）', async () => {
  loc.hash = '#/overview'
  const first = await render()
  const ex = first.mod.exports
  const idx = 1
  const second = await activateRail(first.stub, first.tree, idx)
  const menu = byClass(second.tree, 'pp-menu')[0]
  assert(menu, '点第 ' + (idx + 1) + ' 个 rail 项后应出现浮层')
  const items = byClass(menu, 'pp-menu-item').filter((n) => n.type === 'a')
  const group = ex.NAV_GROUPS[idx]
  const expect = ex.routesOfGroup(group)
  assert(expect.length > 0, 'routesOfGroup(' + group.id + ') 不应为空')
  assert(items.length === expect.length,
    '浮层条目数应等于 routesOfGroup(' + group.id + ').length = ' + expect.length + '，实际 ' + items.length)
  const hashes = items.map((n) => String(n.props.href))
  for (const r of expect) {
    assert(hashes.some((h) => h.indexOf(r.hash) === 0),
      '浮层缺「' + group.id + '」组路由 ' + r.name + '，实际 ' + hashes.join(','))
  }
  // 其他分组的独有路由不得出现在浮层里（= 只显示该分组的路由）
  const others = ex.NAV_GROUPS.filter((g) => g.id !== group.id)
    .reduce((acc, g) => acc.concat(g.routes), [])
  const leaked = others.filter((name) => hashes.some((h) => h.indexOf('#/' + name) === 0))
  assert(leaked.length === 0, '浮层里混入其他分组路由：' + leaked.join(','))
  const isActive = (n) => String(n.props['data-active']) === 'true'
    || n.props['aria-current'] === 'page' || n.props['aria-current'] === 'true'
  const activeRail = byClass(second.tree, 'pp-rail-item').filter(isActive)
  assert(activeRail.length === 1, '切换后图标轨应恰好 1 项激活，实际 ' + activeRail.length)
})

t('rail 浮层开关：点 rail 项出现浮层，再点同一项收起（.pp-menu 数量 0→1→0）（live-measure.md §10）', async () => {
  loc.hash = '#/overview'
  const first = await render()
  const ex = first.mod.exports
  const idx = ex.NAV_GROUPS.findIndex((g) => g.id === 'api')
  assert(idx >= 0, 'NAV_GROUPS 应有 api 分组')
  assert(byClass(first.tree, 'pp-menu').length === 0, '初始不应有浮层')
  const opened = await activateRail(first.stub, first.tree, idx)
  assert(byClass(opened.tree, 'pp-menu').length === 1,
    '点 rail 项后应有 1 个浮层，实际 ' + byClass(opened.tree, 'pp-menu').length)
  const closed = await activateRail(first.stub, opened.tree, idx)
  assert(byClass(closed.tree, 'pp-menu').length === 0,
    '再点同一 rail 项应收起浮层，实际 ' + byClass(closed.tree, 'pp-menu').length)
  // 切到另一项 = 换浮层内容，仍只有 1 个浮层
  const next = await activateRail(first.stub, closed.tree, (idx + 1) % ex.NAV_GROUPS.length)
  assert(byClass(next.tree, 'pp-menu').length === 1,
    '切到另一 rail 项应换成该组浮层（仍 1 个），实际 ' + byClass(next.tree, 'pp-menu').length)
})

t('主体列 .pp-workbench-main 包住顶栏 + shell（图标轨右侧，live-measure.md §6「顶栏从 x=80 开始」/ §8#14）', async () => {
  loc.hash = '#/doc'
  const { tree } = await render()
  assert(byClass(tree, 'pp-workbench-main').length === 1, '应有 1 个 .pp-workbench-main 主体列')
  const main = byClass(tree, 'pp-workbench-main')[0]
  const inner = collectNodes(main)
  assert(inner.some((n) => cls(n).split(/\s+/).includes('pp-topbar')), '主体列内应含 .pp-topbar')
  assert(inner.some((n) => cls(n).split(/\s+/).includes('pp-shell')), '主体列内应含 .pp-shell')
  // 顶栏不能再直接挂在 .pp-workbench-v2 下（否则落在图标轨那一列）
  const root = collectNodes(tree).find((n) => cls(n).split(/\s+/).includes('pp-workbench-v2'))
  assert(root, '根元素应带 .pp-workbench-v2')
  const directTopbar = (root.children || []).some((c) => c && typeof c === 'object'
    && cls(c).split(/\s+/).includes('pp-topbar'))
  assert(!directTopbar, '.pp-topbar 不应直接挂在 .pp-workbench-v2 下（会落进图标轨那一列）')
  // 图标轨与主体列是兄弟节点
  const rootKids = (root.children || []).filter((c) => c && typeof c === 'object')
  const names = rootKids.map((c) => cls(c).split(/\s+/)[0])
  assert(names.indexOf('pp-rail') >= 0, '.pp-workbench-v2 直接子节点应含 .pp-rail，实际 ' + names.join(','))
  assert(names.indexOf('pp-workbench-main') >= 0, '.pp-workbench-v2 直接子节点应含 .pp-workbench-main，实际 ' + names.join(','))
})

t('页面左面板项目名行：.pp-sider-title 只在页面 .pp-panel 内、恰好 1 个且在 .pp-sider-head 之前（live-measure.md §7 §9；该类现属 PageSidebar）', async () => {
  const { exports: ex } = await loadShell()
  // 复刻 PageSidebar 三段式（pages/components/PageSidebar.jsx）：项目名行 → 滚动区（搜索行 + 内容）
  ex.pageRegistry.register('flow', () => reactFacade.createElement('nav', { className: 'pp-panel' },
    reactFacade.createElement('div', { className: 'pp-sider-title' }, 'PostAPI'),
    reactFacade.createElement('div', { className: 'pp-sider-tree' },
      reactFacade.createElement('div', { className: 'pp-sider-head' }, 'SEARCH'))))
  loc.hash = '#/flow'
  const { tree } = await render()
  // 常驻侧栏已删（live-measure.md §10）：项目名行只能来自页面左面板，shell 不得再长出一份
  assert(byClass(tree, 'pp-sider').length === 0,
    '常驻侧栏 .pp-sider 已删除，项目名行不应再由 shell 提供（live-measure.md §10）')
  const titles = byClass(tree, 'pp-sider-title')
  assert(titles.length === 1, '有左面板的页面应有 1 个项目名行 .pp-sider-title，实际 ' + titles.length)
  const panels = byClass(tree, 'pp-panel')
  assert(panels.length === 1, 'flow 页应渲染 1 个页面左面板 .pp-panel，实际 ' + panels.length)
  assert(byClass(panels[0], 'pp-sider-title').length === 1,
    '项目名行必须在页面左面板 .pp-panel 内（PageSidebar 契约），不能挂在 shell 上')
  const nodes = collectNodes(panels[0])
  const titleAt = nodes.indexOf(byClass(panels[0], 'pp-sider-title')[0])
  const headAt = nodes.indexOf(byClass(panels[0], 'pp-sider-head')[0])
  assert(titleAt >= 0 && headAt >= 0 && titleAt < headAt,
    '项目名行应排在搜索头之前（live-measure.md §7 y 49 项目名 / y 97 搜索区）')
})

/* ---------------- 直接执行块 ---------------- */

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
  for (const c of tests) {
    try {
      await c.fn()
      passed += 1
      console.log('  PASS ' + c.name)
    } catch (err) {
      failed += 1
      console.log('  FAIL ' + c.name)
      console.log('       ' + (err && err.message ? err.message : err))
    }
  }
  console.log('\nshell-frame: 通过 ' + passed + '，失败 ' + failed + '，共 ' + (passed + failed))
  if (failed > 0) process.exitCode = 1
}
