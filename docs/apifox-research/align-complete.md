# 全站 12 页对齐 Apifox 完成记录

> 依据 `docs/apifox-research/live-measure.md`（playwright-cli 接管真实 Apifox 的运行时实测），
> 由 5 个 teammate 并行落地 + lead 集成收尾。

## 一、分工与产出

| teammate | 写范围 | 核心产出 |
|---|---|---|
| `css-align` | `design-tokens.css` | 全部 token 改实测值；新增 `.pp-sider-head` / `.pp-sider-tree` / `.pp-tabs-lg` / `.pp-send-bar` / `.pp-table-params4` / `.pp-required-mark` / `.pp-resp-head` |
| `shell-align` | `Body.js` / `menu.js` / `locales.js` | 左面板头部（搜索 + ＋）接入 `NEW_MENU`；`menuFrom` 双入口互斥；树关键字过滤 |
| `pages-core` | `doc.jsx` / `debug.jsx` / `mock.jsx` / `components/**` | 参数表 4 列（enabled/key/value/type/description）；发送区三文字按钮；暂存草稿 `postapi.debug.draft`；响应区「返回响应 / 校验响应」标题行 |
| `pages-rest` | 其余 10 页 | `.pp-sider-head` + `.pp-tabs-lg` + `.pp-split` 统一；settings 重写为「左分组菜单 + 右分组表单」 |
| `verify-align` | 测试断言 + `tests/live-parity.test.js`（新建 12 条） | token / 树规格 / 骨架断言同步实测值 |

## 二、实测值落地清单（live-measure.md §4 的 12 条）

| # | 项 | Apifox 实测 | dsh 落地 |
|---|---|---|---|
| 1 | 顶栏高 | 40px | `--topbar-h: 40px` ✅ |
| 2 | 左侧面板宽 | 270px | `--sider-w: 270px` ✅ |
| 3 | 左面板头部 | 56px | `.pp-sider-head` / `--sider-head-h: 56px` ✅ |
| 4 | 树行高 | 29 / 35 | `--tree-row-h: 29px` / `--tree-group-h: 35px` ✅ |
| 5 | 树字号 | 14px | `.pp-tree-row { font-size: var(--fs-14); color: var(--fg) }` ✅ |
| 6 | 主页签条 | 44px | `--tabbar-h: 44px` ✅ |
| 7 | 二级页签条 | 48px | `.pp-tabs-lg` / `--tabbar-lg: 48px` ✅ |
| 8 | 三级页签条 | 40px | `.pp-tabs` 保持 ✅ |
| 9 | 请求行 | 高 56 / sticky | `.pp-url-row { position: sticky; top: 0 }` ✅ |
| 10 | 发送区 | 三文字按钮 | `.pp-send-bar`：发送 / 暂存 / 保存为用例 ✅ |
| 11 | 参数表 | 4 列 | `DEFAULT_COLUMNS = [enabled, key, value, type, description]` ✅ |
| 12 | 外层底色 | #f2f4f7 | `--bg-app: #f2f4f7` ✅ |

### 追加落地（§4.1 二次实测，不在原 12 条内）

Apifox 左树是「贴边整列白底」而非卡片。已把 `.pp-panel` / `.pp-split` / `.pp-env-layout` /
`.pp-debug-layout` / `.pp-flow-layout` / `.pp-mock-layout` / `.pp-io-layout` 与右列
（`.pp-pane` / `.pp-doc-main` / `.pp-env-main` / `.pp-flow-main`）全部扁平化：
去卡片边框圆角、`gap: 0`、`padding: 0`，左树 `border-right: 1px` 作唯一分界，
右列留白由自身 `padding: 16px 20px` 提供。

## 三、验证数字

```
node tests/run.js                             373 通过 / 0 失败（基线 360）
node tests/ui-audit.test.js                   18 通过 / 0 失败，问题合计 0 处
                                              类名规范 590/590，token 74/74
node src/client/pages/__tests__/heights.test.js  PASS (168 checks)
node tests/live-parity.test.js                12 通过 / 0 失败（新建）
node tests/debug-parity.test.js               13 通过 / 0 失败
node tests/pages-b.test.js                    88 通过 / 0 失败
node build.mjs                                通过，smoke 全绿
node scripts/smoke-host.mjs                   27 通过 / 0 失败
```

## 四、整壳截图核对

