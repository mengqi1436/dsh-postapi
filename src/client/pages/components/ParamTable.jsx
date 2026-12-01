// ParamTable — 参数表（doc 页只读展示 / debug 页可编辑，四组参数共用一套列定义）
// 规格：固定列宽 + table-layout:fixed，横向滚动由调用方的 .pp-table-wrap 承担，
// 窄容器里是整体滚动而不是列被压塌；单元格内编辑用无边框 .pp-cell-input，聚焦才显边框。
// 可选 suggest（query => [{ key, value, description }]）：key 列挂 <datalist> 常用建议，
// 选中建议时把该条的 value / description 回填到本行空字段；suggest 缺省时渲染与原行为完全一致。
import { useState } from 'react'
import { EmptyState } from './EmptyState.jsx'

/**
 * 列定义：参数表表头只有 4 列 —— 参数名 · 参数值 · 类型 · 说明，外加行首复选框列
 * 与行尾图标按钮列（操作列由组件按可编辑态追加，不计入 columns）。
 *
 * 与旧六列版的差异（均为对齐实测）：
 *   · 「必填」不再是独立列 —— 改成参数名旁的红色 *（.pp-required-mark），行数据 required 字段照旧保留；
 *   · 「示例值」不再是独立列 —— 值列就是示例值。
 * 宽度按实测列宽等比复刻（4 / 32 / 432 / 561 / 120 / 982 / 32）：
 *   复选框 32（dsh 用 40，给勾选框留点击区）
 *   参数名 : 参数值 = 432 : 561 ≈ 1 : 1.30  → 20% : 26%（百分比随容器宽度保持比例）
 *   类型固定 --col-lg（120px）
 *   说明吃剩余（同为剩余列，实测 982）
 * 旧实现 key/value/description 三列都是 auto，fixed 布局下均分，导致参数值列和参数名一样窄、
 * 说明列被压到和参数名同级——不符合「值比名宽、说明最宽」的形态，故改百分比。
 * 最小宽度由 minWidth 兜住（fixed 布局下窄容器整表横向滚动，列不被压塌）。
 */
export const COLUMN_META = {
  enabled: { title: '', width: '40px', minWidth: 40 },
  key: { title: '参数名', width: '20%', minWidth: 140, mono: true },
  value: { title: '参数值', width: '26%', minWidth: 120, mono: true },
  type: { title: '类型', width: 'var(--col-lg)', minWidth: 120 },
  description: { title: '说明', width: 'auto', minWidth: 72 },
}

/** 参数类型选项。 */
export const PARAM_TYPES = ['string', 'integer', 'number', 'boolean', 'array', 'object']

/** 参数表默认列：debug 页与 doc 页共用；操作列由组件按可编辑态追加，不计入 columns。 */
export const DEFAULT_COLUMNS = ['enabled', 'key', 'value', 'type', 'description']

/** 新增行模板（endpoint.params 行结构）。 */
export function blankParamRow() {
  return { key: '', value: '', enabled: true, type: 'string', required: false, description: '' }
}

/** 无宽度列（auto）与缺省列的兜底最小宽（fixed 布局下由 min-width 兜住）。 */
// 五列最小宽合计 40+140+120+120+72 = 492，可编辑态再加操作列 48 = 540；
// 侧栏主区实测 494~840px，只有 494 时整表横向滚动，
// 但空表时不该出现表头 + 大片空白，见下方空表分支。
const DEFAULT_MIN_WIDTH = 72
const OP_WIDTH = 48
/** 内联样式必须带单位：width: 48 是无效声明，列宽会被 table-layout:fixed 均分掉。 */
const OP_WIDTH_CSS = OP_WIDTH + 'px'

/* ---------------- 常用建议（suggest）辅助 ---------------- */

/** datalist id 自增序号：每张表一个稳定唯一 id。用模块级计数器而不是随机数——
 *  随机数会让每次渲染 id 变化，input 的 list 关联随之失效。 */
let suggestSeq = 0

function nextSuggestId() {
  suggestSeq += 1
  return 'pp-param-suggest-' + suggestSeq
}

/** 空值判定：null / undefined / 空串都算「用户还没填」。 */
function isBlank(v) {
  return v == null || v === ''
}

