# Apifox 实时实测规格（playwright-cli 接管真实页面，2026-11-24）

> 来源：`playwright-cli -s=chrome` 接管用户已登录的 Apifox，`getBoundingClientRect` + `getComputedStyle` 逐元素实测。
> 视口 2560×1223，项目 `/project/7168083`。这是**运行时真值**，优先于之前的 CSS 静态拆解。

## 1. 骨架（实测）

```
#root > .flex.h-full                                   2560 × 1223
├ .container-PJZkzQ  (webContainer)                      80 → 2560, 宽 2480, 高 1223
│    bg rgb(242,244,247)  ← 外层浅灰底
│  ├ .webTitleBar-pNIDD3                                  y 0,  高 40   ← 顶栏 40px
│  └ .layoutContainer-Pe_3Zc.drag                         y 40, 高 1183, padding 0 8px 8px 0
│     └ .layoutContent-wVm_iZ.no-drag                     x 80, y 40, 宽 2472, 高 1175
│        └ .flex.flex-col.h-full                          x 81, y 41, 宽 2470, 高 1173
│           └ .container-To2loE                           同上（白底 rgb(255,255,255)）
│              ├ .panel-group-panel-wrapper                x 81, 宽 270, 高 1173  ← 左面板 270px
│              │  └ .left-pqcVIo > .item1-A9VOau          宽 270
│              │     ├ (头部搜索区)                        y 41 → 97，高 56
│              │     └ .flex-1.overflow-y-auto             y 97, 宽 270, 高 1117  ← 树滚动区
│              └ .right-*                                  x 352, 宽 2199, 高 1173  ← 内容区
```

**左侧图标轨**（`.nav-item-_p91dW`，`<a>` 包 `.flex.flex-col.w-full.items-center` + `.text-center` 文字）：
- 「接口管理」y 143 / 「自动化测试」y 219 / 「分享文档」y 295 / 「请求历史」y 371 / 「项目设置」y 447
- 间距 76px（图标 + 17px 文字 + padding），文字 17px 高、居中、宽 48~60px
- 激活态类名 `nav-item-active-xLTAqS`

**树行**（`.ui-tree-treenode`）：
- 普通行高 **29px**、分组行高 **35px**、字号 **14px**、文字色 `rgb(52,64,84)`
- 树区左内边距 8px（x 81 → 行 x 89），行宽 254

## 2. 页签条（实测，共 3 档高度）

| 层级 | 高度 | 说明 |
|---|---|---|
| 主页签条（文档 / 编辑 / 调试） | **44** | `.ui-tabs-nav` 宽 2199 |
| 二级页签（Params / Body / Headers…） | **48** | `.httpApi_tabConfig_container` |
| 三级页签（响应区 Body/Headers…） | **40** | 宽 2159 |
| 页签 tab 本身 | **44** | fontSize 14 / padding 0 / color rgb(52,64,84) |
| 页签条右侧「更多」按钮 | 32×32 | `.ui-tabs-nav-more` |

## 3. 调试台（实测）

| 元素 | 实测值 |
|---|---|
| `.main-input-bar` 请求行 | 高 **56**（padding 12+32+12）/ padding **12px 20px** / `position: sticky` / display flex |
| `.url-col` 灰底胶囊 | 高 **32** / padding **4px** / gap **4px** / radius **8px** / bg **rgb(249,250,251)** |
| `.url-col-method` | padding **1px 8px** / radius 4px |
| 发送区 | **三个文字按钮**：`发 送` · `暂 存` · `保存为用例`（中文两字间有空格） |
| 参数表列头 | **4 列**：`参数名 · 参数值 · 类型 · 说明`（+ 行首复选框 + 行尾图标按钮） |
| 参数表列宽 | 4 / 32 / **432** / **561** / **120** / **982** / 32 |
| 表尾 | 「添加参数」虚线行 |
| 响应区 | 「返回响应」标题 + 右侧「校验响应 成功 (200)」下拉 + 空态「点击"发送"按钮获取返回结果」 |

