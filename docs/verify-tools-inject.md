# tools without inject 修复前后验证对照报告（task-3）

- 仓库：D:/Code/DSH-Postapi（Windows / bash）
- 执行：host-smoke（task-3），2026-12-01
- 修复落盘：task-2（host-fix），经 lead 复核
- 纪律：本轮零 git commit / push；task-3 除本报告外未改任何仓库文件（阶段 A 临时脚本放系统临时目录，用完即删）
- 任务板说明：task-3 因 blocked_by(task-2) 两次 claim 被拒（"team task \"task-3\" is not ready to claim"），按 lead 指示跳过任务板流程直接交付，任务板留痕由 lead 补记。

## 一、现象

宿主侧插件异常，报错原文：`cannot get property "tools" without inject`。宿主 apply 即抛，整插件标记异常（右侧栏 PostAPI 不出现、agent 工具 PostAPI 缺失）。

## 二、根因（一句话）

`src/host/index.js` L104 以软读取 `if (ctx.tools && …)` 注册 agent 工具，但 L23 的 `export const inject` 清单未声明 `tools`——cordis 受控 ctx 对未 inject 属性的读取直接抛错，`?.` 与 `if` 守卫拦不住，宿主 apply 即抛。

修复前源码对照（L20-24）：

```js
/** cordis 受控 ctx：宿主按此清单注入服务，未声明的属性访问会直接抛错（without inject）。 */
// tools 是可选服务（cordis 反射读取）：进 inject 会让未提供 tools 的宿主整插件不激活，
// 故不进 inject，用 ctx.tools?.register 软注册（与 dsh-db-tool 的可选读取同形态）。
export const inject = ['webServer', 'connection']
```

L21-22 注释的"进 inject 会让未提供 tools 的宿主整插件不激活"判断错误：软读取在受控 ctx 上根本走不到守卫。对照生产验证形态 `dsh-db-tool/lib/index.ts:75`：`export const inject = ['webServer', 'sessions', 'tools', 'connection']`。

## 三、阶段 A：修复前基线与复现（task-2 落盘前取证）

### 3.1 冒烟脚本形态核查——既有验证为何漏掉本 bug

`scripts/smoke-host.mjs` L73-97 实测：

```js
/** 用与宿主同形的受控 ctx 跑 apply()，取回注册的 prefix handler。 */
function mount(basePath) {
  const registrations = []
  const effects = []
  const ctx = {                    // L77：普通对象字面量
    effect: (fn, label) => { … },
    webServer: { …, register: (h) => { registrations.push(h); return () => {} } },
    connection: { requestRejection: … },
  }
  apply(ctx, { storage: { basePath } })   // L97
```

结论：L73 注释所称"与宿主同形的受控 ctx"名不副实——它只是 face 集合（effect/webServer/connection）与宿主同形的**普通对象**，无 Proxy/get 拦截、无 cordis 受控语义。普通对象上读 `ctx.tools` 静默返回 `undefined`，走 L104 静默跳过分支，因此冒烟全绿也测不出拦截抛错；`tests/host-runtime.test.js` 既有两条 apply 用例（"tools 存在时注册/缺失时不抛"）同样喂普通对象，均测不到受控 ctx 拦截——这正是本 bug 逃过既有验证的原因。

### 3.2 修复前基线（命令与输出）

```
$ rtk node tests/run.js
…（各套件）…
结果：通过 405，失败 0，共 405
RAW_EXIT=0

$ rtk node scripts/smoke-host.mjs
…（临时基路径 24 项 + 真实基路径 3 项）…
结果：冒烟通过 27 项，失败 0 项
RAW_EXIT=0
```

基线全绿——印证 3.1：普通 ctx 不触发拦截，既有验证全数通过却挡不住宿主真实故障。

### 3.3 临时受控 ctx 复现（证明修复前 apply 确实抛错）

临时脚本 `C:/Users/Sjc/AppData/Local/Temp/task3-repro-host-inject.mjs`（跑完已删，`ls` 确认 No such file or directory）：用 Proxy 仿制 cordis 受控 ctx，仅放行 `['webServer','connection','effect']`，清单外属性读取抛 `cannot get property "X" without inject`，在该 ctx 上调用修复前 `apply(ctx, { storage: { basePath: <临时目录> } })`。

```
$ rtk node C:/Users/Sjc/AppData/Local/Temp/task3-repro-host-inject.mjs
  effect 已执行: postapi-api
  apply 抛错: cannot get property "tools" without inject
  已注册 prefix 桥: ["/dsh-postapi/api"]
复现结论：修复前 apply(ctx) 读取 ctx.tools 即被受控 ctx 拦截抛错（inject 清单缺 tools），与宿主实测一致
RAW_EXIT=0
```

