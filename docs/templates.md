# 学习文稿母版契约 v4

模板是可直接复制的静态 HTML 片段。共 **16 类母版、37 种结构**：16 个基础母版覆盖固定结构，21 个点数变体覆盖卡片、导图、流程、公式、图解、图表与对比表的常见点数差分。示例文稿《文稿模板》（`content/template-guide/`，39 页）逐页演示全部结构，正文均为占位文本。括号内字数是排版建议，最终以浏览器无溢出为准；所有标题必须是 20 字以内的正式学科名词性短语，点明知识主题，并用“上位主题——具体对象/分类”或“上位主题：具体对象/分类”交代本页所属章节模块，不用口语化、拟人化或比喻式说法，不只并列子项名；编号分点必须同级并列，不得用定义、总述或例外凑数。所有模板共用 `src/slides.css` 的差异化视觉系统（左彩条只保留在少数强调项，其余文本框按角色使用便签、答题纸、无卡片列表、顶部色签等不同形态），具体见 [视觉规范](visual-spec.md) 第 4 节。

## 基础母版

| 类型 | 字段（按出现顺序） | 步数 | 实页示例 |
| --- | --- | --- | --- |
| [cover](../templates/cover.html) | `插图路径`、`插图说明`、`分类`（须等于 deck.category）、`文稿标题`（须等于 deck.title，10 字内）、`英文副标题`（28 字符内） | 1 | [封面](../content/template-guide/cover.html) |
| [concept](../templates/concept.html) | `插图路径`、`插图说明`、`标题`、`场景与解释`（约 100–150 字）、`通俗批注`（必填） | 3 | [情境导入页](../content/template-guide/concept.html) |
| [divider](../templates/divider.html) | `章节序号`（两位数字）、`章节标题`、`引导问题`（一句问句） | 3 | [章节页](../content/template-guide/divider.html) |

`divider` 是每一章的必备封面：正式文稿每章开头必须先有一页 `divider`，再放本章思维导图与正文；章节序号按 `01`、`02`……连续递增，章节标题不超过 12 字，引导问题为一句以问号结尾的问句。章节思维导图（`map*`，标题以“本章思维导图”结尾）不得替代章封面，正式文稿每章缺少 `divider` 或顺序颠倒都会被 `npm run check` 拦截。每章正文结束后、下一章 `divider` 或 `end` 之前还必须有一页章末总结：优先用 `map4` / `map5` / `map6` 再画一遍本章思维导图，也可用 `terms*` / `table*` 归纳，标题统一为「章节标题——考点梳理」，与章封面使用同一 `tone`；章末总结缺失、标题不匹配或位置不在章末都会被 `npm run check` 拦截。
| [term](../templates/term.html) | `术语`、`规范定义`、`通俗解释`、`例子与要点` | 4 | [术语注解页](../content/template-guide/term.html) |
| [terms](../templates/terms.html) | `标题`、`术语一`、`解释一`、`术语二`、`解释二`、`术语三`、`解释三`、`术语四`、`解释四`、`一句话总结` | 6 | [概念卡片 · 四卡](../content/template-guide/terms-4.html) |
| [map](../templates/map.html) | `标题`、`中心主题`（≤ 6 字）、`分支一`、`解释一`、`分支二`、`解释二`、`分支三`、`解释三` | 4 | [思维导图 · 三分支](../content/template-guide/map-3.html) |
| [flow](../templates/flow.html) | `标题`、`动作一`–`动作四`（各 4–6 字）、`检查标准` | 5 | [行动步骤 · 四步](../content/template-guide/flow.html) |
| [steps3](../templates/steps3.html) | `标题`、`动作一`–`动作三`（各 ≤ 6 字）、`检查标准` | 4 | [行动步骤 · 三步](../content/template-guide/steps3.html) |
| [formula](../templates/formula.html) | `标题`、`公式`（LaTeX，不含定界符）、`符号一`、`含义一`、`符号二`、`含义二`、`符号三`、`含义三`、`符号四`、`含义四`、`通俗解释`、`记忆口诀` | 8 | [核心公式 · 四符号](../content/template-guide/formula.html) |
| [table](../templates/table.html) | `标题`、`维度`、`对象甲`、`对象乙`、`维度一`/`甲一`/`乙一`、`维度二`/`甲二`/`乙二`、`维度三`/`甲三`/`乙三`、`结论与来源` | 5 | [对比表 · 两对象三行](../content/template-guide/table.html) |
| [table3](../templates/table3.html) | `标题`、`维度`、`对象甲`/`乙`/`丙`、三行 `维度X`/`甲X`/`乙X`/`丙X`、`结论与来源` | 5 | [对比表 · 三对象三行](../content/template-guide/table3.html) |
| [example](../templates/example.html) | `考点`、`题干`、`已知与目标`、`关键步骤`、`结论与单位`、`检查方法` | 5 | [例题精讲页](../content/template-guide/example.html) |
| [practice](../templates/practice.html) | `考点`、`题干`、`思路提示`、`推导过程`、`答案与核对` | 4 | [随堂练习页](../content/template-guide/practice.html) |
| [figure](../templates/figure.html) | `标题`、`图示路径`、`图示说明`、`要点一`、`要点二`、`要点三`、`通俗批注` | 6 | [图解页 · 三点](../content/template-guide/figure.html) |
| [chart](../templates/chart.html) | `标题`、`标签一`、`上限`、`值一`、`单位`、`标签二`、`值二`、`标签三`、`值三`、`数据口径及来源` | 4 | [图表页 · 三条](../content/template-guide/chart.html) |
| [end](../templates/end.html) | `任务`（名词性短语）、`交付物与验收标准` | 2 | [结束页](../content/template-guide/end.html) |

