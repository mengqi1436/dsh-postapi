// env.jsx — 环境与变量页（对齐 Apifox 2.8.55「环境管理」：左环境列表 + 右编辑区 + 全局变量 + 优先级）
// 自注册：模块求值期入队 __postapiQueue
// 数据：api.storage.listProjects / getProject / saveEnvironment / deleteEnvironment / saveGlobals
// Apifox 取证（.research/apifox/app/dist/renderer/locale.zh-CN.b5edca87b11f70ed.js 的 environment.* 键族）：
//   环境 = 一组服务；每个环境带「前置 URL」（environment.preUrl / baseUrl）与变量表；
//   变量表列取自 environment.title.variableName / variableType / variableInitialValue /
//   variableCurrentValue / securityType / description；优先级见 environment.manageModal.tips。
//   本插件契约 §2 只存 { key, value, enabled, secret }，故「初始值 / 当前值」合并为「值」一列，
//   「类型」按值推断后只读展示——不新增落盘字段，不伪造未存储的数据。
// 视觉基线：docs/apifox-visual-parity-spec.md —— .pp-env-layout / .pp-tree-row / .pp-table / .pp-priority-*
import React, { useEffect, useRef, useState } from 'react'
import { applyTheme } from './theme.js'
import { EmptyState } from './components/EmptyState.jsx'

;(window.__postapiQueue = window.__postapiQueue || []).push(['env', EnvPage]) // 注册表就绪前入队

// 文件内 mock：仅在 api.storage 缺失时用于渲染结构示例（id 不参与任何写操作）
const MOCK_PROJECTS = [{ id: 'env_sample_project', name: '示例项目' }]
const MOCK_PROJECT = {
  id: 'env_sample_project',
  name: '示例项目',
  environments: [
    {
      id: 'env_dev', name: '开发环境', baseUrl: 'http://127.0.0.1:8080', isDefault: true,
      variables: [
        { key: 'token', value: 'dev-token', enabled: true, secret: true },
        { key: 'tenantId', value: 't-1001', enabled: true, secret: false },
      ],
    },
    { id: 'env_prod', name: '生产环境', baseUrl: 'https://api.example.test', isDefault: false, variables: [] },
  ],
  globals: { variables: [{ key: 'userAgent', value: 'postapi/0.1.0', enabled: true, secret: false }] },
}

/** 变量表列（Apifox 环境变量表顺序；初始值/当前值合并见文件头说明）。
 *  列宽不内联：唯一来源是 design-tokens.css 的 .pp-table.pp-table-vars th:nth-child(n)
 *  规则（32% / auto / --col-xs / --col-xs / --col-sm / --col-xs），页面只管列顺序与语义。 */
const VAR_COLUMNS = [
  { key: 'key', label: '变量名' },
  { key: 'value', label: '值' },
  { key: 'secret', label: '密钥' },
  { key: 'enabled', label: '启用' },
  { key: 'type', label: '类型' },
  { key: 'op', label: '操作' },
]

/** 右编辑区页签（Apifox 把「环境变量 / 全局变量」放同一页，优先级说明独立一块） */
const ENV_TABS = [
  { id: 'env', label: '环境变量' },
  { id: 'globals', label: '全局变量' },
  { id: 'priority', label: '优先级' },
]
const PRIORITY_ROWS = [
  { level: '1（最高）', scope: '接口局部变量', note: 'params / headers / body 里写死的值' },
  { level: '2', scope: '环境变量', note: '当前环境 enabled 的变量' },
  { level: '3', scope: '全局变量', note: '跨环境共用' },
  { level: '4（最低）', scope: '动态变量', note: '{{$timestamp}} 等内置变量' },
]

/** 变量行规整：补齐 enabled/secret 默认值，丢弃非对象项。 */
export function normalizeVars(list) {
  return (Array.isArray(list) ? list : [])
    .filter((v) => v && typeof v === 'object')
    .map((v) => ({
      key: String(v.key || ''),
      value: String(v.value === undefined || v.value === null ? '' : v.value),
      enabled: v.enabled !== false,
      secret: v.secret === true,
    }))
}

