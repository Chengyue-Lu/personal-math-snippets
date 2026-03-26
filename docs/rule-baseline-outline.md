# Rules 基线大纲

## 文档目的

这份文档作为个人数学 snippets 插件的规则设计基线。
它主要做三件事：

- 梳理目前准备替代掉的几个来源
- 从这些来源中提炼出有价值的功能类别
- 给后续 rule 文件设计提供一个更清晰、更可维护的分类框架

## 触发策略

### Markdown 侧

- 在非数学环境下，只有“生成数学环境”的规则允许触发。
- 典型例子包括：生成行内公式 `$...$`、行间公式 `$$...$$`、以及 `\(...\)`、`\[...\]` 这类数学包裹环境。
- 其余所有数学输入类规则，都只应当在数学环境内部触发。

### LaTeX 侧

- 数学规则只应当在数学环境内部触发。
- 文本类和文档结构类规则应当允许在数学环境外触发。
- 像 `itemize`、`enumerate`、定理类环境、章节命令等，更适合作为文本环境或任意环境规则，而不是数学规则。

## 现有来源盘点

### 1. OrangeX4 的 Markdown HSnips

来源：

- `C:\Users\lcy20\AppData\Roaming\Code\User\hsnips\markdown.hsnips`
- `C:\Users\lcy20\.vscode\extensions\orangex4.hsnips-0.4.8`

定位：

- 这是目前 Markdown 数学输入行为的最核心参考来源。
- 它不只是一个静态 snippet 包，而是一套支持正则触发、自动展开、动态生成、优先级和数学环境限制的输入系统。

观察到的高层分类：

- 分式展开
- 上下标与装饰：`hat`、`bar`、`tilde`、`vec`、`dot`、`ddot`
- 上标辅助规则
- 下标辅助规则，包括自动下标
- 字体辅助：`mathbb`、`mathbf`、`mathcal`、`mathrm`、`operatorname`
- 自动符号：希腊字母、逻辑符号、箭头、运算符、比较符号
- 自动数学环境：行内/行间公式、`equation`、`cases`、`aligned`
- 自适应括号与包裹：`\left...\right...`、集合、范数、上取整、下取整
- 通用数学模板：导数、极限、优化、函数定义
- 矩阵与向量生成
- 更通用的生成器，如表格生成

应当继承的部分：

- 分类方式非常强，值得保留为长期参考。
- Markdown 侧“除了数学环境生成器，其余都只在数学环境触发”的思路是对的。
- 正则规则和自动展开能力对数学输入流畅性非常关键。

不应直接照搬的部分：

- 触发词应当根据你的习惯重新设计。
- 有些规则过于激进，或者数量过多，不适合原样接收。
- 有些动态能力更适合放入一个更干净的 rule schema，而不是继续堆在一个大文件里。

### 2. `math-snippets` 插件

来源：

- `C:\Users\lcy20\.vscode\extensions\thomanq.math-snippets-0.1.2\README.md`
- `C:\Users\lcy20\.vscode\extensions\thomanq.math-snippets-0.1.2\snippets\snippets.json`

观察到的范围：

- 本地粗看约有 `346` 条 snippet。
- 同时作用于 `markdown`、`latex` 和 `tex`。
- 主要是静态展开，不具备 HSnips 那种数学环境智能判断能力。

观察到的高层分类：

- 数学包裹器：行内/行间公式
- 各类括号与成对分隔符
- 字体：`\mathbf`、`\mathbb`、`\mathcal`、`\mathfrak`
- 常用结构：`\frac`、`\sqrt`、`cases`、`align`
- 希腊字母及少量其他字符集
- 集合与逻辑符号
- 装饰：`hat`、`vec`、`overline`、`underbrace` 等
- 罗马体算子与命名函数：`sin`、`log`、`ker`、`arg`、`lim` 等
- 比较关系符号
- 二元运算符与点号类符号
- 大型算子与微积分
- 箭头与映射符号
- 一些通用帮助项，如 `begin`、`text`、`operatorname`

它的价值：

- 这套插件很适合作为“符号库层”的覆盖面参考。
- 它可以帮助定义哪些基础静态规则应该存在，即使最终触发词不一样。

它的局限：

- 本质上仍然是静态目录。
- 它没有按你想要的方式区分文本环境和数学环境。
- 它包含大量“去掉反斜杠即可补全”的 LaTeX 命令别名，这更适合作为覆盖参考，而不是最终触发设计本身。

### 3. `LaTeX Snippets` 插件

来源：

- `C:\Users\lcy20\.vscode\extensions\jeffersonqin.latex-snippets-jeff-1.2.3\README.md`
- `C:\Users\lcy20\.vscode\extensions\jeffersonqin.latex-snippets-jeff-1.2.3\snippets\latex.json`

观察到的范围：

- 本地粗看约有 `35` 条 snippet。
- 重点不是纯数学输入，而是更广义的 LaTeX 写作支持。

观察到的高层分类：

- 完整文档模板
- 公式模板：求和、积分、分式、上标辅助
- 数学环境包裹：行内公式、行间公式
- 文档结构：section、subsection、无编号标题
- 文本格式：italic、bold、bold-italic、缩进
- 定理类环境：theorem、definition、problem、proof
- 列表环境：itemize
- 解题/报告辅助：problem index、solution marker
- 绘图与 pgfplots 模板：2D/3D plot 环境和 plot 命令
- 在文本环境中插入 align 的辅助模板

它的价值：

- 这是目前“文本侧”和“文档侧” LaTeX 辅助的最佳参考来源。
- 它覆盖了数学环境之外依然高频的规则类型，比如 `itemize`、`enumerate`、定理类环境、文档模板、章节命令等。