> 字段名 `结论与来源`、`数据口径及来源` 是模板占位名：填写时只写结论、口诀或数据口径（统计对象、时间与算法），不写“来源：……”等出处；出处、许可与核验记录写入 `docs/sources/`（见 [内容规范](content-spec.md) 第 8 节）。

## 点数变体

同一母版只改变点数与对应栅格，不改变视觉语言；字段按 `一、二、三、四、五、六` 连续编号，`data-step` 随点数顺延。

| 类型 | 结构 | 字段要点 | 步数 | 实页示例 |
| --- | --- | --- | --- | --- |
| [terms2](../templates/terms2.html) | 2 张卡片，2 列 | `术语一`–`二`、`解释一`–`二` | 4 | [概念卡片 · 双卡](../content/template-guide/terms2.html) |
| [terms3](../templates/terms3.html) | 3 张卡片，3 列 | `术语一`–`三`、`解释一`–`三` | 5 | [概念卡片 · 三卡](../content/template-guide/terms3.html) |
| [terms6](../templates/terms6.html) | 6 张卡片，3 × 2 | `术语一`–`六`、`解释一`–`六` | 8 | [概念卡片 · 六卡](../content/template-guide/terms6.html) |
| [terms5](../templates/terms5.html) | 5 张卡片，上 3 下 2 居中 | `术语一`–`五`、`解释一`–`五` | 7 | [概念卡片 · 五卡](../content/template-guide/terms5.html) |
| [map2](../templates/map2.html) | 2 条分支 | `分支一`–`二`、`解释一`–`二` | 3 | [思维导图 · 双分支](../content/template-guide/map2.html) |
| [map4](../templates/map4.html) | 4 条分支 | `分支一`–`四`、`解释一`–`四` | 5 | [思维导图 · 四分支](../content/template-guide/map4.html) |
| [map5](../templates/map5.html) | 5 条分支（竖脊连线） | `分支一`–`五`、`解释一`–`五` | 6 | [思维导图 · 五分支](../content/template-guide/map5.html) |
| [map6](../templates/map6.html) | 6 条分支（竖脊连线） | `分支一`–`六`、`解释一`–`六` | 7 | [思维导图 · 六分支](../content/template-guide/map6.html) |
| [steps2](../templates/steps2.html) | 2 步流程 | `动作一`–`二`、`检查标准` | 3 | [行动步骤 · 两步](../content/template-guide/steps2.html) |
| [steps5](../templates/steps5.html) | 5 步流程 | `动作一`–`五`、`检查标准` | 6 | [行动步骤 · 五步](../content/template-guide/steps5.html) |
| [steps6](../templates/steps6.html) | 6 步流程 | `动作一`–`六`、`检查标准` | 7 | [行动步骤 · 六步](../content/template-guide/steps6.html) |
| [formula3](../templates/formula3.html) | 3 个符号 | `公式`、`符号一`–`三`、`含义一`–`三`、`通俗解释`、`记忆口诀` | 7 | [核心公式 · 三符号](../content/template-guide/formula3.html) |
| [formula5](../templates/formula5.html) | 5 个符号 | `公式`、`符号一`–`五`、`含义一`–`五`、`通俗解释`、`记忆口诀` | 9 | [核心公式 · 五符号](../content/template-guide/formula5.html) |
| [table-4r](../templates/table-4r.html) | 2 对象 × 4 行，3 列 | `维度一`–`四`、`甲一`–`四`、`乙一`–`四` | 6 | [对比表 · 两对象四行](../content/template-guide/table-4r.html) |
| [table3-4r](../templates/table3-4r.html) | 3 对象 × 4 行，4 列 | `维度一`–`四`、`甲/乙/丙 一`–`四` | 6 | [对比表 · 三对象四行](../content/template-guide/table3-4r.html) |
| [table4](../templates/table4.html) | 4 对象 × 3 行，5 列 | 对象 `甲`–`丁`；三行 `维度X`、`甲/乙/丙/丁 X` | 5 | [对比表 · 四对象三行](../content/template-guide/table4.html) |
| [table4-4r](../templates/table4-4r.html) | 4 对象 × 4 行，5 列 | 对象 `甲`–`丁`；四行 `维度X`、`甲/乙/丙/丁 X` | 6 | [对比表 · 四对象四行](../content/template-guide/table4-4r.html) |
| [figure2](../templates/figure2.html) | 2 条要点 | `要点一`–`二` | 5 | [图解页 · 两点](../content/template-guide/figure2.html) |
| [figure4](../templates/figure4.html) | 4 条要点 | `要点一`–`四` | 7 | [图解页 · 四点](../content/template-guide/figure4.html) |
| [chart2](../templates/chart2.html) | 2 条量表 | `标签一`–`二`、`值一`–`二`、`上限`、`单位` | 3 | [图表页 · 两条](../content/template-guide/chart2.html) |
| [chart4](../templates/chart4.html) | 4 条量表 | `标签一`–`四`、`值一`–`四`、`上限`、`单位` | 5 | [图表页 · 四条](../content/template-guide/chart4.html) |

