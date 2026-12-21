# 从学习目标到可发布的 HTML 文稿

开始前阅读 [Agent 规则](../AGENTS.md)、[视觉规范](visual-spec.md)、[内容规范](content-spec.md) 与 [母版契约](templates.md)。运行环境为 Node.js 22.12+。在项目根目录执行 `npm ci`，然后 `npm run dev` 启动预览。Windows 若 PowerShell 不允许 `npm.ps1`，使用 `npm.cmd`。

## 1. 先设计一条学习路径

先明确学习者、前置知识、可验证的学习目标、时长、引用来源与公开范围；缺少非关键参数时把假设写进页表。材料不足时不要杜撰研究结论、统计数字或引文。然后输出页表，至少包含：文件短名、母版、该页回答的问题（即标题）、图示或证据、学习者应做的动作。

例如：

| 文件短名 | 母版 | 标题（名词性短语） | 该页任务 |
| --- | --- | --- | --- |
| cover | cover | 分配学习时间 | 明确学习目标 |
| concept | concept | 总时长与可用时间 | 看一张时间安排图，找出已知量 |
| divider-plan | divider | 时间分配方法 | 进入第一部分 |
| compare | table | 两种分配方法 | 对照适用条件 |
| allocation | example | 剩余可用分钟数 | 逐步算出剩余分钟数并验算 |
| end | end | 一周时间表 | 独立完成换数练习，核对各项之和 |

- 一次只讲一个知识点；先解释、再示范、再练习。有计算或解题用 `example`，有比较用 `table*`，有层级或分类用 `map*`，顺序动作用 `steps*` / `flow`，有图和证据用 `figure*`，有数据对比用 `chart*`，有难词用 `term`，多张并列概念用 `terms*`，长文稿用 `divider` 分章。
- 点数差分按 [母版契约](templates.md) 选择：表格 2 / 3 / 4 个对象 × 3 / 4 行共六种结构；卡片 2 / 3 / 4 / 5 / 6 张、导图 2 / 3 / 4 分支、流程 2 / 3 / 4 / 5 / 6 步、公式 3 / 4 / 5 个符号、图解 2 / 3 / 4 条要点、图表 2 / 3 / 4 条。示例文稿《文稿模板》（`content/template-guide/`）逐页展示全部 35 种结构，不确定时直接对照。超出这些点数时先判断能否按逻辑拆页；确需新点数且可复用同一视觉语言时，按「维护模板体系」新增变体（模板、样式、示例与测试），不局部缩字，也不用无关定义凑数。
- 页数不设上限；内容多就拆页，不要为了凑页数插入无关图表。
- 模板与点数变体是表达工具，不是内容框架：先看内容本身的关系（分类依据、观察角度、步骤、对比对象），再决定拆成几页以及每页用哪个母版。不要为了凑满一张 4 列或 6 卡模板，把多种分类依据或不同观察角度硬塞进同一页；同一概念的不同分类依据或观察角度通常各用一页，只有一种明显为主、其他确属次要时，才可同页收束。拆页后同步更新页表与后续页码引用。
- 编号分点的各项必须同级并列：定义、总述、例外、总结不能塞进编号卡片凑数，应放进导语、结论句或另拆一页；顺序步骤用 `steps*` / `flow`，每步须是同一过程的阶段。自然点数是 5 张卡、6 步时直接用 `terms5`、`steps6`，不要为了套已有模板而增删或混排要点。

## 2. 用命令生成页面

```sh
npm run new -- study-time "分配学习时间" "时间管理"
npm run page -- study-time concept look "总时长与可用时间" blue
npm run page -- study-time divider divider-plan "时间分配方法" sage
npm run page -- study-time table compare "两种分配方法" ochre
npm run page -- study-time example allocation "剩余可用分钟数" clay
npm run page -- study-time table4-4r matrix "四对象四行对照" teal
```

- `npm run new -- <目录ID> <标题> <分类>`：创建 `content/<目录ID>/`，包含 `cover.html`、`concept.html`、`end.html` 与 `deck.json`；默认 `tone = sage`。
- `npm run page -- <目录ID> <母版> <文件短名> <目录标题> [tone]`：在末页前插入页面；`<母版>` 可填上文 35 种结构中的任一模板文件名（不含 `.html`）；第 6 个参数是可选莫兰迪色名（`sage / blue / clay / mauve / ochre / rose / teal / olive`），缺省 `sage`。
- 已存在的文件不会被覆盖；同名或未知母版、未知配色会报错。两道例题就生成两个文件。用 `pages` 数组重排，删页时同时移除条目和 HTML。
- 已有文稿改页时保留原文件名与目录 ID，避免笔迹错位；仅整份换题时更新 `edition`。

