// debug.jsx — 调试发送页（#/debug/:endpointId）
// 结构逐条对齐 Apifox 2.8.55 调试台（取证：.tmp/apifox-debug-evidence.md，新版 .container-ZbOHiC）：
//   .pp-debug-page          = .apiCase       整页 padding 10px，无页头、无外层卡片
//   .pp-debug-topbar        = .topBar        绝对定位右上（top 0 / right 10 / height 54 / z-index 9）：
//                                            项目/接口/环境选择 + 保存 / 运行 / 更多（各 70px）
//   .pp-url-row             = .main-input-bar 请求行：32px 灰底胶囊（方法+baseUrl+路径）+ 发送组
//   .pp-debug-split         = .apiDebug      调试主体（不带卡片样式）：40px 页签条 + 页签体 + 虚线分隔 + 响应区
//   .pp-debug-request       = 请求编辑       接口名一行 + 八页签内容
//   .pp-debug-response      = .responseTable 响应区 → ResponsePanel
// 项目与接口选择默认空（与总览页一致）；未选接口时 URL 可手填直接调试（Apifox 的「快捷请求」）。
// 发送走 window.__postapiApi.request.send；发送成功后若当前接口有 id 可「保存响应示例」→ storage.saveResponse。
// 未注入 api 时用文件内 mock 并标注「示例数据」。
import { useEffect, useMemo, useRef, useState } from 'react'
import { applyTheme } from './theme.js'
import { ParamTable } from './components/ParamTable.jsx'
import { EmptyState } from './components/EmptyState.jsx'
import { COMMON_HEADERS, filterHeaders } from './components/headerPresets.js'
import { BodyEditor } from './components/BodyEditor.jsx'
import { ScriptPanel } from './components/ScriptPanel.jsx'
import { ResponsePanel } from './components/ResponsePanel.jsx'

;(window.__postapiQueue = window.__postapiQueue || []).push(['debug', DebugPage]) // 注册表就绪前入队，ensureGlobals 统一重放（模块求值顺序无关）

const METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS']
const AUTH_TYPES = ['none', 'bearer', 'basic', 'apikey']
const AUTH_LABEL = { none: '无认证', bearer: 'Bearer', basic: 'Basic', apikey: 'API Key' }

// —— mock 接口（契约 §2 endpoint 结构；与 doc 页独立副本，避免跨页耦合）——
const MOCK_PROJECT = {
  id: 'proj_demo01',
  name: '订单中心（示例数据）',
  environments: [
    { id: 'env_01', name: '开发环境', baseUrl: 'https://api.example.test', isDefault: true,
      variables: [{ key: 'token', value: 'demo-token', enabled: true, secret: false }] },
    { id: 'env_02', name: '生产环境', baseUrl: 'https://api.example.com', isDefault: false, variables: [] },
  ],
  globals: { variables: [{ key: 'apiKey', value: 'demo-key', enabled: true, secret: false }] },
  folders: [{ id: 'fld_01', name: '订单管理', parentId: null, order: 0 }],
  endpoints: [
    {
      id: 'ep_1001', name: '查询订单列表', folderId: 'fld_01', method: 'GET', url: '/api/v1/orders',
      params: [
        { key: 'page', value: '1', enabled: true, type: 'number', description: '', required: false },
        { key: 'pageSize', value: '20', enabled: true, type: 'number', description: '', required: false },
      ],
      pathParams: [], headers: [{ key: 'Accept', value: 'application/json', enabled: true, type: 'string', description: '', required: false }],
      cookies: [], body: { type: 'none', content: '' },
      auth: { type: 'bearer', token: '{{token}}', username: '', password: '', key: '', value: '', addTo: 'header' },
      responses: [{ id: 'res_a', name: '成功', code: 200, contentType: 'application/json',
        body: '{\n  "code": 0,\n  "data": { "total": 42, "items": [] }\n}', headers: [], enabled: true, isDefault: true }],
    },
    {
      id: 'ep_1002', name: '创建订单', folderId: 'fld_01', method: 'POST', url: '/api/v1/orders',
      params: [], pathParams: [],
      headers: [{ key: 'Content-Type', value: 'application/json', enabled: true, type: 'string', description: '', required: true }],
      cookies: [], body: { type: 'json', content: '{\n  "skuId": "SKU-1001",\n  "quantity": 2\n}' },
      auth: { type: 'bearer', token: '{{token}}', username: '', password: '', key: '', value: '', addTo: 'header' },
      responses: [{ id: 'res_b', name: '创建成功', code: 201, contentType: 'application/json',
        body: '{\n  "code": 0,\n  "data": { "orderId": "ORD-002" }\n}', headers: [], enabled: true, isDefault: true }],
    },
  ],
}

/** Apifox 调试台八个页签（Params / Body / Headers / Cookies / Auth / 前置操作 / 后置操作 / 设置）。 */
const TABS = [
  { id: 'params', label: 'Params' },
  { id: 'body', label: 'Body' },
  { id: 'headers', label: 'Headers' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'auth', label: 'Auth' },
  { id: 'pre', label: '前置操作' },
  { id: 'post', label: '后置操作' },
  { id: 'settings', label: '设置' },
]

/** 回放快照 key：与 history 页写入的 key 一致，切到调试页即按快照重填。 */
const REPLAY_KEY = 'postapi.debug.replay'

/** 目标 key：doc 页「发送」写入 { projectId, endpointId }（debug 不是参数路由，拿不到 hash 参数）。 */
const TARGET_KEY = 'postapi.debug.target'

/** 暂存 key：发送区「暂存」把当前草稿写进 localStorage，不落盘到项目（Apifox「暂存」语义）。 */
const DRAFT_KEY = 'postapi.debug.draft'