见 `.tmp/render/shell-*.html` 与 `.tmp/render/z-*.png`（1440×900）。
管线见 `docs/apifox-research/shell-screenshot.md`。

## 六、第二轮：图标轨 + 三层菜单 + 12 页左面板统一（2026-11-24 晚）

依据 live-measure.md **§6（80px 图标轨）/ §7（三层树）/ §9（五路由左面板恒定）**。

### 1. 外层 80px 图标轨（新增）
```
.pp-workbench-v2  grid-template-columns: var(--rail-w) minmax(0,1fr)   ← 轨 80 | 主体
.pp-rail          贯穿全高，bg --bg-app，padding 0 4px
.pp-rail-item     72×64 / 圆角 10 / 图标 20 在上 / 文字 12 在下 / 项间距 12
.pp-workbench-main  grid-template-rows: var(--topbar-h) minmax(0,1fr)  ← 顶栏从 x=80 开始
```
5 个一级项：接口管理 / 自动化测试 / 分享文档 / 请求历史 / 项目设置（+ 底部设置/主题）。

### 2. 侧栏三层菜单
| 层 | 类 | 高 |
|---|---|---|
| 1 | `.pp-rail-item`（图标轨） | 64 |
| 2 | `.pp-sider-group`（可折叠，箭头靠右） | 35 |
| 3 | `.pp-sider-item`（带 16px 缩进 + `title`） | 29 |

点图标轨某项 → 侧栏只显示该分组（其余收起）；分组标题可折叠；路由项 `paddingLeft: calc(var(--sp-2) + var(--sp-3))`。

### 3. 侧栏头部两行
`.pp-sider-title`（40，项目名 + 分支）+ `.pp-sider-tree` 内 `.pp-sider-head`（**32**，搜索 + ＋）。

> ⚠️ 修正：早前记的「头部 56px」= 8 padding + 40 项目名行 + 8 间隙，**搜索行本身是 32px**（= `--ctl-h`）。

### 4. 12 页左面板全部统一
新增共用组件 `src/client/pages/components/PageSidebar.jsx`，12 页左面板结构恒定为
`.pp-panel > .pp-sider-title(40) > .pp-sider-tree > .pp-sider-head(32) + 内容`。

实测核对（1440×900 整壳，12 页逐页量）：

| 页 | panel x/w | title h | head h | panel 数 |
|---|---|---|---|---|
| overview / doc / debug / history / search | 350 / **270** | **40** | **32** | 1 |
| mock / schema / env / test / flow / settings / import | 350 / **270** | **40** | **32** | 1 |

overview / history / search / debug 四页本轮**新增**左面板（此前是单栏通铺）。

### 5. 三层接口树
`FolderTree.jsx` 改为 模块(`.pp-tree-group` depth1) → 目录(`.pp-tree-node` depth2+) → 接口，
缩进 `calc(var(--sp-4) * (depth-1))` = 16px/步，箭头 `.pp-tree-caret` 16×16，
计数拼进标题文本（Apifox 无独立计数元素）。

### 6. 窄容器降级（DSH 宿主约 720px）
`@container ppshell (max-width: 1100px)`：侧栏收成 **56px 图标条**（分组标题/搜索/文字隐藏，
图标居中，`title` 提供 tooltip），内容区从 100px 恢复到 ~314px。
不做「隐藏侧栏」——它是 12 路由的唯一导航入口。

### 7. 验证数字（本轮）
```
node tests/run.js                              398 通过 / 0 失败（基线 373）
node tests/ui-audit.test.js                    问题合计 0 处，类名 663/663
node src/client/pages/__tests__/heights.test.js  PASS (189 checks)
node tests/live-parity.test.js                 27 通过 / 0 失败
node tests/shell-frame.test.js                 26 通过 / 0 失败
node build.mjs                                 通过，smoke 全绿
node scripts/smoke-host.mjs                    27 通过 / 0 失败
```

### 8. 本轮新增遗留
1. `--sider-head-h: 56px` 成孤儿 token（`.pp-sider-head` 已改用 `--ctl-h`），heights 仍断言它=56。
2. `env/flow/settings/test` 四页注释仍写「左面板头部 56px」，属过期注释。
3. `debug.jsx` 内联了一份三层树（`pages-a.test.js` 硬断言 debug 不含 `FolderTree`），与 `FolderTree.jsx` 约 60 行重复。

## 九、控件尺寸统一（用户要求「输入框和按钮一样大，完全统一复用」）

