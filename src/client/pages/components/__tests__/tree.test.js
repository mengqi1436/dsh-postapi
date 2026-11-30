// tree.test.js — FolderTree（Apifox 三层树）静态纪律 + 行为断言
// 结构基线：docs/apifox-research/live-measure.md §7（侧栏三层树实测）+ §8 差异 15/16。
//   层 1 项目模块   .pp-tree-group  data-depth=1  高 35
//   层 2 根目录     .pp-tree-node   data-depth=2  高 29
//   层 3+ 子目录/接口 .pp-tree-node data-depth=3、4…
// 行内：箭头(.pp-tree-caret 16×16) → 名称；计数拼进标题文本「名称(数字)」，无独立计数元素。
// 缩进：16px 一步，内联 paddingLeft = calc(var(--sp-4) * (depth - 1))。
// 形态照抄 apifox-ui.test.js：读源文本断言 + esbuild 打成 cjs 后用假 react 直接调组件函数，
// 断言返回的 element 树（不引 react-dom、不渲染）。
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { createRequire } from 'node:module'
import vm from 'node:vm'

const __dirname = dirname(fileURLToPath(import.meta.url))
const COMPONENTS_DIR = resolve(__dirname, '..')
const PAGES_DIR = resolve(COMPONENTS_DIR, '..')
const ROOT = resolve(PAGES_DIR, '..', '..', '..')

const FILE = {
  tree: join(COMPONENTS_DIR, 'FolderTree.jsx'),
}

const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '')
const assert = (cond, message) => { if (!cond) throw new Error(message) }

/** 允许出现的类名：只限 design-tokens.css 已定义的 .pp-* 集合（本次不改样式表）。 */
const ALLOWED_CLASSES = new Set([
  'pp-tree', 'pp-tree-row', 'pp-tree-group', 'pp-tree-row-count',
  'pp-tree-node', 'pp-tree-caret',
  'pp-method', 'pp-ellipsis', 'pp-empty', 'pp-meta',
])