### 超出上表的差分

- 表格超过 4 列或 4 行：先压缩每格到 14 字内；仍放不下就按主题拆成两张表，或改用 `terms` / `flow`。不要私加行、列或缩字。
- 若内容含多种分类依据或观察角度，不要借表格的列或结论行混排；按分类依据或角度拆页，每页选最贴合的单一点数结构（如 2 对象用 `table`、4 对象用 `table4`、5 类用 `terms5`）。页数服从内容关系，不要求各章页数对称，也不要求每页凑满某个点数变体。
- 编号分点必须同级并列：5 个并列概念用 `terms5`，6 个并列步骤用 `steps6`；不能用“定义 + 若干类型”硬凑 6 卡。若自然点数是尚未覆盖的数量（如 7 个并列项），不得用无关内容凑数，应先判断能否按逻辑拆页；确需同页呈现时，按「维护模板体系」新增同风格点数变体并补示例与测试，而不是手改单页行列数。
- 卡片超过 6 张、导图超过 6 分支、流程超过 6 步、公式超过 5 个符号、图解或图表超过 4 条：拆成两页；同级要点保持相同句式。
- 确需新增固定点数时，按「维护模板体系」同步新增模板文件、样式、`scripts/check.js` 的标题映射与测试，并在《文稿模板》补一页占位示例。

## 可选页内图解条

`term`、`terms*`、`map*`、`flow`、`steps*`、`formula*`、`table*`、`chart*`、`example`、`practice` 这些没有预留插图位的母版，可以在 `</section>` 前追加**一个**由共享样式渲染的图解条，不改变母版字段、原有标签顺序与 `data-step` 分组：

```html
<figure class="page-art" data-step="1" data-anim="zoom">
  <img src="art/xxx.svg" alt="图示传达的信息">
  <figcaption>一句话说明本页知识与图中标记的对应关系</figcaption>
</figure>
```

- 必须是 `<section>` 的最后一个直接子节点；每页最多一个。`class`、`data-step="1"`、`data-anim="zoom"` 固定，不得改写成其他值；动画在第一组随页出现，不增加页面的总步数。
- 图片路径与母版字段同样校验：SVG 必须是 `public/art/` 下的本地文件并登记在 [docs/sources/diagrams.md](sources/diagrams.md)；实拍照片匹配 `art/[a-z0-9-]+\.(webp|png|jpg)` 并登记在 [docs/sources/photos.md](sources/photos.md)。`alt` 与 `figcaption` 必填且非空，不得写内联 `style`、脚本或额外子元素。
- 当页没有足够空白或找不到与知识点真正适配的图时不硬塞；页末图解条由 `src/slides.css` 自动调整正文底部留白，不得在页面里局部缩字。
- `cover`、`concept`、`divider`、`end`、`figure*` 已有图像结构，不使用该图解条；`content/template-guide` 为母版占位示例，也不使用该图解条。正式文稿的配置密度要求见 [视觉规范](visual-spec.md) 第 6 节。

