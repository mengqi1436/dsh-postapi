# 更新日志

本项目版本遵循语义化版本；发布包见 https://www.npmjs.com/package/dsh-postapi 。

## 0.4.2 — 对齐 dsh 0.3.0-rc.2

### 变更

- **dsh 0.3.0-rc.2 拆解结论：对本插件零运行时差异**。逐包对比 rc.1 ↔ rc.2 产物：主包 `lib/` 0 文件差异（本次仅文档与依赖版本号）；`dsh-plugin-manager`、`dsh-client-locale`、`dsh-client-ui-sidebar-right` 的 `lib/` 同为 0 差异；`dsh-app-boot` 的变化是 CUA 迁移钩子与 yaml 依赖由内联改外部导入，`evaluatePluginCompatibility` 函数体逐字节一致；`dsh-official-bundles` 仅 CUA 相关清单增删（`@deepseek-ai/dsh-cua-bundle` 移除、`cua-mcp` 独立 profile），sidebar-right 相关清单未动。rc.2 唯一移除的包 `@deepseek-ai/dsh-cua-bundle` 与本插件无关。0.4.1 的 `engines.dsh`（`>=0.2.1-rc.2 <0.4.0-0`）已覆盖 rc.2，无需再改。
- README 安装示例：sidebar-right 钉版随最新宿主改 0.3.0-rc.2（其 `lib/` 与 rc.1 逐字节一致），本插件示例同步 0.4.2。补齐 `package-lock.json` 根块 version/engines 与 `package.json` 一致（0.4.1 未随包同步，本次修正）。

### 测试

- 宿主兼容门实测（`evaluatePluginCompatibility` 取自本机运行中宿主 0.3.0-rc.1 安装；函数体与 rc.2 逐字节一致，结论对 rc.2 等效）：`>=0.2.1-rc.2 <0.4.0-0` 对 dsh `0.3.0-rc.2` 兼容（返回 undefined）；对照旧范围 `>=0.2.1-rc.2 <0.3.0-0` 对 rc.2 判 `incompatible-version`。
- 全量 `npm run verify`（构建 + vm 产物冒烟 + 516 用例 + 30 项宿主侧端到端冒烟）通过，失败 0；`dist/client.js` 同步重建，产物与仓库版本逐字节一致（client 源码未动）。

## 0.4.1 — 兼容 dsh 0.3.x

### 变更

- **`engines.dsh` 覆盖 0.3.x（`>=0.2.1-rc.2 <0.3.0-0` → `>=0.2.1-rc.2 <0.4.0-0`）**：0.2.1-rc.2 起的兼容性检查只读 `engines.dsh` 且预发布版参与匹配，旧范围对 dsh 0.3.0-rc.1 判 `incompatible-version` 直接拒装（经宿主 `evaluatePluginCompatibility` 实测复现）。核对 0.3 清单解析面后确认本插件配置形态不变：`dsh.bundle.patch`、`dsh.client.platform/inject` 与官方 0.3.0-rc.1 bundle 同形；依赖的 `@deepseek-ai/dsh-client-locale`、`@deepseek-ai/dsh-client-ui-sidebar-right` 仍随 0.3.0-rc.1 发布，`sidebarRightTabs` face 与 `sidebar.right.pane.tab(.title)`、`conversation.composer.dock` slot 均在；client 产物 React 仅走 external `require('react')` classic createElement（宿主已升 React 19，createElement 保留），无 `react-dom`/已移除 API。
- README 版本行与安装示例同步（sidebar-right 示例钉到 0.3.0-rc.1，本插件示例改 0.4.1）。

### 测试

- 全量 `npm run verify`（构建 + vm 产物冒烟 + 516 用例 + 30 项宿主侧端到端冒烟）通过，失败 0；`dist/client.js` 同步重建。

## 0.4.0 — 接口蓝色引用（@ 标识单击插入）

### 新增

- **接口蓝色引用（@ 标识单击插入）**：接口列表（文档/调试目录树、Mock 目录树、总览最近接口表、全局搜索接口组）在接口名称前显示 `@` 标识，**单击即把该接口作为蓝色文件形引用 chip 插进当前会话输入框**——官方 `slash/input-insert-reference` 会话事件 + `inputActions.captureInsertion()` span，composer.dock 徽章桥接当前会话身份与输入句柄；发送时 chip 自动序列化为 `@[接口名](postapi-endpoint://项目id/接口id "METHOD url")`，模型按 PostAPI 工具描述先 `get_endpoint` 读取参数定义、再按用户意图 `send_request` 执行后续操作；气泡内提及由 user-text 规则（order 20，先于官方 file 规则）还原为蓝色 chip，点击 chip（草稿/气泡）直达接口文档页；输入框 `@` 菜单提供按项目分节的接口候选（同一套 codec）。新增桥路由 `GET /storage/listEndpoints`（跨项目接口摘要索引，单项目损坏隔离，500 条上限）。