const BANNED_APIS = [/\balert\s*\(/, /\bconfirm\s*\(/, /\bprompt\s*\(/]
const HARDCODED_COLOR = /#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?\b|\brgba?\s*\(|\bhsla?\s*\(/
const HARDCODED_FONT = /fontSize\s*:\s*['"?]?\d/

function loadEsbuild() {
  for (const dir of [ROOT, join(ROOT, '.research', 'sidebar')]) {
    if (existsSync(join(dir, 'node_modules', 'esbuild'))) {
      return createRequire(join(dir, 'noop.js'))('esbuild')
    }
  }
  throw new Error('esbuild 不可用（工作区与 .research/sidebar 均未安装）')
}

const fakeReact = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  Fragment: 'Fragment',
  useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
  useEffect: () => {},
  useRef: (v) => ({ current: v }),
  useMemo: (fn) => fn(),
  useCallback: (fn) => fn(),
  useLayoutEffect: () => {},
}

async function loadModule(file) {
  const esbuild = loadEsbuild()
  const built = await esbuild.build({
    entryPoints: [file],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'browser',
    target: ['es2022'],
    jsx: 'transform',
    // 与 build.mjs 一致：classic runtime + 显式工厂（宿主只给 createElement）
    jsxFactory: 'createElement',
    jsxFragment: 'Fragment',
    inject: [join(ROOT, 'src', 'client', 'jsx-shim.js')],
    loader: { '.js': 'jsx' },
    external: ['react'],
    logLevel: 'silent',
  })
  const module = { exports: {} }
  const sandbox = {
    window: { __postapiQueue: [] },
    module,
    exports: module.exports,
    console,
    require: (name) => {
      if (name === 'react') return fakeReact
      throw new Error('意外的宿主 require: ' + name)
    },
  }
  vm.createContext(sandbox)
  vm.runInContext(built.outputFiles[0].text, sandbox, { filename: file })
  return module.exports
}

/* ---------------- element 树工具 ---------------- */

/** JSX children 里 map 会产生嵌套数组，先摊平。 */
function flatten(children, out = []) {
  for (const c of children) {
    if (c == null || c === false || c === true) continue
    if (Array.isArray(c)) flatten(c, out)
    else out.push(c)
  }
  return out
}

/** 深度优先收集所有 element 节点（不含字符串）。 */
function collect(el, out = []) {
  if (!el || typeof el !== 'object') return out
  out.push(el)
  for (const c of flatten(el.children || [])) {
    if (c && typeof c === 'object') collect(c, out)
  }
  return out
}

/** 收集节点子树下所有文本片段。 */
function texts(el, out = []) {
  if (el == null || el === false) return out
  if (typeof el === 'string' || typeof el === 'number') { out.push(String(el)); return out }
  if (Array.isArray(el)) { for (const c of el) texts(c, out); return out }
  if (typeof el === 'object') texts(el.children || [], out)
  return out
}

const cls = (el) => String((el && el.props && el.props.className) || '')
const hasClass = (el, name) => cls(el).split(/\s+/).includes(name)
const depthOf = (el) => {
  const v = el && el.props ? el.props['data-depth'] : undefined
  return v === undefined || v === null || v === '' ? null : Number(v)
}

/** 组件节点（type 为函数，如 EmptyState）：其 className 要调用后才可见。 */
const componentNodes = (root) => collect(root).filter((el) => typeof el.type === 'function')
const byClass = (root, name) => collect(root).filter((el) => hasClass(el, name))
const allText = (root) => texts(root).join('|')

/** 模块分组行（层 1）：.pp-tree-group。 */
const groupRows = (root) => byClass(root, 'pp-tree-group')
/** 目录行：.pp-tree-node 且含 .pp-tree-caret 箭头（接口行没有箭头）。 */
function folderRows(root) {
  return byClass(root, 'pp-tree-node').filter((row) => {
    const kids = flatten(row.children || [])
    return kids.some((k) => k && typeof k === 'object' && hasClass(k, 'pp-tree-caret'))
  })
}
/** 接口行：.pp-tree-node 且含 .pp-method 徽标。 */
function endpointRows(root) {
  return byClass(root, 'pp-tree-node').filter((row) => {
    const kids = flatten(row.children || [])
    return kids.some((k) => k && typeof k === 'object' && hasClass(k, 'pp-method'))
  })
}
/** 目录行标题（名称 + 计数拼成的一段文本）。 */
const rowTitle = (row) => texts(row).join('')
const pad = (row) => String((row.props && row.props.style && row.props.style.paddingLeft) || '')

/* ---------------- 固定夹具 ---------------- */

/** 三层目录：一级 → 二级 → 三级，接口挂最深一层。 */
function deepProject() {
  return {
    id: 'proj_tree',
    name: '订单中心',
    folders: [
      { id: 'f1', name: '接口根目录', parentId: null, order: 0 },
      { id: 'f2', name: '二级', parentId: 'f1', order: 0 },
      { id: 'f3', name: '三级', parentId: 'f2', order: 0 },
    ],
    endpoints: [
      { id: 'e_deep', name: '深层接口', method: 'GET', folderId: 'f3', order: 0 },
    ],
  }
}

const call = (props) => FolderTreeRef(props)
let FolderTreeRef = null

export const tests = [
  {
    name: 'folder-tree: 只用既有 .pp-* 类名（三层树新增 pp-tree-node / pp-tree-caret）',
    fn() {
      const src = read(FILE.tree)
      assert(src !== '', 'FolderTree.jsx 不存在')
      const re = /className="([^"]*)"/g
      let m
      while ((m = re.exec(src))) {
        for (const name of m[1].split(/\s+/).filter(Boolean)) {
          assert(ALLOWED_CLASSES.has(name), 'FolderTree.jsx 使用了未定义的类名：' + name)
        }
      }
      for (const need of ['pp-tree', 'pp-tree-group', 'pp-tree-node', 'pp-tree-caret', 'pp-method', 'pp-ellipsis']) {
        assert(src.includes(need), 'FolderTree.jsx 缺类名 ' + need)
      }
      // 展开箭头必须是文本，不能引图标库
      assert(src.includes('▸') && src.includes('▾'), 'FolderTree.jsx 缺 ▸ / ▾ 展开箭头')
      assert(!/from\s+['"](?!react|\.)[^'"]+['"]/.test(src), 'FolderTree.jsx 引入了非白名单模块（禁止新依赖）')
    },
  },
  {
    name: 'folder-tree: 无颜色/字号字面量，缩进步长走 var(--sp-4)（16px）内联 layout',
    fn() {
      const src = read(FILE.tree)
      assert(!HARDCODED_COLOR.test(src), 'FolderTree.jsx 出现颜色字面量（应用 var(--*) token）')
      assert(!HARDCODED_FONT.test(src), 'FolderTree.jsx 出现字号字面量（应用 var(--fs-*) token）')
      assert(/paddingLeft/.test(src), 'FolderTree.jsx 缩进应使用内联 paddingLeft')
      assert(/var\(--sp-4\)/.test(src), 'FolderTree.jsx 缩进步长应为 var(--sp-4)（live-measure §7 缩进 16px）')
      for (const re of BANNED_APIS) assert(!re.test(src), 'FolderTree.jsx 使用了禁用 API（alert/confirm/prompt）')
    },
  },
  {
    name: 'folder-tree: 三层结构 data-depth 从 1 开始（模块 1 → 根目录 2 → 子目录 3/4 → 接口 5）',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      assert(typeof FolderTree === 'function', 'FolderTree.jsx 未导出 FolderTree')
      const root = FolderTree({ project: deepProject(), activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })

      const groups = groupRows(root)
      assert(groups.length === 1, '第 1 层模块分组行应恰好 1 个，实际 ' + groups.length)
      assert(depthOf(groups[0]) === 1, '模块分组行 data-depth 应为 1，实际 ' + depthOf(groups[0]))
      assert(allText(groups[0]).includes('订单中心'), '模块分组行应是项目名，实际 ' + allText(groups[0]))

      const folders = folderRows(root)
      assert(folders.length === 3, '目录行应为 3 个，实际 ' + folders.length)
      const folderDepths = folders.map(depthOf)
      assert(folderDepths.join(',') === '2,3,4', '根目录起 data-depth 应为 2,3,4，实际 ' + folderDepths.join(','))

      const eps = endpointRows(root)
      assert(eps.length === 1, '接口行应为 1 个，实际 ' + eps.length)
      assert(depthOf(eps[0]) === 5, '挂在第 3 级目录下的接口 data-depth 应为 5，实际 ' + depthOf(eps[0]))

      // 树里所有带 data-depth 的节点，最小层级必须是 1（不允许 0 或负层）
      const allDepths = byClass(root, 'pp-tree-node').concat(groups).map(depthOf)
      assert(allDepths.every((d) => Number.isFinite(d) && d >= 1), 'data-depth 必须从 1 起：' + allDepths.join(','))
      assert(Math.min.apply(null, allDepths) === 1, 'data-depth 最小值应为 1')
    },
  },
  {
    name: 'folder-tree: 每层缩进 16px（depth-1 步），层 1 不缩进',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const root = FolderTree({ project: deepProject(), activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      assert(pad(groupRows(root)[0]) === '', '第 1 层模块行不应缩进，实际 ' + pad(groupRows(root)[0]))
      const folders = folderRows(root)
      assert(pad(folders[0]) === 'calc(var(--sp-4) * 1)', '第 2 层目录缩进 1 步，实际 ' + pad(folders[0]))
      assert(pad(folders[1]) === 'calc(var(--sp-4) * 2)', '第 3 层目录缩进 2 步，实际 ' + pad(folders[1]))
      assert(pad(folders[2]) === 'calc(var(--sp-4) * 3)', '第 4 层目录缩进 3 步，实际 ' + pad(folders[2]))
      const ep = endpointRows(root)[0]
      assert(pad(ep) === 'calc(var(--sp-4) * 4)', '接口行比父目录再深一步（4 步），实际 ' + pad(ep))
    },
  },
  {
    name: 'folder-tree: 计数拼进标题文本「名称(数字)」，不再有独立计数元素',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const root = FolderTree({ project: deepProject(), activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      // 标题 = 箭头 + 名称 + 计数（箭头在 .pp-tree-caret 里，同一段文本内）
      const titles = folderRows(root).map(rowTitle)
      // 一级/二级自身无接口 → (0)；三级挂 1 个 → (1)
      assert(titles.join(',') === '▾接口根目录(0),▾二级(0),▾三级(1)', '目录标题应内联计数，实际 ' + titles.join(','))
      assert(byClass(root, 'pp-tree-row-count').length === 0, '不应再有独立的 .pp-tree-row-count 元素（live-measure §7）')
      const src = read(FILE.tree)
      assert(!/className="[^"]*pp-tree-row-count/.test(src), 'FolderTree.jsx 仍在渲染 pp-tree-row-count 元素')
    },
  },
  {
    name: 'folder-tree: 目录行有 .pp-tree-caret 箭头，接口行只有 method 徽标 + 名称',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const root = FolderTree({ project: deepProject(), activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      const folder = folderRows(root)[0]
      const caret = flatten(folder.children || []).find((k) => k && typeof k === 'object' && hasClass(k, 'pp-tree-caret'))
      assert(caret, '目录行缺 .pp-tree-caret 箭头')
      assert(caret.children[0] === '▾', '展开态箭头应为 ▾，实际 ' + caret.children[0])
      assert(rowTitle(folder).indexOf('▾') === 0, '箭头必须在标题文本最左（紧贴名称左侧）')

      const ep = endpointRows(root)[0]
      const kids = flatten(ep.children || []).filter((k) => k && typeof k === 'object')
      assert(!kids.some((k) => hasClass(k, 'pp-tree-caret')), '接口行不应有 .pp-tree-caret')
      assert(kids.length === 2, '接口行应只有方法徽标 + 名称两格，实际 ' + kids.length)
      assert(hasClass(kids[0], 'pp-method'), '接口行首格应是 .pp-method 徽标')
      assert(ep.props['data-method'] === undefined && kids[0].props['data-method'] === 'GET', '方法徽标应带 data-method=GET')
    },
  },
  {
    name: 'folder-tree: order 升序生效（目录与接口各自排序）',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const project = {
        name: '排序',
        folders: [
          { id: 'fb', name: '目录B', parentId: null, order: 2 },
          { id: 'fa', name: '目录A', parentId: null, order: 0 },
          { id: 'fc', name: '目录C', parentId: null, order: 1 },
        ],
        endpoints: [
          { id: 'e3', name: '接口C', method: 'PUT', folderId: 'fa', order: 2 },
          { id: 'e1', name: '接口A', method: 'GET', folderId: 'fa', order: 0 },
          { id: 'e2', name: '接口B', method: 'POST', folderId: 'fa', order: 1 },
        ],
      }
      const root = FolderTree({ project, activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      const folderNames = folderRows(root).map(rowTitle)
      const order = folderNames.map((t) => ['目录A', '目录B', '目录C'].find((n) => t.includes(n)))
      assert(order.join(',') === '目录A,目录C,目录B', '目录未按 order 升序：' + order.join(','))
      const epNames = endpointRows(root).map(rowTitle)
      const epOrder = epNames.map((t) => ['接口A', '接口B', '接口C'].find((n) => t.includes(n)))
      assert(epOrder.join(',') === '接口A,接口B,接口C', '接口未按 order 升序：' + epOrder.join(','))
    },
  },
  {
    name: 'folder-tree: 折叠后子节点数减少、箭头翻 ▸；再展开恢复',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const project = deepProject()
      const expanded = FolderTree({ project, activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      const expandedRows = byClass(expanded, 'pp-tree-node').length
      assert(expandedRows === 4, '展开态树行应为 4（3 目录 + 1 接口），实际 ' + expandedRows)
      assert(allText(expanded).includes('深层接口'), '展开态应渲染深层接口')

      const folded = FolderTree({ project, activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: { f1: true } })
      const foldedRows = byClass(folded, 'pp-tree-node').length
      assert(foldedRows === 1, '折叠根目录后只剩 1 行，实际 ' + foldedRows)
      assert(foldedRows < expandedRows, '折叠后子节点数必须减少')
      assert(!allText(folded).includes('二级'), '折叠一级后不应渲染二级目录')
      assert(!allText(folded).includes('深层接口'), '折叠一级后不应渲染深层接口')
      const caret = flatten(folderRows(folded)[0].children).find((k) => k && typeof k === 'object' && hasClass(k, 'pp-tree-caret'))
      assert(caret.children[0] === '▸', '折叠态箭头应为 ▸，实际 ' + caret.children[0])

      // 中间层折叠：只隐藏其子树，根目录仍在
      const mid = FolderTree({ project, activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: { f2: true } })
      assert(byClass(mid, 'pp-tree-node').length === 2, '折叠二级后应剩根目录 + 二级共 2 行，实际 ' + byClass(mid, 'pp-tree-node').length)
    },
  },
  {
    name: 'folder-tree: 未归类分组仅在存在游离接口时渲染（含悬挂 folderId），深度接在第 2 层',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const withLoose = deepProject()
      withLoose.endpoints.push({ id: 'e_free', name: '游离接口', method: 'DELETE', folderId: null, order: 0 })
      withLoose.endpoints.push({ id: 'e_orphan', name: '悬挂接口', method: 'PATCH', folderId: 'fld_gone', order: 1 })
      const root = FolderTree({ project: withLoose, activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      const groups = groupRows(root).map(allText)
      assert(groups.includes('未归类'), '缺「未归类」分组：' + groups.join(','))
      const looseGroup = groupRows(root).filter((g) => allText(g).includes('未归类'))[0]
      assert(depthOf(looseGroup) === 2, '「未归类」分组行 data-depth 应为 2，实际 ' + depthOf(looseGroup))
      const looseText = allText(root)
      assert(looseText.includes('游离接口'), '未归类分组缺 folderId=null 的接口')
      assert(looseText.includes('悬挂接口'), '未归类分组应收容悬挂 folderId 的接口')
      const looseEps = endpointRows(root).filter((r) => rowTitle(r).includes('游离接口'))
      assert(depthOf(looseEps[0]) === 3, '未归类下的接口 data-depth 应为 3，实际 ' + depthOf(looseEps[0]))

      const clean = FolderTree({ project: deepProject(), activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      assert(!groupRows(clean).map(allText).includes('未归类'), '无游离接口时不应渲染「未归类」分组')
    },
  },
  {
    name: 'folder-tree: 选中态 data-active 只落在目标接口行，onPick 回调收到 id',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const picked = []
      const project = deepProject()
      project.endpoints.push({ id: 'e_other', name: '另一个接口', method: 'POST', folderId: 'f1', order: 1 })
      const root = FolderTree({
        project,
        activeEndpointId: 'e_deep',
        onPick: (id) => picked.push(id),
        onToggle() {},
        collapsed: {},
      })
      const active = endpointRows(root).filter((row) => row.props['data-active'] === true)
      assert(active.length === 1, '选中行应恰好 1 个，实际 ' + active.length)
      assert(rowTitle(active[0]).includes('深层接口'), '选中的不是目标接口')
      const inactive = endpointRows(root).filter((row) => row.props['data-active'] === false)
      assert(inactive.length === 1, '未选中行应显式 data-active=false，实际 ' + inactive.length)

      active[0].props.onClick()
      assert(picked.length === 1 && picked[0] === 'e_deep', 'onPick 未收到被点接口 id：' + JSON.stringify(picked))

      // readOnly 下点击不触发 onPick
      const ro = FolderTree({ project, activeEndpointId: '', onPick: (id) => picked.push(id), onToggle() {}, collapsed: {}, readOnly: true })
      endpointRows(ro)[0].props.onClick()
      assert(picked.length === 1, 'readOnly 下不应触发 onPick')
    },
  },
  {
    name: 'folder-tree: 空项目渲染空态（模块行仍在）；onToggle 收到目录 id',
    async fn() {
      const { FolderTree } = await loadModule(FILE.tree)
      const empty = FolderTree({ project: { name: '空项目', folders: [], endpoints: [] }, activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      const emptyNodes = componentNodes(empty)
      assert(emptyNodes.length === 1, '空项目应渲染 1 个空态组件，实际 ' + emptyNodes.length)
      assert(String(emptyNodes[0].props.text).includes('暂无目录与接口'), '空态文案缺失：' + JSON.stringify(emptyNodes[0].props))
      const emptyDom = emptyNodes[0].type(emptyNodes[0].props)
      assert(emptyDom.props.className === 'pp-empty', '空态根类不是 .pp-empty')
      assert(folderRows(empty).length === 0, '空项目不应有目录行')
      assert(groupRows(empty).length === 1 && depthOf(groupRows(empty)[0]) === 1, '空项目仍应保留第 1 层模块行')

      const toggled = []
      const root = FolderTree({ project: deepProject(), activeEndpointId: '', onPick() {}, onToggle: (id) => toggled.push(id), collapsed: {} })
      folderRows(root)[0].props.onClick()
      assert(toggled.length === 1 && toggled[0] === 'f1', 'onToggle 未收到目录 id：' + JSON.stringify(toggled))

      // project 为 null 时也不能炸（页面首帧 project 尚未加载）
      const nullTree = FolderTree({ project: null, activeEndpointId: '', onPick() {}, onToggle() {}, collapsed: {} })
      assert(componentNodes(nullTree).length === 1, 'project=null 应退化为空态')
      assert(allText(nullTree).includes('默认模块'), 'project=null 时模块行应回落到「默认模块」')
    },
  },
]

/* ---------------- mini runner（node 直跑本文件时生效） ---------------- */

const isMain = (() => {
  try {
    const argv1 = process.argv[1]
    return Boolean(argv1) && resolve(argv1) === fileURLToPath(import.meta.url)
  } catch {
    return false
  }
})()

if (isMain) {
  let passed = 0
  let failed = 0
  for (const t of tests) {
    try {
      await t.fn()
      passed += 1
      console.log('PASS ' + t.name)
    } catch (err) {
      failed += 1
      console.log('FAIL ' + t.name)
      console.log('     ' + (err && err.message ? err.message : err))
    }
  }
  console.log('\ntree.test：通过 ' + passed + '，失败 ' + failed + '，共 ' + (passed + failed))
  process.exit(failed === 0 ? 0 : 1)
}
