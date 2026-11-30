// settings.jsx — 项目设置页（对齐 Apifox 2.8.55「项目设置」：左菜单 + 右分组表单）
// 自注册：模块求值期入队 __postapiQueue
// 存储路径由 host 构造参数注入（页面只读展示）；其余设置经 api.storage.saveProjectSettings 落盘
// Apifox 取证（.research/apifox/app/dist/renderer/async_panel_settings.b8c96200.css）：
//   .formItem-LC5_OA 行间距 16、.title-BHDEFI 组标题 14/500、.description-wJZyFP 组说明 14 次级色，
//   每组是「标题 → 说明 → 若干表单行」；左侧是分组菜单（.pp-settings-menu）。
// live-measure.md §9：左面板 270px（--sider-w）、项目名行 40（--ctl-h-lg）、搜索行 32（--ctl-h）、
//   树/菜单行 29px（--tree-row-h）、分组行 35px（--tree-group-h）。
// 视觉基线：docs/apifox-research/live-measure.md —— .pp-split / .pp-sider-head / .pp-settings-group
import React, { useEffect, useRef, useState } from 'react'
import { applyTheme, readLocale, readTheme, saveLocale, saveTheme } from './theme.js'

;(window.__postapiQueue = window.__postapiQueue || []).push(['settings', SettingsPage]) // 注册表就绪前入队

const DEFAULT_STORE_ROOT = 'E:/User/文档/api'
const DEFAULT_SETTINGS = { mockPort: 4010, proxyUrl: '', requestTimeoutMs: 30000, historyLimit: 200 }

/** 设置分组（左侧菜单项；id 与渲染分组一一对应）。 */
const GROUPS = [
  { id: 'all', label: '全部设置' },
  { id: 'basic', label: '基础信息' },
  { id: 'request', label: '请求设置' },
  { id: 'mock', label: 'Mock 设置' },
  { id: 'data', label: '数据目录' },
  { id: 'collab', label: '协作（规划中）' },
]

/** 项目设置规整：数字项转 number 并夹到合法区间，代理留空即无代理。 */
export function normalizeSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {}
  const num = (v, fallback) => {
    const n = Number(v)
    return Number.isFinite(n) && n >= 0 ? n : fallback
  }
  return {
    mockPort: Math.min(65535, Math.max(1, Math.round(num(src.mockPort, DEFAULT_SETTINGS.mockPort)))),
    proxyUrl: String(src.proxyUrl || ''),
    requestTimeoutMs: Math.max(1000, Math.round(num(src.requestTimeoutMs, DEFAULT_SETTINGS.requestTimeoutMs))),
    historyLimit: Math.max(1, Math.round(num(src.historyLimit, DEFAULT_SETTINGS.historyLimit))),
  }
}

/** 存储路径展示值：host 注入优先，其次本地草稿，最后契约默认值。 */
export function storeRootOf(injected) {
  if (typeof injected === 'string' && injected.trim()) return injected
  try {
    const draft = typeof localStorage !== 'undefined' ? localStorage.getItem('postapi.settings.storeRoot') : null
    return draft || DEFAULT_STORE_ROOT
  } catch {
    return DEFAULT_STORE_ROOT
  }
}

function errText(err) {
  return err && err.message ? err.message : String(err)
}