## 4. 与 dsh-postapi 现状的差异清单（本轮要改的）

| # | 项 | Apifox | dsh 现状 | 处置 |
|---|---|---|---|---|
| 1 | 顶栏高 | **40px** | 48px（`--topbar-h`） | 改 40 |
| 2 | 左侧面板宽 | **270px** | 240px（`--sider-w`） | 改 270 |
| 3 | 左面板头部（搜索区） | 高 **56px** | 无独立头部 | 新增 |
| 4 | 树行高 | 普通 **29** / 分组 **35** | 22 / 24 | 改 29 / 35 |
| 5 | 树字号 | **14px** | 12px | 改 14 |
| 6 | 主页签条高 | **44px** | 44 ✅ | 保持 |
| 7 | 二级页签条高 | **48px** | 40（`.pp-tabs`） | 新增 48 档 |
| 8 | 三级页签条高 | **40px** | 40 ✅ | 保持 |
| 9 | 请求行 | 高 56 / padding 12 20 / **sticky** | padding 12 20 / 无 sticky | 加 sticky |
| 10 | 发送区 | 三个文字按钮 | 主按钮 + 28px 图标 | 改三按钮 |
| 11 | 参数表 | **4 列** | 6 列 | 改 4 列 |
| 12 | 外层底色 | **rgb(242,244,247)** | `--bg-app` #f9fafb | 改 #f2f4f7 |

## 4.1 补充实测：左面板是「贴边整列」而非卡片（2026-11-24 二次实测）

在 `/project/7168083/api-doc` 上实测：

```
.layoutContent        x 80,  y 40, 2472 × 1175
.panel-group-panel-wrapper  x 81, y 41, 270 × 1173
  bg rgba(0,0,0,0) / border 0px / radius 0px / padding 0px   ← 透明、无边框、无圆角、无内边距
  子层            bg rgb(255,255,255) / border 0px / radius 0px / padding 0px  ← 纯白整列
  右侧相邻        bg rgb(242,244,247)                          ← 内容区灰底
```

**结论**：Apifox 的左树是**贴着侧栏的整列白底**，右内容区是外层灰底；两者之间只有 1px 分隔，没有卡片边框、圆角、外边距。

dsh 现状（`.pp-split` / `.pp-env-layout` 等）是「左卡片 + 右卡片 + gap + padding」的卡片式两栏。**这是本轮未改的结构差异**（不在 §4 的 12 条清单里），若要与 Apifox 完全一致需：

| 类 | 现在 | 改成 |
|---|---|---|
| `.pp-split` / `.pp-env-layout` / `.pp-debug-layout` / `.pp-flow-layout` | `gap: var(--sp-4); padding: var(--sp-4) var(--sp-5)` | `gap: 0; padding: 0` |
| `.pp-panel` | `border: 1px solid var(--border); border-radius: var(--radius-card); padding: var(--sp-2); background: var(--bg-surface)` | `border: 0; border-radius: 0; border-right: 1px solid var(--border); background: var(--bg-surface)` |
| 右内容列 | 卡片（有边框圆角） | 灰底 `var(--bg-app)`，内容自带内边距 |

### 4.1 落地结果（本轮已改，2026-11-24）

| 类 | 改前 | 改后 |
|---|---|---|
| `.pp-panel` | 卡片：`border 1px` + `radius 8px` + `padding 8px` | 贴边整列：`border 0` + `border-right 1px` + `radius 0` + `padding 0` |
| `.pp-split` | `clamp(--panel-w, 32%, --panel-w-max)` + `gap 16` + `padding 16 20` | `var(--sider-w)` + `gap 0` + `padding 0` + `flex 1` |
| `.pp-env-layout` / `.pp-debug-layout` / `.pp-flow-layout` / `.pp-mock-layout` | `gap 16` / `align-items start` | `gap 0` / `align-items stretch` / `flex 1 1 auto` |
| `.pp-pane` / `.pp-doc-main` / `.pp-env-main` / `.pp-flow-main`（作为右列时） | 卡片：`border 1px` + `radius 8px` + `margin 16 20` | 贴边白底：`border 0` + `radius 0` + `margin 0` + `padding 16 20` |
| `.pp-page-flush` | `block` | `flex column`（让两栏撑满） |
| `.pp-io-layout` | 卡片 + `radius 8` | 贴边 + `flex column` + 左格式列 `var(--sider-w)` |
| `.pp-overview-content:has(> 两栏)` | `padding 16` | `padding 0` + `flex 1` |

