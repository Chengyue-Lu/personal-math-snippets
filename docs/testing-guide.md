# 使用说明与规则总表

这份文档同时承担两件事：

- 说明当前插件应该怎样测试和使用
- 按分类列出当前全部规则，并标记待实现项

## 使用方式

### 触发形态

| 触发形态 | 说明 | 例子 |
| --- | --- | --- |
| 自动展开 | 输入完整 trigger 后立即替换 | `RR`、`@a`、`->`、`>=`、`sim`、`...`、`sinh`、`x/`、`xhat`、`TR` |
| 候选栏展开 | 输入完整 trigger 后进入候选栏，确认后展开 | `im`、`fr`、`ali`、`bmat`、`bmat2`、`sq3`、`int`、`alpha`、`sin`、`cos`、`lim`、`mathbb`、`section`、`item` |

### 上下文规则

| 文件类型 | 文本环境 | 数学环境 |
| --- | --- | --- |
| Markdown | 只允许数学包裹器规则 | 允许数学规则 |
| LaTeX | 允许文档结构、环境、文本格式规则，以及数学包裹器规则 | 允许数学规则 |

### 建议测试方式

| 测试场景 | 输入 | 预期 |
| --- | --- | --- |
| Markdown 普通文本 | `im` | 候选栏出现，展开为 `$...$` |
| Markdown 数学环境 | `fr` | 候选栏出现，展开为 `\frac{...}{...}` |
| Markdown 数学环境 | `@a` | 立即变成 `\alpha` |
| Markdown 数学环境 | `alpha` | 候选栏出现，展开为 `\alpha` |
| Markdown 数学环境 | `xhat` | 立即变成 `\hat{x}` |
| Markdown 数学环境 | `xdot` | 立即变成 `\dot{x}` |
| Markdown 数学环境 | `xddot` | 立即变成 `\ddot{x}` |
| Markdown 数学环境 | `xtilde` | 立即变成 `\tilde{x}` |
| Markdown 数学环境 | `dot` | 候选栏出现，展开为 `\dot{...}` |
| Markdown 数学环境 | `x1` | 立即变成 `x_{1}` |
| Markdown 数学环境 | `\alpha2` | 立即变成 `\alpha_{2}` |
| Markdown 数学环境 | `bmat4` | 候选栏出现，展开为 `4x4 bmatrix` |
| Markdown 数学环境 | `bmat2x3` | 候选栏出现，展开为 `2x3 bmatrix` |
| Markdown 数学环境 | `sq3` | 候选栏出现，展开为 `\sqrt[3]{...}` |
| Markdown 数学环境 | `int` | 候选栏出现，展开为带上下限积分模板 |
| Markdown 数学环境 | `nint` | 候选栏出现，展开为不定积分模板 |
| Markdown 数学环境 | `iint` | 候选栏出现，展开为二重积分模板 |
| Markdown 数学环境 | `iiint` | 候选栏出现，展开为三重积分模板 |
| Markdown 数学环境 | `oint` | 候选栏出现，展开为圈积分模板 |
| Markdown 数学环境 | `sum` | 候选栏出现，展开为求和模板 |
| Markdown 数学环境 | `prod` | 候选栏出现，展开为连乘模板 |
| Markdown 数学环境 | `>=` | 立即变成 `\geqslant` |
| Markdown 数学环境 | `<=` | 立即变成 `\leqslant` |
| Markdown 数学环境 | `sim` | 立即变成 `\sim` |
| Markdown 数学环境 | `approx` | 立即变成 `\approx` |
| Markdown 数学环境 | `...` | 立即变成 `\cdots` |
| Markdown 数学环境 | `sin` | 候选栏出现，展开为 `\sin` |
| Markdown 数学环境 | `sinh` | 立即变成 `\sinh` |
| Markdown 数学环境 | `mathbb` | 候选栏出现，展开为 `\mathbb` |
| Markdown 数学环境 | `rightarrow` | 候选栏出现，展开为 `\rightarrow` |
| Markdown 数学环境 | `nabla` | 立即变成 `\nabla` |
| Markdown 数学环境 | `otimes` | 立即变成 `\otimes` |
| Markdown 数学环境 | `oplus` | 立即变成 `\oplus` |
| Markdown 数学环境 | `perp` | 立即变成 `\perp` |
| Markdown 数学环境 | `iff` | 立即变成 `\Longleftrightarrow` |
| LaTeX 普通文本 | `item` | 候选栏出现，展开为 `itemize` 环境 |
| LaTeX 普通文本 | `sec` | 候选栏出现，展开为 `\section{...}` |
| LaTeX 普通文本 | `section` | 候选栏出现，展开为 `\section` |
| LaTeX 数学环境 | `pd` | 候选栏出现，展开为偏导模板 |

