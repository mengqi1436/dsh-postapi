// PageSidebar — 全站左面板统一外壳（Apifox .panel-group-panel-wrapper 同构）。
//
// 实测依据（docs/apifox-research/live-measure.md §9）：Apifox 五个一级路由的左面板几何完全相同，
// 结构恒定为「项目名行 40 + 滚动区（搜索行 56 + 内容）」。此前 dsh 各页左面板五花八门
// （有的没有头部、有的头部只有搜索、overview/history/search 干脆没有左面板），
// 这里抽成一个组件，让 12 页左面板视觉与层级完全一致。
//
// 纪律：高度/间距/颜色全部由 design-tokens.css 的 .pp-sider-title / .pp-sider-head /
// .pp-sider-tree / .pp-panel 承载，本组件只摆 DOM，不写任何尺寸字面量。

/**
 * 左面板外壳。
 * @param title - 第 1 行标题（项目名 / 页面实体名）。
 * @param tag - 标题右侧小标签（分支名 / 计数），可省略。
 * @param search - 搜索框当前值（受控）；不给则整行搜索不渲染。
 * @param onSearch - 搜索框 onChange。
 * @param searchPlaceholder - 搜索框占位文案。
 * @param action - 搜索框右侧的动作按钮（通常是「+ 新建」）。
 * @param children - 滚动区内容（树 / 列表 / 空态）。
 * @param label - nav 的 aria-label。
 */
export function PageSidebar({ title, tag, search, onSearch, searchPlaceholder, action, children, label }) {
  const hasSearch = typeof onSearch === 'function'
  return (
    <nav className="pp-panel" aria-label={label || title || '侧栏'}>
      {/* 第 1 行：项目名 + 分支（Apifox .container-Bxjone 254×40，live-measure §7 §9） */}
      <div className="pp-sider-title">
        <span className="pp-sider-title-name">{title}</span>
        {tag ? <span className="pp-sider-title-tag">{tag}</span> : null}
      </div>
      {/* 滚动区：搜索行吸顶 + 内容（Apifox .flex-1.overflow-y-auto，live-measure §9） */}
      <div className="pp-sider-tree">
        {hasSearch ? (
          <div className="pp-sider-head">
            <input
              className="pp-input pp-input-sm"
              type="search"
              value={search === undefined || search === null ? '' : search}
              placeholder={searchPlaceholder || '搜索'}
              aria-label={searchPlaceholder || '搜索'}
              onChange={(event) => onSearch(event.target.value)}
            />
            {action || null}
          </div>
        ) : null}
        {children}
      </div>
    </nav>
  )
}