实测验证（1440×900 整壳渲染）：左面板 270 / 右列起点 540→270 / 两栏 `grid-template-columns: 270px 900px` / 面板高度撑满父级（env 749、test 685、schema 749）。

## 6. 外层 80px 图标轨（实测，2026-11-24 三轮）

```
.container-u0LQY9   x 0, y 0, 80 × 1223   bg rgb(242,244,247)  padding 0 4px  overflow hidden
└ .flex.flex-col.w-full.items-center   x 4, y 0, 72 × 702   align-items center
   ├ .mb-4 (logo 区)                    x 20, y 0,  40 × 90
   ├ .nav-item (接口管理)  ACTIVE        x 4,  y 106, 72 × 64
   ├ .nav-item (自动化测试)              x 4,  y 182, 72 × 64
   ├ .nav-item (分享文档)                x 4,  y 258, 72 × 64
   ├ .nav-item (请求历史)                x 4,  y 334, 72 × 64
   ├ .nav-item (项目设置)                x 4,  y 410, 72 × 64
   ├ .ui-divider                        x 4,  y 486, 72 × 1
   └ 底部区（邀请成员 / APP / Extension）x 4,  y 511, 72 × 191
```

| 项 | 实测值 |
|---|---|
| 轨宽 | **80**（内层 72 + 左右 padding 4） |
| 轨底色 | `rgb(242,244,247)`（= `--bg-app`） |
| nav-item | **72 × 64**，圆角 **10px**，纵向排列，间距 **12px**（y 106→182 = 76 = 64 + 12） |
| 图标 | **20 × 20**，水平居中（x 30 = 4 + 26） |
| 图标色 | 激活 `rgb(140,120,230)`（主色紫）／ 常态 `rgb(102,112,133)`（`--fg-secondary`） |
| 文字 | **12px / 17px 行高**，居中，宽 48~60，在图标下方 6px 处（图标 y117 → 文字 y219，差值含图标高 20 + gap 6 + ...） |
| 底部竖排区 | 图标 18×18 + 文字 12px，每项 52px 高 |

**顶栏从 x=80 开始**（`.webTitleBar` x 80 / 宽 2480 / 高 40），即图标轨是**贯穿全高**的独立列，顶栏在它右侧。

> ⚠️ **dsh 刻意偏离：图标轨收窄为 56（Apifox 是 80）**
>
> 用户反馈「最左侧的宽度太宽了」。Apifox 的 80 = 内层 72 + padding 4×2，而图标只有 20、
> 两字标签只有 24 —— 72 宽的项左右各空 26px，视觉上整条轨偏宽、图标显小。
>
> dsh 取值（2026-11-24 用户要求）：
>
> | token | Apifox | dsh | 效果 |
> |---|---|---|---|
> | `--rail-w` | 80 | **56** | 轨占宽 −24px，主区从 1360 → 1384 |
> | `--rail-inner-w` | 72 | **48** | 项宽 48，图标 20 占比 28% → 42% |
> | `--rail-item-h` | 64 | **48** | 项高 48，纵向更紧凑 |
> | `--rail-gap` | 12 | **6** | 项间距收紧 |
> | `--rail-radius` | 10 | **8** | 圆角随项变小 |
> | `--rail-logo-h` | 90 | **56** | logo 区与项高对齐 |
>
> 两字标签实测 24px 宽，48 内层左右各余 12px，不挤不裁。
> 若要回到 Apifox 原值，只改这 6 个 token，类规则无需动。

顶栏内部只有 2 个子块（`.container-VIUxss` padding `0 16px`）：