/** 变量类型：按值推断（只读展示，Apifox environment.title.variableType 的位置）。 */
export function inferVarType(value, secret) {
  if (secret === true) return 'secret'
  const raw = String(value === undefined || value === null ? '' : value).trim()
  if (!raw) return 'string'
  if (raw === 'true' || raw === 'false') return 'boolean'
  if (/^-?\d+(\.\d+)?$/.test(raw)) return 'number'
  if (raw.startsWith('{') || raw.startsWith('[')) {
    try { JSON.parse(raw); return 'json' } catch { return 'string' }
  }
  return 'string'
}

/** 变量优先级说明行（页面与测试共用同一份数据）。 */
export function priorityRows() {
  return PRIORITY_ROWS.slice()
}

/** 环境摘要：名称 + baseUrl + 变量数（左列表渲染用）。 */
export function envSummary(envs) {
  return (Array.isArray(envs) ? envs : []).map((e) => ({
    id: e.id,
    name: e.name || e.id,
    baseUrl: e.baseUrl || '',
    isDefault: e.isDefault === true,
    varCount: Array.isArray(e.variables) ? e.variables.length : 0,
  }))
}

function errText(err) {
  return err && err.message ? err.message : String(err)
}

function blankEnv() {
  return { name: '新环境', baseUrl: '', isDefault: false, variables: [] }
}

