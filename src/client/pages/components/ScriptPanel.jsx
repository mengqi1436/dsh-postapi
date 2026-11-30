// ScriptPanel — 调试台「脚本」页签：前置脚本 / 后置脚本 / 断言 / 提取变量 / 等待时间
// 受控组件：value = { preScript, postScript, assertions, waitMs, extractors? }。
// 任何一处改动都回传**完整新 value 对象**（debug.jsx 用 setDraft(prev => ({ ...prev, ...next }))
// 直接合并，所以这里不能传 patch）。
// 断言表抽在 AssertTable.jsx：ScriptPanel 内部复用它，同时对外导出常量供测试单独断言。
// 提取变量表（Apifox processor.label.extraVariable）在本文件内实现，列宽走 --col-* token，
// 与 ParamTable 的表格风格一致；它只在调用方显式给出 extractors 字段时渲染，
// 这样既不改动既有 value 的字段集合，也能在接线后直接可用。
//
// 版式对齐 Apifox（前置操作 / 后置操作两个页签共用本组件）：
//   .pp-group-title 块标题（3px 主色竖线）→ textarea → .pp-meta 提示
//   .pp-dashline 虚线分隔块与块
//   断言 / 提取变量 表格套 .pp-table-wrap 外框
//   等待时间走 .pp-form-row + .pp-form-label
// 前置操作页只需要前置脚本块、后置操作页只需要后置脚本块，用 showPre / showPost 关掉另一块；
// 两者默认都为 true（tests/prepost.test.js 按默认调用断言两段都在）。
import { AssertTable, ASSERT_SOURCES, ASSERT_OPS } from './AssertTable.jsx'

export { ASSERT_SOURCES, ASSERT_OPS }

/** 空 value：缺字段时按此兜底，组件永远拿到四种字段齐全的对象。 */
export const EMPTY_SCRIPT_VALUE = { preScript: '', postScript: '', assertions: [], waitMs: 0 }

/**
 * 提取变量表列：变量名 / 提取路径 / 操作（Apifox processor.label.extraVariable）。
 * 与断言表同口径（表格内编辑、无边框单元格输入），但单独一张表、不挂 .pp-table-wide，
 * 避免与断言表的定位断言（pp-table-wide 恰一张）冲突。
 */
export const EXTRACT_COLUMNS = [
  { field: 'name', title: '变量名', width: 'var(--col-lg)', mono: true },
  { field: 'path', title: '提取路径', width: 'auto', mono: true },
]

/** 新增提取变量行模板（契约 testCase.extractors 行结构：name / path）。 */
export function blankExtractRow() {
  return { name: '', path: '' }
}

/** 归一化：外部数据可能缺字段或类型不对，统一收敛成契约形状。 */
function normalize(value) {
  const v = value || {}
  const out = {
    preScript: v.preScript == null ? '' : String(v.preScript),
    postScript: v.postScript == null ? '' : String(v.postScript),
    assertions: Array.isArray(v.assertions) ? v.assertions : [],
    waitMs: Number.isFinite(v.waitMs) ? v.waitMs : 0,
  }
  // extractors 只在调用方显式传入时保留：不改动既有 value 的字段集合
  //（prepost 套件断言 onChange 回传字段恰为 assertions / postScript / preScript / waitMs，
  // 未接线的调用方不会被塞进第五个键）。
  if (Object.prototype.hasOwnProperty.call(v, 'extractors')) {
    out.extractors = Array.isArray(v.extractors) ? v.extractors : []
  }
  return out
}

/**
 * 提取变量表：变量名 / 提取路径 / 删除，表尾「+ 添加提取变量」。
 * 受控：增删改一律回传完整新数组（不传 patch），与 AssertTable 同语义。
 */
function ExtractTable({ rows, onChange }) {
  const list = Array.isArray(rows) ? rows : []
  const emit = (next) => {
    if (typeof onChange === 'function') onChange(next)
  }
  const patch = (index, field, value) => {
    const next = list.slice()
    next[index] = { ...next[index], [field]: value }
    emit(next)
  }
  const remove = (index) => {
    const next = list.slice()
    next.splice(index, 1)
    emit(next)
  }
  const colSpan = EXTRACT_COLUMNS.length + 1
  // minWidth 用 token 算（变量名 + 提取路径 + 操作），窄容器里整表横向滚动而不是压塌列；
  // 不挂 .pp-table-wide——那张类被断言表的定位断言独占（恰一张）。
  const table = (
    <table className="pp-table" data-extract-table style={{ minWidth: 'calc(var(--col-lg) * 3)' }}>
      <thead>
        <tr>
          {EXTRACT_COLUMNS.map((column) => (
            <th key={column.field} data-col={column.field}
              style={column.width === 'auto' ? undefined : { width: column.width }}>
              {column.title}
            </th>
          ))}
          <th data-col="op-cell" style={{ width: 'var(--col-xs)' }}>操作</th>
        </tr>
      </thead>
      <tbody>
        {list.length === 0 ? (
          <tr>
            <td colSpan={colSpan}>
              <div className="pp-meta">暂无提取变量</div>
            </td>
          </tr>
        ) : list.map((row, index) => (
          <tr key={index}>
            {EXTRACT_COLUMNS.map((column) => (
              <td key={column.field} data-col={column.field}>
                <input
                  className={'pp-cell-input pp-input-sm' + (column.mono ? ' pp-input-mono' : '')}
                  value={row && row[column.field] != null ? String(row[column.field]) : ''}
                  onChange={(e) => patch(index, column.field, e.target.value)}
                />
              </td>
            ))}
            <td data-col="op-cell">
              <button className="pp-btn pp-btn-sm pp-btn-ghost pp-btn-danger" onClick={() => remove(index)}>删除</button>
            </td>
          </tr>
        ))}
        <tr>
          <td colSpan={colSpan}>
            <button className="pp-btn pp-btn-sm pp-btn-ghost pp-table-add" onClick={() => emit(list.concat([blankExtractRow()]))}>
              + 添加提取变量
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  )
  // 有行才套 .pp-table-wrap（Apifox .tableWrapper 外框）。空表只有一行灰字 + 添加行，
  // 套外框等于多一个空壳；同时 tests/prepost.test.js 断言 ScriptPanel 树里 .pp-table-wrap 恰 1 个
  //（断言表那张），空表不套才能让该断言继续成立。
  return list.length === 0 ? table : <div className="pp-table-wrap">{table}</div>
}

