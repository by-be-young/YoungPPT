# 文稿模板（template-guide，39 页）

示例文稿，分类 `示例文稿`。全部页面使用 `【占位文本】` 或填写说明，不包含真实学科知识，用来展示 16 类母版共 37 种结构及点数差分。素材复用已登记的 `art/hills.webp`、`art/focus.jpg` 与 `art/model.svg`；无新增外部素材。

| # | 文件 | 母版 | 标题 | 覆盖内容 |
| --- | --- | --- | --- | --- |
| 1 | cover.html | cover | 文稿模板 | 封面字段、分类、英文副标题与照片占位 |
| 2 | concept.html | concept | 情境导入页 | 照片 + 场景解释 + 通俗批注 |
| 3 | divider.html | divider | 章节页 | 章节序号、标题、引导问题 |
| 4 | term.html | term | 术语注解页 | 规范定义、通俗解释、例子与要点 |
| 5 | terms2.html | terms2 | 概念卡片 · 双卡 | 2 张卡片，2 列 |
| 6 | terms3.html | terms3 | 概念卡片 · 三卡 | 3 张卡片，3 列 |
| 7 | terms-4.html | terms | 概念卡片 · 四卡 | 4 张卡片，2 × 2 |
| 8 | terms5.html | terms5 | 概念卡片 · 五卡 | 5 张卡片，上 3 下 2 |
| 9 | terms6.html | terms6 | 概念卡片 · 六卡 | 6 张卡片，3 × 2 |
| 10 | map2.html | map2 | 思维导图 · 双分支 | 2 条分支 |
| 11 | map-3.html | map | 思维导图 · 三分支 | 3 条分支 |
| 12 | map4.html | map4 | 思维导图 · 四分支 | 4 条分支 |
| 13 | map5.html | map5 | 思维导图 · 五分支 | 5 条分支，竖脊连线 |
| 14 | map6.html | map6 | 思维导图 · 六分支 | 6 条分支，竖脊连线 |
| 15 | steps2.html | steps2 | 行动步骤 · 两步 | 2 步流程 |
| 16 | steps3.html | steps3 | 行动步骤 · 三步 | 3 步流程 |
| 17 | flow.html | flow | 行动步骤 · 四步 | 4 步流程 |
| 18 | steps5.html | steps5 | 行动步骤 · 五步 | 5 步流程 |
| 19 | steps6.html | steps6 | 行动步骤 · 六步 | 6 步流程，单行 |
| 20 | formula3.html | formula3 | 核心公式 · 三符号 | 3 个符号释义 |
| 21 | formula.html | formula | 核心公式 · 四符号 | 4 个符号释义 |
| 22 | formula5.html | formula5 | 核心公式 · 五符号 | 5 个符号释义 |
| 23 | table.html | table | 对比表 · 两对象三行 | 2 对象 × 3 行，3 列 |
| 24 | table-4r.html | table-4r | 对比表 · 两对象四行 | 2 对象 × 4 行 |
| 25 | table3.html | table3 | 对比表 · 三对象三行 | 3 对象 × 3 行，4 列 |
| 26 | table3-4r.html | table3-4r | 对比表 · 三对象四行 | 3 对象 × 4 行 |
| 27 | table4.html | table4 | 对比表 · 四对象三行 | 4 对象 × 3 行，5 列 |
| 28 | table4-4r.html | table4-4r | 对比表 · 四对象四行 | 4 对象 × 4 行 |
| 29 | example.html | example | 例题精讲页 | 题目、分析、推导、答案、易错点 |
| 30 | practice.html | practice | 随堂练习页 | 题目、提示、解答、答案核对 |
| 31 | figure2.html | figure2 | 图解页 · 两点 | 2 条要点 |
| 32 | figure.html | figure | 图解页 · 三点 | 3 条要点 |
| 33 | figure4.html | figure4 | 图解页 · 四点 | 4 条要点 |
| 34 | chart2.html | chart2 | 图表页 · 两条 | 2 条量表 |
| 35 | chart.html | chart | 图表页 · 三条 | 3 条量表 |
| 36 | chart4.html | chart4 | 图表页 · 四条 | 4 条量表 |
| 37 | table-diff.html | concept | 表格差分处理 | 2–4 对象 × 3–4 行选型与超出时的拆页规则 |
| 38 | list-diff.html | concept | 列表差分处理 | 卡片 / 导图 / 流程 / 公式 / 图解 / 图表点数规则 |
| 39 | end.html | end | 结束页 | 任务与验收标准 |

校验：`npm run check` 要求每页与模板逐节点一致；`npm test` 逐页检测文字边界、KaTeX 与交互。