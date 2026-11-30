/**
 * host-inject 套件：cordis 受控 ctx 回归（docs/rootcause-tools-inject.md）。
 * 受控 ctx 语义：未在 inject 清单声明的属性读取直接抛错（without inject），
 * ?. 与 if 守卫拦不住——用 Proxy 模拟该行为，验证 apply 的 inject 清单与守卫。
 */
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { apply, inject } from '../src/host/index.js'

/**
 * 模拟宿主受控 ctx（对齐宿主 cordis 受控 proxy 语义）：
 * - allowed（默认取插件 inject 清单）内的属性可读：宿主提供返回值，未提供返回 undefined；
 * - 清单外属性读取直接抛 cannot get property "x" without inject；
 * - symbol 与 ctx 自有方法（get / effect）照常放行（宿主内置通道）。
 */
function makeControlledCtx({ provided = {}, allowed = inject } = {}) {
  const calls = { toolsRegistered: [], effects: [] }
  const target = {
    get: (name) => provided[name],
    effect: (fn, name) => { calls.effects.push(name ?? 'unnamed'); return fn?.() ?? (() => {}) },
  }
  const allowedSet = new Set([...(allowed ?? []), ...Object.keys(target)])
  const ctx = new Proxy(target, {
    get(t, prop) {
      if (typeof prop === 'symbol') return t[prop]
      if (prop in t) return t[prop]
      if (!allowedSet.has(prop)) {
        throw new Error('cannot get property "' + String(prop) + '" without inject')
      }
      return provided[prop]
    },
  })
  return { ctx, calls }
}

/** apply 调用统一落临时目录，绝不触碰真实 ~/.dsh/postapi。 */
async function withTempBase(fn) {
  const basePath = await mkdtemp(path.join(tmpdir(), 'postapi-inject-'))
  try {
    return await fn(basePath)
  } finally {
    await rm(basePath, { recursive: true, force: true })
  }
}

export const tests = [
  {
    name: 'host-inject: inject 清单必须声明 tools',
    fn: async () => {
      assert.ok(Array.isArray(inject), 'inject 应为数组')
      assert.ok(inject.includes('tools'), 'inject 应含 tools，实际 ' + JSON.stringify(inject))
      assert.ok(inject.includes('webServer') && inject.includes('connection'), 'webServer/connection 必须在清单')
    },
  },
  {
    name: 'host-inject: 受控 ctx 模拟器对未声明 face 读取即抛错',
    fn: async () => {
      const { ctx } = makeControlledCtx({ allowed: ['webServer', 'connection', 'tools'] })
      assert.throws(() => ctx.storage, /cannot get property "storage" without inject/)
      assert.throws(() => ctx.request, /cannot get property "request" without inject/)
      assert.equal(ctx.tools, undefined, '清单内未提供的 face 返回 undefined 而不抛')
      assert.equal(ctx.webServer, undefined)
    },
  },
  {
    name: 'host-inject: 老清单形态（无 tools）下 apply 读 ctx.tools 即抛（根因复现）',
    fn: () => withTempBase(async (basePath) => {
      const legacy = makeControlledCtx({ allowed: ['webServer', 'connection'] })
      assert.throws(() => apply(legacy.ctx, { basePath }), /cannot get property "tools" without inject/)
    }),
  },
  {
    name: 'host-inject: 宿主未提供 tools 时 apply 不抛且跳过工具注册',
    fn: () => withTempBase(async (basePath) => {
      const { ctx, calls } = makeControlledCtx({})
      assert.doesNotThrow(() => apply(ctx, { basePath }))
      assert.equal(calls.toolsRegistered.length, 0, '无 tools 时不得注册工具')
    }),
  },
  {
    name: 'host-inject: 宿主提供 tools 时注册 PostAPI 工具',
    fn: () => withTempBase(async (basePath) => {
      const { ctx, calls } = makeControlledCtx({
        provided: { tools: { register: (tool) => calls.toolsRegistered.push(tool) } },
      })
      assert.doesNotThrow(() => apply(ctx, { basePath }))
      assert.equal(calls.toolsRegistered.length, 1, '应注册一次 PostAPI 工具')
      assert.equal(calls.toolsRegistered[0].name, 'PostAPI')
      assert.equal(typeof calls.toolsRegistered[0].execute, 'function')
    }),
  },
  {
    name: 'host-inject: webServer 缺失时 apply 不抛且桥与 teardown 两个 effect 均登记',
    fn: () => withTempBase(async (basePath) => {
      const { ctx, calls } = makeControlledCtx({
        provided: { tools: { register: () => {} } },
      })
      await apply(ctx, { basePath, mockPort: 0 })
      assert.ok(calls.effects.includes('postapi-api'), '缺 webServer 时应有空 disposer 兜底')
      assert.ok(calls.effects.includes('postapi-mock-teardown'))
    }),
  },
]