function resolveApi() {
  return typeof window !== 'undefined' ? window.__postapiApi : null
}

function errText(err) {
  return err && err.message ? err.message : String(err)
}

/** 空白草稿（快捷请求：无项目、无接口时也能直接填 URL 发送）。 */
export function blankDraft() {
  return {
    id: '', name: '', folderId: null, method: 'GET', url: '',
    params: [], pathParams: [], headers: [], cookies: [],
    body: { type: 'none', content: '' },
    auth: { type: 'none', token: '', username: '', password: '', key: '', value: '', addTo: 'header' },
    responses: [],
    preScript: '', postScript: '', assertions: [], extractors: [], waitMs: 0,
  }
}

/** 由接口定义生成草稿（字段逐个兜底，脏数据不打崩页面）。 */
export function emptyDraft(ep) {
  const base = blankDraft()
  if (!ep) return base
  const rows = (v) => (Array.isArray(v) ? v.map((r) => ({ ...r })) : [])
  return {
    ...base,
    id: ep.id || '',
    name: ep.name || '',
    folderId: ep.folderId || null,
    method: ep.method || 'GET',
    url: ep.url || '',
    params: rows(ep.params),
    pathParams: rows(ep.pathParams),
    headers: rows(ep.headers),
    cookies: rows(ep.cookies),
    body: { type: (ep.body && ep.body.type) || 'none', content: (ep.body && ep.body.content) || '' },
    auth: {
      type: (ep.auth && ep.auth.type) || 'none',
      token: (ep.auth && ep.auth.token) || '',
      username: (ep.auth && ep.auth.username) || '',
      password: (ep.auth && ep.auth.password) || '',
      key: (ep.auth && ep.auth.key) || '',
      value: (ep.auth && ep.auth.value) || '',
      addTo: (ep.auth && ep.auth.addTo) || 'header',
    },
    responses: rows(ep.responses),
    preScript: ep.preScript || '',
    postScript: ep.postScript || '',
    assertions: Array.isArray(ep.assertions) ? ep.assertions.map((a) => ({ ...a })) : [],
    extractors: Array.isArray(ep.extractors) ? ep.extractors.map((x) => ({ ...x })) : [],
    waitMs: Number.isFinite(ep.waitMs) ? ep.waitMs : 0,
  }
}

/** 读取 history 页写入的回放快照（无则 null）；结构 { method, url, headers, body }。 */
export function readReplay() {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(REPLAY_KEY) : null
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

/** 读取 doc 页写入的调试目标（无则 null）；读后即清，避免下次进来又被旧目标覆盖。 */
export function readDebugTarget() {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(TARGET_KEY) : null
    if (!raw) return null
    localStorage.removeItem(TARGET_KEY)
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return { projectId: String(parsed.projectId || ''), endpointId: String(parsed.endpointId || '') }
  } catch {
    return null
  }
}

/** 读取「暂存」草稿（无则 null）；结构就是 blankDraft 的形状，字段缺失由调用方兜底。 */
export function readStoredDraft() {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(DRAFT_KEY) : null
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

/** 写入「暂存」草稿；隐私模式下 localStorage 抛错时返回 false（由调用方给页内提示）。 */
export function writeStoredDraft(draft) {
  try {
    if (typeof localStorage === 'undefined') return false
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft || {}))
    return true
  } catch {
    return false
  }
}

/** 收集 {{var}} 引用（URL / Params / Headers / Body / Auth），用于提示未定义变量。 */
export function collectVarRefs(draft) {
  const found = []
  const push = (text) => {
    const re = /\{\{\s*([^}\s]+)\s*\}\}/g
    let m
    const src = String(text == null ? '' : text)
    while ((m = re.exec(src))) if (found.indexOf(m[1]) < 0) found.push(m[1])
  }
  if (!draft) return found
  push(draft.url)
  for (const rows of [draft.params, draft.pathParams, draft.headers, draft.cookies]) {
    for (const r of Array.isArray(rows) ? rows : []) {
      push(r && r.key)
      push(r && r.value)
    }
  }
  if (draft.body) push(draft.body.content)
  if (draft.auth) {
    push(draft.auth.token)
    push(draft.auth.value)
  }
  return found
}

/** 当前环境 + 全局变量表（key -> value），只取 enabled !== false 的项。 */
export function varTable(project, envId) {
  const table = {}
  const globals = project && project.globals && Array.isArray(project.globals.variables) ? project.globals.variables : []
  for (const v of globals) if (v && v.enabled !== false && v.key) table[v.key] = v.value
  const envs = project && Array.isArray(project.environments) ? project.environments : []
  const env = envs.find((e) => e.id === envId) || envs.find((e) => e.isDefault) || envs[0]
  for (const v of env && Array.isArray(env.variables) ? env.variables : []) {
    if (v && v.enabled !== false && v.key) table[v.key] = v.value
  }
  return { table, env }
}

