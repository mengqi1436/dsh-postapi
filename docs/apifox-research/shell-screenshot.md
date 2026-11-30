# 整壳截图核对管线

> lead 建的可复用工具：把 `src/client/shell/Body.js` 的骨架与任意页面打进同一 bundle，
> 静态渲染成 HTML，再用 playwright 截图核对整壳对齐（含顶栏 / 侧栏 / 页签条 / 内容区）。

## 用法

```bash
# 1. 生成整壳 HTML（route 取 Body.js ROUTES 里的 name）
node .tmp/render-shell.mjs debug

# 2. 起静态服务（根目录 = .tmp/render/，端口 47312；已常驻则跳过）
node .tmp/render/srv.cjs &

# 3. 截图
playwright-cli -s=taste goto http://127.0.0.1:47312/shell-debug.html
playwright-cli -s=taste resize 1440 900
playwright-cli -s=taste screenshot --filename=D:/Code/DSH-Postapi/.tmp/render/shell-debug.png
```

## 原理

- `.tmp/render-shell.mjs` 动态生成 `.tmp/render/_entry-<route>.jsx`，import `PostApiBody` + `pageRegistry` + 目标页面，
  调 `ensureGlobals()` 重放 `__postapiQueue`，把页面注册进同一份 registry，再用 `ShellRoot()` 渲染整壳。
- esbuild 与 `build.mjs` 同款参数（`jsx: transform` + `jsxFactory: createElement` + `inject: jsx-shim.js`），
  保证渲染结果与真实产物一致。
- react 用 stub（`useState` 返回初值、`useEffect` 空实现），所以渲染的是**首屏静态快照**；
  交互态（点了按钮之后）不体现，需在真实宿主里看。
- 视口固定 1440×900（`.vp` 容器），CSS 里 `--sider-w` 等 token 直接生效。

## 已确认的基线（改前）

| 页面 | 状态 |
|---|---|
| overview | 顶栏 40 / 侧栏 270 / 左面板头部 56（搜索 + ＋）已生效 |
| debug | 请求行 / 页签条 / 参数表 / 响应区结构在，但发送区仍是「保存 运行 更多」三按钮、参数表空态无列头、响应区标题待改 |
| 其余 10 页 | 渲染不崩，结构待 pages-rest 对齐 |

## 注意

- 渲染脚本只渲染**首屏**：`api` 为 `undefined`，各页走文件内 mock 并显示「示例数据」。
- SVG 属性白名单在 `.tmp/render-shell.mjs` 的 `html()` 里，新增图形属性需同步补。