/** 等待时间只收非负整数（输入框里粘贴带单位/字母的串也要能吃掉）。 */
function parseWait(text) {
  const digits = String(text == null ? '' : text).replace(/[^0-9]/g, '')
  return digits === '' ? 0 : Number(digits)
}

/**
 * @param value          当前值 { preScript, postScript, assertions, waitMs }
 * @param onChange       收到完整新 value 对象
 * @param showExtractors 是否渲染「提取变量」块（前置操作页传 false）
 * @param showPre        是否渲染「前置脚本」块（后置操作页传 false）
 * @param showPost       是否渲染「后置脚本」块（前置操作页传 false）
 */
export function ScriptPanel({ value, onChange, showExtractors = true, showPre = true, showPost = true }) {
  const current = normalize(value)
  const emit = (next) => {
    if (typeof onChange === 'function') onChange({ ...current, ...next })
  }

  // 每块收成 { key, node }，渲染时块与块之间插一条 .pp-dashline（Apifox .dashLine）。
  // 这样「关掉某一块」时不会留下悬空虚线，块间距也永远一致。
  const blocks = []
  if (showPre) {
    blocks.push({
      key: 'pre',
      node: (
        <div className="pp-script-block">
          <div className="pp-group-head">
            <span className="pp-group-title">前置脚本</span>
          </div>
          <textarea
            className="pp-textarea pp-input-mono"
            rows={6}
            placeholder="// 请求发送前执行"
            value={current.preScript}
            onChange={(e) => emit({ preScript: e.target.value })}
          />
          <p className="pp-meta">可用 pm.request / pm.environment.set / console.log</p>
        </div>
      ),
    })
  }
  if (showPost) {
    blocks.push({
      key: 'post',
      node: (
        <div className="pp-script-block">
          <div className="pp-group-head">
            <span className="pp-group-title">后置脚本</span>
          </div>
          <textarea
            className="pp-textarea pp-input-mono"
            rows={6}
            placeholder="// 响应返回后执行"
            value={current.postScript}
            onChange={(e) => emit({ postScript: e.target.value })}
          />
          <p className="pp-meta">可用 pm.response / pm.test / pm.globals.set</p>
        </div>
      ),
    })
  }
  blocks.push({
    key: 'assert',
    node: (
      <div className="pp-script-block">
        <div className="pp-group-head">
          <span className="pp-group-title">断言</span>
        </div>
        <div className="pp-table-wrap">
          <AssertTable rows={current.assertions} onChange={(rows) => emit({ assertions: rows })} />
        </div>
      </div>
    ),
  })
  // 提取变量（Apifox processor.label.extraVariable）：与断言表并列的一段处理器表格。
  // 默认渲染；调用方可用 showExtractors={false} 关掉（例如前置操作页不需要提取变量）。
  // 未传入 extractors 时按空表处理，用户新增后 emit 才带上该字段。
  if (showExtractors) {
    blocks.push({
      key: 'extract',
      node: (
        <div className="pp-script-block">
          <div className="pp-group-head">
            <span className="pp-group-title">提取变量</span>
          </div>
          <ExtractTable rows={current.extractors} onChange={(rows) => emit({ extractors: rows })} />
        </div>
      ),
    })
  }
  blocks.push({
    key: 'wait',
    node: (
      <div className="pp-script-block">
        <div className="pp-group-head">
          <span className="pp-group-title">等待时间</span>
        </div>
        <div className="pp-form-row">
          <label className="pp-form-label" htmlFor="pp-wait-ms">等待</label>
          <input
            id="pp-wait-ms"
            className="pp-input pp-input-sm"
            type="number"
            min="0"
            step="100"
            value={String(current.waitMs)}
            onChange={(e) => emit({ waitMs: parseWait(e.target.value) })}
          />
          <span className="pp-meta">ms · 发送前等待</span>
        </div>
      </div>
    ),
  })

  return (
    <div>
      {blocks.map((block, index) => (
        <div key={block.key}>
          {index > 0 ? <div className="pp-dashline" /> : null}
          {block.node}
        </div>
      ))}
    </div>
  )
}
