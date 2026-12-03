/**
 * 接口引用（@提及）React 侧接线：气泡 chip 渲染 + 三 face 注册。
 *
 * 官方接缝（0.2.2-rc.5 核实）：
 * - ctx.inputTriggers.registerSource(source)：'@' 菜单追加一个候选组（ui-skill 同款注册点；
 *   纯逻辑源工厂在 EndpointMention.js，react 零依赖可直测）。
 * - pick 产 { insert: ReferenceInsert }（appearance 'file' = 蓝色文件形 chip，同文件侧边栏）；
 *   提交时管线逐 chip 调 codec.serialize(ref) 得模型文本（即规范提及）。
 * - ctx.uiConversation.userText.register(rule) + conversation.user.text.node 席位（key=规则 id）：
 *   已发送消息里的规范提及还原为 chip（ui-reference 的 fileReferenceRule 同构）。
 * - openReference：composer 里点击 chip → 打开 PostAPI 页签并跳到该接口的文档路由。
 *
 * 引用后的「自行读取传参再执行」由 PostAPI 模型工具完成：序列化文本带
 * postapi-endpoint://项目id/接口id，模型按工具描述先 get_endpoint 读参数再 send_request。
 */
import { createElement, useEffect } from 'react'
import { PostApiIcon, POSTAPI_KIND } from './definition.js'
import {
  ENDPOINT_RULE_ID,
  endpointReferenceRule,
  createEndpointTriggerSource,
} from './EndpointMention.js'

/**
 * composer 徽章（契约 §4 保留）+ 会话桥：挂在「当前可见会话」的输入框底栏上，
 * 把该会话的 sessionId 与 inputActions 暴露给接口列表的 @ 引用插入
 * （window.__postapiComposer，EndpointInsert.js 消费）。输入框徽章只在可见会话的
 * composer 里挂载，天然指向活跃会话；inputActions 为官方会话级稳定句柄。
 */
export function ComposerBadge(props) {
  const sessionId = props && props.sessionId
  const inputActions = props && props.inputActions
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (typeof sessionId !== 'string' || sessionId === '' || !inputActions) return undefined
    window.__postapiComposer = { sessionId, inputActions }
    return () => {
      // 仅当仍是本会话的句柄时清除（切会话新徽章先挂新值时不得误删）。
      if (window.__postapiComposer && window.__postapiComposer.sessionId === sessionId) {
        delete window.__postapiComposer
      }
    }
  }, [sessionId, inputActions])
  return createElement('svg', {
    viewBox: '0 0 64 64', width: 16, height: 16, 'aria-hidden': true,
    style: { display: 'block', pointerEvents: 'none' },
  }, createElement('path', { d: 'M6 50 L54 26 L6 8 L6 24 L36 26 L6 28 Z', fill: 'currentColor' }))
}

/** 文件形小图标（气泡 chip 用，与草稿 chip 的 file appearance 呼应）。 */
function RefGlyph() {
  return createElement('svg', {
    viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': true,
    style: { display: 'block', flexShrink: 0 },
  }, createElement('path', {
    d: 'M4 1.5h5L12.5 5v9a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-12a.5.5 0 0 1 .5-.5Z',
    fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round',
  }))
}

/**
 * 已发送消息里的接口引用 chip（展示为主；interactive 时点击打开接口文档页）。
 * props 形态对齐官方 UserTextNodeProps + 席位 inject（openEndpoint）。
 */
export function EndpointReference(props) {
  const node = props && props.node
  const data = (node && node.data) || {}
  const raw = props && props.raw
  const open = props && props.openEndpoint
  const interactive = props && props.interactive === true && typeof open === 'function'
  const children = [
    createElement(RefGlyph, { key: 'glyph' }),
    createElement('span', { key: 'label', className: 'pp-ref-chip-label' }, String(data.label ?? '')),
  ]
  return createElement('span', {
    className: 'pp-ref-chip',
    title: String(raw ?? ''),
    role: interactive ? 'button' : undefined,
    onClick: interactive
      ? () => {
        // 气泡 data 里的 id 是规范提及里的编码形态，打开路由前还原原值。
        let projectId = String(data.projectId ?? '')
        let endpointId = String(data.endpointId ?? '')
        try { projectId = decodeURIComponent(projectId) } catch { /* 原值兜底 */ }
        try { endpointId = decodeURIComponent(endpointId) } catch { /* 原值兜底 */ }
        open(projectId, endpointId)
      }
      : undefined,
  }, children)
}

/**
 * 在已具备四个 face 的 ctx 上完成全部注册（由 index.js 的嵌套 ctx.inject 调度）。
 * @param ctx - 客户端根上下文（inputTriggers / uiConversation / sidebarRight / sessions 已就绪）。
 * @returns 卸载函数。
 */
export function installEndpointReferences(ctx) {
  // @ 插入桥的会话作用域来源（EndpointInsert.js 经 window.__postapiSessions 解析 scope）。
  if (typeof window !== 'undefined' && ctx.sessions && typeof ctx.sessions.scope === 'function') {
    window.__postapiSessions = ctx.sessions
  }
  const openEndpoint = (projectId, endpointId) => {
    // 先落路由再开页签：已挂载（keepMounted）时走 hashchange，首次打开由挂载流程读取 hash。
    if (typeof location !== 'undefined') {
      try { location.hash = '#/doc/' + encodeURIComponent(String(endpointId ?? '')) } catch { /* 路由失败不阻断开页签 */ }
    }
    try {
      ctx.sidebarRight.openTab(POSTAPI_KIND)
    } catch (err) {
      console.warn('[dsh-postapi] 接口引用打开页签失败：', err && err.message)
    }
  }

  const disposeRule = ctx.uiConversation.userText.register(endpointReferenceRule)
  const disposeNode = ctx.slots.inject('conversation.user.text.node', () => ctx.slots.register(
    {
      name: 'conversation.user.text.node',
      key: ENDPOINT_RULE_ID,
      priority: 100,
      inject: () => ({ openEndpoint }),
    },
    EndpointReference,
  ))
  const disposeSource = ctx.inputTriggers.registerSource(
    createEndpointTriggerSource({ openEndpoint, icon: PostApiIcon }),
  )
  return () => {
    disposeSource()
    disposeNode()
    disposeRule()
    if (typeof window !== 'undefined' && window.__postapiSessions === ctx.sessions) {
      delete window.__postapiSessions
    }
    if (typeof window !== 'undefined' && window.__postapiComposer) {
      delete window.__postapiComposer
    }
  }
}
