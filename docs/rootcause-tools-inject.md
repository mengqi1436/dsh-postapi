# dsh-postapi 根因证据：cannot get property "tools" without inject

- 仓库：`github.com/mengqi1436/dsh-postapi`（本机工作副本 `D:/Code/DSH-Postapi`）
- 日期：2026-12-01
- 任务：task-1 根因定位与证据文档（Agent Teams 共享任务板）
- 写范围：仅本文档 `docs/rootcause-tools-inject.md`；不改动 `src/`、`tests/`、构建产物，不 git commit
- 证据性质：全部摘录为当日从本机工作副本逐行核实的原文，行号与字节以 `ops_inspect_local_file` 读取结果为准

## 1. 现象

宿主侧插件异常，报错原文：

```
cannot get property "tools" without inject
```

插件 `apply` 在宿主装载阶段即抛错，整个 dsh-postapi 宿主半边被标记异常，右侧栏与 HTTP 桥均不生效。

## 2. 根因结论

`src/host/index.js:104` 以 `ctx.tools` 软读取注册 agent 工具，但 `src/host/index.js:23` 的

```js
export const inject = ['webServer', 'connection']
```

未声明 `tools`。cordis 受控 ctx 对未 inject 声明的属性读取**直接抛错**，`?.` 可选链与 `if` 守卫只对「属性值为 undefined」的情形有效，拦不住受控对象的属性访问断言——因此第 104 行的软读取守卫在 cordis 语义下失效，宿主 `apply` 即抛、整插件标记异常。

一句话：**不是守卫写错，而是守卫的对象根本没在 inject 清单里声明，cordis 在读取这一步就抛了。**

## 3. 证据链（逐条原文）

### 证据 A：触发点 —— `src/host/index.js:104`

```js
if (ctx.tools && typeof ctx.tools.register === 'function') {
```

上下文（第 98-103 行注释自述为"可选服务"）：

```js
  /**
   * 模型工具：让 agent 直接建/改/查接口（action 枚举见 src/host/agent-tool.js）。
   *
   * ctx.tools 为可选服务：宿主未提供时静默跳过（右侧栏功能不受影响）。
   * 返回值一律 { text, isError? }，execute 内部已保证不抛异常。
   */
```

该处 `ctx.tools` 属于 cordis 受控 ctx 的属性读取；`tools` 未在 inject 清单声明，读取即抛 `cannot get property "tools" without inject`，`if` 条件没有执行机会。

### 证据 B：inject 清单缺项 —— `src/host/index.js:20-23`

```js
/** cordis 受控 ctx：宿主按此清单注入服务，未声明的属性访问会直接抛错（without inject）。 */
// tools 是可选服务（cordis 反射读取）：进 inject 会让未提供 tools 的宿主整插件不激活，
// 故不进 inject，用 ctx.tools?.register 软注册（与 dsh-db-tool 的可选读取同形态）。
export const inject = ['webServer', 'connection']
```

第 21-22 行注释的判断是**错误的**（详见 §4）：

1. 「tools 不进 inject 就能软读取」与第 20 行自己写的规则（未声明即抛错）直接矛盾——20 行注释是对的，21-22 行违背了它；
2. 「与 dsh-db-tool 的可选读取同形态」不成立：dsh-db-tool 的 `tools` 恰恰**在 inject 清单里**（证据 D）。

### 证据 C：同族坑实录 —— 根入口 `index.js:1-5`

```js
/** Host 侧入口：正式实现见 src/host/index.js（storage/request 服务 + /dsh-postapi/api 桥）。
 *  inject 必须一并 re-export：cordis 只从包入口读取 apply/inject，漏掉 inject 会导致
 *  ctx.webServer 访问抛 cannot get property without inject。
 */
export { apply, inject } from './src/host/index.js'
```

第 2-3 行注释是本项目自己踩过 `webServer` 同族坑后的修复记录：漏 inject → 对应属性访问抛 `cannot get property without inject`。本次 `tools` 报错与该实录同构，属于同一规则的再次触发。

### 证据 D：生产验证形态 —— `D:/Code/dsh-db-tool/lib/index.ts:75`

```ts
export const inject = ['webServer', 'sessions', 'tools', 'connection'];
```