| 块 | 位置 | 内容 |
|---|---|---|
| 面包屑 | x 96, y 9, **2247 × 22** | `主窗口 / 精准职教系统 /`（14px，色 rgb(52,64,84)） |
| 右侧工具条 | x 2359, y 6, **185 × 28** | 头像/图标组，gap `0 4px` |

即：**顶栏 = 面包屑（左，占满）+ 工具条（右，185px）**，padding 左右各 16px。

## 7. 侧栏三层树（实测）

左面板 `.item1-A9VOau` 只有两个直接子元素：

```
.container-Bxjone    x 89, y 49, 254 × 40   ← 第 1 行：项目名（18px）+ 分支标签
.flex-1.overflow-y-auto  x 81, y 97, 270 × 1117  ← 滚动区
   └ 搜索行 32px（搜索框 182 + 筛选 32 + 「+」32）
   └ 树
```

**树是三层 + 可无限嵌套目录**：

```
默认模块            tX 93   高 29   第 1 层（项目模块）
  接口根目录        tX 109  高 35   第 2 层（根目录，分组行样式）
    认证(2)         tX 141  高 29   第 3 层（目录）
      GET 组织树(1) tX 157  高 29   第 4 层（接口）
```

| 项 | 实测值 |
|---|---|
| 行高 | 普通 **29**（`padding: 0 0 1px`）／ 分组 **35** |
| 行内标题 | 高 **28**，`line-height: 28px`，字号 **14px**，色 `rgb(52,64,84)` |
| 缩进步长 | **16px**（tX 93 → 109 → 141 → 157，第 2 层因分组行多 16 偏移） |
| 展开箭头 | 16 × 16 图标，紧贴标题左侧（swX 171 / 159 / 121 / 137） |
| 树区左内边距 | 8px（面板 x81 → 行 x89） |
| 计数 | `名称(数字)` 直接拼在标题里，不用独立元素 |
| hover / active | 行本身 `bg: transparent`、`radius: 0`（激活态用淡色背景，不是白底卡片） |

## 8. 与 dsh 现状的差异（本轮要改）

| # | 项 | Apifox | dsh 现状 | 处置 |
|---|---|---|---|---|
| 13 | **外层图标轨** | **80px**（5 项 72×64） | **不存在** | 新增 |
| 14 | 顶栏起点 | x **80**（在轨右侧） | x 0（占满全宽） | 改 |
| 15 | 侧栏树层级 | **3~4 层**（模块→目录→接口） | **2 层**（分组标题 + 平铺路由） | 改三层 |
| 16 | 树缩进步长 | **16px** | 无缩进（平铺） | 加 |
| 17 | 侧栏头部 | 2 行：项目名 40 + 搜索 32 | 1 行：搜索 56 | 改 |

## 9. 五个一级路由的左面板结构完全一致（实测，2026-11-24 四轮）

对 `/api-detail/0`、`/api-test`、`/doc`、`/history`、`/main/settings/*` 五个路由逐一实测，
`.panel-group-panel-wrapper` 与 `.item1-A9VOau` 的几何**完全相同**：

```
.panel-group-panel-wrapper   x 81, y 41, 270 × 1173    ← 左面板，永远存在
└ .item1-A9VOau 只有 2 个直接子元素：
   ├ .container-Bxjone       x 89, y 49, 254 × 40      ← 第 1 行：项目名 + 分支
   └ .flex-1.overflow-y-auto x 81, y 97, 270 × 1117    ← 滚动区（搜索 32 + 树）
```

**精确拆解（2026-11-24 五轮补测，修正早前「头部 56」的语义）**：

```
.item1-A9VOau          y 41 → 1214
├ (padding-top 8)      y 41 → 49
├ .container-Bxjone    y 49, h 40    ← 项目名行 40（不是 56 的一部分）
├ (gap 8)              y 89 → 97
└ .flex-1.overflow-y-auto  y 97, h 1117   ← 滚动区
   └ .px-2             y 97, h 32    ← 搜索行 **32**（在滚动区内，不是 56）
   └ .treeList         y 129, h 535  ← 树从搜索行下方 129 开始
```