### token 层收敛
| token | 改前 | 改后 | 说明 |
|---|---|---|---|
| `--ctl-h` | 32px | **32px** | 唯一控件高度（按钮/输入框/下拉/图标按钮） |
| `--ctl-h-sm` | 24px | **32px** | 历史别名，与 `--ctl-h` 同值，不再产生第二档 |
| `--hit` | 28px | **32px** | 图标按钮命中区，与控件等高 |
| `--ctl-pad-x`（新增） | — | **12px** | 按钮与输入框共用横向内边距 |
| `--ctl-pad-x-sm`（新增） | — | **8px** | 紧凑控件共用横向内边距 |
| `--ctl-radius`（新增） | — | **6px** | 按钮/输入框/下拉/图标按钮共用圆角 |
| `--pill-h` | 22px | 22px | **唯一例外**：行内标记（状态胶囊 / 方法徽标），非交互控件 |

### 类层统一
| 类 | 改前 | 改后 |
|---|---|---|
| `.pp-btn` | padding `0 16px` / radius `--radius-ctl` | padding `0 --ctl-pad-x` / radius `--ctl-radius`（与输入框完全一致） |
| `.pp-input` / `.pp-select` | padding `0 12px` | padding `0 --ctl-pad-x`（同上） |
| `.pp-btn-sm` | **高 24** / 字 12 | **高 32**（只缩内边距 8 与字号 13） |
| `.pp-input-sm` | **高 24** / 字 12 | **高 32**（同上） |
| `.pp-btn-link` | 高 24 | **高 32** |
| `.pp-icon-btn` | 28×28 | **32×32** |
| `.pp-seg > button` | 高 24 | **高 32** |
| `.pp-menu-group` / `.pp-toc-item` / `.pp-anchor-chip` / `.pp-editor-status` / `.pp-page-head-input` / `.pp-mock-code` | 高 24 | **高 32** |
| `.pp-json-viewer-btn` / `.pp-split-btn` / `.pp-cli-copy` / `.pp-row-action` | 24×24 或 28×28 | **32×32** |
| 全站 `input[type=checkbox]` / `radio` | 浏览器默认 13px | **16×16**（`--icon`） |

### 唯一例外（有据可查）
`.pp-url-bar`（请求行灰底胶囊）内部控件高 **24** = `calc(var(--ctl-h) - var(--sp-1) * 2)`。
胶囊本体仍是 32（与按钮同高），内嵌控件写 32 会撑破边框 —— Apifox `.url-col` 也是
「32 容器 + 4px padding」同构。已由断言固化，不是遗漏。

### 死代码清理
`.pp-send-group`（旧「主按钮 + 28px 图标」发送组）已无任何页面使用，按「完全统一复用」删除，
全站发送区只有 `.pp-send-bar` 三文字按钮一种形态。`debug-parity` 对应断言改为「旧形态必须不存在」。

### 实测核对（12 页逐页量 `getBoundingClientRect().height`）
```
overview  {32:12}          doc    {32:11}          history {32:13}
test      {32:14}          flow   {32:15}          settings{32:18}
schema    {32:19, 192:1(textarea)}   import {32:22, 192:1(textarea)}
debug     {32:29, 24:2(胶囊内嵌)}     mock/env/search {32:N, 16:1~4(复选框)}
```
除 textarea（多行，192 是行高之和）、胶囊内嵌控件（24，见上）、复选框（16）外，
**所有单行交互控件高度都是 32**。

### 新增断言（tests/live-parity.test.js，5 条）
1. `--ctl-h`=32 且 `--ctl-h-sm` / `--hit` 与之同值
2. `.pp-btn` / `.pp-input` / `.pp-select` 三条规则的 height / padding / border-radius 完全一致
3. `.pp-btn-sm` / `.pp-input-sm` 的 height 仍是 `var(--ctl-h)`（紧凑变体只缩内边距）
4. 复选框 `width/height: var(--icon)`
5. 胶囊内嵌控件高度必须由 token 推导（`calc(var(--ctl-h) - var(--sp-1) * 2)`），不是字面量

### 验证
```
node tests/run.js                              403 通过 / 0 失败
node tests/live-parity.test.js                 32 通过 / 0 失败（+5）
node tests/ui-audit.test.js                    问题合计 0 处，类名 663/663
node src/client/pages/__tests__/heights.test.js  PASS (189 checks)
node build.mjs                                 通过，smoke 全绿
node scripts/smoke-host.mjs                    27 通过 / 0 失败
```