dsh-db-tool 是同类宿主插件的 0.2.x 生产验证形态：`tools` 应进 inject 清单，之后再用软调用注册工具。其第 70 行注释同时佐证了 cordis 的 inject 语义与「不激活」的真实后果：

```ts
 * 永久 pending、apply() 不执行，HTTP 路由也就不会注册（前端表现为 HTTP 404）。
```

即：**inject 未满足的后果是「插件不激活」，而不是「属性读取可以绕过」**——21-22 行注释把这两种行为搞反了。

### 证据 E：两仓库 engines 对照（宿主同代均提供 tools face）

`dsh-postapi/package.json:27-30`：

```json
  "engines": {
    "node": ">=22",
    "dsh": ">=0.2.1-rc.2 <0.3.0-0"
  },
```

`dsh-db-tool/package.json:16-19`：

```json
  "engines": {
    "node": ">=22",
    "dsh": "0.1.7-rc.2 || >=0.2.0-rc.1 <0.3.0-0 || >=0.2.1-rc.2 <0.3.0-0 || >=0.2.2-rc.1 <0.3.0-0"
  },
```

两仓库 `engines.dsh` 均覆盖 `>=0.2.1-rc.2 <0.3.0-0` 同代宿主区间；dsh-db-tool 在同一区间以「`tools` 进 inject + 软调用」形态生产验证通过，说明同代宿主均提供 `tools` face。dsh-postapi 采用相同形态不会引入超出 dsh-db-tool 已验证范围的约束。

## 4. 错误注释点名与修正文案

`src/host/index.js:21-22` 的注释判断错误，须随修复一并改正。建议将第 21-22 行替换为：

```js
// tools 必须列入 inject：cordis 受控 ctx 只允许读取 inject 声明过的属性，
// 未声明属性的访问直接抛错（without inject），?. 与 if 守卫拦不住；
// inject 满足但宿主运行期未注册 tools 的极老宿主由第 104 行守卫兜底。
```

修正要点：

1. 明确「软读取救不了未声明属性」，与第 20 行规则一致；
2. 保留 104 行守卫的真实职责：它兜的是「清单内但运行期未提供」，不是「清单外」。

## 5. 修复方案（单点）

- `src/host/index.js:23` 的 inject 清单追加 `'tools'`：

  ```js
  export const inject = ['webServer', 'connection', 'tools']
  ```

  与 dsh-db-tool `lib/index.ts:75` 对齐（该处还含 `sessions`，dsh-postapi 未用该 face 故不引入）。

- `src/host/index.js:104` 的 `ctx.tools &&` 守卫**保留**，作为运行期兜底；
- 回滚方式：摘除清单中的 `'tools'` 一项即恢复原状，无其他副作用面。

## 6. 风险说明

宿主未提供 `tools` face 时，插件因 inject 无法满足而不激活（同证据 D 第 70 行描述：永久 pending、apply 不执行、HTTP 路由不注册）。该约束与 dsh-db-tool 完全一致：

- 两仓库 `engines.dsh` 同代区间（`>=0.2.1-rc.2 <0.3.0-0`）内的宿主均提供 `tools`（证据 E）；
- 因此该风险只落在区间外的宿主上，而 dsh-postapi 对区间外宿主本就未声明兼容。

## 7. 宿主内核取证限制说明

宿主内核 `@deepseek-ai/dsh` 以 `app.asar` 归档分发，`ops` 文件工具读取归档成员时报 `ARCHIVE_MEMBER_UNSUPPORTED`，宿主侧 cordis inject 实现无法在本仓库工作流中直接逐行检索。故本档对 cordis 行为的取证采用两条间接实证：

1. 本仓库根入口 `index.js:2-3` 的同族坑修复实录（`webServer`，证据 C）；
2. dsh-db-tool 的生产验证形态与其注释对「未激活」后果的描述（证据 D）。

两处独立实证互相印证，且与第 20 行注释对 cordis 规则的自述一致，足以支撑 §2 的根因结论。

## 8. 结论

`cannot get property "tools" without inject` 的根因唯一且明确：`src/host/index.js:104` 读取 `ctx.tools`，而 `src/host/index.js:23` 的 inject 清单漏列 `tools`；cordis 对未声明属性的读取直接抛错，任何软读取守卫都无法拦截。修复为清单追加 `'tools'`（对齐 dsh-db-tool 生产形态），104 行守卫保留，回滚即摘除该清单项。
