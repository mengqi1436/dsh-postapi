# dsh-postapi

DeepSeek Harness 插件：在官方右侧栏内提供一套接口工作区 —— 接口文档、调试发送、Mock、数据模型、环境变量、请求历史、自动化测试、导入导出、流程图、全局搜索，共 12 个页面。数据以 JSON 落盘本地，不需要云端账号。

[![npm](https://img.shields.io/npm/v/dsh-postapi.svg)](https://www.npmjs.com/package/dsh-postapi)
[![license](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)

当前版本 **0.4.2**：功能面已完整可跑，边界见文末「已知边界」。发布由 GitHub Actions 经 npm trusted publishing（OIDC）自动完成。

![PostAPI 预览](docs/preview.svg)

## 安装

DSH 桌面端（Electron）管理 profile，插件必须装进 profile 由宿主加载：

```bash
# 1) 官方右侧栏页签组件（0.2.2-rc.3 起提供 sidebarRightTabs；与 dsh 0.3.x 同代装 0.3.0-rc.2）
dsh plugin --profile desktop add @deepseek-ai/dsh-client-ui-sidebar-right@0.3.0-rc.2 --registry=https://registry.npmjs.org/

# 2) 本插件
dsh plugin --profile desktop add dsh-postapi@0.4.2 --registry=https://registry.npmjs.org/
```

`dsh` 是桌面端自带的 CLI，Windows 路径：

```powershell
& "C:\Users\<你>\AppData\Local\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd" `
  plugin --profile desktop add dsh-postapi@0.4.2 --registry=https://registry.npmjs.org/
```

装完重启桌面端，右侧栏空态会出现「打开 PostAPI」入口。

### 装完核查

profile 的 `package.json` 里 `dsh.profile.bundles` 必须同时含：

```json
"dsh.profile.bundles": [
  "@deepseek-ai/dsh-client-ui-sidebar-right",
  "dsh-postapi"
]
```

`dsh plugin add` 偶发只写 `dependencies` 不写 `bundles`（后者缺失=不加载），缺则手工补进 `package.json` 再重启。

## 页面简介（12 页）

右侧栏图标轨按「项目 / 接口 / 数据 / 质量 / 工具」五组组织，共 12 个页面：

| 分组 | 路由 | 页面 | 简介 | 主要能力 |
|---|---|---|---|---|
| 项目 | `#/overview` | 项目总览 | 集中查看项目统计、最近接口与快捷入口，并管理项目卡片。 | 统计卡（大数字 + 四块统计）、模块计数条、右栏 6 动作、三张功能卡、项目卡片网格（**右键菜单：重命名/删除，两段式确认**）、最近接口表；当前项目**默认空**由用户选择 |
| 接口 | `#/doc/:endpointId` | 接口文档 | 浏览与维护接口目录，查看和编辑接口定义、参数、响应示例与文档。 | 240px 目录面板 + 页签「文档/运行/用例/Mock/设置」+ sticky 锚点条 + 10 分区（Path/Query/请求头/Cookies/请求体/认证/响应定义/响应示例/状态码/代码生成）；**目录树拖拽排序/跨目录移动（`moveNode` 落库）+ 右键菜单（新建/重命名/删除/调试打开/复制 URL）**；Markdown 描述、多响应页签、复制 cURL |
| 接口 | `#/debug/:endpointId` | 调试发送 | 编辑并发送 HTTP / WebSocket / gRPC / Dubbo 请求，查看响应细节并保存为接口。 | URL 胶囊行 + 发送组 + 八页签（Params/Body/Headers/Cookies/Auth/前置/后置/设置）；**四协议切换 HTTP / WebSocket / gRPC / Dubbo 真调用**（proto 解析 + HTTP/2 unary；Dubbo 泛化 + hessian-lite）；**数据库页签八类型官方驱动**（SQLite/MySQL/PostgreSQL/GaussDB·openGauss/SQL Server/Oracle/MongoDB/Redis）；**项目设置页签**（全局参数/认证/前置后置脚本真实并入发送管线）；响应面板（状态/耗时/大小/Body/Headers/Cookies/实际请求/控制台）；保存为接口 |
| 接口 | `#/mock` | Mock | 启动本地 Mock 服务并配置接口级字段规则，为联调提供可控的模拟响应。 | 本地 Mock 服务卡（端口/状态/命中地址）+ 接口 Mock 配置卡（启用/延迟/规则表六列：启用·字段·类型·规则·示例值·操作）；**接口级规则与项目级双来源合并** |
| 数据 | `#/schema` | 数据模型 | 管理可复用的 JSON Schema 模型，支持树/源码编辑、校验与示例生成。 | 左「目录 → 模型」两级树、右基本信息 + 树模式/源码模式、JSON Schema 校验、生成示例、保存/删除 |
| 数据 | `#/env` | 环境与变量 | 维护环境、环境变量与全局变量，统一管理各环境的地址与密钥等运行参数。 | 左环境列表（+ 新建）+ 右页签「环境变量/全局变量/优先级」、变量表（变量名·值·密钥·启用·类型·操作）、Base URL、前置 URL |
| 质量 | `#/test` | 自动化测试 | 编写单接口用例与多步骤自动化场景，配置断言和变量提取并查看运行结果。 | 左「单接口用例 / 自动化场景」双组树、右用例编辑（基本信息/前置步骤/断言表/提取变量/运行）、场景步骤编排带方法徽标、步骤间变量传递 |
| 质量 | `#/history` | 请求历史 | 按时间查看调试记录与请求/响应详情，并将历史请求回填到调试页重放。 | 表列（时间/方法/URL/状态/耗时/大小/操作）+ 方法筛选、详情面板（request/response）、回填调试页、清空（两段式确认） |
| 质量 | `#/flow` | 场景编排 | 用步骤列表和时序图编排接口调用流程，支持属性编辑与 SVG 导出。 | 左步骤列表（序号/起止方/消息/动作）+ 右时序画布（双向选中联动、SVG 导出）+ 属性面板；>9 步给拆分提示 |
| 工具 | `#/import` | 导入导出 | 导入外部接口文档、导出当前项目，并按接口定义生成多语言调用代码。 | 导入 OpenAPI / Postman / **Apifox JSON / YApi** / HAR / cURL（文本框 + 文件选择 + 解析预览卡 + 保存到项目）；导出 OpenAPI / Postman / HAR / Markdown；代码生成 8 语言 |
| 工具 | `#/search` | 全局搜索 | 按关键字检索接口、数据模型、目录与环境，高亮命中片段并跳转到对应页面。 | 四组结果（接口/模型/目录/环境）、分组折叠与命中计数、命中片段高亮 |
| 工具 | `#/settings` | 设置 | 配置项目基础信息、请求参数、Mock 端口与本地数据目录。 | 四组卡：基础信息、请求设置（超时/代理/历史条数）、Mock 设置（端口 + 地址）、数据目录（只读）；项目设置全族 |

## 架构

- **侧边栏**：全部使用 DSH 官方组件 —— 右栏 `@deepseek-ai/dsh-client-ui-sidebar-right`（`sidebarRightTabs` 两段式注册，`keepMounted` + guide 单入口）；左栏走桌面端原生（官方 sidebar 包 SlotMap 无插件可用席位，不自制侧边栏）；会话输入框 `conversation.composer.dock` 徽章保留。
- **client ↔ host 通信**：DSH 官方 webServer prefix 桥 —— host 挂 `/dsh-postapi/api`（handler 首行 `connection.requestRejection` 鉴权栅栏，401/403 兜底写 JSON），client 同源 `fetch`；桥不可达时 client 自动降级内存桩（签名不变，页面不白屏）。
- **路由**：57 条唯一路由（`GET|POST /<domain>/<method>`），覆盖 storage CRUD、`request/send|preview`、`script/run`、`mock/start|stop|status`、`schema/validate|example`、`test/runCase|runScenario`、`import/*`（含 apifox/yapi）、`export/*`、`codegen/run`、`storage/search|getHistory|appendHistory|clearHistory`、`ws/open|send|messages|close`、`db/test|query|close`。
- **存储 v2**：`index.json`（`version`）+ `<projectId>/project.json`（folders/endpoints/schemas/environments/globals/mocks/testCases/testScenarios/flow/settings）+ `<projectId>/history.json`；tmp+rename 原子写、写操作串行队列、损坏隔离 `.corrupt-<ts>`、删项目 `.trash` 备份；v1 数据读入自动升级 v2。
- **请求管线**：`{{var}}` 与 11 个 `{{$dynamic}}`（`$timestamp`/`$isoTimestamp`/`$randomInt`/`$randomString`/`$uuid`/`$randomEmail`/`$randomPhone`/`$randomBoolean`/`$randomFloat`/`$datetime`/`$date`），优先级 局部 > 环境 > 全局 → 前置脚本（`node:vm` 沙箱，`pm.*` 兼容面）→ `fetch` + AbortController（默认 30s）→ 后置脚本 → 断言（status/body/header/time × 9 种 op：`eq`/`neq`/`gt`/`lt`/`contains`/`notContains`/`exists`/`notExists`/`regex`）→ 历史落盘；响应 >2MB 截断标注。
- **WebSocket 调试**：`ws-client.js` 连接注册表（Node 全局 WebSocket + `{ headers }` 握手头扩展），变量替换与认证注入语义对齐 HTTP 管线，http(s) 地址自动归一 ws(s)，消息日志上限 200 条。
- **gRPC 调试**：`grpc-client.js` 零依赖真实现——proto3 文本解析器（message/enum/oneof/map/repeated/service）+ protobuf wire 编解码（int64 字符串保精度）+ `node:http2` unary 调用（h2c/TLS+ALPN、gRPC 帧与 trailers、状态码 0..16 映射、grpc-timeout）。仅 unary；streaming 明确报错。
- **Dubbo 调试**：`dubbo-client.js` 零依赖真实现——Dubbo 协议帧（0xdabb/hessian2）+ hessian-lite 编解码（2.0 全表解码）+ `node:net` 直连；支持 Apache 泛化 `$invoke`（generic=true，POJO 参数走泛化）；attachments 可从 Headers 表注入（寻址键保护）。
- **数据库操作**：`db.js` 八种类型全部官方驱动——SQLite 走 `node:sqlite`（node 内置）；MySQL=`mysql2`、PostgreSQL=`pg`、**GaussDB/openGauss=`gaussdb-node`（华为云官方适配分支，含 sha256 认证）**、SQL Server=`mssql`、Oracle=`oracledb`、MongoDB=`mongodb`（命令文档）、Redis=`redis`（命令行）。连接按指纹复用（探活重开）、行上限 1000 截断标注、SQL 型 `?` 位置参数（pg/gaussdb/mssql/oracle 做引号保护改写）。
- **Mock 服务**：`node:http` 独立端口（默认 4010），两种命中路径，规则优先、默认响应回落。
- **测试运行器**：`runCase` / `runScenario`，场景步骤间用 extractor 提取的变量传递。
- **模型工具（`PostAPI`）**：host 经 `ctx.tools.register` 暴露 11 个 action，agent 可直接建项目/建接口/改接口/导入 OpenAPI/发请求，不必手工点页面 —— `list_projects`、`get_project`、`create_project`、`list_endpoints`、`get_endpoint`、`create_endpoint`、`update_endpoint`、`delete_endpoint`、`create_folder`、`import_openapi`、`send_request`。返回体刻意不含全量 endpoint body（`get_project` 只给计数与接口概要），避免撑爆模型上下文；`ctx.tools` 缺失时静默跳过，不影响右侧栏。工具描述同时解释会话接口引用文法：模型看到 `@[接口名](postapi-endpoint://项目id/接口id "METHOD url")` 即先 `get_endpoint` 读取参数定义、再按用户意图 `send_request` 执行。
- **接口蓝色引用（@ 标识单击 + @ 菜单 + 气泡 chip）**：每个接口都能像文件侧边栏一样引用进会话 —— 接口列表（文档/调试目录树、总览最近接口表、全局搜索接口组）在名称前显示 `@` 标识，**单击即把该接口作为蓝色文件形 chip 插进当前会话输入框**（官方 `slash/input-insert-reference` 会话事件 + `inputActions.captureInsertion()` span，composer 徽章桥接会话身份）；发送时 chip 自动序列化为 `@[接口名](postapi-endpoint://项目id/接口id "METHOD url")`，模型按 PostAPI 工具描述先 `get_endpoint` 读参数、再按意图 `send_request` 执行；气泡内提及由 user-text 规则还原为 chip，点击 chip 直达接口文档页。输入框 `@` 菜单亦提供按项目分节的接口候选（`inputTriggers` 源，同一套 codec）。候选索引走同源桥 `GET /storage/listEndpoints` 跨项目摘要；全部依赖 face 走嵌套 `ctx.inject`，缺失时仅本功能缺席，页签注册链不受影响。

## 数据存放位置

默认 `~/.dsh/postapi`（跨平台可移植）。可用下列任一方式覆盖：

| 方式 | 写法 |
|---|---|
| 环境变量 | `POSTAPI_DATA_DIR=D:/my-api-data` |
| 宿主 config | `config.basePath` 或 `config.storage.basePath` |

调试日志默认**不落盘**；需要时设 `POSTAPI_DEBUG_LOG=<文件路径>` 才写。

## 目录结构

```
index.js                     host 入口（re-export src/host/index.js）
cordis.patch.yml             bundle 补丁（插入 id: dsh-postapi）
src/host/                    storage / request / variables / script-sandbox /
                             mock-server / test-runner / import-export / codegen /
                             ws-client / db / bridge
src/client/index.js          client 入口（右侧栏接线 + 样式注入 + 桥）
src/client/shell/            definition / Body 路由 / registry 桥 api + 桩 / locales / menu
src/client/pages/            12 个页面 + components + sequence + design-tokens.css
locale/                      zh.json / en.json
dist/client.js               构建产物（esbuild 打包，随包发布）
tests/                       26 套件 500 用例（node 直跑，无测试框架依赖）
scripts/smoke-host.mjs       宿主端到端冒烟 30 项
docs/                        契约、功能矩阵、排查报告
```

## 构建与验证

```bash
npm install          # 只装 esbuild（唯一的 devDependency）
npm run build        # esbuild 打包 src/client → dist/client.js，附 vm smoke
npm test             # 26 套件 / 500 用例
npm run smoke        # 宿主端到端冒烟 30 项（临时基路径 + 真实基路径）
npm run verify       # 上面三步串跑
```

发布前 `prepublishOnly` 会自动跑 `build + test`，构建失败即中止发布。

## 已知边界

- **数据库驱动**：八类型全部官方驱动（SQLite=node:sqlite；MySQL=mysql2；PostgreSQL=pg；GaussDB/openGauss=gaussdb-node（华为云官方，含 sha256 认证）；SQL Server=mssql；Oracle=oracledb；MongoDB=mongodb 命令文档；Redis=redis 命令行）。`?` 位置参数在 pg/gaussdb/mssql/oracle 走引号保护改写（无法安全改写时报 INVALID_ARGUMENT）；redis/mongodb 输出为 JSON（`output` 字段）。npm 依赖体积约 97MB（oracledb/mongodb 占大头），随插件安装一次拉取。
- **gRPC**：仅 unary（streaming 明确报错）；proto3 子集（proto2 required/group、自定义 option 求值不做）；响应仅 uncompressed；TLS 走系统证书校验。
- **Dubbo**：直连 host:port（无 zk 注册中心发现、单次调用一连接）；hessian 无 POJO 字节码，复杂对象参数走泛化调用（generic=true）；不处理 event 帧。
- Tars / Socket.IO：只有协议字段与 UI 提示，未做真实收发（WebSocket / gRPC / Dubbo 已真实现）。
- 无云端账号、团队协作、在线分享、SSO；无 AI 生成用例。
- 自动化测试运行器在宿主侧串行执行，无并发/重试策略。
- 只支持 `platform: web`（桌面端与 web 端共用右侧栏组件）；无原生客户端实现。
- `src/client/pages/__tests__/heights.test.js` 是设计纪律静态检查（150 checks，当前全 PASS），未纳入 `npm test`。
- 深色主题未逐页比对，目前只有浅色主题。
- agent 的 `send_request` 不写请求历史（写历史在 bridge 的 `/request/send` 路由里）。

## 开发约定

- client 经 `window.__postapiApi`（同源桥 + stub 兜底）取数；页面自注册 `window.__postapiQueue`（`ensureGlobals` 统一重放，模块求值顺序无关）。
- 尺寸一律引用 `design-tokens.css` 的 token（`--ctl-h`/`--row-h`/`--pill-h`），禁止控件各自撑高。
- JSX 一律编译为 `createElement`（build.mjs 显式 `jsxFactory` + inject jsx-shim）；产物出现裸 `React.createElement` 即构建失败（宿主无 React 全局）。
- `ctx.effect` 的 body **只能**返回 disposer 函数 / null / Promise / 迭代器。返回业务对象会让 cordis 抛 `Invalid effect`，整个 apply 回滚、页签静默消失；统一走 `safeEffect` 包装，build.mjs 的 vm smoke 会断言该形态。
- client 产物只 `require('react')` 与宿主内置 `@deepseek-ai/*`，不引其他运行时依赖。
- 契约偏离必须标注进 `docs/interface-contract-v2.md` 或对应 docs。

## 文档

- [功能矩阵](docs/feature-matrix.md)：功能对照矩阵
- [v2 契约](docs/interface-contract-v2.md)：schema / host face / 桥路由 / 页面约定 / 测试要求
- [侧边栏消失根因](docs/rootcause-sidebar-vanish.md)：`ctx.effect` 返回值形态的一次真实事故复盘

## 许可

[Apache-2.0](./LICENSE) © 2026 mengqi1436