## 共享样式与字段

- 页面只替换 `{{字段}}`，不得改标签、顺序、类名、属性、`data-step`、`data-anim`、固定文案或尺寸。字段值不得以空格开头或结尾；同一字段不能在别处出现不同值。
- 每页在 `deck.json` 中用 `tone` 指定 `sage / blue / clay / mauve / ochre / rose / teal / olive` 之一；`deck.json` 的 `accent` 固定 `#416c5c`。页面内禁止 `style`、脚本、外链依赖和自定义颜色。
- 页内标题字段必须与 `deck.json` 的 `title` 完全一致：`cover` 用 `文稿标题`，`concept / terms* / map* / flow / steps* / formula* / table* / figure* / chart*` 用 `标题`，`term` 用 `术语`，`divider` 用 `章节标题`，`example / practice` 用 `考点`，`end` 用 `任务`。
- `插图路径` 只接受 `art/[a-z0-9-]+\.(webp|png|jpg)` 且必须登记在 [docs/sources/photos.md](sources/photos.md)；`图示路径` 只接受 `art/[a-z0-9-]+\.svg` 且必须登记在 [docs/sources/diagrams.md](sources/diagrams.md)。
- `chart*` 的 `值*` 与 `上限` 必须是非负十进制数，且各值不大于上限。
- 完整视觉、字体、色板与动效规则见 [视觉规范](visual-spec.md)；标题、批注、公式与内容密度规则见 [内容规范](content-spec.md)。

## 公式书写

- 行内公式写 `\( ... \)`，独立公式写 `\[ ... \]`，禁止 `$...$` 与 `$$...$$`。`formula*` 的 `公式` 字段只写 LaTeX 主体，模板会自动加 `\[ ... \]`。
- 公式会被 KaTeX 解析校验；中文下标用 `d_{\text{发送}}`；单位与中文说明写在定界符外，公式与拉丁单位之间保留空格。
- 每条公式都由 `scripts/template.js` 的 `assertMath` 校验，运行期由 `src/Slide.vue` 的 `renderMathInElement` 渲染。

## 分组与动效

| 母版 | 首次显示（step 1） | 后续每组新增 |
| --- | --- | --- |
| cover | 底图、页眉、标题、副标题、照片、装饰线 | 直接翻页 |
| concept | 照片、页眉、标题 | 场景解释 → 通俗批注 |
| divider | 背景装饰与巨型序号、页眉 | 大标题与横线 → 引导问题 |
| term | 页眉、术语标题 | 规范定义与通俗解释 → 例子与要点 |
| terms* | 页眉、标题 | 各张卡片逐张翻入 → 一句话总结（聚光） |
| map* | 页眉、标题、中心主题 | 各条分支逐条滑入 |
| flow / steps* | 页眉、标题、首个动作 | 后续动作逐个翻入 → 检查标准（聚光） |
| formula* | 页眉、标题、公式卡 | 各符号释义逐条弹出 → 通俗解释 → 口诀（聚光） |
| table* | 页眉、标题、表头 | 各行数据逐行擦出 → 结论与来源（聚光） |
| example / practice | 页眉、考点、题干 | 分析 / 提示 → 推导 → 答案（聚光）→ 易错点 |
| figure* | 页眉、标题、图示 | 各条要点逐条滑入 → 通俗批注 |
| chart* | 页眉、标题 | 各条量表逐条展开（口径说明始终显示） |
| end | 页眉、任务标题 | 交付物与验收标准 |

- 所有步骤预留最终布局；同一 `data-step` 一起出现；最后一组推进后翻页。`data-anim` 取值见视觉规范第 5 节；重要总结、口诀、结论、答案与检查标准统一使用 `data-anim="spotlight"`（回弹放大 + 旋转 + 光晕呼吸），比普通入场更醒目。
- 自动播放每 1.25 秒推进一组；关闭动画或切换连续阅读时直接显示全部元素。
- SVG 图片在 `figure*` 与 `.page-art` 的 `zoom` 入场之外，单页动画时由共享运行时内联并按结构分步出现（页末宽幅按卡片列、详图按纵向层次逐块 `svg-part-in`，不是整图擦除）；所有 SVG 必须位于带 `data-anim` 的 `figure` 容器内，整块背景 `rect` 与各逻辑元素保持为顶层节点，禁止把整张图解包进单个 `<g>`，禁止静态裸插 `<img src="art/xxx.svg">`。
- 照片与知识点相关、可公开使用并存放在 `public/art/`；新增照片或图示必须在 `docs/sources/` 登记后再运行 `npm run check`。画布缩小时仍需复核可读性。