## 已实现规则

状态说明：

- `自动`：输入完整 trigger 后立即展开
- `候选`：输入完整 trigger 后进入候选栏

### A. Markdown 数学包裹器

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 行内公式 | `im` | `$...$` | Markdown/LaTeX 文本环境 | 候选 |
| 行间公式 | `dm` | `$$...$$` | Markdown/LaTeX 文本环境 | 候选 |
| 行内公式括号式 | `mk` | `\(...\)` | Markdown/LaTeX 文本环境 | 候选 |
| 行间公式括号式 | `dmk` | `\[...\]` | Markdown/LaTeX 文本环境 | 候选 |

### B. 数学核心

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 分式模板 | `fr` | `\frac{...}{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 自动分式 | `expr/` | `\frac{expr}{...}` | Markdown/LaTeX 数学环境 | 自动 |
| 通用上标 | `pow` | `^{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 转置 | `TR` | `^{\top}` | Markdown/LaTeX 数学环境 | 自动 |
| 通用下标 | `sb` | `_{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 严格自动数字下标 | `x1` 到 `x99` | `x_{n}` | Markdown/LaTeX 数学环境 | 自动 |
| 严格自动希腊字母数字下标 | `\alpha1`、`\beta2` 这类 | `\alpha_{n}` | Markdown/LaTeX 数学环境 | 自动 |
| 平方根 | `sq` | `\sqrt{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 动态 n 次根 | `sq2` 到 `sq9` | `\sqrt[n]{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 绝对值 | `abs` | `\left\| ... \right\|` | Markdown/LaTeX 数学环境 | 候选 |
| 范数 | `norm` | `\|\| ... \|\|` | Markdown/LaTeX 数学环境 | 候选 |

### C. 导数与偏导

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 一阶导数 | `diff` | `\frac{\mathrm{d} y}{\mathrm{d} x}` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 二阶导数 | `2diff` | `\frac{\mathrm{d}^2 y}{\mathrm{d} x^2}` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 三阶导数 | `3diff` | `\frac{\mathrm{d}^3 y}{\mathrm{d} x^3}` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 一阶偏导 | `pd` | `\frac{\partial f}{\partial x}` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 定积分 | `int` | `\int_{...}^{...} f(x)\,\mathrm{d}x` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 不定积分 | `nint` | `\int f(x)\,\mathrm{d}x` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 二重积分 | `iint`, `niint` | `\iint ... \,\mathrm{d}A` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 三重积分 | `iiint`, `niiint` | `\iiint ... \,\mathrm{d}V` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 圈积分 | `oint` | `\oint ... \,\mathrm{d}z` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 求和 | `sum` | `\sum_{k=0}^{\infty} a_k` 模板 | Markdown/LaTeX 数学环境 | 候选 |
| 连乘 | `prod` | `\prod_{k=1}^{n} a_k` 模板 | Markdown/LaTeX 数学环境 | 候选 |

### D. 结构化数学模板

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 对齐环境 | `ali` | `aligned` 环境 | Markdown/LaTeX 数学环境 | 候选 |
| 分段函数 | `case` | `cases` 环境 | Markdown/LaTeX 数学环境 | 候选 |

### E. 矩阵与向量

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 基础方括号矩阵 | `bmat` | `bmatrix` 环境 | Markdown/LaTeX 数学环境 | 候选 |
| 动态方阵 | `bmat2` 到 `bmat9` | `n x n bmatrix` | Markdown/LaTeX 数学环境 | 候选 |
| 动态圆括号方阵 | `pmat2` 到 `pmat9` | `n x n pmatrix` | Markdown/LaTeX 数学环境 | 候选 |
| 动态行列式方阵 | `vmat2` 到 `vmat9` | `n x n vmatrix` | Markdown/LaTeX 数学环境 | 候选 |
| 动态矩形方括号矩阵 | `bmat2x3` 这类 | `m x n bmatrix` | Markdown/LaTeX 数学环境 | 候选 |
| 动态矩形圆括号矩阵 | `pmat2x3` 这类 | `m x n pmatrix` | Markdown/LaTeX 数学环境 | 候选 |
| 动态矩形行列式矩阵 | `vmat2x3` 这类 | `m x n vmatrix` | Markdown/LaTeX 数学环境 | 候选 |
| 动态列向量 | `vec2` 到 `vec9` | 列向量模板 | Markdown/LaTeX 数学环境 | 候选 |
| 动态行向量 | `vecr2` 到 `vecr9` | 行向量模板 | Markdown/LaTeX 数学环境 | 候选 |

### F. 数学字体

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 黑板粗体 | `bb` | `\mathbb{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 粗体 | `bf` | `\mathbf{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 花体 | `cal` | `\mathcal{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 哥特体 | `frak` | `\mathfrak{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 罗马体 | `mrm` | `\mathrm{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 无衬线体 | `sf` | `\mathsf{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 打字机体 | `tt` | `\mathtt{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 粗符号 | `bm` | `\boldsymbol{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 运算符名 | `opn` | `\operatorname{...}` | Markdown/LaTeX 数学环境 | 候选 |

### G. 常用黑板粗体常量

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 实数域 | `RR` | `\mathbb{R}` | Markdown/LaTeX 数学环境 | 自动 |

### H. 希腊字母直接触发

| 分类 | Trigger 集合 | 展开结果集合 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 小写希腊字母 1 | `alpha`, `beta`, `gamma`, `delta`, `epsilon`, `varepsilon`, `zeta`, `eta` | `\alpha`, `\beta`, `\gamma`, `\delta`, `\epsilon`, `\varepsilon`, `\zeta`, `\eta` | Markdown/LaTeX 数学环境 | 候选 |
| 小写希腊字母 2 | `theta`, `vartheta`, `iota`, `kappa`, `lambda`, `mu`, `nu`, `xi` | `\theta`, `\vartheta`, `\iota`, `\kappa`, `\lambda`, `\mu`, `\nu`, `\xi` | Markdown/LaTeX 数学环境 | 候选 |
| 小写希腊字母 3 | `pi`, `rho`, `sigma`, `tau`, `upsilon`, `phi`, `varphi`, `chi`, `psi`, `omega` | `\pi`, `\rho`, `\sigma`, `\tau`, `\upsilon`, `\phi`, `\varphi`, `\chi`, `\psi`, `\omega` | Markdown/LaTeX 数学环境 | 候选 |
| 大写希腊字母 | `Gamma`, `Delta`, `Theta`, `Lambda`, `Xi`, `Pi`, `Sigma`, `Upsilon`, `Phi`, `Psi`, `Omega` | `\Gamma`, `\Delta`, `\Theta`, `\Lambda`, `\Xi`, `\Pi`, `\Sigma`, `\Upsilon`, `\Phi`, `\Psi`, `\Omega` | Markdown/LaTeX 数学环境 | 候选 |

### I. `@` 希腊字母别名

| 分类 | Trigger 集合 | 展开结果集合 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 小写别名 1 | `@a`, `@b`, `@g`, `@d`, `@e`, `@ve`, `@z`, `@h` | `\alpha`, `\beta`, `\gamma`, `\delta`, `\epsilon`, `\varepsilon`, `\zeta`, `\eta` | Markdown/LaTeX 数学环境 | 自动 |
| 小写别名 2 | `@q`, `@vq`, `@i`, `@k`, `@l`, `@m`, `@n`, `@x` | `\theta`, `\vartheta`, `\iota`, `\kappa`, `\lambda`, `\mu`, `\nu`, `\xi` | Markdown/LaTeX 数学环境 | 自动 |
| 小写别名 3 | `@p`, `@r`, `@s`, `@t`, `@u`, `@f`, `@vf`, `@c`, `@y`, `@o` | `\pi`, `\rho`, `\sigma`, `\tau`, `\upsilon`, `\phi`, `\varphi`, `\chi`, `\psi`, `\omega` | Markdown/LaTeX 数学环境 | 自动 |
| 大写别名 | `@G`, `@D`, `@Q`, `@L`, `@X`, `@P`, `@S`, `@U`, `@F`, `@Y`, `@O` | `\Gamma`, `\Delta`, `\Theta`, `\Lambda`, `\Xi`, `\Pi`, `\Sigma`, `\Upsilon`, `\Phi`, `\Psi`, `\Omega` | Markdown/LaTeX 数学环境 | 自动 |

### J. 装饰符

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 后缀帽子 | `xhat` | `\hat{x}` | Markdown/LaTeX 数学环境 | 自动 |
| 后缀横线 | `xbar` | `\bar{x}` | Markdown/LaTeX 数学环境 | 自动 |
| 后缀波浪 | `xtilde` | `\tilde{x}` | Markdown/LaTeX 数学环境 | 自动 |
| 后缀一点 | `xdot` | `\dot{x}` | Markdown/LaTeX 数学环境 | 自动 |
| 后缀两点 | `xddot` | `\ddot{x}` | Markdown/LaTeX 数学环境 | 自动 |
| 装饰模板 | `hat`, `bar`, `tilde`, `dot`, `ddot` | 对应 `\hat{...}`、`\bar{...}`、`\tilde{...}`、`\dot{...}`、`\ddot{...}` | Markdown/LaTeX 数学环境 | 候选 |
| 向量装饰 | `vec` | `\vec{...}` | Markdown/LaTeX 数学环境 | 候选 |

### K. 运算符、箭头与逻辑

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 右箭头 | `->` | `\to` | Markdown/LaTeX 数学环境 | 自动 |
| 蕴含 | `=>` | `\implies` | Markdown/LaTeX 数学环境 | 自动 |
| 映射到 | `!>` | `\mapsto` | Markdown/LaTeX 数学环境 | 自动 |
| 任意 | `AA` | `\forall` | Markdown/LaTeX 数学环境 | 自动 |
| 存在 | `EE` | `\exists` | Markdown/LaTeX 数学环境 | 自动 |
| 属于 | `inn` | `\in` | Markdown/LaTeX 数学环境 | 自动 |
| 子集等于 | `sse` | `\subseteq` | Markdown/LaTeX 数学环境 | 自动 |

### L. 比较符号与点号

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 大于等于 | `>=` | `\geqslant` | Markdown/LaTeX 数学环境 | 自动 |
| 小于等于 | `<=` | `\leqslant` | Markdown/LaTeX 数学环境 | 自动 |
| 不等于 | `!=` | `\neq` | Markdown/LaTeX 数学环境 | 自动 |
| 相似 | `sim` | `\sim` | Markdown/LaTeX 数学环境 | 自动 |
| 约等于 | `approx` | `\approx` | Markdown/LaTeX 数学环境 | 自动 |
| 垂直 | `bot` | `\bot` | Markdown/LaTeX 数学环境 | 自动 |
| 乘点 | `cdot` | `\cdot` | Markdown/LaTeX 数学环境 | 自动 |
| 中点省略号 | `cdots` | `\cdots` | Markdown/LaTeX 数学环境 | 自动 |
| 低位省略号 | `ldots` | `\ldots` | Markdown/LaTeX 数学环境 | 自动 |
| 竖向省略号 | `vdots` | `\vdots` | Markdown/LaTeX 数学环境 | 自动 |
| 对角省略号 | `ddots` | `\ddots` | Markdown/LaTeX 数学环境 | 自动 |
| 三个点快捷 | `...` | `\cdots` | Markdown/LaTeX 数学环境 | 自动 |

### M. 常用算子名

| 分类 | Trigger 集合 | 展开结果集合 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 反三角函数 | `arccos`, `arcsin`, `arctan` | `\arccos`, `\arcsin`, `\arctan` | Markdown/LaTeX 数学环境 | 自动 |
| 三角函数 1 | `sin`, `cos`, `tan`, `cot` | `\sin`, `\cos`, `\tan`, `\cot` | Markdown/LaTeX 数学环境 | 候选 |
| 三角函数 2 | `sec`, `csc` | `\sec`, `\csc` | Markdown/LaTeX 数学环境 | 自动 |
| 双曲函数 | `sinh`, `cosh`, `tanh`, `coth` | `\sinh`, `\cosh`, `\tanh`, `\coth` | Markdown/LaTeX 数学环境 | 自动 |
| 对数与指数 | `exp`, `ln`, `lg`, `log` | `\exp`, `\ln`, `\lg`, `\log` | Markdown/LaTeX 数学环境 | 自动 |
| 极值与极限 | `lim`, `liminf`, `limsup`, `min`, `max`, `inf` | `\lim`, `\liminf`, `\limsup`, `\min`, `\max`, `\inf` | Markdown/LaTeX 数学环境 | `lim` 为候选，其余自动 |
| 线代与集合相关算子 | `det`, `dim`, `deg`, `ker` | `\det`, `\dim`, `\deg`, `\ker` | Markdown/LaTeX 数学环境 | 自动 |

### N. 由笔记补充的常用符号

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 梯度/算子符号 | `nabla` | `\nabla` | Markdown/LaTeX 数学环境 | 自动 |
| 张量积 | `otimes` | `\otimes` | Markdown/LaTeX 数学环境 | 自动 |
| 直和 | `oplus` | `\oplus` | Markdown/LaTeX 数学环境 | 自动 |
| 正交 | `perp` | `\perp` | Markdown/LaTeX 数学环境 | 自动 |
| 双向蕴含 | `iff` | `\Longleftrightarrow` | Markdown/LaTeX 数学环境 | 自动 |

### O. LaTeX 文档结构

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| Section | `sec` | `\section{...}` | LaTeX 文本环境 | 候选 |
| Subsection | `subsec` | `\subsection{...}` | LaTeX 文本环境 | 候选 |
| Paragraph | `para` | `\paragraph{...}` | LaTeX 文本环境 | 候选 |

### P. LaTeX 文本格式

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 粗体文本 | `tbf` | `\textbf{...}` | LaTeX 文本环境 | 候选 |
| 罗马体数学文本 | `rm` | `\mathrm{...}` | LaTeX 文本环境 | 候选 |
| 粗符号 | `bos` | `\boldsymbol{...}` | LaTeX 文本环境 | 候选 |
| 四分空格 | `quad` | `\quad` | LaTeX 文本环境 | 候选 |
| 双四分空格 | `qquad` | `\qquad` | LaTeX 文本环境 | 候选 |

### Q. LaTeX 环境

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| Itemize | `item` | `itemize` 环境 | LaTeX 文本环境 | 候选 |
| Enumerate | `enum` | `enumerate` 环境 | LaTeX 文本环境 | 候选 |
| 通用 begin/end | `beg` | `\begin{...}\end{...}` | LaTeX 文本环境 | 候选 |
| Tcolorbox | `tcbox` | `tcolorbox` 环境 | LaTeX 文本环境 | 候选 |

### R. LaTeX 定理类环境

| 分类 | Trigger | 展开结果 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| Theorem | `thm` | `theorem` 环境 | LaTeX 文本环境 | 候选 |
| Definition | `def` | `definition` 环境 | LaTeX 文本环境 | 候选 |
| Example | `exa` | `example` 环境 | LaTeX 文本环境 | 候选 |
| Lemma | `lem` | `lemma` 环境 | LaTeX 文本环境 | 候选 |
| Corollary | `cor` | `corollary` 环境 | LaTeX 文本环境 | 候选 |
| Proof | `proof` | `proof` 环境 | LaTeX 文本环境 | 候选 |

### S. 低优先级数学直转命令：字体与排版

| 分类 | Trigger 集合 | 展开结果集合 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 数学字体命令 | `mathbb`, `mathbf`, `mathcal`, `mathfrak`, `mathrm`, `mathsf`, `boldsymbol`, `operatorname` | 对应 `\mathbb`, `\mathbf`, `\mathcal`, `\mathfrak`, `\mathrm`, `\mathsf`, `\boldsymbol`, `\operatorname` | Markdown/LaTeX 数学环境 | 候选，低优先级 |
| 文本与盒子命令 | `text`, `textbf`, `textrm`, `boxed`, `binom` | 对应 `\text`, `\textbf`, `\textrm`, `\boxed`, `\binom` | Markdown/LaTeX 数学环境 | 候选，低优先级 |
| 括号与布局命令 | `left`, `right`, `middle`, `big`, `bigl`, `bigr`, `langle`, `rangle`, `overline`, `substack` | 对应 `\left`, `\right`, `\middle`, `\big`, `\bigl`, `\bigr`, `\langle`, `\rangle`, `\overline`, `\substack` | Markdown/LaTeX 数学环境 | 候选，低优先级 |

### T. 低优先级数学直转命令：关系与集合

| 分类 | Trigger 集合 | 展开结果集合 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 量词与集合 | `forall`, `exists`, `in`, `notin`, `subseteq`, `cap`, `cup`, `bigcap`, `bigcup` | 对应 `\forall`, `\exists`, `\in`, `\notin`, `\subseteq`, `\cap`, `\cup`, `\bigcap`, `\bigcup` | Markdown/LaTeX 数学环境 | 候选，低优先级 |
| 关系符号 | `cong`, `ne`, `ge`, `le`, `geq`, `leq`, `ll`, `nleq` | 对应 `\cong`, `\ne`, `\ge`, `\le`, `\geq`, `\leq`, `\ll`, `\nleq` | Markdown/LaTeX 数学环境 | 候选，低优先级 |
| 箭头与无穷 | `rightarrow`, `Rightarrow`, `Leftrightarrow`, `Longleftrightarrow`, `xrightarrow`, `downarrow`, `mapsto`, `to`, `infty` | 对应 `\rightarrow`, `\Rightarrow`, `\Leftrightarrow`, `\Longleftrightarrow`, `\xrightarrow`, `\downarrow`, `\mapsto`, `\to`, `\infty` | Markdown/LaTeX 数学环境 | 候选，低优先级 |
| 微分与乘法 | `partial`, `top`, `times` | 对应 `\partial`, `\top`, `\times` | Markdown/LaTeX 数学环境 | 候选，低优先级 |

### U. 低优先级数学直转命令：其他

| 分类 | Trigger 集合 | 展开结果集合 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 其他常用命令 | `dagger`, `circ`, `dots` | 对应 `\dagger`, `\circ`, `\dots` | Markdown/LaTeX 数学环境 | 候选，低优先级 |

### V. 低优先级 LaTeX 文本直转命令

| 分类 | Trigger 集合 | 展开结果集合 | 生效环境 | 触发 |
| --- | --- | --- | --- | --- |
| 文档结构命令 | `section`, `subsection`, `subsubsection`, `paragraph`, `begin`, `end` | 对应 `\section`, `\subsection`, `\subsubsection`, `\paragraph`, `\begin`, `\end` | LaTeX 文本环境 | 候选，低优先级 |
| 图文与引用命令 | `includegraphics`, `caption`, `label`, `ref`, `centering`, `hline` | 对应 `\includegraphics`, `\caption`, `\label`, `\ref`, `\centering`, `\hline` | LaTeX 文本环境 | 候选，低优先级 |
| 文档元信息命令 | `usepackage`, `documentclass`, `maketitle`, `tableofcontents`, `newpage`, `setcounter`, `author`, `title`, `date`, `institute` | 对应 `\usepackage`, `\documentclass`, `\maketitle`, `\tableofcontents`, `\newpage`, `\setcounter`, `\author`, `\title`, `\date`, `\institute` | LaTeX 文本环境 | 候选，低优先级 |
| 笔记模板相关命令 | `zhtoday`, `tcblower`, `usection`, `vspace` | 对应 `\zhtoday`, `\tcblower`, `\usection`, `\vspace` | LaTeX 文本环境 | 候选，低优先级 |

## 待实现规则

### Markdown 数学环境包装扩展

| 分类 | 计划 Trigger | 预期展开 | 状态 |
| --- | --- | --- | --- |
| `equation` | `eqt` | `equation` 环境 | 待实现 |
| `equation*` | `eqs` | `equation*` 环境 | 待实现 |

### 数学核心补充

| 分类 | 计划 Trigger | 预期展开 | 状态 |
| --- | --- | --- | --- |
| 更宽松自动下标 | 正则类 | 多字符变量、更多形式的自动下标 | 待实现，当前只开放严格白名单版 |
| 自动上标 | 正则类 | 高频 postfix 上标 | 待实现，当前故意未开放 |
| 更丰富装饰 | `overline`, `widehat`, `overrightarrow` 等 | 对应装饰模板 | 待实现 |
| 高阶偏导 | `2pd`, `3pd` 等 | 高阶偏导模板 | 待实现 |

### 符号库扩展

| 分类 | 计划 Trigger | 预期展开 | 状态 |
| --- | --- | --- | --- |
| 更多希腊字母直写 | `delta`, `epsilon`, `omega` 等 | 对应希腊字母 | 待实现 |
| 更丰富比较符号 | `simeq`, `cong`, `equiv`, `propto` | 对应比较关系 | 待实现 |
| 集合与逻辑 | `empty`, `cup`, `cap`, `iff` | 对应集合与逻辑符号 | 待实现 |
| 大型算子补充 | `bigcup`, `bigcap` | 大型算子模板 | 待实现 |

### 结构化数学与线代扩展

| 分类 | 计划 Trigger | 预期展开 | 状态 |
| --- | --- | --- | --- |
| 更多向量风格 | `pvec3`, `vvec3` 等 | 指定括号风格的动态向量 | 待实现 |
| 优化模板 | `bigmin`, `bigmax`, `Argmin`, `Argmax` | 优化问题模板 | 待实现 |
| 函数定义模板 | `deff`, `bigdef` | 函数定义结构 | 待实现 |

### LaTeX 写作扩展

| 分类 | 计划 Trigger | 预期展开 | 状态 |
| --- | --- | --- | --- |
| 定理类扩展 | `lemma`, `prop`, `cor`, `remark` | 更多 theorem-like 环境 | 待实现 |
| 列表扩展 | `desc` | `description` 环境 | 待实现 |
| 文档模板 | `template` | 完整文档骨架 | 待实现 |
| 绘图模板 | `plot...` | TikZ / pgfplots 模板 | 待实现 |

## 当前最值得你继续审阅的点

- `TR -> ^{\top}` 现在已经改成标准写法
- 积分与大型算子现在建议重点试 `int`、`nint`、`iint`、`iiint`、`oint`、`sum`、`prod`
- 比较符号和 dots 现在建议重点试 `>=`、`<=`、`sim`、`approx`、`bot`、`...`、`cdot`
- 常用算子名现在建议重点试 `sin`、`cos`、`tan`、`sinh`、`ln`、`log`、`lim`、`liminf`、`limsup`
- 从 `mathfd of ml.tex` 补出的高频项现在建议重点试 `nabla`、`otimes`、`oplus`、`perp`、`iff`、`lem`、`cor`
- 低优先级直转别名现在建议重点试 `mathbb`、`operatorname`、`rightarrow`、`forall`、`section`
- 装饰符现在建议重点试 `xdot`、`xddot`、`xtilde`、`cdot`、`ddots`，确认 postfix 和普通命令不再冲突
- 动态矩阵现在建议重点试 `bmat2`、`bmat2x3`、`pmat4`
- 动态向量现在建议重点试 `vec3`、`vecr4`
- 动态根式现在建议重点试 `sq3`、`sq4`
- 直写希腊字母现在建议重点试 `alpha`、`delta`、`omega`，确认它们只走候选栏
- 数学字体现在建议重点试 `bb`、`cal`、`frak`、`sf`、`tt`、`bm`
- 装饰符现在建议重点试 `xhat`、`xbar`、`xtilde`、`xdot`、`xddot`、`vec`
