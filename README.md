# YoungPPT

[打开文稿库](https://by-be-young.github.io/YoungPPT/) · [计算机网络物理层（63 页）](https://by-be-young.github.io/YoungPPT/#/focus/1) · [文稿模板（43 页）](https://by-be-young.github.io/YoungPPT/#/template-guide/1) · [Agent 指南](AGENTS.md) · [母版契约](docs/templates.md) · [制作流程](docs/authoring.md) · [视觉规范](docs/visual-spec.md) · [内容规范](docs/content-spec.md)

Vue 3 与 Vite 构建的中文学习文稿库。演示内容是静态 HTML，所有课程复用同一套 16:9 母版与莫兰迪八色色板。适合把课程资料交给 AI Agent 整理，再由作者审阅、发布。正式文稿包括物理层、数据链路层、网络层与理论总复习。以下是两个入口：

- **计算机网络物理层**：正式文稿，分类 `计网`，63 页，覆盖编码与调制、奈氏准则与香农定理、传输介质、时延与数据交换。
- **文稿模板**：示例文稿，分类 `示例文稿`，43 页，用占位文本逐页展示 18 类母版共 41 种结构及点数差分处理。

## 使用

- 在“自动播放”旁或文稿库的“偏好设置”选择速度。很慢、慢、中、快、很快依次为 0.5×、0.75×、1×、1.5×、2×。每步按原停留时间除以倍速计时，读题与图解的时间比例不变。“中”恢复原稿节奏。档位在本浏览器内跨文稿保存，每页播完仍需手动翻页。

- 按 / 聚焦搜索，支持标题、标签、页内文本与分类组合查询。点击星标收藏。点文稿从上次页码继续，首页精选从头开始。
- 单页演示默认自动播放，可改为点击分步。单击画布、轻触或按空格推进一个步骤：页面元素按组出现，普通 SVG 图解在图容器出现后按逻辑步逐步展开，页末 `.page-art` 图解条则延后到主内容步骤全部结束后出现容器，再按逻辑步展开；SVG 分步不与页面其他动画同时播放，全部步骤之后翻页。点击底部“上一页”返回时跳过动画，直接显示上一页全部内容。顶部可切换模式或关闭动画。连续阅读直接显示全部内容。开启系统减弱动态时，默认关闭动画。
- 按方向键、PageUp、PageDown 直接翻页，Home 和 End 到首尾。输入页码回车定位。F 全屏，Esc 退出。手机可以横屏和左右滑动，浏览器拒绝锁定方向时手动旋转。
- 左上角打开页面目录并点击图钉常显。目录顶部可在“页面目录”与“文字大纲”之间切换：页面目录显示每页缩略图，文字大纲按“章 → 知识点”两级列出全文，同一知识点的连续多页合并为一条并标注起止页码，页内不再展开要点；可折叠单章或一键收起 / 展开，点击章节或知识点条目直达对应页，并记住上次选择的视图。切换连续阅读或关闭动画。复制地址栏的 `#/文稿ID/页码` 可直达当前页。
- 在画布上直接用手写笔书写，用手指或鼠标操作按钮。打开批注栏选择颜色、粗细、整笔橡皮、撤销和清空。选择颜色会启用鼠标与手指书写，点 × 恢复手势。磁盘按钮保存整份文稿的笔迹到当前浏览器。清空后再次保存即可更新本机副本。下载按钮只导出当页透明 SVG 笔迹层。
- 请在离开或刷新前保存改动。进度、收藏、设置和已保存笔迹使用 localStorage，受浏览器空间限制，清除站点数据会丢失，不跨设备同步。笔输入隔离依赖浏览器正确识别 pointerType 为 pen。
- 支持安装为 PWA：Chrome / Edge 地址栏或浏览器菜单可直接安装到桌面，iOS Safari 可“添加到主屏幕”。安装后独立窗口运行，地址栏主题色与图标沿用松绿品牌视觉；构建产物自动生成 Service Worker，预缓存文稿、脚本、样式、字体与图片，断网也能继续打开和演示已加载内容。生产环境首次访问并完成缓存后离线可用，开发模式不注册 Service Worker。

## 教学设计

先读 [教学设计与示例页表](docs/teaching.md)。按先修关系排序，可选问题探究、回忆核对或其他母版。用 deck.json 的 teaching 设置分组、停留、图文顺序与[临时图形](docs/templates.md#跨母版临时图形)，运行 `npm run outline -- template-guide` 查看编排。

## 开发和创作

安装 Node 22.12+ 和 Google Chrome。建议 Node 24。没有 Chrome 可执行 `npx playwright install chromium`，并设置环境变量 `CI=1`。

```sh
npm ci
npm run dev
```

先阅读 [AGENTS.md](AGENTS.md)、[视觉规范](docs/visual-spec.md)、[内容规范](docs/content-spec.md) 与 [母版契约](docs/templates.md)。新增文稿使用命令生成骨架（页面可选第 6 个参数指定莫兰迪 `tone`，母版名可填 41 种结构中的任意一个，如 `table4-4r`、`map5`、`map6`、`terms5`、`terms6`、`steps6`），在 HTML 中只替换字段，在清单中编排教学。见[从零创建章节的完整命令](docs/authoring.md#2-用命令生成页面)。无需手工登记路由。内容目录仅允许受信任的作者编辑。

```sh
npm run outline -- template-guide figure2.html
npm run check
npm test
npm run build
```

模板原件在 `templates/`，示例《文稿模板》在 `content/template-guide/`（43 页），正式参考实页在 `content/focus/`（63 页），色板在 `src/palette.js`，共享视觉在 `src/slides.css`。所有 main 推送通过 [GitHub Actions](.github/workflows/pages.yml) 校验模板与浏览器交互后部署 `dist/`。拉取请求只验证。使用相对资源路径和哈希路由，支持 Pages 子目录。仓库和发布内容均公开。

## 素材

山水底图由 OpenAI 图像生成工具创建。封面与图解中的实拍照片见[照片来源](docs/sources/photos.md)，自绘 SVG 图示见[图示清单](docs/sources/diagrams.md)。界面图标来自 Lucide，PWA 图标沿用松绿双卡片与播放三角品牌视觉。例题、口诀、图表数据与生活化批注为教学示例，公式与考纲依据《王道计算机网络》物理层章节整理，未引用个人学习记录。

打开[计算机网络物理层](https://by-be-young.github.io/YoungPPT/#/focus/1)查看正式文稿的 63 页内容与分步例题，页表、参考资料、假设与练习答案见 [focus.md](docs/sources/focus.md)。打开[文稿模板](https://by-be-young.github.io/YoungPPT/#/template-guide/1)查看全部 41 种母版结构与表格 / 列表点数差分的占位示例。