export function SettingsPage(props) {
  const rootRef = useRef(null)
  const api = (props && props.api) || (typeof window !== 'undefined' ? window.__postapiApi : undefined)
  const storage = api && api.storage
  // 默认态：项目列表为空、当前项目为空（用户自己选）
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState('')
  // 存储根目录：props.storeRoot（宿主注入）优先，其次 api.storeRoot，最后契约默认值
  const [storeRoot] = useState(() => storeRootOf((props && props.storeRoot) || (api && api.storeRoot)))
  const [theme, setTheme] = useState(readTheme)
  const [locale, setLocale] = useState(readLocale)
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  // 脏标记：与最近一次落盘/载入的规整结果比对，只有真的改过才允许保存
  const [savedSnapshot, setSavedSnapshot] = useState(() => JSON.stringify(normalizeSettings(DEFAULT_SETTINGS)))
  const settingsKey = JSON.stringify(normalizeSettings(settings))
  const dirty = settingsKey !== savedSnapshot
  const [isMock, setIsMock] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  // 默认「全部设置」：一屏看到所有分组（Apifox 左菜单点某项只显示该项，这里保留切换能力）
  const [group, setGroup] = useState('all')
  const [menuFilter, setMenuFilter] = useState('')

  useEffect(() => {
    applyTheme(rootRef.current)
  }, [])

  // storeRoot 经 /health 异步回填（installApi 拉取），挂载后短轮询等它到位；
  // 4s 内没等到就保持本地草稿/默认值，不再无限轮询。
  useEffect(() => {
    if (api && typeof api.storeRoot === 'string' && api.storeRoot.trim()) return undefined
    if (typeof setInterval !== 'function') return undefined // 渲染冒烟 stub 无定时器：跳过轮询（功能路径不受影响）
    let tries = 0
    const id = setInterval(() => {
      tries += 1
      const value = api && api.storeRoot
      if (typeof value === 'string' && value.trim()) {
        setStoreRoot(value)
        clearInterval(id)
        return
      }
      if (tries > 20) clearInterval(id)
    }, 200)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== 'function') return
      try {
        const list = await storage.listProjects()
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list)
          setProjectId(list[0].id)
          setIsMock(false)
          if (typeof storage.getProject === 'function') {
            const loaded = await storage.getProject(list[0].id)
            if (loaded && loaded.settings) {
              const payload = normalizeSettings(loaded.settings)
              setSettings(payload)
              setSavedSnapshot(JSON.stringify(payload))
            }
          }
        } else {
          setIsMock(false)
        }
      } catch (err) {
        setError('加载设置失败：' + errText(err))
      }
    }
    boot()
  }, [])

  const patch = (p) => { setSettings({ ...settings, ...p }); setNotice('') }

  // 主题/语言即时生效并写本地草稿（theme.js 既有机制）；提示显示用户所选 label
  const applyThemeChoice = (value) => {
    setTheme(value)
    saveTheme(value)
    if (rootRef.current) rootRef.current.setAttribute('data-theme', value)
    setNotice('主题已切换：' + (value === 'dark' ? '深色' : '浅色'))
  }
  const applyLocaleChoice = (value) => {
    setLocale(value)
    saveLocale(value)
    setNotice('语言已切换：' + (value === 'zh-CN' ? '简体中文' : 'English'))
  }

  const persist = async () => {
    if (!storage || typeof storage.saveProjectSettings !== 'function') {
      setError('当前桥未提供 api.storage.saveProjectSettings，设置仅保存在页面内')
      return
    }
    setError('')
    setNotice('')
    try {
      const payload = normalizeSettings(settings)
      await storage.saveProjectSettings(projectId, payload)
      setSettings(payload)
      setSavedSnapshot(JSON.stringify(payload))
      setNotice('已保存项目设置')
    } catch (err) {
      setError('保存设置失败：' + errText(err))
    }
  }

  const reloadProject = async (id) => {
    if (!storage || typeof storage.getProject !== 'function') {
      setError('当前桥未提供 api.storage.getProject')
      return
    }
    setError('')
    setNotice('')
    try {
      const loaded = await storage.getProject(id)
      if (loaded) setSettings(normalizeSettings(loaded.settings))
      setNotice('已载入项目设置')
    } catch (err) {
      setError('载入设置失败：' + errText(err))
    }
  }

  const kw = menuFilter.trim()
  const visibleGroups = GROUPS.filter((g) => !kw || g.label.includes(kw))
  const projectName = (projects.find((p) => p.id === projectId) || {}).name || '默认项目'

  return (
    <div className="pp-scope pp-page-flush" data-page="settings" ref={rootRef}>
      {/* 两栏标准形态（live-measure §9）：左面板 270 通高整列 + 右列内容，页头在右列内。
          与 overview / doc / debug / history / search 五页逐字同构——
          此前 settings 是「页头横跨全宽 + 页头下才是两栏」，左面板从 y195 才开始，
          与 Apifox「左面板 y41 通高」不符。 */}
      <div className="pp-split">
        <nav className="pp-panel" aria-label="设置分组">
          <div className="pp-sider-title">
            <span className="pp-sider-title-name">{projectName}</span>
            <span className="pp-sider-title-tag">{GROUPS.length} 个分组</span>
          </div>
          <div className="pp-sider-tree">
            <div className="pp-sider-head">
              <input className="pp-input pp-input-sm" type="search" placeholder="搜索分组" value={menuFilter}
                aria-label="搜索分组"
                onChange={(e) => setMenuFilter(e.target.value)} />
            </div>
            {visibleGroups.map((g) => (
              <div key={g.id} className="pp-settings-menu-item" data-active={group === g.id ? 'true' : 'false'}
                onClick={() => { setGroup(g.id); setNotice('') }}>
                {g.label}
              </div>
            ))}
            {visibleGroups.length === 0 ? <div className="pp-meta">没有匹配的分组</div> : null}
          </div>
        </nav>

        <div className="pp-pane" style={{ padding: 0, minHeight: 0, overflow: 'auto' }}>
      <div className="pp-overview-head">
        <span className="pp-overview-title">设置</span>
        <div className="pp-overview-actions">
          <label className="pp-meta">项目</label>
          <select className="pp-select" value={projectId}
            onChange={(e) => { const v = e.target.value; setProjectId(v); reloadProject(v) }}>
            <option value="">{projects.length ? '请选择项目' : '暂无项目'}</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.name || p.id}</option>)}
          </select>
          {dirty ? <span className="pp-pill pp-pill-warn">未保存</span> : null}
          <button className="pp-btn pp-btn-primary" onClick={persist} disabled={!dirty}>保存项目设置</button>
        </div>
      </div>
      <div className="pp-overview-content">
        <div className="pp-toolbar">
          <span className="pp-meta">
            {isMock
              ? '示例数据 — api.storage 不可用，项目设置项为文件内默认值'
              : '数据来源：api.storage（getProject / saveProjectSettings）'}
          </span>
          <span className="pp-toolbar-spacer" />
          <span className="pp-meta">{projectId ? '当前项目：' + projectId : '未选择项目'}</span>
        </div>
        {error ? <div className="pp-note pp-note-bad">{error}</div> : null}
        {notice ? <div className="pp-note pp-note-ok">{notice}</div> : null}

        {/* 右列内容：分组表单（左面板已在 .pp-split 第一列）；数字项失焦按 normalizeSettings 规整（对齐 master 防脏值） */}
        <div>
            {group === 'all' || group === 'basic' ? (
              <div className="pp-settings-group">
                <div className="pp-settings-group-title">基础信息</div>
                <p className="pp-settings-group-desc">外观与语言存在本机草稿（localStorage），不随项目文件同步</p>
                <div className="pp-form-row">
                  <label className="pp-form-label">主题</label>
                  <select className="pp-select" value={theme} onChange={(e) => applyThemeChoice(e.target.value)}>
                    <option value="light">浅色</option>
                    <option value="dark">深色</option>
                  </select>
                </div>
                <div className="pp-form-row">
                  <label className="pp-form-label">语言</label>
                  <select className="pp-select" value={locale} onChange={(e) => applyLocaleChoice(e.target.value)}>
                    <option value="zh-CN">简体中文</option>
                    <option value="en">English</option>
                  </select>
                </div>
                <div className="pp-form-row">
                  <label className="pp-form-label">项目</label>
                  <span className="pp-meta">{projectId || '（未选择项目）'}</span>
                </div>
              </div>
            ) : null}

            {group === 'all' || group === 'request' ? (
              <div className="pp-settings-group">
                <div className="pp-settings-group-title">请求设置</div>
                <p className="pp-settings-group-desc">发送请求时的超时、代理与历史保留条数</p>
                <div className="pp-form-row">
                  <label className="pp-form-label">超时 (ms)</label>
                  <input className="pp-input pp-input-mono" inputMode="numeric" value={settings.requestTimeoutMs}
                    onBlur={() => patch(normalizeSettings(settings))}
                    onChange={(e) => patch({ requestTimeoutMs: e.target.value })} />
                </div>
                <div className="pp-form-row">
                  <label className="pp-form-label">代理</label>
                  <input className="pp-input pp-input-mono" placeholder="http://127.0.0.1:7890（留空为直连）"
                    value={settings.proxyUrl} onChange={(e) => patch({ proxyUrl: e.target.value })} />
                </div>
                <div className="pp-form-row">
                  <label className="pp-form-label">历史条数</label>
                  <input className="pp-input pp-input-mono" inputMode="numeric" value={settings.historyLimit}
                    onBlur={() => patch(normalizeSettings(settings))}
                    onChange={(e) => patch({ historyLimit: e.target.value })} />
                </div>
              </div>
            ) : null}

            {group === 'all' || group === 'mock' ? (
              <div className="pp-settings-group">
                <div className="pp-settings-group-title">Mock 设置</div>
                <p className="pp-settings-group-desc">本地 Mock 服务监听端口（1~65535），保存后下次启动生效</p>
                <div className="pp-form-row">
                  <label className="pp-form-label">Mock 端口</label>
                  <input className="pp-input pp-input-mono" inputMode="numeric" value={settings.mockPort}
                    onBlur={() => patch(normalizeSettings(settings))}
                    onChange={(e) => patch({ mockPort: e.target.value })} />
                </div>
                <div className="pp-form-row">
                  <label className="pp-form-label">Mock 地址</label>
                  <span className="pp-mono pp-ellipsis">
                    {'http://127.0.0.1:' + normalizeSettings(settings).mockPort + '/mock/' + (projectId || '<projectId>')}
                  </span>
                </div>
              </div>
            ) : null}

            {group === 'all' || group === 'data' ? (
              <div className="pp-settings-group">
                <div className="pp-settings-group-title">数据目录</div>
                <p className="pp-settings-group-desc">存储根目录由 host 构造参数注入（createStorageService(basePath)），页面只读展示</p>
                <div className="pp-form-row">
                  <label className="pp-form-label">存储路径</label>
                  <input className="pp-input pp-input-mono" readOnly value={storeRoot} />
                </div>
                <div className="pp-form-row">
                  <label className="pp-form-label">项目文件</label>
                  <span className="pp-mono pp-ellipsis">
                    {storeRoot + '/' + (projectId || '<projectId>') + '/project.json'}
                  </span>
                </div>
              </div>
            ) : null}

            {group === 'all' || group === 'collab' ? (
              <div className="pp-settings-group">
                <div className="pp-settings-group-title">协作（规划中）</div>
                <p className="pp-muted">
                  成员管理、变更历史与审计日志为 P2 占位：本插件无服务端，不做云端账号 / 团队同步 / 审计日志。
                </p>
              </div>
            ) : null}
        </div>
      </div>

        </div>
      </div>
    </div>
  )
}
