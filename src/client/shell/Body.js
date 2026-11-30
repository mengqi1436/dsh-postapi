/**
 * PostAPI 页签 body（sidebar.right.pane.tab 席位）：Apifox 同构工作台骨架。
 *
 * 规范：docs/apifox-visual-parity-spec.md（全部数值取自 Apifox 2.8.55 的 CSS 原文）
 *   结构 = 80px 图标轨 + 主体列（40px 顶栏 + 主区：44px 页签条 + 页面）。
 *   历史：v1 是 240px 左树 + 主区 + 240px 右栏三段式，窄容器里必然拥挤；
 *   v2 换成 64px 图标轨 + 浮层二级菜单，解决了宽度但图标认不出功能、二级要多点一次；
 *   v3 照 Apifox 用 240px 常驻文字菜单，与图标轨并排后两列 270 把主区压到 1090；
 *   v5（当前，live-measure §10）：常驻侧栏整列删除，Apifox 实测只有「图标轨 80 +
 *   页面左面板 270 + 主区」一列 270，12 条路由改为 rail 项点击后弹出的二级浮层菜单。
 *
 * 路由形态：#/overview、#/doc/:endpointId、#/debug、#/flow、#/settings…（契约 §3）。
 * 颜色 / 字号 / 尺寸一律引用 design-tokens.css 的 var(--*) token，内联 style 只写 layout。
 */
import { createElement, useEffect, useMemo, useRef, useState } from 'react'
import { zh } from './locales.js'
import { pageRegistry } from './registry.js'
import { NEW_MENU, actionHash } from './menu.js'

/** 主题与环境的本地设置键（与 pages/theme.js 共用同一套键，切页不丢）。 */
const THEME_KEY = 'postapi.settings.theme'
const ENV_KEY = 'postapi.settings.env'

/** 12 条路由（顺序 = 契约 §3 页面清单）。 */
/**
 * 12 条路由。每条自带 icon：此前侧栏所有条目复用「所属分组」的图标，
 * 导致文档 / 调试 / Mock 三个图标一模一样、数据模型 / 环境也一样，等于没有图标。
 */
export const ROUTES = [
  { name: 'overview', hash: '#/overview', labelKey: 'nav.overview', icon: 'grid' },
  { name: 'doc', hash: '#/doc', labelKey: 'nav.doc', icon: 'book' },
  { name: 'debug', hash: '#/debug', labelKey: 'nav.debug', icon: 'send' },
  { name: 'mock', hash: '#/mock', labelKey: 'nav.mock', icon: 'cube' },
  { name: 'schema', hash: '#/schema', labelKey: 'nav.schema', icon: 'db' },
  { name: 'env', hash: '#/env', labelKey: 'nav.env', icon: 'sliders' },
  { name: 'history', hash: '#/history', labelKey: 'nav.history', icon: 'clock' },
  { name: 'test', hash: '#/test', labelKey: 'nav.test', icon: 'check' },
  { name: 'import', hash: '#/import', labelKey: 'nav.import', icon: 'swap' },
  { name: 'flow', hash: '#/flow', labelKey: 'nav.flow', icon: 'flow' },
  { name: 'search', hash: '#/search', labelKey: 'nav.search', icon: 'search' },
  { name: 'settings', hash: '#/settings', labelKey: 'nav.settings', icon: 'gear' },
]

/**
 * 带参数的路由（hash 形态 #/name/:arg）。
 *
 * debug 也带参数：#/debug/:endpointId 直接打开某条接口的调试台（doc 页「运行」页签、
 * history 回放、overview 最近接口都走这个形态）。此前只有 doc/schema，
 * 导致 #/debug/xxx 的 arg 恒为空，只能靠 localStorage 传目标。
 */
export const PARAM_ROUTES = ['doc', 'schema', 'debug']

/**
 * 五个导航分组（v2）：每条路由只出现在一个分组里，一级只显示分组图标。
 * glyph 用等宽符号而非 emoji：emoji 在不同系统字号/基线上抖动，会破坏轨的对齐。
 */
