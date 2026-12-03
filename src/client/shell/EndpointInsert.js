/**
 * 接口 → 会话输入框引用插入（react 零依赖，node 可直测）。
 *
 * 交互契约（用户澄清后的主路径）：接口列表里名称前的 @ 标识，单击即把该接口
 * 作为蓝色 file chip 插进「当前可见会话」的输入框。
 *
 * 官方接缝（0.2.2-rc.5 核实）：
 * - 输入框 chip 插入走会话作用域 bail 事件 `slash/input-insert-reference`
 *   （ui-input-trigger 控制器同款：actx.bail(actx, 事件, { reference, span }) === true 表示已应用）；
 *   conversation 的 input hub 在会话作用域监听它并调 shell.insertReference（相位 + 草稿版本 CAS）。
 * - span 用 inputActions.captureInsertion()（官方「Insert asynchronous text」流程的
 *   「revision-guarded copy of the current editor selection」）。
 * - 会话作用域 ctx 由 ctx.sessions.scope(sessionId) 解析（ui-skill 同款）。
 * - sessionId / inputActions 来自 conversation.composer.dock 席位（本插件徽章组件桥接，
 *   见 EndpointSource.js：composer 徽章挂在「当前可见会话」的输入框上，天然指向活跃会话）。
 */
import { makeEndpointRef, readEndpointRef, endpointMention } from './EndpointMention.js'

/** 桥挂载点（window.__postapiComposer = { sessionId, inputActions }，由 composer 徽章写入）。 */
function composerBridge() {
  if (typeof window === 'undefined') return undefined
  const bridge = window.__postapiComposer
  if (!bridge || typeof bridge.sessionId !== 'string' || bridge.sessionId === '') return undefined
  if (!bridge.inputActions || typeof bridge.inputActions.captureInsertion !== 'function') return undefined
  return bridge
}

/** 会话作用域 ctx（window.__postapiSessions = ctx.sessions，由 installEndpointReferences 写入）。 */
function sessionsFace() {
  if (typeof window === 'undefined') return undefined
  const sessions = window.__postapiSessions
  return sessions && typeof sessions.scope === 'function' ? sessions : undefined
}

/** 当前是否具备插入条件（有可见会话输入框 + 会话作用域）。页面可用它决定 @ 标识是否可点。 */
export function canInsertEndpointReference() {
  return composerBridge() !== undefined && sessionsFace() !== undefined
}

/**
 * 把一个接口作为引用 chip 插入当前可见会话的输入框。
 * @param item - { projectId, id, name, method, url }（listEndpoints 摘要或页面内接口对象）。
 * @returns { ok, reason? }：ok=true 已插入；refused=输入框正在提交/版本变化被拒；
 *   no-composer=当前没有可见会话输入框；no-scope=会话作用域不可用。
 */
export function insertEndpointReference(item) {
  const bridge = composerBridge()
  if (!bridge) return { ok: false, reason: 'no-composer' }
  const sessions = sessionsFace()
  const actx = sessions ? sessions.scope(bridge.sessionId) : undefined
  if (!actx || typeof actx.bail !== 'function') return { ok: false, reason: 'no-scope' }
  const ref = makeEndpointRef(item)
  const payload = readEndpointRef(ref)
  if (!payload) return { ok: false, reason: 'bad-item' }
  let span
  try {
    span = bridge.inputActions.captureInsertion()
  } catch {
    return { ok: false, reason: 'no-span' }
  }
  const reference = {
    source: 'postapi',
    ref,
    label: payload.n || payload.e,
    appearance: 'file',
    clipboardText: endpointMention(payload),
  }
  try {
    // ui-input-trigger 控制器同款分发形态：bail 返回 true = input hub 已应用插入。
    const applied = actx.bail(actx, 'slash/input-insert-reference', { reference, span }) === true
    return applied ? { ok: true } : { ok: false, reason: 'refused' }
  } catch {
    return { ok: false, reason: 'emit-failed' }
  }
}

/** 接口行的 @ 标识点击处理器（react 侧用；阻断冒泡避免触发行自身的选中/跳转）。 */
export function endpointAtClickHandler(item) {
  return (event) => {
    if (event && typeof event.stopPropagation === 'function') event.stopPropagation()
    if (event && event.preventDefault) event.preventDefault()
    const result = insertEndpointReference(item)
    if (!result.ok) {
      console.warn('[dsh-postapi] 接口引用未插入（' + (result.reason || 'unknown') + '）：需当前有可见会话输入框')
    }
    return result
  }
}