## 十、结构修正：三列 → 两列（用户「布局和项目布局完全不一致」）

### 根因（live-measure.md §10 六轮实测）
对真实 Apifox 的 `/api-detail/1`、`/api-test`、`/doc`、`/history` 四个路由逐一量
`.panel-group-panel-wrapper`：**只有 1 个 270 列**，左面板内容随 rail 一级项切换。

dsh 此前是**三列**：

```
rail 80 | sider 270（12 路由常驻） | 页面 panel 270 | 主区 1090
```

两列 270 合计 **540px** 全被导航吃掉 —— 这就是「完全不一致」的根因。

### 修法
| 项 | 改前 | 改后 |
|---|---|---|
| `.pp-shell` | `grid-template-columns: var(--sider-w) minmax(0,1fr)` | **`minmax(0,1fr)`**（单列） |
| 常驻侧栏 `.pp-sider` | 270px，12 条路由常驻 | **整段删除** |
| 12 条路由 | 侧栏常驻列表 | **rail 项点击后的二级浮层**（复用 `MenuTree`，`.pp-menu[data-depth="1"]`） |
| 页面左面板 `.pp-panel` | 第二列 270（x=350） | **唯一那列 270（x=80）** |
| 主区 `.pp-main-v2` | 1090 | **1360** |

三层菜单的含义随之变为：**层 1 = rail 5 项 / 层 2 = 浮层里的 12 条路由 / 层 3 = 页面内页签或树节点**。

### 死代码清理
- `.pp-sider` / `.pp-sider-group` / `.pp-sider-item` / `.pp-sider-icon` / `.pp-sider-spacer` 五组 CSS 删除
- 窄容器里「侧栏收成 56px 图标条」的整套规则删除（DOM 已无命中，且 `.pp-shell` 那条会凭空多出 56px 空列）
- 保留 `.pp-sider-title` / `.pp-sider-head` / `.pp-sider-tree` / `.pp-sider-label` —— 它们现在只服务页面左面板（PageSidebar），注释措辞已从「侧栏」改为「页面左面板」

### 12 页实测（1440×900 逐页量）
```
页        rail x/w | sider | main x/w | panel x/w | railItems
overview  0/80     | -     | 80/1360  | 80/270    | 5
doc       0/80     | -     | 80/1360  | 80/270    | 5
debug     0/80     | -     | 80/1360  | 80/270    | 5
mock      0/80     | -     | 80/1360  | 80/270    | 5
schema    0/80     | -     | 80/1360  | 80/270    | 5
env       0/80     | -     | 80/1360  | 80/270    | 5
history   0/80     | -     | 80/1360  | 80/270    | 5
test      0/80     | -     | 80/1360  | 80/270    | 5
import    0/80     | -     | 80/1360  | 80/270    | 5
flow      0/80     | -     | 80/1360  | 80/270    | 5
search    0/80     | -     | 80/1360  | 80/270    | 5
settings  0/80     | -     | 80/1360  | 80/270    | 5
```
**12 页零差异**，且与 Apifox 的「rail 80 + panel 270 + 主区」逐项对齐。

### 断言同步（verify-single）
9 条查 `.pp-sider` 的断言全部改写为查新结构，并加**防回潮**断言：
- 正向：`.pp-rail-item` 是 `<button>`、点击后出现 `.pp-menu[data-depth="1"]`、浮层覆盖该组全部路由
- 反向：`Body.js` 不得再出现 `pp-sider"` / `pp-sider ` / `pp-sider-group` / `pp-sider-item`

### 验证
```
node tests/run.js                              403 通过 / 0 失败
node tests/shell-frame.test.js                 26 通过 / 0 失败
node tests/live-parity.test.js                 32 通过 / 0 失败
node tests/ui-audit.test.js                    问题合计 0 处，类名 654/654
node src/client/pages/__tests__/heights.test.js  PASS (184 checks)
node build.mjs                                 通过，smoke 全绿
node scripts/smoke-host.mjs                    27 通过 / 0 失败
```

## 十一、页签体系统一（用户「Params、Body 等分页也要完全一致」）

### 依据（Apifox CSS 原文 + 运行时量测）
从 `cdn.apifox.com/mirror-app/index.0a9192cf.css` 抽出原文：