function joinUrl(baseUrl, url) {
  const raw = String(url || '')
  if (/^https?:\/\//i.test(raw)) return raw
  const base = String(baseUrl || '').replace(/\/+$/, '')
  if (!base) return raw
  return base + (raw.charAt(0) === '/' ? raw : '/' + raw)
}

/** 追加常用请求头：跳过已存在（key 大小写不敏感）的项，按清单顺序补最多 limit 条。 */
export function appendCommonHeaders(rows, limit = 3) {
  const list = Array.isArray(rows) ? rows.slice() : []
  const exists = (key) => list.some((r) => String((r && r.key) || '').trim().toLowerCase() === String(key).toLowerCase())
  let added = 0
  for (const h of Array.isArray(COMMON_HEADERS) ? COMMON_HEADERS : []) {
    if (added >= limit) break
    if (!h || !h.key || exists(h.key)) continue
    list.push({
      key: h.key,
      value: h.value == null ? '' : h.value,
      enabled: true,
      type: 'string',
      required: false,
      description: h.description == null ? '' : h.description,
    })
    added += 1
  }
  return list
}

/** JSON 美化；失败返回原文（原文/美化切换用）。 */
export function prettyJson(text) {
  if (text == null) return ''
  try {
    return JSON.stringify(JSON.parse(text), null, 2)
  } catch {
    return text == null ? '' : String(text)
  }
}

/** 由一次响应构造「响应示例」（契约 §2 endpoint.responses 行结构）。 */
export function responseExample(resp, name) {
  const headers = resp && resp.headers && typeof resp.headers === 'object'
    ? Object.keys(resp.headers).map((k) => ({ key: k, value: String(resp.headers[k]) }))
    : []
  return {
    id: '',
    name: name || '调试保存',
    code: Number(resp && resp.status) || 200,
    contentType: (resp && resp.headers && (resp.headers['content-type'] || resp.headers['Content-Type'])) || 'application/json',
    body: (resp && resp.body) || '',
    schema: null,
    headers,
    enabled: true,
    isDefault: false,
  }
}

export function DebugPage({ route, api }) {
  const rootRef = useRef(null)
  const abortRef = useRef({ cancelled: false })
  useEffect(() => applyTheme(rootRef.current), [])
  const apiRef = resolveApi() || api

  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState('')
  const [project, setProject] = useState(null)
  const [isMock, setIsMock] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [envId, setEnvId] = useState('')
  const [endpointId, setEndpointId] = useState(() => (route && route.arg) || '')
  // doc 页「发送」带过来的目标：项目与接口在项目列表加载完后自动打开（只消费一次）。
  const [target, setTarget] = useState(() => readDebugTarget())
  // 首次进入时优先用「暂存」草稿：用户上次没保存为用例的内容不该凭空消失。
  const [draft, setDraft] = useState(() => ({ ...blankDraft(), ...(readStoredDraft() || {}) }))
  const [tab, setTab] = useState('params')
  const [resp, setResp] = useState(null)
  const [sending, setSending] = useState(false)
  const [timeoutMs, setTimeoutMs] = useState(30000)
  // 请求行聚焦态：容器边框换主色（Apifox .url-col[data-focused=true]）
  const [urlFocused, setUrlFocused] = useState(false)
  // 左面板（live-measure §9）：接口目录树的折叠态与搜索关键字
  const [collapsed, setCollapsed] = useState({})
  const [endpointFilter, setEndpointFilter] = useState('')

  // 项目列表：默认不预选（与总览页一致）；未注入 api 时用文件内 mock 并标注「示例数据」。
  useEffect(() => {
    const storage = apiRef && apiRef.storage
    if (!storage || typeof storage.listProjects !== 'function') {
      setProject(MOCK_PROJECT)
      setIsMock(true)
      const envs = MOCK_PROJECT.environments
      const def = envs.find((e) => e.isDefault) || envs[0]
      setEnvId(def ? def.id : '')
      return undefined
    }
    let cancelled = false
    Promise.resolve()
      .then(() => storage.listProjects())
      .then((list) => {
        if (cancelled) return
        setProjects(Array.isArray(list) ? list : [])
        setIsMock(false)
        // 目标项目存在才自动打开（项目可能已被删除，此时退回空项目快捷请求）。
        if (target && target.projectId && Array.isArray(list) && list.some((p) => p && p.id === target.projectId)) {
          return Promise.resolve()
            .then(() => storage.getProject(target.projectId))
            .then((data) => {
              if (cancelled || !data) return
              setProjectId(target.projectId)
              setProject(data)
              const envs = Array.isArray(data.environments) ? data.environments : []
              const def = envs.find((e) => e.isDefault) || envs[0]
              setEnvId(def ? def.id : '')
              const list2 = Array.isArray(data.endpoints) ? data.endpoints : []
              const hit = target.endpointId ? list2.find((e) => e && e.id === target.endpointId) : null
              if (hit) {
                setEndpointId(hit.id)
                setDraft(emptyDraft(hit))
              }
              setTarget(null)
            })
        }
        return undefined
      })
      .catch((err) => {
        if (cancelled) return
        setProject(MOCK_PROJECT)
        setIsMock(true)
        setError('读取项目列表失败：' + errText(err))
      })
    return () => { cancelled = true }
  }, [apiRef, target])

  // 历史页「回放」写入的快照：进入本页时读一次，把 method/url/headers/body 填进草稿
  useEffect(() => {
    const snap = readReplay()
    if (!snap) return
    setDraft((prev) => ({
      ...prev,
      method: snap.method || prev.method,
      url: snap.url || prev.url,
      headers: Array.isArray(snap.headers) && snap.headers.length
        ? snap.headers.map((h) => ({ enabled: true, type: 'string', required: false, description: '', ...h }))
        : prev.headers,
      body: typeof snap.body === 'string' && snap.body
        ? { ...prev.body, type: prev.body.type === 'none' ? 'json' : prev.body.type, content: snap.body }
        : prev.body,
    }))
    try { localStorage.removeItem(REPLAY_KEY) } catch { /* 隐私模式忽略 */ }
  }, [])

  const endpoints = useMemo(() => (Array.isArray(project && project.endpoints) ? project.endpoints : []), [project])
  const envs = useMemo(() => (Array.isArray(project && project.environments) ? project.environments : []), [project])
  const { table, env } = useMemo(() => varTable(project, envId), [project, envId])
  const varRefs = useMemo(() => collectVarRefs(draft), [draft])
  const missingVars = useMemo(() => varRefs.filter((k) => !(k in table)), [varRefs, table])
  const finalUrl = useMemo(() => joinUrl(env && env.baseUrl, draft.url), [env, draft.url])

  const patch = (field, value) => setDraft((prev) => ({ ...prev, [field]: value }))
  const patchAuth = (field, value) => setDraft((prev) => ({ ...prev, auth: { ...prev.auth, [field]: value } }))
  const addCommonHeaders = () => setDraft((prev) => ({ ...prev, headers: appendCommonHeaders(prev.headers, 3) }))

  /** 选项目：拉全量 project，接口选择与草稿一起重置。 */
  const openProject = (id) => {
    setProjectId(id)
    setError('')
    setNotice('')
    setResp(null)
    if (!id) {
      setProject(null)
      setEndpointId('')
      setDraft(blankDraft())
      setEnvId('')
      return
    }
    const storage = apiRef && apiRef.storage
    if (!storage || typeof storage.getProject !== 'function') return
    Promise.resolve()
      .then(() => storage.getProject(id))
      .then((data) => {
        if (!data) return
        setProject(data)
        setIsMock(false)
        const list = Array.isArray(data.environments) ? data.environments : []
        const def = list.find((e) => e.isDefault) || list[0]
        setEnvId(def ? def.id : '')
      })
      .catch((err) => setError('读取项目失败：' + errText(err)))
  }

  /** 选接口：把接口定义填进草稿（快捷请求不受影响，选空即空白草稿）。 */
  const openEndpoint = (id) => {
    setEndpointId(id)
    setResp(null)
    setNotice('')
    const hit = endpoints.find((e) => e && e.id === id)
    setDraft(hit ? emptyDraft(hit) : blankDraft())
  }

  /**
   * 左面板树数据：搜索时只保留命中的接口，目录全保留（否则接口会挂到不存在的目录下）。
   * 目录树组件不接受过滤参数，故在此构造一份过滤后的 project 视图。
   */
  const treeProject = useMemo(() => {
    if (!project) return null
    const kw = String(endpointFilter || '').trim().toLowerCase()
    if (!kw) return project
    const endpoints = (Array.isArray(project.endpoints) ? project.endpoints : []).filter((e) => e && (
      String(e.name || '').toLowerCase().includes(kw)
      || String(e.url || '').toLowerCase().includes(kw)
      || String(e.method || '').toLowerCase().includes(kw)
    ))
    return { ...project, endpoints }
  }, [project, endpointFilter])

  /**
   * 左面板三层目录树（live-measure §7：模块 → 目录 → 接口，目录可继续嵌套）。
   * 结构与共享目录树组件同构（data-depth + .pp-tree-caret + 「名称(N)」拼进标题），
   * 但这里内联渲染：调试页的树要按搜索关键字过滤接口，并复用页内 collapsed / openEndpoint。
   */
  const renderTree = (proj) => {
    const folders = (Array.isArray(proj && proj.folders) ? proj.folders : []).filter(Boolean)
    const eps = (Array.isArray(proj && proj.endpoints) ? proj.endpoints : []).filter(Boolean)
    const byOrder = (a, b) => (Number(a && a.order) || 0) - (Number(b && b.order) || 0)
    const indent = (depth) => {
      const step = Math.max(0, (Number(depth) || 1) - 1)
      return step ? { paddingLeft: 'calc(var(--sp-4) * ' + step + ')' } : undefined
    }
    const endpointRow = (ep, depth) => (
      <div
        key={ep.id}
        className="pp-tree-row pp-tree-node"
        data-depth={depth}
        data-active={ep.id === endpointId ? 'true' : 'false'}
        style={indent(depth)}
        onClick={() => openEndpoint(ep.id)}
      >
        <span className="pp-method" data-method={ep.method}>{ep.method}</span>
        <span className="pp-ellipsis">{ep.name || '未命名接口'}</span>
      </div>
    )
    const folderRow = (folder, depth) => {
      const children = folders.filter((x) => x.parentId === folder.id).sort(byOrder)
      const own = eps.filter((x) => x.folderId === folder.id).sort(byOrder)
      const isCollapsed = Boolean(collapsed[folder.id])
      return (
        <div key={folder.id}>
          <div
            className="pp-tree-row pp-tree-node"
            data-depth={depth}
            style={indent(depth)}
            onClick={() => setCollapsed((prev) => ({ ...prev, [folder.id]: !prev[folder.id] }))}
          >
            <span className="pp-tree-caret">{isCollapsed ? '▸' : '▾'}</span>
            <span className="pp-ellipsis">{(folder.name || '未命名目录') + '(' + own.length + ')'}</span>
          </div>
          {isCollapsed ? null : (
            <div>
              {children.map((child) => folderRow(child, depth + 1))}
              {own.map((ep) => endpointRow(ep, depth + 1))}
            </div>
          )}
        </div>
      )
    }
    const tops = folders.filter((x) => x.parentId == null || x.parentId === '').sort(byOrder)
    const known = new Set(folders.map((x) => x.id))
    const loose = eps.filter((x) => x.folderId == null || x.folderId === '' || !known.has(x.folderId)).sort(byOrder)
    return (
      <div>
        <div className="pp-tree-group" data-depth="1">{(proj && proj.name) || '默认模块'}</div>
        {tops.map((folder) => folderRow(folder, 2))}
        {loose.length > 0 ? (
          <div>
            <div className="pp-tree-group" data-depth="2">未归类</div>
            {loose.map((ep) => endpointRow(ep, 3))}
          </div>
        ) : null}
      </div>
    )
  }
  /** 左面板动作：新建接口跳文档页（那里有完整的「新建接口」表单）。 */
  const gotoNewEndpoint = () => { window.location.hash = '#/doc?new=1' }

  // 左面板（live-measure §9：项目名行 40 + 搜索行 56 + 内容，与 components/PageSidebar.jsx 同构）
  const sidePanel = (
    <nav className="pp-panel" aria-label="接口目录">
      <div className="pp-sider-title">
        <span className="pp-sider-title-name">{project ? (project.name || project.id || '默认项目') : '默认项目'}</span>
        <span className="pp-sider-title-tag">{endpoints.length}</span>
      </div>
      <div className="pp-sider-tree">
        <div className="pp-sider-head">
          <input
            className="pp-input pp-input-sm"
            type="search"
            value={endpointFilter}
            placeholder="搜索接口 / URL"
            aria-label="搜索接口"
            onChange={(e) => setEndpointFilter(e.target.value)}
          />
          <button className="pp-btn pp-btn-sm pp-btn-primary" onClick={gotoNewEndpoint}>+ 新建接口</button>
        </div>
        {treeProject ? (
          <div className="pp-tree">{renderTree(treeProject)}</div>
        ) : (
          <EmptyState text="暂无项目" hint="在总览页新建项目后，这里显示接口目录" />
        )}
      </div>
    </nav>
  )
  const send = () => {
    const requestApi = apiRef && apiRef.request
    const cancelled = { cancelled: false }
    abortRef.current = cancelled
    setSending(true)
    setResp(null)
    setNotice('')
    const payload = {
      method: draft.method,
      url: finalUrl,
      params: (draft.params || []).filter((p) => p && p.enabled !== false && p.key),
      headers: (draft.headers || []).filter((h) => h && h.enabled !== false && h.key),
      body: draft.body,
      auth: draft.auth,
      timeoutMs: timeoutMs > 0 ? timeoutMs : 30000,
      preScript: draft.preScript || undefined,
      postScript: draft.postScript || undefined,
      assertions: Array.isArray(draft.assertions) && draft.assertions.length ? draft.assertions : undefined,
      variables: {
        globals: project && project.globals ? project.globals.variables || [] : [],
        environment: env && Array.isArray(env.variables) ? env.variables : [],
        local: [],
      },
      projectId: project && project.id ? project.id : '',
    }
    if (!String(draft.url || '').trim()) {
      setError('发送失败：先填写请求路径或完整 URL')
      setSending(false)
      return
    }
    if (!requestApi || typeof requestApi.send !== 'function') {
      // 无 api：本地 mock 响应（结构对齐契约 §4 request.send 返回值）
      setResp({
        status: /DELETE|PATCH/.test(draft.method) ? 204 : 200,
        statusText: 'OK (mock)',
        headers: { 'content-type': 'application/json' },
        body: '{\n  "code": 0,\n  "data": { "mock": true }\n}',
        bodySize: 128,
        timeMs: 42,
        request: { method: draft.method, url: finalUrl, headers: {}, body: '' },
        tests: [{ name: 'status 为 2xx', passed: true }],
        logs: [],
      })
      setSending(false)
      return
    }
    const wait = Number(draft.waitMs) > 0 ? Number(draft.waitMs) : 0
    Promise.resolve()
      .then(() => (wait > 0 ? new Promise((resolve) => setTimeout(resolve, wait)) : undefined))
      .then(() => requestApi.send(payload))
      .then((result) => {
        if (cancelled.cancelled) return
        setResp(result || {})
        setError('')
      })
      .catch((err) => {
        if (cancelled.cancelled) return
        setResp({ status: 0, statusText: '', headers: {}, body: '', bodySize: 0, timeMs: 0,
          error: { message: errText(err) } })
      })
      .finally(() => { if (!cancelled.cancelled) setSending(false) })
  }

  const cancel = () => {
    abortRef.current.cancelled = true
    setSending(false)
    setError('已取消本次发送（响应不再回填）')
  }

  /** 保存响应示例：接口有 id 时走 storage.saveResponse（契约 §3）。 */
  const saveExample = () => {
    const storage = apiRef && apiRef.storage
    if (!project || !draft.id) {
      setNotice('保存失败：先选择或保存一个接口')
      return
    }
    if (!storage || typeof storage.saveResponse !== 'function') {
      setNotice('保存失败：storage.saveResponse 不可用')
      return
    }
    const example = responseExample(resp, '调试 ' + new Date().toLocaleTimeString())
    Promise.resolve()
      .then(() => storage.saveResponse(project.id, draft.id, example))
      .then(() => { setNotice('已保存响应示例：' + example.code); setError('') })
      .catch((err) => setNotice('保存失败：' + errText(err)))
  }

  /** 保存草稿为接口（新建或更新，契约 §2 endpoint 结构）。 */
  const saveEndpoint = () => {
    const storage = apiRef && apiRef.storage
    if (!project || !project.id) {
      setNotice('保存失败：先选择项目')
      return
    }
    if (!storage || typeof storage.saveEndpoint !== 'function') {
      setNotice('保存失败：storage.saveEndpoint 不可用')
      return
    }
    const endpoint = {
      ...draft,
      name: draft.name || draft.method + ' ' + draft.url,
      body: { type: draft.body.type, content: draft.body.content, schema: null, examples: [] },
      mock: (endpoints.find((e) => e && e.id === draft.id) || {}).mock || { enabled: false, delayMs: 0, rules: [] },
      extractors: Array.isArray(draft.extractors) ? draft.extractors : [],
    }
    Promise.resolve()
      .then(() => storage.saveEndpoint(project.id, endpoint))
      .then((saved) => {
        const final = saved && saved.id ? saved : endpoint
        setProject((prev) => (prev ? {
          ...prev,
          endpoints: prev.endpoints && prev.endpoints.some((e) => e && e.id === final.id)
            ? prev.endpoints.map((e) => (e && e.id === final.id ? final : e))
            : (prev.endpoints || []).concat([final]),
        } : prev))
        setEndpointId(final.id || '')
        setDraft((prev) => ({ ...prev, id: final.id || prev.id }))
        setNotice('已保存：' + (final.name || ''))
        setError('')
      })
      .catch((err) => setNotice('保存失败：' + errText(err)))
  }

  /** 暂存：只写 localStorage（key postapi.debug.draft），不落盘到项目——Apifox「暂存」的语义。 */
  const stageDraft = () => {
    const ok = writeStoredDraft(draft)
    if (ok) {
      setNotice('已暂存到本地草稿（不落盘项目）')
      setError('')
    } else {
      setNotice('暂存失败：当前环境不支持 localStorage')
    }
  }

  const canSaveExample = Boolean(
    resp && resp.status && draft.id && apiRef && apiRef.storage && typeof apiRef.storage.saveResponse === 'function',
  )

  const tabBody = (
    <div className="pp-debug-tabbody">
      {tab === 'params' ? (
        // Apifox .parameters：两个 .subTitle 小节（Path 参数 / Query 参数，14px 无竖线），
        // 各自下面跟一个 .tableWrapper 表格外框；外层 .pp-tab-pane 与其余 7 个页签共用内边距。
        <div className="pp-tab-pane">
          <div className="pp-subtitle">Path 参数</div>
          <div className="pp-table-wrap">
            <ParamTable rows={draft.pathParams} onChange={(rows) => patch('pathParams', rows)} emptyText="无 Path 参数" />
          </div>
          <div className="pp-subtitle">Query 参数</div>
          <div className="pp-table-wrap">
            <ParamTable rows={draft.params} onChange={(rows) => patch('params', rows)} emptyText="无 Query 参数" />
          </div>
        </div>
      ) : null}

      {tab === 'body' ? (
        // Apifox Body 页签没有小节标题：直接是 .requestBodyType 类型行 + .request-body-content 内容区，
        // 两者都由 BodyEditor 自己渲染（.pp-body-head / .pp-body-content）。
        <div className="pp-tab-pane">
          <BodyEditor value={draft.body} onChange={(next) => patch('body', next)} />
        </div>
      ) : null}

      {tab === 'headers' ? (
        // Apifox .headerLabel：表格上方一行表头（1px 下边框），「+ 常用请求头」就收在这行里。
        <div className="pp-tab-pane">
          <div className="pp-table-head">
            <span>请求头</span>
            <button className="pp-btn pp-btn-link" onClick={addCommonHeaders} title="追加 3 条常用请求头">+ 常用请求头</button>
          </div>
          <div className="pp-table-wrap">
            <ParamTable
              rows={draft.headers}
              onChange={(rows) => patch('headers', rows)}
              suggest={filterHeaders}
              emptyText="无请求头"
            />
          </div>
        </div>
      ) : null}

      {tab === 'cookies' ? (
        <div className="pp-tab-pane">
          <div className="pp-subtitle">Cookies</div>
          <div className="pp-table-wrap">
            <ParamTable rows={draft.cookies} onChange={(rows) => patch('cookies', rows)} emptyText="无 Cookies" />
          </div>
        </div>
      ) : null}

      {tab === 'auth' ? (
        // Apifox 认证页：.subTitle「认证类型」小节标题（无竖线）→ 类型行 → .dashLine →
        // 按类型渲染的字段行，字段之间也用 .dashLine 分隔；无认证时给居中空态（.request-body-none-wrap）。
        <div className="pp-tab-pane">
          <div className="pp-subtitle">认证类型</div>
          <div className="pp-form-row">
            <label className="pp-form-label">类型</label>
            <select className="pp-select" value={draft.auth.type} onChange={(e) => patchAuth('type', e.target.value)}>
              {AUTH_TYPES.map((t) => <option key={t} value={t}>{AUTH_LABEL[t] || t}</option>)}
            </select>
          </div>
          {draft.auth.type === 'none' ? (
            <div className="pp-request-none">无需认证</div>
          ) : (
            <div>
              <div className="pp-dashline" />
              {draft.auth.type === 'bearer' ? (
                <div className="pp-form-row">
                  <label className="pp-form-label">Token</label>
                  <input className="pp-input pp-input-mono" style={{ flex: 1 }} value={draft.auth.token}
                    onChange={(e) => patchAuth('token', e.target.value)} />
                </div>
              ) : null}
              {draft.auth.type === 'basic' ? (
                <div>
                  <div className="pp-form-row">
                    <label className="pp-form-label">用户名</label>
                    <input className="pp-input pp-input-mono" style={{ flex: 1 }} value={draft.auth.username}
                      onChange={(e) => patchAuth('username', e.target.value)} />
                  </div>
                  <div className="pp-dashline" />
                  <div className="pp-form-row">
                    <label className="pp-form-label">密码</label>
                    <input className="pp-input pp-input-mono" style={{ flex: 1 }} value={draft.auth.password}
                      onChange={(e) => patchAuth('password', e.target.value)} />
                  </div>
                </div>
              ) : null}
              {draft.auth.type === 'apikey' ? (
                <div>
                  <div className="pp-form-row">
                    <label className="pp-form-label">Key</label>
                    <input className="pp-input pp-input-mono" style={{ flex: 1 }} value={draft.auth.key}
                      onChange={(e) => patchAuth('key', e.target.value)} />
                  </div>
                  <div className="pp-dashline" />
                  <div className="pp-form-row">
                    <label className="pp-form-label">Value</label>
                    <input className="pp-input pp-input-mono" style={{ flex: 1 }} value={draft.auth.value}
                      onChange={(e) => patchAuth('value', e.target.value)} />
                  </div>
                  <div className="pp-dashline" />
                  <div className="pp-form-row">
                    <label className="pp-form-label">位置</label>
                    <select className="pp-select" value={draft.auth.addTo} onChange={(e) => patchAuth('addTo', e.target.value)}>
                      <option value="header">header</option>
                      <option value="query">query</option>
                    </select>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : null}

      {/* 前置操作（Apifox preProcessor）：只给前置脚本块 + 断言 + 等待时间，不要后置脚本、不要提取变量。 */}
      {tab === 'pre' ? (
        <div className="pp-tab-pane">
          <ScriptPanel
            showExtractors={false}
            showPost={false}
            value={{ preScript: draft.preScript, postScript: '', assertions: [], waitMs: draft.waitMs }}
            onChange={(next) => setDraft((prev) => ({ ...prev, preScript: next.preScript, waitMs: next.waitMs }))}
          />
        </div>
      ) : null}

      {/* 后置操作（Apifox postProcessor）：后置脚本 + 断言 + 提取变量，不要前置脚本。 */}
      {tab === 'post' ? (
        <div className="pp-tab-pane">
          <ScriptPanel
            showPre={false}
            value={{ preScript: '', postScript: draft.postScript, assertions: draft.assertions, extractors: draft.extractors, waitMs: 0 }}
            onChange={(next) => setDraft((prev) => ({
              ...prev,
              postScript: next.postScript,
              assertions: next.assertions,
              extractors: next.extractors || [],
            }))}
          />
        </div>
      ) : null}

      {tab === 'settings' ? (
        <div className="pp-tab-pane">
          <div className="pp-group-title">发送设置</div>
          <div className="pp-form-row">
            <label className="pp-form-label">超时 (ms)</label>
            <input className="pp-input pp-input-sm" style={{ flex: 1, maxWidth: 160 }} value={String(timeoutMs)}
              onChange={(e) => setTimeoutMs(Number(e.target.value.replace(/[^0-9]/g, '')) || 0)} />
          </div>
          <div className="pp-form-row">
            <label className="pp-form-label">等待 (ms)</label>
            <input className="pp-input pp-input-sm" style={{ flex: 1, maxWidth: 160 }} value={String(draft.waitMs || 0)}
              onChange={(e) => patch('waitMs', Number(e.target.value.replace(/[^0-9]/g, '')) || 0)} />
          </div>
          <div className="pp-dashline" />
          <div className="pp-group-title">请求概览</div>
          <div className="pp-table-wrap">
            <table className="pp-table">
              <tbody>
                <tr><td className="pp-meta">方法</td><td><span className="pp-method" data-method={draft.method}>{draft.method}</span></td></tr>
                <tr><td className="pp-meta">完整 URL</td><td className="pp-mono pp-ellipsis">{finalUrl || '（未填写）'}</td></tr>
                <tr><td className="pp-meta">环境</td><td>{env ? env.name : '（无环境）'}</td></tr>
                <tr>
                  <td className="pp-meta">变量</td>
                  <td>{varRefs.length
                    ? varRefs.join('、') + (missingVars.length ? '（未定义：' + missingVars.join('、') + '）' : '（均已定义）')
                    : '无'}</td>
                </tr>
                <tr>
                  <td className="pp-meta">已启用参数</td>
                  <td>
                    {(draft.params || []).filter((p) => p && p.enabled !== false && p.key).length} 个 Query /{' '}
                    {(draft.pathParams || []).filter((p) => p && p.enabled !== false && p.key).length} 个 Path
                  </td>
                </tr>
                <tr>
                  <td className="pp-meta">已启用请求头</td>
                  <td>{(draft.headers || []).filter((h) => h && h.enabled !== false && h.key).length} 个</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  )

  return (
    <div className="pp-scope pp-page-flush" data-page="debug" ref={rootRef}>
      {/* 两栏（live-measure §9）：左接口目录树 270 + 右调试台 */}
      <div className="pp-split">
        {sidePanel}
        <div className="pp-pane" style={{ padding: 0, minHeight: 0, overflow: 'auto' }}>
      <div className="pp-debug-page">
        {/* topBar（Apifox .topBar-eO3kd2）：绝对定位在右上角，top 0 / right 10 / height 54 / z-index 9。
            里面是环境 / 项目 / 接口选择 + 保存 / 运行 / 更多 三个 70px 按钮。
            「接口文档」「请求历史」不属于 Apifox 调试台，收进「更多」下拉，不占页头。 */}
        <div className="pp-debug-topbar">
          <input
            className="pp-input pp-debug-name"
            placeholder="未命名接口"
            value={draft.name}
            onChange={(e) => patch('name', e.target.value)}
            aria-label="接口名称"
          />
          <div className="pp-debug-actions">
            <button className="pp-btn pp-btn-sm pp-btn-primary" onClick={saveEndpoint} title="保存为接口">保存</button>
            <button className="pp-btn pp-btn-sm" onClick={send} disabled={sending} title="运行本次请求">运行</button>
            <details className="pp-debug-more">
              <summary className="pp-btn pp-btn-sm">更多</summary>
              <a className="pp-btn-link" href="#/doc">接口文档</a>
              <a className="pp-btn-link" href="#/history">请求历史</a>
            </details>
          </div>
        </div>

        {/* 上下文行：项目 / 接口 / 环境 + 接口名。
            Apifox 把这些选择器放在绝对定位的 topBar 里，但 600px 容器里
            3 个下拉 + 3 个按钮同排会把每个下拉压成「暂无…」；
            拆成「topBar 只放动作按钮 + 这一行放选择器」两行，每个控件都有可读宽度。 */}
        <div className="pp-debug-meta">
          <select
            className="pp-select"
            value={projectId}
            onChange={(e) => openProject(e.target.value)}
            aria-label="当前项目"
          >
            <option value="">{projects.length ? '请选择项目' : '暂无项目'}</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.name || p.id}</option>)}
          </select>
          <select
            className="pp-select"
            value={endpointId}
            onChange={(e) => openEndpoint(e.target.value)}
            aria-label="当前接口"
          >
            <option value="">快捷请求（不选接口）</option>
            {endpoints.map((e) => <option key={e.id} value={e.id}>{(e.method || 'GET') + ' ' + (e.name || e.url || e.id)}</option>)}
          </select>
          <select className="pp-select" value={envId} onChange={(e) => setEnvId(e.target.value)} aria-label="环境">
            {envs.length === 0 ? <option value="">（无环境）</option> : null}
            {envs.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </div>

        {/* 请求行（Apifox .main-input-bar）：方法 + baseUrl + 路径收进一个 32px 灰底胶囊容器，
            发送组独立在右（主按钮 + 28px 图标按钮）。灰底把「一个请求地址」框成整体。 */}
        <div className="pp-url-row">
          <div className="pp-url-bar" data-focused={urlFocused ? 'true' : 'false'}>
            <select
              className="pp-select pp-url-method"
              data-method={draft.method}
              value={draft.method}
              onChange={(e) => patch('method', e.target.value)}
              aria-label="请求方法"
            >
              {METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
            <span className="pp-url-pill" title={env && env.baseUrl ? env.baseUrl : '未配置 baseUrl'}>
              {env && env.baseUrl ? env.baseUrl : '未配置 baseUrl'}
            </span>
            <input
              className="pp-input"
              value={draft.url}
              placeholder="/api/v1/... 或 https://TARGET/endpoint，支持 {{var}}"
              onChange={(e) => patch('url', e.target.value)}
              onFocus={() => setUrlFocused(true)}
              onBlur={() => setUrlFocused(false)}
              aria-label="请求路径"
            />
          </div>
          {/* 发送区（Apifox 实测：发 送 · 暂 存 · 保存为用例 三个并排文字按钮，
              live-measure §3）：主按钮发送、次按钮暂存草稿、次按钮保存为用例。
              发送中时主按钮变「取消」，原来那个 28px × 图标按钮的职责收进来。 */}
          <span className="pp-send-bar">
            <button
              className="pp-btn pp-btn-primary"
              onClick={sending ? cancel : send}
              disabled={!sending && !String(draft.url || '').trim()}
              title={sending ? '取消本次发送' : (String(draft.url || '').trim() ? '发送本次请求' : '先填写请求路径')}
            >
              {sending ? '取消' : '发送'}
            </button>
            <button className="pp-btn" onClick={stageDraft} title="暂存到本地草稿，不落盘项目">暂存</button>
            <button className="pp-btn" onClick={saveEndpoint} title="保存为用例（落盘为接口）">保存为用例</button>
          </span>
        </div>

        {finalUrl ? (
          <p className="pp-debug-url-full" title={finalUrl}>{finalUrl}</p>
        ) : null}

        {isMock ? (
          <p className="pp-note pp-note-warn">示例数据 — window.__postapiApi 未注入或读取失败，发送将返回 mock 响应</p>
        ) : null}
        {/* 提示降为单行小字：整块 note 会占掉一张卡片的高度，而这条信息只值一行 */}
        {!project && !isMock ? (
          <p className="pp-debug-hint">
            未选择项目，可直接填完整 URL 调试（快捷请求），或到
            <a className="pp-btn-link" href="#/doc">接口文档</a>
            选一个接口
          </p>
        ) : null}
        {error ? <p className="pp-note pp-note-bad">{error}</p> : null}
        {notice ? <p className="pp-note">{notice}</p> : null}

        {/* 调试主体：.pp-debug-split 语义改为「调试主体」，不再带外层卡片样式。
            tabBar 40px → 页签体 → 虚线分隔 → 响应区，全部直接铺在 .apiCase 上。 */}
        <div className="pp-debug-split">
          {/* 二级页签条（Params/Body/Headers/Cookies/Auth/前置/后置/设置）：
              Apifox .httpApi_tabConfig_container 实测 48px（live-measure §2），走 .pp-tabs-lg；
              响应区的三级页签仍用 40px 的 .pp-tabs。 */}
          <div className="pp-tabs pp-tabs-lg pp-tabs-scroll">
            {TABS.map((t) => (
              <button key={t.id} className="pp-tab" data-active={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
          </div>

          <section className="pp-pane pp-debug-request">
            {tabBody}
          </section>

          <div className="pp-dashline" />

          <section className="pp-pane pp-debug-response">
            {canSaveExample ? (
              <div className="pp-debug-meta">
                <button className="pp-btn pp-btn-sm" onClick={saveExample}>保存响应示例</button>
              </div>
            ) : null}
            {resp && resp.status && !draft.id ? (
              <p className="pp-meta">当前是快捷请求：选择或保存一个接口后才能保存响应示例</p>
            ) : null}
            <ResponsePanel resp={resp} sending={sending} onCancel={cancel} />
          </section>
        </div>
      </div>
        </div>
      </div>
    </div>
  )
}