/** 取建议清单：suggest 缺省、返回非数组或抛错一律按「无建议」处理，
 *  建议源有问题也不能把表格本身带崩。 */
function collectSuggestions(suggest, query) {
  if (typeof suggest !== 'function') return []
  try {
    const items = suggest(query)
    if (!Array.isArray(items)) return []
    return items.filter((it) => it && !isBlank(it.key))
  } catch {
    return []
  }
}

function headStyle(col) {
  const meta = COLUMN_META[col]
  // auto 列也内联 width:auto：内联声明压过 CSS 里按 nth-child 给的列宽，
  // 保证「列宽口径只由 COLUMN_META 决定」这一处是唯一真值。
  return meta && meta.width ? { width: meta.width } : undefined
}

/** 列宽合计 = 表格最小宽度：窄容器里整表横向滚动，列不被压缩。 */
export function tableMinWidth(columns, editable) {
  let total = editable ? OP_WIDTH : 0
  for (const col of columns) {
    const meta = COLUMN_META[col]
    total += meta && meta.minWidth ? meta.minWidth : DEFAULT_MIN_WIDTH
  }
  return total
}

/** 必填红星：必填参数在参数名后跟一个红色 *（不再单列「必填」列）。 */
function requiredMark(row) {
  return row && row.required ? <span key="req" className="pp-required-mark">*</span> : null
}

