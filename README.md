# YoungPPT

[打开文稿库](https://by-be-young.github.io/YoungPPT/) · [计算机网络物理层（58 页）](https://by-be-young.github.io/YoungPPT/#/focus/1) · [文稿模板（39 页）](https://by-be-young.github.io/YoungPPT/#/template-guide/1) · [Agent 指南](AGENTS.md) · [母版契约](docs/templates.md) · [制作流程](docs/authoring.md) · [视觉规范](docs/visual-spec.md) · [内容规范](docs/content-spec.md)

Vue 3 与 Vite 构建的中文学习文稿库。演示内容是静态 HTML，所有课程复用同一套 16:9 母版与莫兰迪八色色板。适合把课程资料交给 AI Agent 整理，再由作者审阅、发布。当前收录两份文稿：

- **计算机网络物理层**：正式文稿，分类 `计网`，58 页，覆盖编码与调制、奈氏准则与香农定理、传输介质、时延与数据交换。
- **文稿模板**：示例文稿，分类 `示例文稿`，39 页，用占位文本逐页展示 16 类母版共 37 种结构及点数差分处理。

## 使用

- 按 / 聚焦搜索，支持标题、标签、页内文本与分类组合查询。点击星标收藏。点文稿从上次页码继续，首页精选从头开始。
- 单页演示默认点击分步。单击画布、轻触或按空格推进一组，最后一组之后翻页；点击底部“上一页”返回时跳过动画，直接显示上一页全部内容。顶部可改为自动播放或关闭动画。连续阅读直接显示全部内容。开启系统减弱动态时，默认关闭动画。
- 按方向键、PageUp、PageDown 直接翻页，Home 和 End 到首尾。输入页码回车定位。F 全屏，Esc 退出。手机可以横屏和左右滑动，浏览器拒绝锁定方向时手动旋转。
- 左上角选择目录并点击图钉常显。切换连续阅读或关闭动画。复制地址栏的 `#/文稿ID/页码` 可直达当前页（例如 `#/focus/33` 直达香农定理）。
- 在画布上直接用手写笔书写，用手指或鼠标操作按钮。打开批注栏选择颜色、粗细、整笔橡皮、撤销和清空。选择颜色会启用鼠标与手指书写，点 × 恢复手势。磁盘按钮保存整份文稿的笔迹到当前浏览器。清空后再次保存即可更新本机副本。下载按钮只导出当页透明 SVG 笔迹层。
- 请在离开或刷新前保存改动。进度、收藏、设置和已保存笔迹使用 localStorage，受浏览器空间限制，清除站点数据会丢失，不跨设备同步。笔输入隔离依赖浏览器正确识别 pointerType 为 pen。
- 支持安装为 PWA：Chrome / Edge 地址栏或浏览器菜单可直接安装到桌面，iOS Safari 可“添加到主屏幕”。安装后独立窗口运行，地址栏主题色与图标沿用松绿品牌视觉；构建产物自动生成 Service Worker，预缓存文稿、脚本、样式、字体与图片，断网也能继续打开和演示已加载内容。生产环境首次访问并完成缓存后离线可用，开发模式不注册 Service Worker。

## 开发和创作

安装 Node 22.12+ 和 Google Chrome。建议 Node 24。没有 Chrome 可执行 `npx playwright install chromium`，并设置环境变量 `CI=1`。

```sh
npm ci
npm run dev
```

先阅读 [AGENTS.md](AGENTS.md)、[视觉规范](docs/visual-spec.md)、[内容规范](docs/content-spec.md) 与 [母版契约](docs/templates.md)。新增文稿使用命令生成骨架（页面可选第 6 个参数指定莫兰迪 `tone`，母版名可填 37 种结构中的任意一个，如 `table4-4r`、`map5`、`map6`、`terms5`、`terms6`、`steps6`），只替换模板字段，再运行检查。无需手工登记路由。内容目录仅允许受信任的作者编辑。

```sh
npm run new -- study-time "分配学习时间" "时间管理"
npm run page -- study-time example allocation "计算可用时间" blue
npm run page -- study-time table4-4r matrix "四对象四行对照" teal
npm run check
npm test
npm run build
```

模板原件在 `templates/`，示例《文稿模板》在 `content/template-guide/`（39 页），正式参考实页在 `content/focus/`（58 页），色板在 `src/palette.js`，共享视觉在 `src/slides.css`。所有 main 推送通过 [GitHub Actions](.github/workflows/pages.yml) 校验模板与浏览器交互后部署 `dist/`。拉取请求只验证。使用相对资源路径和哈希路由，支持 Pages 子目录。仓库和发布内容均公开。

## 素材

山水底图由 OpenAI 图像生成工具创建。封面与图解中的实拍照片见[照片来源](docs/sources/photos.md)，自绘 SVG 图示见[图示清单](docs/sources/diagrams.md)。界面图标来自 Lucide，PWA 图标沿用松绿双卡片与播放三角品牌视觉。例题、口诀、图表数据与生活化批注为教学示例，公式与考纲依据《王道计算机网络》物理层章节整理，未引用个人学习记录。

打开[计算机网络物理层](https://by-be-young.github.io/YoungPPT/#/focus/1)查看正式文稿的 58 页内容与分步例题，页表、参考资料、假设与练习答案见 [focus.md](docs/sources/focus.md)。打开[文稿模板](https://by-be-young.github.io/YoungPPT/#/template-guide/1)查看全部 37 种母版结构与表格 / 列表点数差分的占位示例。