### 变更

- client 注册新增嵌套 `ctx.inject(['inputTriggers','uiConversation','sidebarRight','sessions'])` 接线（face 缺失时仅接口引用缺席，页签链不受影响）；composer.dock 徽章升级为会话桥（inject(sessionId) + 标准 props inputActions）；PostAPI 工具描述补充接口引用文法说明。

### 测试

- 新增 `tests/endpoint-reference.test.js` 16 用例（文法往返/安全化/词边界/与官方 file 规则同起点胜出/候选排序过滤缓存/pick 与 codec/插入桥分发与失败分类/@ 点击处理器/接线纪律/@ 标识与 chip 样式 token）；tree 纪律用例随新行结构（@ 标识 + 徽标 + 名称三格）更新；516 用例 + 30 冒烟全过，dist/client.js 同步重建。

## 0.3.1 — Apifox 版权注释清理

### 变更

- **移除 Apifox 溯源注释、文案与取证文档**：源码中标注 Apifox 设计来源的注释与 UI 文案全部清理，删除 docs/apifox-research/* 等 Apifox 取证研究文档并清理 6 处残留引用，中性化 3 处「Apifox 风格/复刻」标题；保留功能性导入互操作（Apifox JSON 导入链路不变）；ParamTable 的 datalist/Fragment 结构与外框样式注释融合保留。

### 测试

- 合并后 500 用例 + 30 冒烟全过，dist/client.js 同步重建。

## 0.3.0 — 全页面重构 + 模型工具 + 宿主 inject 修复

### 新增

- **模型工具 `PostAPI`**（`src/host/agent-tool.js`，经 `ctx.tools.register` 暴露）：11 个 action —— `list_projects` / `get_project` / `create_project` / `list_endpoints` / `get_endpoint` / `create_endpoint` / `update_endpoint` / `delete_endpoint` / `create_folder` / `import_openapi` / `send_request`。agent 可直接建接口落盘，返回体不含全量 endpoint body。
- **样式类 `design-tokens.css` 扩到 493 个 `.pp-*`**：骨架页签激活态/竖线、调试台 URL 胶囊行与发送组、文档编辑器外壳、测试工具条与状态胶囊、场景页签条与 CLI 块、设置菜单与列表、环境条目与色块等。
- 尺寸 token `--tabbar-lg: 48px`、`--toolbar-h: 50px`。

### 变更

- **总览页结构重建**：统计卡（24px 大数字 + 四块统计）、模块计数条（接口/文档/模型/单接口用例/场景用例）、右栏 6 动作、三张功能卡。
- **当前项目默认空**：所有页面不再预填 `proj_demo01`，也不再自动打开列表首项；由用户在下拉里选择或点「打开」。
- 接口文档 / 调试 / Mock / 环境 / 数据模型 / 历史 / 测试 / 导入导出 / 场景编排 / 搜索 / 设置 十一页结构重排。
- `#/debug/:endpointId` 成为参数路由（此前只能靠 localStorage 传目标）。

### 修复

- **宿主加载即抛 `cannot get property "tools" without inject`（整插件异常）**：`src/host/index.js` 的 `inject` 清单缺 `tools`，cordis 受控 ctx 读取未声明属性直接抛错，`?.`/`if` 守卫拦不住；清单补入 `tools`（对齐 dsh-db-tool `lib/index.ts:75` 生产形态），新增 6 例受控 ctx 回归测试固化根因复现。取证与验证见 `docs/rootcause-tools-inject.md` / `docs/verify-tools-inject.md`。
- **`index.json` 的 `updatedAt` 建项后永不更新**：`listProjects()` 是项目列表唯一读源，导致侧栏时间永远是建项时间。`saveProject` 现在同步索引条目。
- **v1 索引升级写覆盖并发写（丢写）**：升级写挪进队列并重读磁盘，不再用陈旧快照回写。
- **桥的 6 条老路由缺 `projectId` 返回 500**：`renameProject` / `deleteProject` / `saveEndpoint` / `deleteEndpoint` / `saveFolder` / `deleteFolder` 改为 400 `INVALID_ARGUMENT`。
- **文档页空接口崩溃**：`ep` 为 null 时四个视图在 return 前构造 JSX 直接抛错，已加守卫。
- `heights.test.js` 8 处历史告警清零（图标/滚动条/菜单行 token 纳入白名单），150 checks 全 PASS。

### 验证

- `node tests/run.js`：500 通过 / 0 失败（26 套件 = master 0.2.1 的 23 套 + 本线新增 debug-parity / live-parity / host-inject）
- `node scripts/smoke-host.mjs`：30 项冒烟全过
- `npm run retest`：90 项端到端对比断言全过（合并 0.2.1 功能线后复跑）
## 0.2.1 — 全功能复测对比（压力 + 异变）修复

### 修复

- **Mock 接口级规则生效**：mock 页保存的 `endpoint.mock.rules` 此前被服务端忽略（只读项目级 `project.mocks`），现规则双来源合并；`endpoint.mock.enabled=false` 时接口级规则跳过。（复测域 10 + host-runtime 新增 2 用例）
- **前置脚本变量参与请求**：`pm.variables.set` 设置的变量现在参与本次请求的 URL/params/headers/body 模板替换（先跑前置脚本再定稿请求的语义），脚本变量按 local 最高优先级。（request 新增用例）
- **坏 JSON body → 400**：桥层非法 JSON / 非 JSON 对象 / 超 2MB 请求体由 500 INTERNAL 修正为 400 INVALID_ARGUMENT（契约 §5 参数错误）。（bridge 用例按契约更新）
- **历史追加热路径**：`appendHistory` 不再全量 normalize 项目，`historyLimit` 轻量读取 + 进程内缓存（saveProjectSettings/deleteProject 失效）。5000 接口项目 1200 次追加 160.6s → 1.9s（83×）。（storage 新增用例）
- **Mock 服务并发**：项目读取加 300ms TTL 缓存 + single-flight 合并并发加载（规则改动 300ms 内可见）。5000 接口项目 500 并发 mock 请求 114.7s → 6.5s（17.7×）。

### 测试与工具

- 新增 `npm run retest`（`scripts/parity-retest.mjs`）：对照 feature-matrix 18 功能域 + 桥契约的 90 项端到端断言（真实落盘 + 本地 HTTP/WS 目标服务）。
- 新增 `npm run stress`（`scripts/stress-test.mjs`）：16 项阈值压测（5000 接口导入/导出/搜索、并发写、Mock 500 并发、20MB 截断、WS 洪泛、深嵌套 Schema、SQLite 万行、沙箱并发）。
- 新增 `npm run mutation`（`scripts/mutation-test.mjs`）：`src/host` 核心逻辑异变测试（等价变异 + 全套测试验证击杀），总分门槛 60%；首次实测 330 变异体全部击杀（100%）。
- 套件用例 338 → 342；报告见 `docs/full-parity-retest.md`。

## 0.2.0 — 功能对齐补齐与逐页功能测试

### 功能

- **数据库驱动全族补齐**：MySQL / PostgreSQL / SQL Server / Oracle / MongoDB / Redis / 达梦等七类全部切换 npm 官方包（mysql2 / pg / mssql / oracledb / mongodb / redis / dmDB），新增华为 GaussDB / openGauss 官方驱动（gaussdb-node）；数据库页签从 SQLite 单库扩展到全族真实连接与执行。
- **gRPC / Dubbo 真调用**：调试与测试场景支持 gRPC 与 Dubbo 后端真实请求。
- **交互补齐**：接口树与集合支持拖拽排序、右键菜单；项目设置全族补齐。
- **逐页功能测试**：12 页 E2E 全部跑通，修复 6 项功能缺陷（含菜单二级展开、设置存储路径），补 Before/After 视觉证据截图。

### 测试

- 套件新增 host-grpc / host-drivers 等测试，用例 338 → 413；冒烟 30 项全过；dist/client.js 同步重建。

## 0.1.0 — WebSocket 调试 / 数据库操作 / Apifox·YApi 导入

### 功能

- **WebSocket 调试真实现**（feature-matrix 域 3 由 P2 提升为 P1）：调试页新增 HTTP/WebSocket 协议切换；WS 模式支持连接 / 发送消息 / 增量消息日志（1s 轮询）/ 断开，握手头、`{{var}}` 变量与 bearer/basic/apikey 认证注入语义对齐 HTTP 管线，http(s) 地址自动归一 ws(s)。宿主新增 `src/host/ws-client.js`（连接注册表，消息上限 200 条）与 `/ws/open|send|messages|close` 四条桥路由。
- **数据库操作真实现**（域 9 由 P2 提升）：`src/host/db.js` 用 `node:sqlite` 内置模块实现连接测试 / 单语句执行 / 同配置连接复用（行上限 1000，bigint→字符串、BLOB→base64 归一，多语句拒绝）；调试页新增「数据库」页签（连接表单 / 测试连接 / SQL 执行 / 结果表 / 连接存项目 settings.dbConnections）。MySQL / PostgreSQL 未捆绑驱动，显式返回 `UNSUPPORTED_DRIVER`。
- **导入 Apifox JSON 与 YApi**（域 14 补齐）：`importApifox` 支持 apiCollection/items 树、OpenAPI 风格叶子（parameters/requestBody/responses）与 models/dataSchemas；`importYApi` 支持 list 数组、req_query/req_headers/req_body_* 与 res_body JSON-Schema。导入页与「新建」菜单新增两个格式入口。
- 桥路由 48 → 57 条；文档页 WebSocket 协议提示更新为「已支持真实连接」。

### 测试与文档

- 套件 16 → 18（新增 `tests/host-ws.test.js`、`tests/host-db.test.js`），用例 328 → 338；桥套件新增 WS 全链路（本地 echo 服务器）、SQLite 真实现、apifox/yapi 路由接线用例；冒烟 27 → 30 项。
- feature-matrix 域 3/9/14 与 §4 路由表更新。

## 0.0.1 — 首个 Demo 版本

**定位**：DeepSeek Harness 插件，在官方右侧栏内提供接口工作区。数据以 JSON 落盘本地，不依赖云端账号。

### 功能

- **12 个页面**：项目总览、接口文档、调试发送、Mock、数据模型、环境与变量、请求历史、自动化测试、导入导出、流程图、全局搜索、设置。
- **宿主桥 48 条路由**（`/dsh-postapi/api` prefix），含 storage 全套 CRUD、`request/send|preview`、`script/run`、`mock/start|stop|status`、`schema/validate|example`、`test/runCase|runScenario`、`import/*`、`export/*`、`codegen/run`、`storage/search|getHistory|appendHistory|clearHistory`。
- **请求管线**：`{{var}}` 与 11 个 `{{$dynamic}}` 变量替换 → 前置脚本（`node:vm` 沙箱，`pm.*` 兼容面）→ `fetch` + AbortController（默认 30s）→ 后置脚本 → 断言（status/body/header/time × 9 种 op）→ 历史落盘；响应 >2MB 截断标注。
- **存储 v2**：`index.json` + `<projectId>/project.json` + `<projectId>/history.json`；tmp+rename 原子写、写操作串行队列、损坏隔离 `.corrupt-<ts>`、删项目 `.trash` 备份；v1 数据读入自动升级。
- **Mock 服务**：`node:http` 独立端口（默认 4010），规则优先、默认响应回落。
- **代码生成**：curl / fetch / axios / python / go / java / php / csharp 共 8 种。

### 安装

```bash
dsh plugin --profile desktop add dsh-postapi@0.0.1 --registry=https://registry.npmjs.org/
```

前置：官方右栏组件 `@deepseek-ai/dsh-client-ui-sidebar-right`（0.2.2-rc.3 起）。

### 发布

- GitHub Actions 自动发布：推 tag `v*` 或 master 版本变更时构建 → 328 用例 → 27 项宿主冒烟 → 发布。
- 认证走 npm trusted publishing（OIDC / SLSA provenance），不需要长期 token；`NPM_TOKEN` 仅在仓库变量 `FORCE_TOKEN_PUBLISH=true` 时作为回退。
- workflow 使用 `actions/checkout@v5` / `actions/setup-node@v5`。

### 已知边界（Demo 范围）

- gRPC / Dubbo / Tars 只有协议字段与 UI 提示，未做真实收发。
- 数据库操作路由固定返回 `501 NOT_IMPLEMENTED`。
- 无云端账号、团队协作、在线分享；无 AI 生成用例。
- 自动化测试运行器只在宿主侧跑，未做并发与重试策略。
