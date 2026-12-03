/**
 * 接口引用（@提及）纯逻辑：ref 载荷编解码 + 规范提及文法 + 会话文本识别规则。
 *
 * 与官方文件引用（@path）同构的三件套：
 * - ref：source 私有载荷（JSON：projectId/endpointId/name/method/url），codec 的
 *   clipboardText/serialize 只拿得到 ref，所以展示数据必须随 ref 走，序列化零网络、零失败面
 *   （官方契约：serialize 失败会阻断发送）。
 * - 规范提及：`@[接口名](postapi-endpoint://项目id/接口id "METHOD url")`。同串既是草稿 chip 的
 *   clipboardText 也是发给模型的文本——模型经 PostAPI 工具描述学会读它（get_endpoint 读取参数
 *   定义后按需 send_request），气泡侧由同名识别规则渲染回蓝色 chip。
 * - user-text 规则：会话气泡里把规范提及还原为 chip；order 20 先于官方 file 规则（30），
 *   同起点命中时本规则胜出，避免 `@[...](...)` 被当成文件路径。
 */

/** 规范提及的 URI scheme（也是 ref JSON 的展示来源，改动即破坏已发送消息的识别）。 */
export const ENDPOINT_SCHEME = 'postapi-endpoint'

/** user-text 规则 id（同时是 conversation.user.text.node 席位 key）。 */
export const ENDPOINT_RULE_ID = 'postapiEndpoint'

/** 规范提及整体文法：@[label](scheme://projectId/endpointId "METHOD url")，title 可省略。 */
const MENTION_RE = new RegExp(
  '@\\[([^\\]\\n]{1,120})\\]\\(' + ENDPOINT_SCHEME + ':\\/\\/([^\\/\\s)]{1,128})\\/([^\\/\\)\\s]{1,128})(?: "([^"\\n]{0,200})")?\\)',
  'g',
)