后续应考虑拆分的部分：

- 绘图和 pgfplots 规则更适合放到可选功能包或可选 rule group 中。
- 完整模板类规则不应直接混入核心数学输入规则中。

### 4. 你当前的 `latex.code-snippets`

来源：

- `C:\Users\lcy20\AppData\Roaming\Code\User\snippets\latex.code-snippets`

观察到的范围：

- 本地粗看约有 `24` 条 snippet。
- 是你自己长期手工补充的一小套个人规则。

观察到的高层分类：

- 章节结构：section、subsection、paragraph
- 括号与包裹：圆括号、中括号、大括号、范数类包裹
- 定理类环境：theorem、definition、example
- Box 环境：`tcolorbox`
- 数学包裹：显示公式
- 微分算子：偏导、导数
- 文本/数学字体：`\mathrm`、`\textbf`、`\boldsymbol`
- 间距辅助：`\quad`、`\qquad`
- 矩阵环境：`bmatrix`

它的价值：

- 这是最直接反映你个人写作习惯的来源。
- 即使后面会调整触发词和上下文，这些规则依然应该被视为高优先级迁移对象。

## 推荐规则分类体系

未来的 rule 树建议优先按“行为类型”分类，再按“主题内容”分类。下面是一套较稳的基线结构。

### A. Markdown 文本侧数学包裹器

只在 Markdown 非数学环境下可用。

- 行内数学包裹
- 行间数学包裹
- 括号型数学包裹
- 可能还包括对选中文本进行包裹转换

建议目录：

- `rules/markdown/wrappers`

### B. 共享数学核心规则

在 Markdown 和 LaTeX 中都属于数学环境内规则。

- 分式
- 根式
- 上标
- 下标
- 装饰与重音
- 字体
- 分隔符与自适应闭合

建议目录：

- `rules/math/core`

### C. 符号库

在 Markdown 和 LaTeX 中都属于数学环境内规则。

- 希腊字母
- 命名算子
- 二元运算符
- 比较关系
- 集合与逻辑符号
- 箭头与映射
- 大型算子

建议目录：

- `rules/math/symbols`

### D. 微积分、概率与分析模板

在 Markdown 和 LaTeX 中都属于数学环境内规则。

- 导数与偏导
- 积分与微分记号
- 极限
- 求和与乘积
- 概率/统计算子
- 常见分析模板

建议目录：

- `rules/math/analysis`

### E. 线性代数与矩阵规则

在 Markdown 和 LaTeX 中都属于数学环境内规则。

- 向量包裹
- 矩阵环境
- 动态矩阵生成
- 行列式与分块矩阵辅助
- 线代命名算子

建议目录：

- `rules/math/linear-algebra`

### F. 结构化数学模板

在 Markdown 和 LaTeX 中都属于数学环境内规则。

- `cases`
- `aligned` / 对齐块
- 优化问题模板
- 函数定义模板
- 分段函数结构
- 标签与公式编号辅助

建议目录：

- `rules/math/structured`

### G. LaTeX 文本/文档辅助

LaTeX 专属，属于文本环境或任意环境规则。

- 章节命令
- 段落命令
- 通用 `begin/end`
- 文本格式
- 列表环境：`itemize`、`enumerate`、`description`
- Box 与定理类环境
- 模板/页眉类辅助

建议目录：

- `rules/latex/document`
- `rules/latex/environments`

### H. LaTeX 学术写作环境

LaTeX 专属，属于文本环境或任意环境规则。

- Theorem
- Definition
- Lemma
- Proposition
- Corollary
- Example
- Proof
- Remark
- Solution / Problem 辅助

建议目录：

- `rules/latex/theorem-like`

### I. 可选绘图 / TikZ / pgfplots 功能包

LaTeX 专属，可作为可选模块。

- Plot 环境
- Plot 图形命令
- 几何图形绘制辅助
- 回归或数据绘图辅助

建议目录：

- `rules/latex/plotting`

这一类和日常公式输入不是同一工作流，建议后续默认关闭，或者独立成单独 rule group。

## 推荐的第一阶段实现优先级

第一阶段应优先覆盖最高频的输入行为。

### Phase 1

- Markdown 数学包裹器
- 分式、根式、上标、下标
- 自适应括号
- 常用字体
- 希腊字母
- 核心算子与箭头
- 导数 / 积分 / 极限模板
- `cases`、`aligned`、基础矩阵
- LaTeX 文本侧环境：`itemize`、`enumerate`、`section`、`theorem`、`definition`、`proof`

### Phase 2

- 更丰富的正则和后缀规则
- 概率 / 优化模板
- 动态矩阵生成
- 更多线代算子
- 更好的选中文本包裹支持

### Phase 3

- 绘图规则包
- 文档模板
- 长尾符号包
- 用户级开关 / profile / preset

## 实际设计建议

- 明确区分 Markdown 和 LaTeX 的触发策略，不要试图完全统一。
- 尽可能共享 math-core 规则。
- 高频规则和长尾符号库要分开。
- 文档写作辅助和公式输入辅助要分开。
- 绘图这类重功能应与核心输入行为分开。
- 多个小 rule 文件优于一个庞大的总文件。

## 推荐顶层目录结构

```text
rules/
  markdown/
    wrappers/
  math/
    core/
    symbols/
    analysis/
    linear-algebra/
    structured/
  latex/
    document/
    environments/
    theorem-like/
    plotting/
```

这套结构既保留了 OrangeX4 分类方式的优点，也更适合一个需要同时服务 Markdown 与 LaTeX、并且具有不同上下文规则的个人插件。