/** 单元格内编辑输入框（key / value / description 共用）。 */
function cellInput(meta, value, onChange, listId) {
  return (
    <input
      key="in"
      className={'pp-cell-input pp-input-sm' + (meta.mono ? ' pp-input-mono' : '')}
      list={listId}
      value={value == null ? '' : String(value)}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

function renderCell(col, row, index, editable, patch, ctx) {
  const meta = COLUMN_META[col] || {}
  const value = row ? row[col] : undefined

  if (col === 'enabled') {
    // 行首启用复选框：只读态同样画复选框（disabled），与可编辑态一致。
    return (
      <input
        type="checkbox"
        checked={Boolean(value)}
        disabled={!editable}
        onChange={editable ? (e) => patch(index, col, e.target.checked) : undefined}
      />
    )
  }
  // 参数名列：输入框 + 必填红星。两个直接子元素（不包 div）——测试按 children[0] 取输入框。
  if (col === 'key') {
    const mark = requiredMark(row)
    if (!editable) {
      const text = value == null || value === '' ? '-' : String(value)
      return [<span key="k" className="pp-table-mono">{text}</span>, mark]
    }
    const onChange = ctx ? (next) => ctx.onKeyChange(index, next) : (next) => patch(index, col, next)
    return [cellInput(meta, value, onChange, ctx ? ctx.suggestId : undefined), mark]
  }
  if (!editable) {
    // 只读态与可编辑态口径一致：type 空值按 string 展示（不显示裸 '-'），其它列仍用 '-'。
    const blank = value == null || value === ''
    const text = blank ? (col === 'type' ? 'string' : '-') : String(value)
    return <span className={meta.mono ? 'pp-table-mono' : undefined}>{text}</span>
  }
  if (col === 'type') {
    return (
      <select
        className="pp-cell-input pp-input-sm"
        value={value || 'string'}
        onChange={(e) => patch(index, col, e.target.value)}
      >
        {PARAM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
    )
  }
  return cellInput(meta, value, (next) => patch(index, col, next))
}

export function ParamTable({
  rows,
  onChange,
  readOnly = false,
  columns = DEFAULT_COLUMNS,
  emptyText = '无',
  emptyHint = '',
  addLabel = '+ 添加参数',
  suggest,
}) {
  const list = Array.isArray(rows) ? rows : []
  const editable = !readOnly && typeof onChange === 'function'
  const hasSuggest = editable && typeof suggest === 'function'
  // 每张表一个稳定 datalist id：首次渲染定下来，后续渲染不变（useState 惰性初始化）。
  const [suggestId] = useState(nextSuggestId)

  /** 单字段或整行补丁：value 传对象时按多字段合并。 */
  const patch = (index, field, value) => {
    const next = list.slice()
    const fields = field && typeof field === 'object' ? field : { [field]: value }
    next[index] = { ...next[index], ...fields }
    onChange(next)
  }

  /**
   * key 列输入：先写 key；若输入值恰好等于某条建议的 key，则把该条的 value / description
   * 一并回填——只填空字段，用户已经填过的内容一律保留。
   */
  const onKeyChange = (index, value) => {
    const row = list[index] || {}
    const hit = collectSuggestions(suggest, value).find((it) => it.key === value)
    if (!hit) {
      patch(index, 'key', value)
      return
    }
    const fill = { key: value }
    if (isBlank(row.value) && !isBlank(hit.value)) fill.value = hit.value
    if (isBlank(row.description) && !isBlank(hit.description)) fill.description = hit.description
    patch(index, fill)
  }

  const cellCtx = hasSuggest ? { suggestId, onKeyChange } : undefined
  const remove = (index) => {
    const next = list.slice()
    next.splice(index, 1)
    onChange(next)
  }

  if (list.length === 0 && !editable) return <EmptyState text={emptyText} hint={emptyHint} />

  // 可编辑的空表：不画表头（一行表头 + 一个「+ 添加」按钮会占满整块高度、
  // 在窄容器里还把「描述/操作」两列挤出可视区），只留一条紧凑的添加入口。
  // 参数表无数据时只有表尾那条「+ 添加参数」虚线行，
  // 不渲染 .pp-empty 整块空态插画——所以这里绝不能回落到 EmptyState。
  // 注意：外层的 1px 边框 + 圆角由调用方的 .pp-table-wrap 提供，本组件不得再画表格外框。
  if (list.length === 0 && editable) {
    return (
      <button
        className="pp-table-empty-add"
        onClick={() => onChange(list.concat([blankParamRow()]))}
      >
        {addLabel}
      </button>
    )
  }

  // datalist：option 的 value 是建议 key，label 用 description（浏览器下拉里显示为副标题）。
  const datalist = hasSuggest
    ? <datalist id={suggestId}>
        {collectSuggestions(suggest, '').map((it, i) => (
          <option key={it.key + '-' + i} value={it.key} label={it.description || undefined} />
        ))}
      </datalist>
    : null

  // datalist 不能是 <table> 的直接子元素（HTML 嵌套规则，React validateDOMNesting 会报红）：
  // 有建议下拉时用 Fragment 让 datalist 与 table 成兄弟节点（inputs 靠 list={suggestId} 引用）；
  // 无建议时保持裸 table 作为根（历史契约：根节点即 .pp-table）。
  // 表格自身不画左右/外框边框（无 border 声明，只有 th/td 的 border-bottom 行分隔）：
  // 外框由调用方的 .pp-table-wrap（1px 边框 + 圆角）承担，避免双线。
  const tableEl = (
    <table className="pp-table pp-table-params" data-param-table style={{ minWidth: tableMinWidth(columns, editable) }}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col} data-col={col} style={headStyle(col)}>
              {COLUMN_META[col] ? COLUMN_META[col].title : col}
            </th>
          ))}
          {editable ? <th data-col="op" style={{ width: OP_WIDTH_CSS }}>操作</th> : null}
        </tr>
      </thead>
      <tbody>
        {list.map((row, index) => (
          <tr key={index}>
            {columns.map((col) => (
              <td key={col} data-col={col}>{renderCell(col, row, index, editable, patch, cellCtx)}</td>
            ))}
            {editable ? (
              <td data-col="op">
                {/* 行尾 24×24 图标按钮，不再是「删除」文字按钮 */}
                <button className="pp-json-viewer-btn" title="删除该行" onClick={() => remove(index)}>×</button>
              </td>
            ) : null}
          </tr>
        ))}
        {editable ? (
          <tr>
            <td colSpan={columns.length + 1}>
              <button className="pp-btn pp-btn-sm pp-btn-ghost pp-table-add" onClick={() => onChange(list.concat([blankParamRow()]))}>
                {addLabel}
              </button>
            </td>
          </tr>
        ) : null}
      </tbody>
    </table>
  )
  return hasSuggest ? (
    <>
      {datalist}
      {tableEl}
    </>
  ) : tableEl
}