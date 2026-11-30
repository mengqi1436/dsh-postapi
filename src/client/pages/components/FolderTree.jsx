// FolderTree — Apifox 三层目录树（模块 → 目录 → 接口，目录可继续嵌套）
// 依据：docs/apifox-research/live-measure.md §7（侧栏三层树实测）+ §8 差异 15/16。
//   层 1   项目模块名        .pp-tree-group  data-depth=1  高 35（分组行）
//   层 2   根目录            .pp-tree-node   data-depth=2  高 29
//   层 3+  子目录 / 接口     .pp-tree-node   data-depth=3、4…
// 行内结构（Apifox 实测）：箭头(.pp-tree-caret 16×16) → 名称；计数不是独立元素，
//   而是「名称(数字)」直接拼进标题文本。接口行无箭头，改成 method 徽标 → 名称，
//   且缩进比父目录多一个 16px 步长（Apifox 目录标题 tX 141 → 接口标题 tX 157）。
// 纪律：类名只用 design-tokens.css 已定义的 .pp-*；颜色/字号/行高全部由 CSS 承载，
//   内联样式只放缩进（layout）。不引图标库：箭头用 ▸ / ▾ 文本。
// 注：行上保留 .pp-tree-row 作为基础行类；计数按 live-measure §7 拼进标题文本，
//   不再有独立计数元素。
// 数据契约：folders[{ id, name, parentId, order }]，endpoints[{ id, name, method, folderId, order }]。
import { EmptyState } from './EmptyState.jsx'

/** 缩进步长 16px（live-measure §7「缩进步长 16px」）。 */
const INDENT_STEP = 'var(--sp-4)'

/**
 * 层级缩进：第 1 层（模块分组行）不缩进，其后每层 +1 步（16px）。纯 layout。
 */
function indentStyle(depth) {
  const step = Math.max(0, (Number(depth) || 1) - 1)
  if (!step) return undefined
  return { paddingLeft: 'calc(' + INDENT_STEP + ' * ' + step + ')' }
}

/** order 升序；缺省按 0（sort 稳定，同序保持入参顺序）。 */
function byOrder(a, b) {
  return (Number(a && a.order) || 0) - (Number(b && b.order) || 0)
}

export function FolderTree({ project, activeEndpointId, onPick, onToggle, collapsed, readOnly = false }) {
  const folders = (Array.isArray(project && project.folders) ? project.folders : []).filter(Boolean)
  const endpoints = (Array.isArray(project && project.endpoints) ? project.endpoints : []).filter(Boolean)
  const collapsedMap = collapsed && typeof collapsed === 'object' ? collapsed : {}
  // 悬挂 folderId（目录已删/导入残留）同样收进「未归类」，避免接口凭空消失。
  const folderIds = new Set(folders.map((f) => f.id))

  const pick = (endpointId) => {
    if (readOnly || typeof onPick !== 'function') return
    onPick(endpointId)
  }
  const toggle = (folderId) => {
    if (typeof onToggle !== 'function') return
    onToggle(folderId)
  }

  /** 接口行：method 徽标 + 名称（无箭头，缩进比父目录多一个步长）。 */
  const renderEndpoint = (ep, depth) => (
    <div
      key={ep.id}
      className="pp-tree-row pp-tree-node"
      data-depth={depth}
      data-active={Boolean(activeEndpointId) && ep.id === activeEndpointId}
      onClick={() => pick(ep.id)}
      style={indentStyle(depth)}
    >
      <span className="pp-method" data-method={ep.method}>{ep.method}</span>
      <span className="pp-ellipsis">{ep.name || '未命名接口'}</span>
    </div>
  )

  /**
   * 递归渲染一个目录：目录行 → （未折叠时）子目录 → 属于本目录的接口行。
   * 规模假设：单项目目录/接口数百级，直接 filter 比预建索引更短；上万级再改 Map。
   */
  const renderFolder = (folder, depth) => {
    const children = folders.filter((f) => f.parentId === folder.id).sort(byOrder)
    const own = endpoints.filter((e) => e.folderId === folder.id).sort(byOrder)
    const isCollapsed = Boolean(collapsedMap[folder.id])
    return (
      <div key={folder.id}>
        <div
          className="pp-tree-row pp-tree-node"
          data-depth={depth}
          onClick={() => toggle(folder.id)}
          style={indentStyle(depth)}
        >
          <span className="pp-tree-caret">{isCollapsed ? '▸' : '▾'}</span>
          <span className="pp-ellipsis">{(folder.name || '未命名目录') + '(' + own.length + ')'}</span>
        </div>
        {isCollapsed ? null : (
          <>
            {children.map((child) => renderFolder(child, depth + 1))}
            {own.map((ep) => renderEndpoint(ep, depth + 1))}
          </>
        )}
      </div>
    )
  }

  const topFolders = folders.filter((f) => f.parentId == null || f.parentId === '').sort(byOrder)
  const loose = endpoints.filter((e) => e.folderId == null || e.folderId === '' || !folderIds.has(e.folderId)).sort(byOrder)
  const isEmpty = folders.length === 0 && endpoints.length === 0

  return (
    <div className="pp-tree">
      <div className="pp-tree-group" data-depth="1">{(project && project.name) || '默认模块'}</div>
      {topFolders.map((folder) => renderFolder(folder, 2))}
      {loose.length > 0 ? (
        <div>
          <div className="pp-tree-group" data-depth="2">未归类</div>
          {loose.map((ep) => renderEndpoint(ep, 3))}
        </div>
      ) : null}
      {isEmpty ? <EmptyState icon={null} text="暂无目录与接口" /> : null}
    </div>
  )
}