即早前记的「头部 56px（y41→97）」= **8 padding + 40 项目名行 + 8 间隙**，
**搜索行本身是 32px**（= `--ctl-h`），不是 56。两行分开建模：

| 行 | 高度 | token |
|---|---|---|
| 项目名行 | **40** | `--ctl-h-lg` |
| 搜索行 | **32** | `--ctl-h` |

**结论：Apifox 每个页面都是「图标轨 80 + 左面板 270 + 右内容」三段式，左面板结构恒定。**

> ⚠️ **只有一列 270，不是两列。** dsh 当前是「rail 80 + sider 270（12 路由）+ 页面左面板 270」= 620px，
> 在 1440 视口下内容区只剩 820，在宿主 720px 侧栏里几乎占满。这与 Apifox 的三段式不符。
>
> 正确形态（本轮的最终目标）：
>
> ```
> 层 1  图标轨 80       rail 5 个一级项（接口管理/自动化测试/分享文档/请求历史/项目设置）
> 层 2  左面板 270      项目名行 40 + 搜索行 32 + 树（该一级项下的路由 + 实体树）
> 层 3  页内页签/树节点  页面自己的页签条与树节点
> ```
>
> 即 **12 条路由收进 rail 的二级浮层菜单**（点 rail 项弹出），不再常驻一列 `.pp-sider`；
> 页面左面板成为唯一那列 270。

dsh 现状（本轮要改）：

| 页面 | 左面板 | 差距 |
|---|---|---|
| overview / debug / history / search | **无**（单栏通铺） | 补左面板 |
| import | 有左列（格式列表） | 补项目名行 + 搜索行 |
| doc / mock | 有 `.pp-panel` | 补项目名行 + 搜索行 |
| schema / env / test / flow / settings | 有 `.pp-panel` + `.pp-sider-head` | 补项目名行 |

**统一目标**：每页左面板 = `.pp-sider-title`（40，项目名 + 分支）+ `.pp-sider-head`（56，搜索 + 新建）+ 内容区。

## 10. 决定性实测：Apifox 只有两列，dsh 有三列（2026-11-24 六轮，本轮要修）

对 `/api-detail/1`、`/api-test`、`/doc`、`/history` 四个路由逐一实测 `.panel-group-panel-wrapper`：

| 路由 | rail | panel 1 | panel 2 | 说明 |
|---|---|---|---|---|
| /api-detail/1 | 80 | **270**（接口树） | 2199（主区） | 只有一列 270 |
| /api-test | 80 | **270**（接口树） | 2199 | 同上 |
| /doc | 80 | **270** | 2199 | 同上 |
| /history | 80 | **270**（请求历史|本地|共享） | 2199 | **panel 内容随路由变** |

**结论：Apifox = 图标轨 80 + 左面板 270 + 主区。左面板内容随 rail 一级项切换，只有一列 270。**

dsh 现状（错在这里）：

```
rail 80 | sider 270（12 条路由常驻） | 页面 panel 270 | 主区 1090   ← 1440 视口下主区被压到 1090
```

实测：`rail.x=0 w=80` / `sider.x=80 w=270` / `pagePanel.x=350 w=270` / `main.x=350 w=1090`，
两列 270 合计 **540px** 全被导航吃掉 —— 这就是「布局和项目布局完全不一致」的根因。

### 修法
**删掉 `.pp-sider` 那一列**，12 条路由改为 rail 项点击后的**二级浮层菜单**（复用现有
`MenuTree` 三级浮层实现），页面左面板成为唯一那列 270：

```
rail 80 | 页面 panel 270 | 主区 1090+270 = 1360
```

对应 Apifox 的「rail 一级项 → 该功能下的资源树」两层结构。

## 12. 调试台 8 个页签的内容区规格（Apifox CSS 原文，2026-11-24 七轮）

从 `async_http_api_case.4459d613.css` 与 `75562.06930afc.css` 抽出：