export const NAV_GROUPS = [
  { id: 'project', labelKey: 'group.project', icon: 'grid', routes: ['overview'] },
  { id: 'api', labelKey: 'group.api', icon: 'layers', routes: ['doc', 'debug', 'mock'] },
  { id: 'data', labelKey: 'group.data', icon: 'db', routes: ['schema', 'env'] },
  { id: 'quality', labelKey: 'group.quality', icon: 'check', routes: ['test', 'history', 'flow'] },
  { id: 'tools', labelKey: 'group.tools', icon: 'sliders', routes: ['import', 'search', 'settings'] },
]

/**
 * 图标路径表（24×24 视图，stroke 风格）。
 * 用 SVG 而非符号字符：符号在 Windows/不同字体下基线与粗细不一致，轨会看起来歪。
 */
const ICON_PATHS = {
  grid: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h6v6h-6z'],
  layers: ['M4 7h16', 'M4 12h16', 'M4 17h10'],
  db: ['M5 6c0-1.1 3.1-2 7-2s7 .9 7 2-3.1 2-7 2-7-.9-7-2z', 'M5 6v12c0 1.1 3.1 2 7 2s7-.9 7-2V6', 'M5 12c0 1.1 3.1 2 7 2s7-.9 7-2'],
  check: ['M4 12l5 5L20 6'],
  sliders: ['M4 7h10', 'M18 7h2', 'M4 17h4', 'M12 17h8', 'M14 4v6', 'M8 14v6'],
  sun: ['M12 4v2', 'M12 18v2', 'M4 12h2', 'M18 12h2', 'M6.3 6.3l1.4 1.4', 'M16.3 16.3l1.4 1.4', 'M6.3 17.7l1.4-1.4', 'M16.3 7.7l1.4-1.4'],
  moon: ['M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z'],
  gear: ['M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.3 1a7 7 0 0 0-1.7-1L14.5 3h-4l-.4 2.6a7 7 0 0 0-1.7 1l-2.3-1-2 3.4 2 1.5a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7 7 0 0 0 1.7-1l2.3 1 2-3.4-2-1.5c.1-.3.1-.7.1-1z'],
  help: ['M12 18h.01', 'M9.1 9a3 3 0 1 1 4.2 2.7c-.8.5-1.3 1.1-1.3 2.3', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'],
  plus: ['M12 5v14', 'M5 12h14'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  book: ['M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z', 'M8 3v18'],
  send: ['M21 3L10 14', 'M21 3l-7 18-4-7-7-4z'],
  cube: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M12 12l8-4.5', 'M12 12v9', 'M12 12L4 7.5'],
  clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 7v5l3 2'],
  swap: ['M4 8h13l-3-3', 'M20 16H7l3 3'],
  flow: ['M5 6h5', 'M14 6h5', 'M7.5 6v12', 'M16.5 6v12', 'M5 18h5', 'M14 18h5'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M20 20l-4.2-4.2'],
}

/**
 * 渲染一个 SVG 图标。
 * @param name - ICON_PATHS 的键。
 * @param size - 边长（默认 --rail-icon 的 20px）。
 */
export function Icon({ name, size = 20 }) {
  const paths = ICON_PATHS[name] || ICON_PATHS.grid
  return createElement('svg', {
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    style: { display: 'block' },
  }, paths.map((d, i) => createElement('path', { key: i, d })))
}

/**
 * 三级菜单树（Apifox「+」同构）。
 *
 * 结构：一个面板里渲染当前层的全部项；有 children 的项点击后把该层 id 记进
 * openPath，下一层面板以绝对定位浮出到父项左侧（.pp-menu .pp-menu 的 CSS 规则）。
 * 层级由 openPath 的长度决定，因此天然支持 1~3 级，不需要为每级写一份 JSX。
 *
 * @param items     当前层节点数组（NEW_MENU 的某一段）
 * @param openPath  从根到当前展开项的 id 数组
 * @param onOpen    展开某个子层（传入该层 id 数组）
 * @param onPick    选中叶子（node, hash）
 * @param depth     当前层深度（1 起），仅用于 aria 与测试断言
 */
function MenuTree({ items, openPath, onOpen, onPick, depth = 1, pos }) {
  // openId 取「本层应展开的项」：openPath 是从根到最深展开项的完整 id 链，
  // 本层对应第 depth 个元素。子层复用同一份 openPath（不截断），否则子层看不到自己要展开谁。
  const openId = openPath.length >= depth ? openPath[depth - 1] : null
  const openNode = openId ? items.find((n) => n && n.id === openId) : null
  // fixed 定位：坐标由上层算好传进来（顶层贴按钮，子层贴触发项）
  const style = pos ? { top: pos.top + 'px', left: pos.left + 'px' } : undefined
  // 触发项元素引用：子面板坐标需要它的 getBoundingClientRect
  const itemRef = useRef(null)
  const childPos = useMemo(() => {
    const el = itemRef.current
    if (!el || typeof el.getBoundingClientRect !== 'function') return undefined
    const r = el.getBoundingClientRect()
    const w = 200 // 与 --menu-w 一致
    const gap = 4
    // 默认向左开；左侧放不下就向右翻（Apifox 同样按边界翻转）
    const left = r.left - w - gap >= gap ? r.left - w - gap : r.right + gap
    // 垂直对齐到触发项上沿，并夹到视口内（面板高按最多 12 项估）
    const maxTop = (typeof window !== 'undefined' ? window.innerHeight : 800) - 12 * 32 - 16
    const top = Math.max(8, Math.min(r.top - 4, maxTop))
    return { top, left }
  }, [openId])
  return (
    <div className="pp-menu" role="menu" data-depth={depth} style={style}>
      {items.map((node) => {
        if (!node || node.separator) return <div key={node && node.id ? node.id : 'sep'} className="pp-menu-sep" role="separator" />
        const hasKids = Array.isArray(node.children) && node.children.length > 0
        const isOpen = Boolean(openNode) && openNode.id === node.id
        if (hasKids) {
          return (
            <div key={node.id} className="pp-menu-anchor" data-index={items.indexOf(node)}>
              <button type="button" className="pp-menu-item" role="menuitem"
                data-open={isOpen ? 'true' : 'false'}
                aria-haspopup="menu" aria-expanded={isOpen ? 'true' : 'false'}
                ref={(el) => { if (el && isOpen) itemRef.current = el }}
                onClick={(event) => {
                  event.stopPropagation()
                  itemRef.current = event.currentTarget
                  onOpen(openPath.slice(0, depth - 1).concat([node.id]))
                }}>
                <span className="pp-menu-label">{zh[node.labelKey]}</span>
                <span className="pp-menu-arrow" aria-hidden="true">›</span>
              </button>
              {isOpen ? (
                <MenuTree items={node.children}
                  openPath={openPath}
                  onOpen={onOpen} onPick={onPick} depth={depth + 1}
                  pos={childPos} />
              ) : null}
            </div>
          )
        }
        const hash = actionHash(node.action)
        return (
          <a key={node.id} className="pp-menu-item" role="menuitem"
            href={hash || '#'}
            onClick={(event) => { event.preventDefault(); onPick(node, hash) }}>
            <span className="pp-menu-label">{zh[node.labelKey]}</span>
          </a>
        )
      })}
    </div>
  )
}

/** 解析 hash 为 { name, arg, query }；未知路由回落 overview。 */
export function parseHash(raw) {
  const source = raw === undefined ? (typeof location !== 'undefined' ? location.hash : '') : raw
  const clean = String(source || '#/overview').replace(/^#\/?/, '')
  const qAt = clean.indexOf('?')
  const pathPart = qAt >= 0 ? clean.slice(0, qAt) : clean
  const query = qAt >= 0 ? clean.slice(qAt + 1) : ''
  const [first, ...rest] = pathPart.split('/')
  if (PARAM_ROUTES.indexOf(first) >= 0) {
    return { name: first, arg: rest.length ? decodeURIComponent(rest.join('/')) : '', query }
  }
  if (ROUTES.some((r) => r.name === first)) return { name: first, arg: '', query }
  return { name: 'overview', arg: '', query }
}

/** 路由跳转目标：参数路由带上当前 arg（#/doc/:id），其余取静态 hash。 */
export function routeHref(item, route) {
  if (PARAM_ROUTES.indexOf(item.name) >= 0 && route && route.arg) {
    return item.hash + '/' + encodeURIComponent(route.arg)
  }
  return item.hash
}

/** 搜索跳转 hash：#/search?q=<keyword>（空关键字返回 #/search）。 */
export function searchHash(keyword) {
  const q = String(keyword === undefined || keyword === null ? '' : keyword).trim()
  return q === '' ? '#/search' : '#/search?q=' + encodeURIComponent(q)
}

/** 当前路由属于哪个分组（未知路由归第一组）。 */
export function groupOfRoute(name) {
  const hit = NAV_GROUPS.find((g) => g.routes.indexOf(name) >= 0)
  return hit || NAV_GROUPS[0]
}

/** 分组内的路由对象列表（保持 ROUTES 顺序）。 */
export function routesOfGroup(group) {
  if (!group || !Array.isArray(group.routes)) return []
  return group.routes.map((name) => ROUTES.find((r) => r.name === name)).filter(Boolean)
}

/** 读本地设置（隐私模式下回落默认值，不抛错）。 */
export function readSetting(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback
    const value = localStorage.getItem(key)
    return value === null || value === undefined || value === '' ? fallback : value
  } catch {
    return fallback
  }
}

/** 写本地设置（隐私模式下静默忽略）。 */
export function writeSetting(key, value) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value)
  } catch { /* 忽略隐私模式 */ }
}