```css
.ui-tabs-tab      { padding: var(--ui-tabs-horizontal-padding);   /* 12px 0 */
                    font-size: var(--ui-tabs-title-font-size);    /* 14px */
                    cursor:pointer; display:inline-flex; align-items:center; position:relative }
.ui-tabs-tab+.ui-tabs-tab { margin: 0 0 0 var(--ui-tabs-horizontal-gutter) }  /* 6px */
.ui-tabs-ink-bar  { height: 2px; border-radius: 99px 99px 0 0; bottom: 0 }
.ui-tabs-tab-active .ui-tabs-tab-btn { color: var(--ui-tabs-highlight-color);
                                       text-shadow: -.02ex 0, .02ex 0 }        /* 伪粗体，不改字宽 */
.ui-tabs-nav:before { border-bottom: 1px solid var(--ui-border-color-split); position:absolute }
```

运行时量测：`.httpApi_tabConfig_container` **48px**，其 tab **48px**（撑满），内部 btn 32px；
三级响应页签条 **40px**。

### 此前不一致的根因
| 问题 | 改前 | 改后 |
|---|---|---|
| 两档各写一套 nav 规格 | `.pp-tabs-lg` 重复声明 display/gap/padding/background/border | **只覆盖 `--tabs-h: var(--tabbar-lg)`** |
| tab 不撑满条高 | `.pp-tab { height: var(--ctl-h) }`（32）在 48 条里显小 | **`height: var(--tabs-h)`**（与 nav 同高） |
| scroll 变体尺寸不同 | `padding: 0 8px` + `font-size: 13px` | **与普通页签完全一致**（只关 flex-wrap） |
| 指示条 | tab 的 `border-bottom: 2px`（被 48 高度推到条外、无圆角） | **`.pp-tab::after` 2px 圆角条**（`--tabs-ink-h`） |
| 激活态 | `font-weight: 500`（改字宽导致页签抖动） | **`text-shadow` 伪粗体**（Apifox 同构） |
| nav 高度 | 48 + 1px border = **49** | **48**（分隔线改 `::before` 画，不占高度） |
| 页签间距 | `gap: 4px` | **`margin-left: 6px`**（`--tabs-gutter`，Apifox 原文） |

### 两档定义（单变量驱动）
```css
.pp-tabs     { --tabs-h: var(--ctl-h-lg); }   /* 三级：响应区 Body / Headers / Cookies / 测试结果 = 40 */
.pp-tabs-lg  { --tabs-h: var(--tabbar-lg); }  /* 二级：Params / Body / Headers / Cookies / Auth / 前置 / 后置 / 设置 = 48 */
```

### 实测核对（逐页量）
```
页        navH  tabH  fontSize  inkBar
debug     48    48    14px      2px
schema    48    48    14px      2px
env       48    48    14px      2px
test      48    48    14px      2px
import    48    48    14px      2px
```
五页有页签的页面**零差异**，且与 Apifox 的 48 / 14px / 2px 逐项一致。
doc 页的「文档 / 编辑 / 调试 / 测试用例 / Mock」也已升为 `.pp-tabs-lg`（48，Apifox 同档）。

### 新增 token
`--tabs-gutter: 6px`（Apifox `--ui-tabs-horizontal-gutter`）、`--tabs-ink-h: 2px`（`.ui-tabs-ink-bar`）。

### 断言同步
- `debug-parity`「页签分档」改为断言 `--tabs-h` 单变量驱动 + `.pp-tab` 撑满条高
- `live-parity`「二级页签 48」改为断言 `.pp-tabs-lg` 只覆盖 `--tabs-h`、`--tabbar-lg` 解析为 48

### 验证
```
node tests/run.js                              403 通过 / 0 失败
node tests/debug-parity.test.js                13 通过 / 0 失败
node tests/live-parity.test.js                 32 通过 / 0 失败
node tests/ui-audit.test.js                    问题合计 0 处，类名 655/655
node src/client/pages/__tests__/heights.test.js  PASS (183 checks)
node build.mjs                                 通过，smoke 全绿
```

## 五、已知遗留

1. **Apifox 外层 80px 图标轨**（`.nav-item-_p91dW`，5 项、图标下文字、间距 76px）在 dsh 不存在。
   dsh 用单列 270px 文字菜单承担同等导航（12 条路由比 Apifox 5 项更细）。补这层需结构决策。
