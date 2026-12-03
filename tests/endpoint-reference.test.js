/** endpoint-reference.test.js — 接口 @ 引用：规范提及文法 + @ 候选源 + 接线纪律。node tests/run.js 直接执行。 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO = resolve(__dirname, '..')
const SHELL = join(REPO, 'src', 'client', 'shell')
const CSS = join(REPO, 'src', 'client', 'pages', 'design-tokens.css')

const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '')
const assert = (cond, message) => { if (!cond) throw new Error(message) }

const mod = await import('file://' + join(SHELL, 'EndpointMention.js').replace(/\\/g, '/'))
const {
  ENDPOINT_RULE_ID,
  makeEndpointRef,
  readEndpointRef,
  endpointMention,
  nextEndpointMention,
  endpointReferenceRule,
  createEndpointTriggerSource,
  resetEndpointIndexCache,
} = mod
const insertMod = await import('file://' + join(SHELL, 'EndpointInsert.js').replace(/\\/g, '/'))
const { insertEndpointReference, canInsertEndpointReference, endpointAtClickHandler } = insertMod

/** 官方 file 规则同款词边界（ui-reference user-text-rules.ts）：用于同起点冲突断言。 */
const FILE_TOKEN_RE = /(?<!\S)(@"[^"\n]+"|@[^\s]+)/gu

const ITEMS = [
  { projectId: 'p2', projectName: '订单服务', id: 'ep_b', name: '创建订单', method: 'POST', url: '/orders' },
  { projectId: 'p1', projectName: '用户中心', id: 'ep_a', name: '登录接口', method: 'POST', url: '/api/login' },
  { projectId: 'p1', projectName: '用户中心', id: 'ep_c', name: '查询用户', method: 'GET', url: '/users' },
]

function withFakeApi(api, fn) {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'window')
  const prev = globalThis.window
  globalThis.window = api === undefined && !had ? undefined : { ...(prev || {}), __postapiApi: api }
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      if (had) globalThis.window = prev
      else delete globalThis.window
      resetEndpointIndexCache()
    })
}

/** 与 composer 徽章 / installEndpointReferences 协作的 window 桥（可注入 fake actx）。 */
function withBridge({ actx, inputActions }, fn) {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'window')
  const prev = globalThis.window
  const calls = { bail: [], scope: [] }
  const sessions = {
    scope: (id) => { calls.scope.push(id); return actx },
  }
  globalThis.window = {
    ...(prev || {}),
    __postapiComposer: inputActions === undefined ? undefined : { sessionId: 'sess_1', inputActions },
    __postapiSessions: sessions,
  }
  return Promise.resolve()
    .then(() => fn(calls))
    .finally(() => {
      if (had) globalThis.window = prev
      else delete globalThis.window
    })
}

const FAKE_ACTIONS = { captureInsertion: () => ({ start: 4, end: 4, draftRev: 7 }) }
const FAKE_ITEM = { projectId: 'p1', id: 'ep_a', name: '登录接口', method: 'POST', url: '/api/login' }