/** 主题取反：light <-> dark。 */
export function nextTheme(theme) {
  return theme === 'dark' ? 'light' : 'dark'
}

/**
 * 主题同步：把 data-theme 写到所有 .pp-scope 根（骨架自身 + 已挂载页面根）。
 * 页面根自带 data-theme（applyTheme 只在挂载时写一次），顶栏切主题后需一并刷新。
 */
export function syncTheme(theme) {
  if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return
  const nodes = document.querySelectorAll('.pp-scope')
  for (const el of nodes) {
    if (el && typeof el.setAttribute === 'function') el.setAttribute('data-theme', theme)
  }
}

/** hashchange 订阅式路由 hook。 */
function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash())
  useEffect(() => {
    const onChange = () => setRoute(parseHash())
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('hashchange', onChange)
      return () => window.removeEventListener('hashchange', onChange)
    }
    return undefined
  }, [])
  return route
}

/** 页面未注册时的占位。 */
function Placeholder({ route }) {
  const title = zh['placeholder.title'] + ': ' + route.name + (route.arg ? '/' + route.arg : '')
  return (
    <div className="pp-page">
      <div className="pp-empty">
        <div className="pp-card-title">{title}</div>
        <div>{zh['placeholder.body']}</div>
        <div className="pp-meta">{zh['placeholder.hint']}</div>
      </div>
    </div>
  )
}