export function EnvPage(props) {
  const rootRef = useRef(null)
  const api = (props && props.api) || (typeof window !== 'undefined' ? window.__postapiApi : undefined)
  const storage = api && api.storage
  // 默认态：项目列表为空、当前项目为空——不预填任何硬编码项目 id（用户自行选择或新建）
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState('')
  const [project, setProject] = useState(null)
  const [isMock, setIsMock] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [draft, setDraft] = useState(null)
  const [globals, setGlobals] = useState([])
  const [envTab, setEnvTab] = useState('env')
  const [envFilter, setEnvFilter] = useState('')
  const [pendingDelete, setPendingDelete] = useState('')

  useEffect(() => { applyTheme(rootRef.current) }, [])

  const applyMock = () => {
    const first = MOCK_PROJECT.environments[0]
    setIsMock(true)
    setProject(MOCK_PROJECT)
    setProjects(MOCK_PROJECTS)
    setDraft({ ...first, variables: normalizeVars(first.variables) })
    setGlobals(normalizeVars(MOCK_PROJECT.globals.variables))
  }

  const loadProject = async (id, keepId) => {
    if (!storage || typeof storage.getProject !== 'function') {
      setIsMock(true)
      setProject(MOCK_PROJECT)
      setDraft(MOCK_PROJECT.environments[0])
      setGlobals(normalizeVars(MOCK_PROJECT.globals.variables))
      return
    }
    if (!id) { setProject(null); setDraft(null); setGlobals([]); return }
    try {
      const loaded = await storage.getProject(id)
      if (!loaded) { setProject(null); setDraft(null); setGlobals([]); return }
      setProject(loaded)
      const envs = Array.isArray(loaded.environments) ? loaded.environments : []
      // keepId：保存后重载时保住当前编辑的环境（不重置回第一个）
      const prevId = keepId !== undefined ? keepId : (draft && draft.id)
      const matched = envs.find((e) => e.id === prevId) || (envs.length > 0 ? envs[0] : blankEnv())
      setDraft({ ...matched, variables: normalizeVars(matched && matched.variables) })
      setGlobals(normalizeVars(loaded.globals && loaded.globals.variables))
      setIsMock(false)
    } catch (err) {
      setError('加载项目失败：' + errText(err))
    }
  }

  useEffect(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== 'function') { applyMock(); return }
      try {
        const list = await storage.listProjects()
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list)
          setProjectId(list[0].id)
          await loadProject(list[0].id)
          return
        }
        setIsMock(false)
      } catch (err) {
        setError('加载项目列表失败：' + errText(err))
      }
    }
    boot()
  }, [])

  const envs = Array.isArray(project && project.environments) ? project.environments : []
  // 左面板项目名行（live-measure §9 第 1 行）：优先用已载入项目名，回落项目下拉里的名字
  const projectName = (project && project.name) || (projects.find((p) => p.id === projectId) || {}).name || '默认项目'
  const draftVars = normalizeVars(draft && draft.variables)

  const pickEnv = (env) => {
    setDraft({ ...env, variables: normalizeVars(env.variables) })
    setNotice('')
    setError('')
    setPendingDelete('')
  }

  const patchDraft = (patch) => { setDraft({ ...draft, ...patch }); setNotice('') }

  const setVarAt = (i, patch) => {
    const next = normalizeVars(draft && draft.variables)
    next[i] = { ...next[i], ...patch }
    setDraft({ ...draft, variables: next })
    setNotice('')
  }
  const addVar = () => setDraft({
    ...draft,
    variables: normalizeVars(draft && draft.variables).concat([{ key: '', value: '', enabled: true, secret: false }]),
  })
  const removeVar = (i) => setDraft({
    ...draft,
    variables: normalizeVars(draft && draft.variables).filter((_, idx) => idx !== i),
  })

  const setGlobalAt = (i, patch) => {
    const next = globals.slice()
    next[i] = { ...next[i], ...patch }
    setGlobals(next)
    setNotice('')
  }
  const addGlobal = () => setGlobals(globals.concat([{ key: '', value: '', enabled: true, secret: false }]))
  const removeGlobal = (i) => setGlobals(globals.filter((_, idx) => idx !== i))

  const saveEnv = async () => {
    if (!storage || typeof storage.saveEnvironment !== 'function') {
      setError('当前桥未提供 api.storage.saveEnvironment（契约 §3）')
      return
    }
    if (!String((draft && draft.name) || '').trim()) {
      setError('环境名不能为空')
      return
    }
    setError('')
    setNotice('')
    try {
      const payload = { ...draft, variables: normalizeVars(draft.variables) }
      const saved = await storage.saveEnvironment(projectId, payload)
      setNotice('已保存环境：' + ((saved && saved.name) || payload.name))
      // 保住当前编辑环境：保存后不跳回第一个
      await loadProject(projectId, payload.id)
    } catch (err) {
      setError('保存环境失败：' + errText(err))
    }
  }

  // 两段式删除（不使用弹窗确认）
  const removeEnv = async (envId) => {
    if (!envId) {
      setError('请先在左侧选中一个环境')
      return
    }
    if (pendingDelete !== envId) {
      setPendingDelete(envId)
      setNotice('再次点击「确认删除环境」将删除该环境')
      return
    }
    if (!storage || typeof storage.deleteEnvironment !== 'function') {
      setError('当前桥未提供 api.storage.deleteEnvironment（契约 §3）')
      return
    }
    setError('')
    setPendingDelete('')
    try {
      await storage.deleteEnvironment(projectId, envId)
      setNotice('已删除环境：' + envId)
      await loadProject(projectId)
    } catch (err) {
      setError('删除环境失败：' + errText(err))
    }
  }

  const saveGlobals = async () => {
    if (!storage || typeof storage.saveGlobals !== 'function') {
      setError('当前桥未提供 api.storage.saveGlobals（契约 §3）')
      return
    }
    setError('')
    setNotice('')
    try {
      await storage.saveGlobals(projectId, { variables: globals })
      setNotice('已保存全局变量')
      await loadProject(projectId)
    } catch (err) {
      setError('保存全局变量失败：' + errText(err))
    }
  }

  // 变量表：列宽走 th 内联 width（layout），表头底色 / 行高由 .pp-table 统一
  const varTable = (rows, onChange, onRemove) => (
    <table className="pp-table pp-table-vars">
      <thead>
        <tr>
          {VAR_COLUMNS.map((c) => (
            <th key={c.key}>{c.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((v, i) => (
          <tr key={i}>
            <td>
              <input className="pp-input pp-input-sm pp-input-mono" style={{ width: '100%' }} value={v.key}
                onChange={(e) => onChange(i, { key: e.target.value })} />
            </td>
            <td>
              <input className="pp-input pp-input-sm pp-input-mono" style={{ width: '100%' }}
                type={v.secret ? 'password' : 'text'} value={v.value}
                onChange={(e) => onChange(i, { value: e.target.value })} />
            </td>
            <td>
              <input type="checkbox" checked={v.secret} onChange={(e) => onChange(i, { secret: e.target.checked })} />
            </td>
            <td>
              <input type="checkbox" checked={v.enabled} onChange={(e) => onChange(i, { enabled: e.target.checked })} />
            </td>
            <td><span className="pp-meta">{inferVarType(v.value, v.secret)}</span></td>
            <td>
              <button className="pp-btn pp-btn-sm pp-btn-ghost pp-btn-danger pp-icon-btn" onClick={() => onRemove(i)} title="删除该变量" aria-label="删除该变量">×</button>
            </td>
          </tr>
        ))}
        {rows.length === 0 ? (
          <tr><td colSpan={VAR_COLUMNS.length} className="pp-env-vars-empty">暂无变量，点下方「+ 变量」添加</td></tr>
        ) : null}
      </tbody>
    </table>
  )

  return (
    <div className="pp-scope pp-page-flush" data-page="env" ref={rootRef}>
      {/* 两栏标准形态（live-measure §9）：左面板 270 通高整列 + 右列内容，页头在右列内 */}
      <div className="pp-split">
        <nav className="pp-panel pp-env-side" aria-label="环境列表">
          <div className="pp-sider-title">
            <span className="pp-sider-title-name">{projectName}</span>
            <span className="pp-sider-title-tag">{envs.length} 个环境</span>
          </div>
          <div className="pp-sider-tree">
            <div className="pp-sider-head">
              <input className="pp-input pp-input-sm" placeholder="搜索环境" value={envFilter}
                onChange={(e) => setEnvFilter(e.target.value)} />
              <button className="pp-btn pp-btn-sm pp-btn-primary" onClick={() => pickEnv(blankEnv())}>
                + 新建
              </button>
              {/* 复制当前环境为新草稿（同构多环境只改 baseUrl 时免手抄变量表） */}
              <button className="pp-btn pp-btn-sm pp-btn-ghost pp-btn-accent" title="以当前环境为底稿新建"
                onClick={() => pickEnv({ ...draft, id: '', name: (draft.name || '环境') + ' 副本', isDefault: false })}>
                复制
              </button>
            </div>
            <div className="pp-tree">
              {envSummary(envs).filter((e) => !envFilter.trim() || e.name.includes(envFilter.trim())).map((e) => (
                <div key={e.id} className="pp-tree-row" data-active={draft && draft.id === e.id ? 'true' : 'false'}
                  onClick={() => pickEnv(envs.find((x) => x.id === e.id) || blankEnv())}>
                  <span className="pp-ellipsis">{e.name}{e.isDefault ? ' · 默认' : ''}</span>
                  <span className="pp-tree-row-count">{e.varCount}</span>
                </div>
              ))}
            </div>
            {envs.length === 0 ? (
              <EmptyState text="暂无环境" hint="点上方「+ 新建」建草稿，填名称与前置 URL 后点「保存环境」" />
            ) : null}
          </div>
        </nav>

        <div className="pp-pane" style={{ padding: 0, minHeight: 0, overflow: 'auto' }}>
      <div className="pp-overview-head">
        <span className="pp-overview-title">环境与变量</span>
        <div className="pp-overview-actions">
          <label className="pp-meta">项目</label>
          <select className="pp-select" value={projectId}
            onChange={(e) => { const v = e.target.value; setProjectId(v); loadProject(v) }}>
            <option value="">{projects.length ? '请选择项目' : '暂无项目'}</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.name || p.id}</option>)}
          </select>
        </div>
      </div>
      <div className="pp-overview-content">
        <div className="pp-toolbar">
          <span className="pp-meta">
            {isMock
              ? '示例数据 — api.storage 不可用，以下为文件内 mock'
              : '数据来源：api.storage（getProject / saveEnvironment / saveGlobals / deleteEnvironment）'}
          </span>
          <span className="pp-toolbar-spacer" />
          <span className="pp-meta">{envs.length} 个环境 · {globals.length} 个全局变量</span>
        </div>
        {error ? <div className="pp-note pp-note-bad">{error}</div> : null}
        {notice ? <div className="pp-note pp-note-ok">{notice}</div> : null}

        {/* 右列内容：环境编辑区（页签分区）。左环境列表已在 .pp-split 第一列 */}
        <div className="pp-env-layout">
          <div className="pp-env-main">
            {/* 页内二级页签：48px（live-measure §2 .httpApi_tabConfig_container） */}
            <div className="pp-tabs pp-tabs-lg">
              {ENV_TABS.map((t) => (
                <button key={t.id} className="pp-tab" data-active={envTab === t.id ? 'true' : 'false'}
                  onClick={() => setEnvTab(t.id)}>{t.label}</button>
              ))}
            </div>

            {envTab === 'env' ? (
              <div className="pp-env-pane">
                <div className="pp-env-fields">
                  <div className="pp-env-field">
                    <label className="pp-form-label">环境名</label>
                    <div className="pp-env-field-row">
                      <input className="pp-input" value={(draft && draft.name) || ''}
                        onChange={(e) => patchDraft({ name: e.target.value })} />
                      <label className="pp-env-check">
                        <input type="checkbox" checked={Boolean(draft && draft.isDefault)}
                          onChange={(e) => patchDraft({ isDefault: e.target.checked })} />
                        <span>设为默认</span>
                      </label>
                    </div>
                  </div>
                  <div className="pp-env-field">
                    <label className="pp-form-label">前置 URL</label>
                    <input className="pp-input pp-input-mono" value={(draft && draft.baseUrl) || ''}
                      placeholder="https://api.example.com（末尾不加斜杠）"
                      onChange={(e) => patchDraft({ baseUrl: e.target.value })} />
                  </div>
                </div>
                <div className="pp-card-title">环境变量</div>
                <div className="pp-table-wrap">{varTable(draftVars, setVarAt, removeVar)}</div>
                <div className="pp-toolbar-inline" style={{ marginTop: 'var(--sp-3)' }}>
                  <button className="pp-btn pp-btn-sm" onClick={addVar}>+ 变量</button>
                  <button className="pp-btn pp-btn-sm pp-btn-primary" onClick={saveEnv}>保存环境</button>
                  {/* 未落盘的空白草稿没有 id：删除入口置灰防误触空 id 请求 */}
                  <button className="pp-btn pp-btn-sm pp-btn-danger" style={{ marginLeft: 'auto' }}
                    disabled={!draft || !draft.id}
                    title={(!draft || !draft.id) ? '该环境尚未保存，无需删除' : (pendingDelete && draft && pendingDelete === draft.id ? '再次点击确认删除该环境' : '')}
                    onClick={() => { if (draft && draft.id) removeEnv(draft.id) }}>
                    {pendingDelete && draft && pendingDelete === draft.id ? '确认删除环境' : '删除环境'}
                  </button>
                </div>
                <div className="pp-meta" style={{ marginTop: 'var(--sp-2)' }}>
                  仅启用的变量参与 {'{{key}}'} 替换；密钥变量以密码显示。「类型」按值推断只读展示，
                  Apifox 的「初始值 / 当前值」在本插件契约里合并为「值」一列（单一存储值）。
                </div>
              </div>
            ) : null}

            {envTab === 'globals' ? (
              <div className="pp-env-pane">
                <div className="pp-card-title">全局变量</div>
                <div className="pp-table-wrap">{varTable(globals, setGlobalAt, removeGlobal)}</div>
                <div className="pp-toolbar-inline" style={{ marginTop: 'var(--sp-3)' }}>
                  <button className="pp-btn pp-btn-sm" onClick={addGlobal}>+ 变量</button>
                  <button className="pp-btn pp-btn-sm pp-btn-primary" onClick={saveGlobals}>保存全局</button>
                </div>
                <div className="pp-meta" style={{ marginTop: 'var(--sp-2)' }}>
                  跨环境共用；与同名环境变量并存时环境优先
                </div>
              </div>
            ) : null}

            {envTab === 'priority' ? (
              <div className="pp-env-pane">
                <div className="pp-card-title">变量优先级</div>
                <div className="pp-priority-list">
                  {priorityRows().map((r, i) => (
                    <div key={r.level} className="pp-priority-item">
                      <span className="pp-priority-level">{i + 1}</span>
                      <div className="pp-priority-body">
                        <span className="pp-priority-scope">{r.scope}</span>
                        <span className="pp-priority-note">{r.note}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pp-meta" style={{ marginTop: 'var(--sp-3)' }}>
                  同名变量按此顺序取第一个命中的值；越靠上优先级越高
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
        </div>
      </div>
    </div>
  )
}