```css
/* 小节标题（Params 的「Path 参数 / Query 参数」、Auth 的「认证类型」） */
.parameters .subTitle { height:20px; font-size:14px; margin-top:16px; margin-bottom:8px; line-height:20px }

/* 块标题（带 3px 主色竖线，用于「前置脚本 / 断言 / 发送设置」这类页签内大块） */
.container-nnioQJ .group-title { border-left:3px solid var(--ui-primary-color); margin-left:2px; padding-left:10px; font-size:16px }

/* 表格外框 */
.tableWrapper { border:1px solid var(--ui-border-color-split); border-radius:var(--ui-border-radius-base); overflow:hidden }
/* 表格上方表头行（Headers 的「请求头 + 常用请求头」） */
.headerLabel  { border-bottom:1px solid var(--ui-border-color-split); padding:7px 12px }

/* 请求体 */
.requestBodyType        { padding:12px 8px }
.request-body-content   { padding-top:8px; padding-bottom:12px }
.request-body-none-wrap { text-align:center; padding:24px }        /* 「该请求没有 Body」 */

/* 虚线分隔 */
.dashLine { box-sizing:border-box; border-top:1px dashed var(--ui-border-color-base); width:100%; height:1px; margin:8px 0 }

/* 响应区页签条（三级 40px） */
.tabBar { height:40px; border-bottom:1px solid var(--ui-border-color-split); align-items:center; display:flex }
```

### 8 个页签的结构映射

| 页签 | Apifox 结构 | dsh 类 |
|---|---|---|
| Params | subTitle + tableWrapper ×2 | `.pp-tab-pane` > `.pp-subtitle` + `.pp-table-wrap` |
| Body | requestBodyType + content + none-wrap | `.pp-tab-pane` > `.pp-body-head` + 内容 / `.pp-request-none` |
| Headers | headerLabel + tableWrapper | `.pp-tab-pane` > `.pp-table-head` + `.pp-table-wrap` |
| Cookies | subTitle + tableWrapper | `.pp-tab-pane` > `.pp-subtitle` + `.pp-table-wrap` |
| Auth | subTitle + formRow + dashLine | `.pp-tab-pane` > `.pp-subtitle` + `.pp-form-row` + `.pp-dashline` |
| 前置操作 | group-title + textarea + dashLine ×3 | `.pp-tab-pane` > `.pp-group-title` + `.pp-textarea` + `.pp-dashline` |
| 后置操作 | 同前置 + 断言表 + 提取表 | 同上 + `.pp-table-wrap` |
| 设置 | group-title + formRow ×2 + 概览表 | `.pp-tab-pane` > `.pp-group-title` + `.pp-form-row` + `.pp-table-wrap` |

### 关键层级区分（此前混用的根因）
- **`.pp-group-title`（16px + 3px 主色竖线）**：页签内的大块标题 —— 前置脚本 / 后置脚本 / 断言 / 提取变量 / 发送设置
- **`.pp-subtitle`（14px 无竖线，mt16/mb8）**：块内小节 —— Path 参数 / Query 参数 / Cookies / 认证类型

此前 Params 把「Path 参数」写成 `.pp-group-title`（带竖线 16px），比 Apifox 重了两档，
这是「页签内容不一致」的主要观感来源。

### 新增类
`.pp-tab-pane`（页签内容区统一外壳，padding 16 0）、`.pp-request-none`（无内容态，居中 + 24px padding）、
`.pp-table-head`（表格上方表头行）、`.pp-subtitle`（小节标题）、`.pp-table-wrap` 补边框圆角。

## 5. 复现命令

```bash
playwright-cli attach --extension=chrome
playwright-cli -s=chrome eval "() => { const B=(e)=>{const r=e.getBoundingClientRect();return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)};}; return JSON.stringify({tb:B(document.querySelector('[class*=webTitleBar]')),left:B(document.querySelector('[class*=panel-group-panel-wrapper]')),main:B(document.querySelector('[class*=layoutContent]'))}); }"
```