/**
 * 页面说明行已删除。
 *
 * 原来顶栏「总览」→ 页签条「总览」→ 说明行「项目总览：项目卡片…」→ 页面内
 * 「项目总览」四层标题叠在一起，是当前最明显的视觉噪音。Apifox 只有两层：
 * 页签条（当前打开的工作项）+ 页头标题（18px/700，带动作区）。
 * 说明文案保留在帮助卡片里（侧栏底部「当前页面」），不再常驻占一行高度。
 */
const PAGE_DESC = (name) => zh['aside.page.' + name] || zh['aside.noContext']

/**
 * 页签 body 组件。props 来自 slots runtime：useTabInfo + 注入的 locale t（若有）。
 * v2 骨架：顶栏（面包屑 + 搜索 + 动作）+ 图标轨（分组）+ 主区（页头 + 页面）。
 */
export function PostApiBody({ useTabInfo }) {
  const route = useHashRoute()
  const [theme, setTheme] = useState(() => readSetting(THEME_KEY, 'light'))
  const [env, setEnv] = useState(() => readSetting(ENV_KEY, ''))
  const [keyword, setKeyword] = useState('')
  // 帮助卡片（原右上下文栏的内容，收进侧栏底部一项）
  const [helpOpen, setHelpOpen] = useState(false)
  // 新建三级菜单：menuOpen 控制一级面板，menuPath 是从根到当前展开层的 id 链
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPath, setMenuPath] = useState([])
  // fixed 定位的顶层面板坐标（贴按钮下方）；子层坐标由 MenuTree 自己算
  const [menuPos, setMenuPos] = useState(null)
  const menuBtnRef = useRef(null)
  // 点外关闭判定根：挂在 pp-scope 根 div（ref={shellRef}），onDown 用 contains 判内外（origin/master）。
  const shellRef = useRef(null)
  // rail 项元素引用：浮层坐标由该项的 getBoundingClientRect 算出
  const railRefs = useRef({})
  // 当前展开的 rail 分组 id（空串 = 收起）：12 条路由改为该浮层里的二级菜单
  const [railMenu, setRailMenu] = useState('')
  // 浮层 fixed 坐标（贴 rail 项右侧，与三级菜单同一套定位方式）
  const [railMenuPos, setRailMenuPos] = useState(null)
  // 页面组件每次渲染查注册表：页面可能在 body 已挂载后才自注册。
  const Page = pageRegistry.get(route.name)
  const active = ROUTES.find((r) => r.name === route.name) || ROUTES[0]
  const activeGroup = groupOfRoute(route.name)
  const api = typeof window !== 'undefined' ? window.__postapiApi : undefined

  // Esc 关闭帮助卡片；点卡片外关闭。
  useEffect(() => {
    const onKey = (event) => {
      if (!event) return
      if (event.key === 'Escape') {
        // Esc 逐级收起：先关最深一层，路径空了再关面板；rail 浮层与帮助卡一并收起
        if (menuPath.length > 0) setMenuPath(menuPath.slice(0, -1))
        else setMenuOpen(false)
        setHelpOpen(false)
        setRailMenu('')
      }
    }
    const onDown = (event) => {
      const target = event && event.target
      if (!target || !shellRef.current) return
      if (typeof shellRef.current.contains === 'function' && shellRef.current.contains(target)) {
        // 点在图标轨 / 侧栏 / 帮助卡 / 菜单内部：交给各自的 onClick 处理。
        // shellRef 挂在 pp-scope 根（含顶栏）：挂 .pp-shell 时顶栏的菜单项会被
        // 误判为「外部点击」，一级菜单点开二级前整个面板先被关掉（二级永远打不开）。
        // v5（本地）结构无 .pp-sider：图标轨 .pp-rail 与浮层锚点一并放行（closest 永不命中 .pp-sider，保留无害）。
        if (target.closest && (target.closest('.pp-rail') || target.closest('.pp-sider')
          || target.closest('.pp-help-card') || target.closest('.pp-menu-anchor'))) return
      }
      setHelpOpen(false)
      setMenuOpen(false)
      setMenuPath([])
      setRailMenu('')
    }
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('keydown', onKey)
      window.addEventListener('mousedown', onDown)
      return () => {
        window.removeEventListener('keydown', onKey)
        window.removeEventListener('mousedown', onDown)
      }
    }
    return undefined
    // menuPath 进依赖：Esc 需要读到当前展开层级（空路径时改为收起整个面板）
  }, [menuPath])

  // 路由变化时收起帮助卡片（跳转后说明卡不该留在屏幕上）。
  useEffect(() => { setHelpOpen(false) }, [route.name, route.arg])

  // 路由变化时收起 rail 浮层（跳转后浮层不该留在屏幕上）。
  useEffect(() => { setRailMenu('') }, [route.name, route.arg])

  const toggleTheme = () => {
    const next = nextTheme(theme)
    writeSetting(THEME_KEY, next)
    syncTheme(next)
    setTheme(next)
  }
  const pickEnv = (event) => {
    const value = event && event.target ? event.target.value : ''
    writeSetting(ENV_KEY, value)
    setEnv(value)
  }
  const goto = (hash) => {
    if (typeof location !== 'undefined') location.hash = hash
  }
  const onSearchKey = (event) => {
    if (!event || event.key !== 'Enter') return
    const q = String(keyword === undefined || keyword === null ? '' : keyword).trim()
    if (q === '') return
    goto(searchHash(q))
  }
  const toggleHelp = () => setHelpOpen((prev) => !prev)
  /**
   * 图标轨点击：在该项右侧弹出该分组的全部路由（Apifox「rail 一级项 → 该功能下的资源树」
   * 两层结构，live-measure §10）。再点同一项 = 收起，切到别的项 = 换浮层内容。
   */
  const toggleRailMenu = (group, el) => {
    const same = railMenu === group.id
    const node = el || railRefs.current[group.id]
    if (!same && node && typeof node.getBoundingClientRect === 'function') {
      const r = node.getBoundingClientRect()
      const limit = (typeof window !== 'undefined' ? window.innerHeight : 800) - 16
      setRailMenuPos({ top: Math.round(Math.max(8, Math.min(r.top, limit - 12 * 32))), left: Math.round(r.right + 4) })
    }
    setRailMenu(same ? '' : group.id)
  }
  /** 该分组的浮层节点：路由折成 MenuTree 的叶子（action.kind=route）。 */
  const railMenuItems = (group) => routesOfGroup(group).map((item) => ({
    id: item.name,
    labelKey: item.labelKey,
    action: { kind: 'route', hash: routeHref(item, route) },
  }))
  /** 浮层叶子选中：收起浮层并跳转。 */
  const pickRailRoute = (node, hash) => {
    setRailMenu('')
    if (hash) goto(hash)
  }
  /** 打开 / 收起新建三级菜单（顶栏「新建」按钮，面板贴按钮下方右缘对齐）。 */
  const openNewMenu = (ref) => {
    if (!menuOpen && ref && ref.current && typeof ref.current.getBoundingClientRect === 'function') {
      const r = ref.current.getBoundingClientRect()
      const w = 200 // 与 --menu-w 一致
      setMenuPos({ top: Math.round(r.bottom + 4), left: Math.round(Math.max(8, r.right - w)) })
    }
    setMenuOpen(!menuOpen)
    setMenuPath([])
  }
  /** 叶子选中：关面板并跳转。 */
  const pickMenuItem = (node, hash) => {
    setMenuOpen(false)
    setMenuPath([])
    if (hash) goto(hash)
  }

  return (
    <div className="pp-scope pp-workbench-v2" data-theme={theme} data-route={route.name} ref={shellRef}>
      {/* 外层 80px 图标轨（Apifox .container-u0LQY9，live-measure §6 §8#13）：贯穿全高，
          是 .pp-workbench-v2 的第一列；顶栏与 shell 在第二列，顶栏因此天然从 x=80 开始
          （§8#14），不需要任何 margin 补偿。项内顺序 Icon 在上、文字在下（CSS flex column）。 */}
      <div className="pp-rail">
        <div className="pp-rail-col">
          <div className="pp-rail-logo"><Icon name="layers" size={20} /></div>
          {NAV_GROUPS.map((group) => (
            <span key={group.id} className="pp-menu-anchor">
              <button className="pp-rail-item" type="button"
                ref={(el) => { if (el) railRefs.current[group.id] = el }}
                data-active={activeGroup.id === group.id ? 'true' : 'false'}
                aria-haspopup="menu"
                aria-expanded={railMenu === group.id ? 'true' : 'false'}
                title={zh[group.labelKey]}
                onClick={(event) => {
                  event.stopPropagation()
                  toggleRailMenu(group, event.currentTarget)
                }}>
                <Icon name={group.icon} size={20} />
                <span className="pp-rail-label">{zh[group.labelKey]}</span>
              </button>
              {railMenu === group.id ? (
                <MenuTree items={railMenuItems(group)} openPath={[]} pos={railMenuPos}
                  onOpen={() => {}} onPick={pickRailRoute} />
              ) : null}
            </span>
          ))}
          <div className="pp-rail-divider" />
          <div className="pp-rail-foot">
            <a className="pp-rail-foot-item" href="#/settings" aria-label={zh['nav.settings']}>
              <Icon name="gear" size={18} />
              <span className="pp-rail-label">{zh['nav.settings']}</span>
            </a>
            <button className="pp-rail-foot-item" type="button" onClick={toggleTheme}
              aria-label={theme === 'dark' ? zh['topbar.themeLight'] : zh['topbar.themeDark']}>
              <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={18} />
              <span className="pp-rail-label">{zh['topbar.theme']}</span>
            </button>
          </div>
        </div>
      </div>
      {/* 主体列：顶栏（--topbar-h）+ shell（--sider-w 侧栏 + 主区） */}
      <div className="pp-workbench-main">
      {/* 顶栏：Apifox 是「产品标识 + 面包屑（分组/当前页）+ 搜索 + 动作」。
          原来这里还单独显示当前页名，与页签条、页面页头三重重复，已去掉。 */}
      <header className="pp-topbar">
        <span className="pp-topbar-brand">
          <Icon name="layers" size={16} />
          <span>{zh['type.label']}</span>
        </span>
        <span className="pp-crumb">
          {zh[activeGroup.labelKey]}
          <span className="pp-crumb-sep">/</span>
          {zh[active.labelKey]}
        </span>
        <span className="pp-topbar-spacer" />
        <input
          className="pp-input pp-input-sm pp-topbar-search"
          type="search"
          value={keyword}
          placeholder={zh['topbar.searchPlaceholder']}
          aria-label={zh['topbar.search']}
          onChange={(event) => setKeyword(event.target.value)}
          onKeyDown={onSearchKey}
        />
        {/* 新建：三级下拉菜单（Apifox 左侧「+」同构），面板贴按钮下方右缘对齐。 */}
        <span className="pp-menu-anchor">
          <button className="pp-btn pp-btn-sm pp-btn-primary" type="button"
            ref={menuBtnRef}
            aria-haspopup="menu" aria-expanded={menuOpen ? 'true' : 'false'}
            onClick={() => openNewMenu(menuBtnRef)}>
            {zh['topbar.new']}
          </button>
          {menuOpen ? (
            <MenuTree items={NEW_MENU} openPath={menuPath} pos={menuPos}
              onOpen={(path) => setMenuPath(path)}
              onPick={pickMenuItem} />
          ) : null}
        </span>
        <select className="pp-select pp-input-sm" value={env} onChange={pickEnv}
          title={zh['topbar.env']} aria-label={zh['topbar.env']}>
          <option value="">{zh['topbar.envDefault']}</option>
        </select>
        <button className="pp-icon-btn" type="button" onClick={toggleTheme}
          title={zh['topbar.themeHint']} aria-label={zh['topbar.themeHint']}>
          <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={18} />
        </button>
        <button className="pp-icon-btn" type="button" onClick={() => goto('#/settings')}
          title={zh['topbar.settings']} aria-label={zh['topbar.settings']}>
          <Icon name="gear" size={18} />
        </button>
        <button className="pp-icon-btn" type="button" onClick={toggleHelp}
          data-active={helpOpen ? 'true' : 'false'}
          title={zh['aside.about']} aria-label={zh['aside.about']}>
          <Icon name="help" size={18} />
        </button>
      </header>
      <div className="pp-shell">
        {/* 常驻侧栏整列已删除（live-measure §10）：Apifox 只有「图标轨 80 + 页面左面板 270
            + 主区」一列 270，12 条路由改由 rail 项点击后的二级浮层承载，
            页面自己的 .pp-panel 就是那唯一一列 270。
            （origin/master 曾有常驻文字菜单侧栏：其导航功能由 rail 浮层的
            NAV_GROUPS + routesOfGroup 同一套数据承载，两侧 NAV_GROUPS/ROUTES 定义完全一致。） */}
        <main className="pp-main-v2">
          {/* 页签条：Apifox 主页签条 44px（docs/apifox-visual-parity-spec.md §6）。
              当前只承载「当前页」一个页签，结构按卡片式页签建好，后续多开接口时直接复用。 */}
          <div className="pp-tabbar" role="tablist" aria-label={zh[active.labelKey]}>
            <button type="button" className="pp-tabbar-item" role="tab"
              data-active="true" aria-selected="true">
              <span className="pp-sider-label">{zh[active.labelKey]}</span>
            </button>
          </div>
          {helpOpen ? (
            <div className="pp-help-card" role="dialog" aria-label={zh['aside.about']}>
              <div className="pp-help-card-head">
                <span className="pp-help-card-title">{zh['aside.about']}</span>
                <button type="button" className="pp-icon-btn" onClick={() => setHelpOpen(false)}
                  aria-label={zh['aside.shortcuts']}>
                  <Icon name="close" size={14} />
                </button>
              </div>
              <div className="pp-help">{PAGE_DESC(route.name)}</div>
            </div>
          ) : null}
          {Page ? <Page route={route} api={api} /> : <Placeholder route={route} />}
        </main>
      </div>
      </div>
    </div>
  )
}

// useTabInfo 属于可选信息：骨架不读 tab 上下文，props 形态与样板保持一致
// （该形参仅存在于 PostApiBody 函数签名内，勿在模块顶层引用）。
