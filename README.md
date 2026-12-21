# YoungPPT

[打开文稿库](https://by-be-young.github.io/YoungPPT/) · [浏览全部母版实页](https://by-be-young.github.io/YoungPPT/#/system/1) · [Agent 指南](AGENTS.md) · [母版契约](docs/templates.md) · [制作流程](docs/authoring.md)

Vue 3 与 Vite 构建的中文学习文稿库。演示内容是静态 HTML，所有课程复用同一套 16:9 母版。适合将课程资料交给 AI Agent 整理，再由作者审阅、发布。

## 使用

- 按 / 聚焦搜索，支持标题、标签、页内文本与分类组合查询。点击星标收藏。点文稿从上次页码继续，首页精选从头开始。
- 单页演示默认点击分步。单击画布、轻触或按空格推进一组，最后一组之后翻页。顶部可改为自动播放或关闭动画。连续阅读直接显示全部内容。开启系统减弱动态时，默认关闭动画。
- 按方向键、PageUp、PageDown 直接翻页，Home 和 End 到首尾。输入页码回车定位。F 全屏，Esc 退出。手机可以横屏和左右滑动，浏览器拒绝锁定方向时手动旋转。
- 左上角选择目录并点击图钉常显。切换连续阅读或关闭动画。复制地址栏的 #/文稿ID/页码 可直达当前页。
- 在画布上直接用手写笔书写，用手指或鼠标操作按钮。打开批注栏选择颜色、粗细、整笔橡皮、撤销和清空。选择颜色会启用鼠标与手指书写，点 × 恢复手势。磁盘按钮保存整份文稿的笔迹到当前浏览器。清空后再次保存即可更新本机副本。下载按钮只导出当页透明 SVG 笔迹层。
- 请在离开或刷新前保存改动。进度、收藏、设置和已保存笔迹使用 localStorage，受浏览器空间限制，清除站点数据会丢失，不跨设备同步。笔输入隔离依赖浏览器正确识别 pointerType 为 pen。

## 开发和创作

安装 Node 22.12+ 和 Google Chrome。建议 Node 24。没有 Chrome 可执行 npx playwright install chromium，并设置环境变量 CI=1。

```sh
npm ci
npm run dev
```

先阅读 [AGENTS.md](AGENTS.md)。新增文稿使用命令生成固定结构，替换所有占位符，再运行检查。无需手工登记路由。内容目录仅允许受信任的作者编辑。

```sh
npm run new -- study-time "分配学习时间" "时间管理"
npm run page -- study-time example allocation "计算可用时间"
npm run check
npm test
npm run build
```

模板原件在 templates/，实页在 content/system/，共享视觉在 src/slides.css。所有 main 推送通过 [GitHub Actions](.github/workflows/pages.yml) 校验模板和浏览器交互后部署 dist/。拉取请求只验证。使用相对资源路径和哈希路由，支持 Pages 子目录。仓库和发布内容均公开。

## 素材

山水底图由 OpenAI 图像生成工具创建。封面与概念页使用[实拍照片](docs/sources/photos.md)。界面图标来自 Lucide。学习情境、题目与图表数据为教学示例，未引用个人学习记录。

打开[计算机网络物理层](https://by-be-young.github.io/YoungPPT/#/focus/1)体验八种母版和分步例题。[课程页表、参考资料与练习答案](docs/sources/focus.md)。