/** 提及内的自由文本安全化：去掉会破坏文法的括号/引号/换行，压成单行。 */
function safeMentionText(value, fallback) {
  const cleaned = String(value ?? '')
    .replace(/[\[\]()"\n\r]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return cleaned || fallback
}

/**
 * 构造 source 私有 ref 载荷（JSON 字符串）。字段全给默认值，onPick 的 value 原样入 chip。
 * @param item - listEndpoints 摘要（projectId/projectName/id/name/method/url）。
 * @returns JSON 字符串 ref。
 */
export function makeEndpointRef(item) {
  const it = item && typeof item === 'object' ? item : {}
  return JSON.stringify({
    p: String(it.projectId ?? ''),
    e: String(it.id ?? ''),
    n: String(it.name ?? ''),
    m: String(it.method ?? 'GET'),
    u: String(it.url ?? ''),
  })
}

/** 解析 ref 载荷；任何损坏返回 null（调用方自行降级，绝不抛栈进渲染路径）。 */
export function readEndpointRef(ref) {
  try {
    const v = JSON.parse(String(ref ?? ''))
    if (!v || typeof v !== 'object') return null
    if (typeof v.e !== 'string' || v.e === '') return null
    return {
      p: typeof v.p === 'string' ? v.p : '',
      e: v.e,
      n: typeof v.n === 'string' ? v.n : '',
      m: typeof v.m === 'string' && v.m !== '' ? v.m : 'GET',
      u: typeof v.u === 'string' ? v.u : '',
    }
  } catch {
    return null
  }
}

/**
 * 由载荷产出规范提及文本（clipboardText 与 serialize 同串）。
 * @param payload - readEndpointRef 的结果。
 * @returns `@[接口名](postapi-endpoint://p/e "METHOD url")`。
 */
export function endpointMention(payload) {
  const it = payload || {}
  const label = safeMentionText(it.n, safeMentionText(it.e, '接口'))
  const head = '@[' + label + '](' + ENDPOINT_SCHEME + '://' + encodeURIComponent(it.p ?? '') + '/' + encodeURIComponent(it.e ?? '') + ')'
  const url = safeMentionText(it.u, '')
  // title 仅在 URL 存在时携带（孤零零的 METHOD 是噪音）；title 一律「METHOD url」。
  const title = url === '' ? '' : [safeMentionText(it.m, 'GET'), url].filter(Boolean).join(' ')
  return title === '' ? head : head.slice(0, -1) + ' "' + title + '")'
}

/** 在一段文本中从 from 起找下一个规范提及；命中返回 {start,end,data}，否则 undefined。词边界同官方 file 规则（行首或空白后）。 */
export function nextEndpointMention(text, from) {
  const source = String(text ?? '')
  MENTION_RE.lastIndex = Math.max(0, from | 0)
  for (let m = MENTION_RE.exec(source); m !== null; m = MENTION_RE.exec(source)) {
    const prev = m.index > 0 ? source.charAt(m.index - 1) : ''
    if (!(prev === '' || /\s/.test(prev))) continue
    const raw = m[4] === undefined ? '' : m[4]
    const sep = raw.indexOf(' ')
    return {
      start: m.index,
      end: m.index + m[0].length,
      data: {
        label: m[1],
        projectId: m[2],
        endpointId: m[3],
        method: sep >= 0 ? raw.slice(0, sep) : raw,
        url: sep >= 0 ? raw.slice(sep + 1) : '',
      },
    }
  }
  return undefined
}

/**
 * 会话气泡 user-text 规则：把规范提及渲染回接口 chip。
 * order 20 < file/folder 的 30：同起点命中时本规则先被采纳。
 */
export const endpointReferenceRule = {
  id: ENDPOINT_RULE_ID,
  order: 20,
  match(text, from) {
    const hit = nextEndpointMention(text, from)
    return hit === undefined ? undefined : { id: ENDPOINT_RULE_ID, ...hit }
  },
}

/* ---------------- 会话输入框 @ 候选源（纯逻辑，react 零依赖，node 可直测） ---------------- */

/** 候选缓存 TTL：桥调用很轻（纯摘要），15 秒内重复开菜单不再打桥。 */
const CACHE_TTL_MS = 15000
/** 单次菜单最多列出的候选数。 */
const MAX_CANDIDATES = 50

/** 跨项目接口索引缓存：单飞 + TTL；桥失败清缓存，下次菜单重试。 */
const cache = { at: 0, promise: null }

function loadEndpointIndex() {
  const api = typeof window !== 'undefined' ? window.__postapiApi : undefined
  if (!api || !api.storage || typeof api.storage.listEndpoints !== 'function') return Promise.resolve([])
  if (cache.promise && Date.now() - cache.at < CACHE_TTL_MS) return cache.promise
  const promise = Promise.resolve()
    .then(() => api.storage.listEndpoints())
    .then((items) => {
      cache.at = Date.now()
      return Array.isArray(items) ? items : []
    })
    .catch(() => {
      // 桥失败：清缓存让下次开菜单重试，本次返回空列表（不抛错）。
      if (cache.promise === promise) {
        cache.promise = null
        cache.at = 0
      }
      return []
    })
  cache.at = Date.now()
  cache.promise = promise
  return promise
}

/** 重置索引缓存（测试与插件卸载用）。 */
export function resetEndpointIndexCache() {
  cache.promise = null
  cache.at = 0
}

/** 候选排序：项目名相邻（section 分组标题要求相邻同值），组内按名称。 */
function byProjectThenName(a, b) {
  const p = String(a.projectName || '').localeCompare(String(b.projectName || ''), 'zh-Hans-CN')
  if (p !== 0) return p
  return String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN')
}

/**
 * 会话输入框 @ 候选源（InputTriggerSource 形态，结构对齐官方 0.2.2-rc.5 契约）。
 * @param deps - { openEndpoint(p, e), icon }：chip 打开回调与菜单行图标组件（react 侧注入）。
 * @returns 触发源对象。
 */
export function createEndpointTriggerSource(deps) {
  const open = deps && typeof deps.openEndpoint === 'function' ? deps.openEndpoint : () => {}
  const icon = deps && deps.icon !== undefined ? deps.icon : undefined
  return {
    trigger: '@',
    name: 'postapi',
    // '@' 组序：官方 reference 组缺省 0，本组排其后（菜单里文件/会话在前，接口在后）。
    order: 1,
    // 分组标题用候选的 section（项目名）承载，来源标题行让位给 section。
    showGroupTitle: false,
    async candidates(_session, { query, signal } = {}) {
      const items = await loadEndpointIndex()
      if (signal && signal.aborted) return []
      const q = String(query ?? '').trim().toLowerCase()
      const matched = q === ''
        ? items
        : items.filter((it) =>
          String(it.name ?? '').toLowerCase().includes(q)
          || String(it.url ?? '').toLowerCase().includes(q))
      return matched
        .slice()
        .sort(byProjectThenName)
        .slice(0, MAX_CANDIDATES)
        .map((it) => ({
          name: String(it.name ?? '') || String(it.id ?? ''),
          description: String(it.method ?? 'GET') + ' ' + String(it.url ?? '') + ' · ' + String(it.projectName ?? ''),
          ...(icon !== undefined ? { icon } : {}),
          section: String(it.projectName ?? '') || undefined,
          value: makeEndpointRef(it),
        }))
    },
    warm() {
      // 会话作用域诞生时预热索引（fire-and-forget，失败静默）。
      loadEndpointIndex().catch(() => {})
    },
    onPick({ candidate } = {}) {
      const payload = readEndpointRef(candidate && candidate.value)
      if (!payload) return undefined
      return {
        insert: {
          source: 'postapi',
          ref: candidate.value,
          label: payload.n || payload.e,
          appearance: 'file',
          clipboardText: endpointMention(payload),
        },
      }
    },
    openReference(_session, { ref } = {}) {
      const payload = readEndpointRef(ref)
      if (!payload) return false
      open(payload.p, payload.e)
      return true
    },
    codec: {
      clipboardText(ref) {
        const payload = readEndpointRef(ref)
        return payload ? endpointMention(payload) : ''
      },
      async serialize(ref) {
        const payload = readEndpointRef(ref)
        // 官方契约：serialize 失败阻断发送（绝不静默降级成剪贴板文本）；ref 由本源产出并
        // 随草稿持久化，正常不可损坏，损坏说明数据被外力改写，让发送失败暴露它。
        if (!payload) throw new Error('postapi endpoint reference payload unreadable: ' + String(ref).slice(0, 64))
        return endpointMention(payload)
      },
    },
  }
}
