# 从学习目标到可发布的 HTML 文稿

开始前阅读 [Agent 规则](../AGENTS.md) 和 [母版契约](templates.md)。运行环境为 Node.js 22.12+。在项目根目录执行 npm ci，然后 npm run dev 启动预览。Windows 若 PowerShell 不允许 npm.ps1，使用 npm.cmd。

## 1. 先设计一条学习路径

例如希望初学者在 8 分钟后能从总时长算出可用练习时间。页表可以是下面这样。

| 文件短名 | 母版 | 该页任务 |
| --- | --- | --- |
| cover | cover | 明确学习目标 |
| concept | concept | 看一张时间安排图，找出已知量 |
| allocation | example | 逐步算出剩余的分钟数并验算 |
| compare | table | 对照两种分配方法的适用条件 |
| end | end | 独立完成换数练习，核对各项之和 |

## 2. 用命令生成页面

```sh
npm run new -- study-time "分配学习时间" "时间管理"
npm run page -- study-time example allocation "计算可用时间"
npm run page -- study-time table compare "对照分配方案"
```

第一条创建 content/study-time/，包含封面、概念页、课后练习和 deck.json。第二、三条依次在末页前插入页面。参数依次为目录 ID、母版名、文件短名和目录标题。已存在的文件不会被覆盖。需要两道例题就分别生成两个文件。用 pages 数组重排，删页时同时移除条目和 HTML。占位符全部填完才允许发布。

## 3. 填写清单与 HTML

| 字段 | 规则 |
| --- | --- |
| title、category | 与封面完全一致。示例统一归为“示例文稿”，主题保留为标签。正式课程按学科分类 |
| tags、description | 非空关键词数组和一句学习收益。用于搜索 |
| date | 最近一次实际更新日，YYYY-MM-DD |
| accent | 固定 #416c5c，禁止 dark 主题 |
| edition | 可选。只有整份换题时才指定新的英文短名，以隔离旧阅读进度与笔迹。日常修订保持原值 |
| pages | 数组。每项有 type、file、title。首尾固定 cover、end，至少一页正文 |
| featured、image | 可选。精选顺序为正整数，图片固定 art/hills.webp |

模板中的 {{字段}} 整体替换为纯文本。特殊字符按 HTML 实体转义。如需更新标题，同步清单和封面。封面和概念页填写本地实拍照片路径，如 art/notes.jpg。选取主体居中的照片并在 docs/sources/photos.md 登记路径、作者、来源与许可。alt 简述图示传达的信息。文件名只用小写字母、数字、连字符。不得在内容目录放草稿或未登记文件。来源简注写在图表页，长链接、许可与核验记录写入 docs/sources/ 下同名 Markdown。

## 4. 验收

```sh
npm run check
npm test
npm run build
```

校验会直接把 HTML 解析树与模板比对。报错含路径、母版名和不匹配项。返回原模板比对，禁止放宽校验。浏览器测试需有 Chrome，或按 README 使用 Playwright Chromium。检查 #/study-time/3 直达、翻页、触屏与侧栏。1280 × 720 等比显示，任何分辨率均不可裁字。校验只能检查结构和数值一致性，不能替代事实核验、教学审稿及视觉检查。

## 可复制给 AI 的任务

> 请先阅读 AGENTS.md 和 docs 下的制作流程与母版契约。面向【对象】，以【素材】制作【主题】学习文稿，时长【分钟】，目标是学习者能独立【动作】。先列出教学页表，再用项目命令生成页面，只填写模板字段。复核例题答案与来源，执行完整检查并报告预览路径。