## 3. 填写清单与 HTML

| 字段 | 规则 |
| --- | --- |
| title、category | 与封面完全一致。正式课程按学科分类，例如计算机网络物理层归入 `计网`；只有《文稿模板》等示范性文稿归入 `示例文稿`，正文全部使用占位文本 |
| tags、description | 非空关键词数组与一句学习收益，用于搜索 |
| date | 最近一次实际更新日，`YYYY-MM-DD` |
| accent | 固定 `#416c5c`，禁止 `dark` 主题 |
| pages | 数组，每项含 `type`、`file`、`title`、`tone`。首尾固定 `cover`、`end`，至少一页正文；`title` 是 20 字内名词性短语，且与页内标题字段一致 |
| featured、image | 可选。精选顺序为正整数，`image` 固定 `art/hills.webp` |
| edition | 可选。只有整份换题时才指定新的英文短名，以隔离旧阅读进度与笔迹 |

模板中的 `{{字段}}` 按顺序整体替换，填写规则：

- 只替换字段值，不改标签、顺序、类名、属性、`data-step`、`data-anim` 与固定文案。禁止内联 `style`、脚本、外链依赖、自定义转场与整页截图。
- 文字尽量精简，只保留重点、名词短语与结论；难懂术语必须写通俗批注（见 [内容规范](content-spec.md) 第 4 节）。统一写“通俗批注”或“通俗解释”。超长内容拆页，不局部缩字。
- 一句话总结、口诀、表格结论、例题 / 练习答案、流程检查标准保持模板自带的 `data-anim="spotlight"`，让重点结论以回弹放大、旋转与光晕呼吸醒目出现。
- 公式按 KaTeX 规范书写：行内 `\( ... \)`，独立 `\[ ... \]`；`formula` 模板的 `公式` 字段只写 LaTeX 主体。禁止 `$...$`。单位与中文放在公式外。
- 照片填 `art/xxx.jpg` 或 `art/xxx.webp`，并在 [docs/sources/photos.md](sources/photos.md) 登记作者、来源与许可；SVG 图示填 `art/xxx.svg`，并在 [docs/sources/diagrams.md](sources/diagrams.md) 登记内容与绘制依据。文件名只用小写字母、数字、连字符，alt 简述图示传达的信息。
- 不得在内容目录放草稿或未登记文件。页内不写“来源：……”式出处标注（母版的“结论与来源”“数据口径及来源”字段只写结论与口径），教材、讲义、网页与图片的出处和核验记录统一写入 `docs/sources/`。

## 4. 验收

```sh
npm run check
npm test
npm run build
```

- `npm run check`：把 HTML 解析树与模板比对，校验字段、标题一致性、`tone`、图表数值、照片 / 图示登记与 KaTeX 公式。
- `npm test`：Playwright 浏览器回归——分步推进、自动播放 / 点击 / 关闭动画、连续阅读、目录、手写、移动端、全库页面文字边界与公式渲染、模板非法修改拦截。
- `npm run build`：再次检查并产出 `dist/`。
- 浏览器里需人工逐页查看最终态与动画：插图、换行、边缘、关闭动画后的完整性、连续模式与手机横屏，以及标题是否名词短语、术语是否有通俗批注。

校验只能检查结构与数值一致性，不能替代事实核验、教学审稿与视觉检查。

## 可复制给 AI 的任务

> 请先阅读 AGENTS.md、docs/visual-spec.md、docs/content-spec.md、docs/templates.md 与 docs/authoring.md。面向【对象】，以【素材】制作【主题】学习文稿，时长【分钟】，目标是学习者能独立【动作】。先给出名词性短语标题的页表，再用项目命令生成页面，只填写模板字段；内容详细但不堆文字，难懂术语配通俗批注，公式用 KaTeX，按页轮换莫兰迪 `tone`，最后执行完整检查并报告文稿 ID、页表、材料来源、假设与测试结果。