effect 已执行、prefix 桥已注册后才抛错，与宿主"桥可能已挂上、插件仍整异常"的现场吻合；抛错点即 L104 首次读取 `ctx.tools`。

## 四、阶段 B：修复后验证（task-2 落盘后复跑）

### 4.1 修复内容（host-fix 交付，lead 复核）

- `src/host/index.js` L24：`export const inject = ['webServer', 'connection', 'tools']`；L21-23 注释改写为"tools 必须列入 inject：cordis 受控 ctx 只允许读取 inject 声明过的属性，未声明属性的访问直接抛错（without inject），?. 与 if 守卫拦不住；inject 满足但宿主运行期未注册 tools 的极老宿主由第 104 行守卫兜底"。
- L104 `if (ctx.tools && typeof ctx.tools.register === 'function')` 守卫保留。
- 新增 `tests/host-inject.test.js`（6 用例）：inject 清单必须声明 tools／受控 ctx 模拟器对未声明 face 读取即抛／老清单形态下 apply 读 ctx.tools 即抛（根因复现固化）／宿主未提供 tools 时不抛且跳过注册／宿主提供 tools 时注册 PostAPI 工具／webServer 缺失时 apply 不抛且桥与 teardown 两个 effect 均登记。

### 4.2 复跑输出（命令与输出）

```
$ rtk node tests/run.js
== tests/host-inject.test.js ==
  PASS host-inject: inject 清单必须声明 tools
  PASS host-inject: 受控 ctx 模拟器对未声明 face 读取即抛错
  PASS host-inject: 老清单形态（无 tools）下 apply 读 ctx.tools 即抛（根因复现）
  PASS host-inject: 宿主未提供 tools 时 apply 不抛且跳过工具注册
  PASS host-inject: 宿主提供 tools 时注册 PostAPI 工具
  PASS host-inject: webServer 缺失时 apply 不抛且桥与 teardown 两个 effect 均登记

结果：通过 411，失败 0，共 411
RAW_EXIT=0

$ rtk node scripts/smoke-host.mjs
结果：冒烟通过 27 项，失败 0 项
RAW_EXIT=0

$ node -e "import('./index.js').then(m=>console.log(JSON.stringify(m.inject)))"
["webServer","connection","tools"]
```

根入口 `index.js:5` 为 `export { apply, inject } from './src/host/index.js'`，inject 随包入口一并导出，断言命中。

### 4.3 前后对照

| 项目 | 阶段 A（修复前） | 阶段 B（修复后） | 计数变化原因 |
| --- | --- | --- | --- |
| tests/run.js | 405 通过 / 0 失败，退出码 0 | 411 通过 / 0 失败，退出码 0 | +6 = 新增 tests/host-inject.test.js 6 例 |
| scripts/smoke-host.mjs | 27 项通过 / 0 失败，退出码 0 | 27 项通过 / 0 失败，退出码 0 | 持平：冒烟喂普通 ctx，修复前后行为一致，符合预期 |
| inject 断言 | 清单缺 tools（源码 L23） | `["webServer","connection","tools"]` | 修复本体 |
| 受控 ctx apply | 抛 `cannot get property "tools" without inject`（3.3 临时复现） | 不抛，tools 提供时注册 PostAPI 工具、未提供时静默跳过（host-inject 6 例全 PASS） | 根因消除 |

对照结论：修复前基线全绿但受控 ctx 必抛、修复后受控 ctx 场景由 6 例回归测试固化覆盖且全绿——既有验证盲区（普通 ctx 测不出受控拦截）已由 host-inject 套件补上，冒烟链路无回归。

## 五、残留风险

1. inject 追加 `tools` 后，若宿主根本不提供 tools face，cordis 视插件依赖不满足则整插件不激活——与本仓库 `engines.dsh` 约束同代（`>=0.2.1-rc.2`）的宿主均内置 tools face（dsh-db-tool 同清单生产验证）；更老宿主不受支持，属已知取舍。
2. 极老宿主若"inject 满足但运行期未注册 tools"，L104 守卫静默跳过，右侧栏功能不受影响（host-inject 第 4 例固化）。

## 六、回滚方式

单点回滚 = 摘除 inject 清单中的 `'tools'` 项（`src/host/index.js` L24 改回 `['webServer', 'connection']`）并同步删除 `tests/host-inject.test.js`（及其中老清单复现用例对清单的引用），其余零改动。回滚后宿主回到修复前行为：受控 ctx 下 apply 在 L104 抛错（即本 bug 复现态），仅应在需要回到修复前形态时使用。