export const tests = [
  {
    name: 'ref: make/read 往返与损坏输入（非 JSON / 缺 id → null，不抛栈）',
    fn() {
      const ref = makeEndpointRef({ projectId: 'p1', id: 'ep_a', name: '登录接口', method: 'POST', url: '/api/login' })
      const back = readEndpointRef(ref)
      assert(back && back.p === 'p1' && back.e === 'ep_a' && back.n === '登录接口' && back.m === 'POST' && back.u === '/api/login',
        'ref 载荷应往返一致：' + JSON.stringify(back))
      assert(readEndpointRef('not-json') === null, '非 JSON 应返回 null')
      assert(readEndpointRef('{"p":"x"}') === null, '缺 e 应返回 null')
      assert(readEndpointRef(undefined) === null, 'undefined 应返回 null')
      const loose = readEndpointRef(makeEndpointRef({ id: 'ep_x' }))
      assert(loose.m === 'GET' && loose.u === '' && loose.p === '', '缺省字段应给默认值')
    },
  },
  {
    name: 'mention: 规范文法可被 nextEndpointMention 还原（含 title / 无 title 两形态）',
    fn() {
      const payload = { p: 'p1', e: 'ep_a', n: '登录接口', m: 'POST', u: '/api/login' }
      const withTitle = endpointMention(payload)
      assert(withTitle === '@[登录接口](postapi-endpoint://p1/ep_a "POST /api/login")', '带 title 文法不符：' + withTitle)
      const hit = nextEndpointMention('请看 ' + withTitle + ' 谢谢', 0)
      assert(hit && hit.data.label === '登录接口' && hit.data.projectId === 'p1' && hit.data.endpointId === 'ep_a'
        && hit.data.method === 'POST' && hit.data.url === '/api/login', '带 title 应完整还原')
      const noTitle = endpointMention({ p: 'p1', e: 'ep_a', n: '登录', m: 'GET', u: '' })
      assert(noTitle === '@[登录](postapi-endpoint://p1/ep_a)', '无 url 不应带 title：' + noTitle)
      assert(nextEndpointMention('前缀 ' + noTitle, 0).data.url === '', '无 title 时 url 应为空')
    },
  },
  {
    name: 'mention: 名称里的文法字符被安全化（括号/引号/换行不破坏 chip 识别）',
    fn() {
      const ref = makeEndpointRef({ projectId: 'p1', id: 'ep_1', name: '导出(报表)["v2"]\n第二行', method: 'GET', url: '/x' })
      const mention = endpointMention(readEndpointRef(ref))
      const hit = nextEndpointMention(mention, 0)
      assert(hit && hit.data.label === '导出 报表 v2 第二行', '名称应压成单行安全文本：' + JSON.stringify(hit && hit.data))
      assert(hit.data.projectId === 'p1' && hit.data.endpointId === 'ep_1', 'id 不受名称安全化影响')
    },
  },
  {
    name: 'rule: 词边界与推进——行中命中、非空白前缀不命中、from 推进可找下一个',
    fn() {
      const m1 = endpointMention({ p: 'p1', e: 'ep_a', n: 'A接口', m: 'GET', u: '/a' })
      const m2 = endpointMention({ p: 'p1', e: 'ep_b', n: 'B接口', m: 'GET', u: '/b' })
      const text = '开头 ' + m1 + ' 中间 x@[杀](postapi-endpoint://p/x) 尾 ' + m2
      const first = endpointReferenceRule.match(text, 0)
      assert(first && first.id === ENDPOINT_RULE_ID && first.data.label === 'A接口', '应命中第一个提及')
      assert(text.slice(first.start, first.end) === m1, '命中区间应为完整提及原文')
      const second = endpointReferenceRule.match(text, first.end)
      assert(second && second.data.label === 'B接口', 'from 推进后应命中第二个提及')
      const none = endpointReferenceRule.match('邮件 a@b.com 与 x@[杀](postapi-endpoint://p/x)', 0)
      assert(none === undefined, '非空白前缀的 @ 不得命中')
      assert(endpointReferenceRule.order < 30, 'order 应先于官方 file 规则（30）')
    },
  },
  {
    name: 'rule: 与官方 file 规则同起点冲突时本规则胜出（同一 token、更小 order）',
    fn() {
      const mention = endpointMention({ p: 'p1', e: 'ep_a', n: '登录接口', m: 'POST', u: '/api/login' })
      FILE_TOKEN_RE.lastIndex = 0
      const fileHit = FILE_TOKEN_RE.exec('看 ' + mention)
      const ours = endpointReferenceRule.match('看 ' + mention, 0)
      assert(fileHit && ours, '两规则都应命中同一 token')
      assert(fileHit.index === ours.start, '同起点：file=' + fileHit.index + ' ours=' + ours.start)
      assert(endpointReferenceRule.order < 30, 'order 20 < 30 应本规则胜出')
    },
  },
  {
    name: 'source: 候选排序/分组/过滤/上限与 ref 载荷',
    fn() {
      return withFakeApi({ storage: { listEndpoints: async () => ITEMS } }, async () => {
        const source = createEndpointTriggerSource({ openEndpoint: () => {} })
        assert(source.trigger === '@' && source.name === 'postapi', 'trigger/name 应为 @/postapi')
        const rows = await source.candidates({}, { query: '' })
        assert(rows.length === 3, '应返回全部候选')
        const sections = rows.map((r) => r.section)
        assert(sections.every((s) => typeof s === 'string' && s !== ''), 'section 应为项目名')
        for (let i = 1; i < sections.length; i += 1) {
          if (sections[i] === sections[i - 1]) continue
          assert(!sections.slice(0, i).includes(sections[i]), '同项目候选必须相邻（section 分组）：' + sections.join(','))
        }
        const login = rows.find((r) => r.name === '登录接口')
        assert(login && String(login.description).startsWith('POST /api/login · 用户中心'),
          '描述应为「METHOD url · 项目」：' + (login && login.description))
        const payload = readEndpointRef(login.value)
        assert(payload && payload.e === 'ep_a', 'value 应为 ref 载荷')
        const filtered = await source.candidates({}, { query: '登录' })
        assert(filtered.length === 1 && filtered[0].name === '登录接口', '名称应可过滤')
        const byUrl = await source.candidates({}, { query: '/orders' })
        assert(byUrl.length === 1 && byUrl[0].name === '创建订单', 'URL 应可过滤')
      })
    },
  },
  {
    name: 'source: 桥降级与缓存——无 api 空列表；TTL 内不重复打桥；失败清缓存可重试',
    fn() {
      let calls = 0
      const flaky = { storage: { listEndpoints: async () => { calls += 1; if (calls < 2) throw new Error('bridge down'); return ITEMS } } }
      return withFakeApi(flaky, async () => {
        const source = createEndpointTriggerSource({ openEndpoint: () => {} })
        assert((await source.candidates({}, {})).length === 0, '桥失败应回落空列表')
        assert((await source.candidates({}, {})).length === 3, '失败后下次应重试成功')
        await source.candidates({}, {})
        const after = calls
        await source.candidates({}, {})
        assert(calls === after, 'TTL 内不应重复打桥')
      }).then(() => withFakeApi(undefined, async () => {
        resetEndpointIndexCache()
        const source = createEndpointTriggerSource({ openEndpoint: () => {} })
        assert((await source.candidates({}, {})).length === 0, '无桥 api 应空列表不抛错')
      }))
    },
  },
  {
    name: 'source: onPick 产蓝色 file chip + codec 与提及同串；损坏 ref 拒绝且 serialize 抛错',
    fn() {
      const source = createEndpointTriggerSource({ openEndpoint: () => {} })
      const value = makeEndpointRef(ITEMS[1])
      const pick = source.onPick({ candidate: { value } })
      assert(pick && pick.insert, 'pick 应产 insert')
      assert(pick.insert.source === 'postapi' && pick.insert.appearance === 'file', '应为 postapi 来源的 file chip')
      assert(pick.insert.label === '登录接口', 'label 应为接口名')
      const mention = endpointMention(readEndpointRef(value))
      assert(pick.insert.clipboardText === mention, 'clipboardText 应为规范提及')
      assert(source.codec.clipboardText(value) === mention, 'codec.clipboardText 应同串')
      return source.codec.serialize(value, undefined).then((text) => {
        assert(text === mention, 'serialize 应与剪贴板同串')
        assert(source.onPick({ candidate: { value: '垃圾' } }) === undefined, '损坏 ref 的 pick 应拒绝')
        return source.codec.serialize('垃圾', undefined).then(
          () => { throw new Error('损坏 ref 的 serialize 应抛错') },
          (err) => { assert(err instanceof Error, '应抛 Error') },
        )
      })
    },
  },
  {
    name: 'source: openReference 走 openEndpoint；warm 不抛错',
    fn() {
      const opened = []
      const source = createEndpointTriggerSource({ openEndpoint: (p, e) => opened.push([p, e]) })
      assert(source.openReference({}, { ref: makeEndpointRef(ITEMS[0]) }) === true, '有效 ref 应接受')
      assert(source.openReference({}, { ref: '垃圾' }) === false, '损坏 ref 应拒绝')
      assert(opened.length === 1 && opened[0][0] === 'p2' && opened[0][1] === 'ep_b', '应回传项目/接口 id')
      source.warm({})
      return new Promise((resolve) => setTimeout(resolve, 0))
    },
  },
  {
    name: 'wiring: index.js 走嵌套 inject（face 缺失不拖垮页签链），模块级 inject 不含新增 face',
    fn() {
      const src = read(join(REPO, 'src', 'client', 'index.js'))
      assert(/ctx\.inject\(\['inputTriggers', 'uiConversation', 'sidebarRight', 'sessions'\]/.test(src),
        '应有嵌套 ctx.inject([inputTriggers, uiConversation, sidebarRight, sessions])')
      const injectDecl = /export const inject = \[([^\]]*)\]/.exec(src)
      assert(injectDecl, '应声明模块级 inject')
      assert(!/\binputTriggers\b/.test(injectDecl[1]) && !/\buiConversation\b/.test(injectDecl[1]) && !/\bsessions\b/.test(injectDecl[1]),
        '模块级 inject 不得包含新增 face（face 缺失时 apply 会整体挂起）')
      const sourceSrc = read(join(SHELL, 'EndpointSource.js'))
      assert(sourceSrc.includes('conversation.user.text.node'), '应注册气泡节点席位')
      assert(sourceSrc.includes('userText.register'), '应注册 user-text 规则')
      assert(sourceSrc.includes("openTab(POSTAPI_KIND)"), 'chip 打开应走 openTab')
      assert(/inject:\s*\(sessionId\)\s*=>\s*\(\{\s*sessionId\s*\}\)/.test(src), 'composer 徽章应以 inject(sessionId) 取会话 id')
      assert(sourceSrc.includes('__postapiComposer') && sourceSrc.includes('inputActions'), '徽章应写会话桥（sessionId + inputActions）')
      assert(sourceSrc.includes('__postapiSessions'), 'install 应暴露 sessions face（scope 解析用）')
    },
  },
  {
    name: 'insert: 桥齐备时按官方 bail 形态分发引用 chip（reference/span/事件名逐项断言）',
    fn() {
      const captured = []
      return withBridge({
        inputActions: FAKE_ACTIONS,
        actx: {
          bail(self, name, payload) {
            captured.push({ self, name, payload })
            return true
          },
        },
      }, () => {
        assert(canInsertEndpointReference() === true, '桥齐备时应可插入')
        const result = insertEndpointReference(FAKE_ITEM)
        assert(result.ok === true, '应插入成功：' + JSON.stringify(result))
        assert(captured.length === 1, '应恰好一次 bail 分发')
        const { self, name, payload } = captured[0]
        assert(name === 'slash/input-insert-reference', '事件名应为 slash/input-insert-reference：' + name)
        assert(self && typeof self.bail === 'function', '应以会话作用域 ctx 为分发主体')
        const ref = payload.reference
        assert(ref.source === 'postapi' && ref.appearance === 'file', '应为 postapi 来源的 file chip')
        assert(ref.label === '登录接口', 'label 应为接口名')
        assert(ref.clipboardText === endpointMention(readEndpointRef(ref.ref)), 'clipboardText 应为规范提及')
        assert(readEndpointRef(ref.ref).p === 'p1' && readEndpointRef(ref.ref).e === 'ep_a', 'ref 应带项目/接口 id')
        assert(payload.span && payload.span.draftRev === 7 && payload.span.start === 4, 'span 应来自 captureInsertion')
      })
    },
  },
  {
    name: 'insert: 失败分类——无桥 no-composer / 无作用域 no-scope / 拒绝 refused / 异常 emit-failed / span 失败 no-span',
    fn() {
      return withBridge({ inputActions: undefined, actx: undefined }, () => {
        assert(canInsertEndpointReference() === false, '无 composer 桥时不可插入')
        const r1 = insertEndpointReference(FAKE_ITEM)
        assert(r1.ok === false && r1.reason === 'no-composer', '无 composer 应 no-composer：' + JSON.stringify(r1))
      }).then(() => withBridge({ inputActions: FAKE_ACTIONS, actx: undefined }, () => {
        const r2 = insertEndpointReference(FAKE_ITEM)
        assert(r2.ok === false && r2.reason === 'no-scope', 'scope 未解析应 no-scope：' + JSON.stringify(r2))
      })).then(() => withBridge({
        inputActions: FAKE_ACTIONS,
        actx: { bail() { return undefined } },
      }, () => {
        const r3 = insertEndpointReference(FAKE_ITEM)
        assert(r3.ok === false && r3.reason === 'refused', 'bail 未应用应 refused：' + JSON.stringify(r3))
      })).then(() => withBridge({
        inputActions: FAKE_ACTIONS,
        actx: { bail() { throw new Error('boom') } },
      }, () => {
        const r4 = insertEndpointReference(FAKE_ITEM)
        assert(r4.ok === false && r4.reason === 'emit-failed', 'bail 抛错应 emit-failed：' + JSON.stringify(r4))
      })).then(() => withBridge({
        inputActions: { captureInsertion() { throw new Error('no editor') } },
        actx: { bail() { return true } },
      }, () => {
        const r5 = insertEndpointReference(FAKE_ITEM)
        assert(r5.ok === false && r5.reason === 'no-span', 'captureInsertion 抛错应 no-span：' + JSON.stringify(r5))
      }))
    },
  },
  {
    name: 'insert: @ 点击处理器阻断冒泡与默认行为，失败走 warn 不抛栈',
    fn() {
      const stopped = []
      const fakeEvent = {
        stopPropagation() { stopped.push('stop') },
        preventDefault() { stopped.push('prevent') },
      }
      const warn = console.warn
      const warnings = []
      console.warn = (...a) => { warnings.push(a.join(' ')) }
      return withBridge({ inputActions: undefined, actx: undefined }, () => {
        const handler = endpointAtClickHandler(FAKE_ITEM)
        const result = handler(fakeEvent)
        assert(result.ok === false, '无桥应失败')
        assert(stopped.join(',') === 'stop,prevent', '应阻断冒泡与默认行为')
        assert(warnings.length === 1, '失败应 console.warn 一次')
      }).finally(() => { console.warn = warn })
    },
  },
  {
    name: 'ui: @ 标识落位——FolderTree / overview 最近接口 / search 接口组，且都在名称前',
    fn() {
      const tree = read(join(REPO, 'src', 'client', 'pages', 'components', 'FolderTree.jsx'))
      assert(tree.includes('pp-ep-at'), 'FolderTree 接口行应有 @ 标识')
      assert(tree.includes('endpointAtClickHandler'), 'FolderTree @ 应走统一插入处理器')
      const overview = read(join(REPO, 'src', 'client', 'pages', 'overview.jsx'))
      assert((overview.match(/pp-ep-at/g) || []).length >= 1, 'overview 最近接口表应有 @ 标识')
      const search = read(join(REPO, 'src', 'client', 'pages', 'search.jsx'))
      assert(search.includes("g.key === 'endpoints'"), 'search 应只在接口组加 @ 标识')
      assert(search.includes('pp-ep-at'), 'search 接口组应有 @ 标识')
      const css = read(CSS)
      assert(css.includes('.pp-ep-at'), 'design-tokens.css 应含 .pp-ep-at')
      const at = css.indexOf('.pp-ep-at')
      const hoverEnd = css.indexOf('}', css.indexOf('.pp-ep-at:hover'))
      const block = css.slice(at, hoverEnd)
      assert(!/(^|\n)\s*(min-height|max-height|height)\s*:/.test(block), '@ 标识块不得写 height 声明')
      assert(!/^\s*(color|background|border):.*(#[0-9a-fA-F]|rgba?\()/m.test(block), '@ 标识块非 token 行不得写颜色字面量')
      assert(block.includes('var(--fg-tertiary)') && block.includes('var(--accent)'), '@ 标识颜色应引用 token')
    },
  },
  {
    name: 'wiring: chip 样式走自带 token（气泡不在 .pp-scope 作用域），块内无 height 声明',
    fn() {
      const css = read(CSS)
      const at = css.indexOf('.pp-ref-chip {')
      assert(at >= 0, 'design-tokens.css 应含 .pp-ref-chip')
      const end = css.indexOf('}', at)
      const block = css.slice(at, end)
      assert(/--ref-ink:\s*#/.test(block), '颜色 token 应定义在类自身（气泡里取不到 .pp-scope token）')
      assert(!/(^|\n)\s*(min-height|max-height|height)\s*:/.test(block), 'chip 块不得写 height 声明（heights 纪律）')
      assert(!/^\s*(color|background|border):.*(#[0-9a-fA-F]|rgba?\()/m.test(block), '非 token 行不得写颜色字面量')
      assert(block.includes('var(--ref-ink)'), '颜色应引用自带 token')
    },
  },
]