2. **参数表列宽比例**：Apifox 实测 432/561（参数值列比参数名宽约 1.3:1），当前两列 auto 均分。
3. ~~`.pp-send-group` 规则保留~~ → 已删除（`debug-parity` 改为断言该类**不存在**）。
4. ~~参数表列宽比例~~ → 已按 Apifox 432:561 改为 20% : 26%（见下节）。

## 十二、「完全一致」收尾审计（2026-11-25）

用户要求「将页面调整到与页面完全一致」后，逐项复核 `live-measure.md` §1/§2/§3/§9/§12
与 `pages-spec.md` §15.4，落地 4 处仍存在的偏离：

| # | 项 | 原值 | Apifox 实测 | 处置 |
|---|---|---|---|---|
| 1 | 参数表列宽比 | 参数名/参数值/说明三列全 `auto`（fixed 布局下均分，值列与名列等宽） | 432 : 561 : 982（值列 ≈1.30× 名列，说明列最宽） | 名 20% / 值 26% / 类型 `--col-lg` / 说明 `auto`（吃剩余） |
| 2 | `.pp-request-none` 内边距 | `--sp-4`(16)，注释称「补偿 .pp-form-row 的 12px margin」 | `.request-body-none-wrap { padding:24px }` | 改 `--sp-6`(24)。该空态在 JSX 里是 `.pp-form-row` 的**兄弟节点**，不存在叠加，补偿前提不成立 |
| 3 | `.pp-table-head` 内边距 | `--sp-1`(4) 上下 | `.headerLabel { padding:7px 12px }` | `calc(var(--sp-2) - 1px)` = 7px |
| 4 | 页签内容区顶部间距 | `.pp-debug-tabbody` margin-top 8 + `.pp-tab-pane` padding-top 16 + `.pp-subtitle` margin-top 16 = **40** | `.subTitle { margin-top:16 }` 从页签条下沿算，实际 **16** | 去掉 `.pp-debug-tabbody` 的 margin-top；新增 `.pp-tab-pane > .pp-subtitle/.pp-group-title/.pp-group-head/.pp-table-head:first-child { margin-top: 0 }`，实测 16 |

另修正 `.pp-doc-main .pp-page` padding 20 → 16（`pages-spec.md` §15.4#4 实测文档页内容 padding 16）。

### 图标轨 56 与 Apifox 80 的处置
本轮一度把 `--rail-w` 恢复为 Apifox 原值 80，复核后回滚为 56 ——
用户上一轮明确要求「最左侧的宽度太宽了，需要进行调整」，
80 正是被否掉的形态。这是**唯一刻意偏离**，token 注释已写明回退方式（改 6 个 token 即可）。

### 新增断言（`tests/live-parity.test.js` 32 → 34 条）
- 参数表列宽比 ≈ 1.30 且值列宽于名列、类型列固定 `--col-lg`、说明列 `auto`
- 8 页签内容区规格：`.pp-request-none` padding 24、`.pp-table-head` padding 7 12、
  `.pp-tab-pane` 首元素 margin-top 清零（逐选择器组校验）、`.pp-debug-tabbody` 不叠 margin-top

### 验证（2026-11-25）
```
node tests/run.js                               405 通过 / 0 失败
node tests/ui-audit.test.js                     20 通过 / 0 失败，问题合计 0 处
node src/client/pages/__tests__/heights.test.js PASS (183 checks)
node tests/live-parity.test.js                  34 通过 / 0 失败
node tests/debug-parity.test.js                 13 通过 / 0 失败
node tests/pages-b.test.js                      89 通过 / 0 失败
node tests/shell-frame.test.js                  26 通过 / 0 失败
node build.mjs                                  通过，smoke 全绿
node scripts/smoke-host.mjs                     27 项通过 / 0 失败
```

### 复核过但判定不需改的项
- **settings 页左面板高 1120 > 主区 860**：左右两列同为 1120，是内容自然高度，
  `.pp-main-v2 { overflow:auto }` 负责滚动；Apifox 左面板通高是内容短于视口时的表现，不是硬约束。
  试过 `.pp-split { grid-template-rows: minmax(0,1fr) }` + `.pp-split > .pp-panel { max-height:100% }`，
  实测无效（行高仍由内容决定），已回滚，不留半成品规则。
- **12 条路由骨架完全一致**：1440×900 下 `rail 0/56/900`、`topbar 56/1384/40`、
  `panel 56/270/*`、`main 56/1384/860`、`tabbar 56/1384/44`，逐页一致。