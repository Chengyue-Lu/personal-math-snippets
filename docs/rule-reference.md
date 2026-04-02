# Rule Reference

This document lists the built-in rules in file order under `rules/`.

| File | Rule Count |
| --- | ---: |
| `rules/latex/direct-commands/textual.json` | 26 |
| `rules/latex/document/sectioning.json` | 3 |
| `rules/latex/document/text-formatting.json` | 3 |
| `rules/latex/environments/boxes.json` | 1 |
| `rules/latex/environments/lists.json` | 3 |
| `rules/latex/theorem-like/basic.json` | 6 |
| `rules/markdown/wrappers/math.json` | 4 |
| `rules/math/analysis/advanced-operator-names.json` | 10 |
| `rules/math/analysis/derivatives.json` | 4 |
| `rules/math/analysis/integrals.json` | 9 |
| `rules/math/analysis/operator-names.json` | 27 |
| `rules/math/analysis/vector-calculus.json` | 5 |
| `rules/math/core/auto-scripts.json` | 2 |
| `rules/math/core/fractions.json` | 2 |
| `rules/math/core/paired-delimiters.json` | 5 |
| `rules/math/core/powers.json` | 2 |
| `rules/math/core/roots-and-delimiters.json` | 4 |
| `rules/math/core/subscripts.json` | 1 |
| `rules/math/direct-commands/delimiters.json` | 37 |
| `rules/math/direct-commands/layout-and-fonts.json` | 16 |
| `rules/math/direct-commands/letter-like-symbols.json` | 21 |
| `rules/math/direct-commands/misc.json` | 3 |
| `rules/math/direct-commands/mod-arithmetic.json` | 6 |
| `rules/math/direct-commands/relations-and-sets.json` | 94 |
| `rules/math/direct-commands/special-symbols.json` | 24 |
| `rules/math/fonts/basic.json` | 10 |
| `rules/math/linear-algebra/matrices.json` | 5 |
| `rules/math/structured/alignment.json` | 2 |
| `rules/math/symbols/advanced-decorations.json` | 7 |
| `rules/math/symbols/comparisons.json` | 6 |
| `rules/math/symbols/decorations.json` | 11 |
| `rules/math/symbols/dots.json` | 6 |
| `rules/math/symbols/greek-at-aliases.json` | 37 |
| `rules/math/symbols/greek-plus-aliases.json` | 37 |
| `rules/math/symbols/greek.json` | 37 |
| `rules/math/symbols/note-derived.json` | 5 |
| `rules/math/symbols/number-sets.json` | 8 |
| `rules/math/symbols/operators-and-arrows.json` | 15 |

## `rules/latex/direct-commands/textual.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `latex-cmd-section` | `section` | `\section{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-subsection` | `subsection` | `\subsection{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-subsubsection` | `subsubsection` | `\subsubsection{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-paragraph` | `paragraph` | `\paragraph{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-begin` | `begin` | `\begin{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-end` | `end` | `\end{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-includegraphics` | `includegraphics` | `\includegraphics{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-caption` | `caption` | `\caption{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-label` | `label` | `\label{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-ref` | `ref` | `\ref{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-usepackage` | `usepackage` | `\usepackage{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-documentclass` | `documentclass` | `\documentclass{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-maketitle` | `maketitle` | `\maketitle` | text | completion | 35 | latex |
| `latex-cmd-tableofcontents` | `tableofcontents` | `\tableofcontents` | text | completion | 35 | latex |
| `latex-cmd-newpage` | `newpage` | `\newpage` | text | completion | 35 | latex |
| `latex-cmd-centering` | `centering` | `\centering` | text | completion | 35 | latex |
| `latex-cmd-vspace` | `vspace` | `\vspace{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-hline` | `hline` | `\hline` | text | completion | 35 | latex |
| `latex-cmd-setcounter` | `setcounter` | `\setcounter{$1}{$2}$0` | text | completion | 35 | latex |
| `latex-cmd-author` | `author` | `\author{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-title` | `title` | `\title{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-date` | `date` | `\date{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-institute` | `institute` | `\institute{$1}$0` | text | completion | 35 | latex |
| `latex-cmd-zhtoday` | `zhtoday` | `\zhtoday` | text | completion | 35 | latex |
| `latex-cmd-tcblower` | `tcblower` | `\tcblower` | text | completion | 35 | latex |
| `latex-cmd-usection` | `usection` | `\usection{$1}$0` | text | completion | 35 | latex |

## `rules/latex/document/sectioning.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `latex-section` | `sec` | `\section{$1}<br>$0` | text | completion | 220 | latex |
| `latex-subsection` | `subsec` | `\subsection{$1}<br>$0` | text | completion | 210 | latex |
| `latex-paragraph` | `para` | `\paragraph{$1} $0` | text | completion | 200 | latex |

## `rules/latex/document/text-formatting.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `latex-textbf` | `tbf` | `\textbf{$1}$0` | any | completion | 180 | markdown, latex |
| `latex-quad` | `quad` | `\quad $0` | any | completion | 150 | markdown, latex |
| `latex-qquad` | `qquad` | `\qquad $0` | any | completion | 150 | markdown, latex |

## `rules/latex/environments/boxes.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `latex-tcolorbox` | `tcbox` | `\begin{tcolorbox}[colback=${1:white}!5!white,colframe=${2:black}!75!black,title=${3:Title}]<br>	$0<br>\end{tcolorbox}` | text | completion | 190 | latex |

## `rules/latex/environments/lists.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `latex-itemize` | `item` | `\begin{itemize}<br>	\item $1<br>\end{itemize}$0` | text | completion | 220 | latex |
| `latex-enumerate` | `enum` | `\begin{enumerate}<br>	\item $1<br>\end{enumerate}$0` | text | completion | 220 | latex |
| `latex-begin-end` | `beg` | `\begin{$1}<br>	$2<br>\end{$1}$0` | text | completion | 180 | latex |

## `rules/latex/theorem-like/basic.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `latex-theorem` | `thm` | `\begin{theorem}[$1]<br>	$2<br>\end{theorem}$0` | text | completion | 210 | latex |
| `latex-definition` | `def` | `\begin{definition}[$1]<br>	$2<br>\end{definition}$0` | text | completion | 210 | latex |
| `latex-example` | `exa` | `\begin{example}[$1]<br>	$2<br>\end{example}$0` | text | completion | 200 | latex |
| `latex-lemma` | `lem` | `\begin{lemma}[$1]<br>	$2<br>\end{lemma}$0` | text | completion | 200 | latex |
| `latex-corollary` | `cor` | `\begin{corollary}[$1]<br>	$2<br>\end{corollary}$0` | text | completion | 200 | latex |
| `latex-proof` | `proof` | `\begin{proof}[$1]<br>	$2<br>\end{proof}$0` | text | completion | 200 | latex |

## `rules/markdown/wrappers/math.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `md-inline-math-dollar` | `im` | `\$ ${1:} \$$0` | text | completion | 300 | markdown, latex |
| `md-display-math-dollar` | `dm` | `\$\$ ${1:} \$\$$0` | text | completion | 300 | markdown, latex |
| `md-inline-math-bracket` | `mk` | `\($1\)$0` | text | completion | 260 | markdown, latex |
| `md-display-math-bracket` | `dmk` | `\[<br>$1<br>\]<br>$0` | text | completion | 260 | markdown, latex |

## `rules/math/analysis/advanced-operator-names.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-op-argmax` | `argmax` | `\arg\max` | math | completion | 155 | all |
| `math-op-argmin` | `argmin` | `\arg\min` | math | completion | 155 | all |
| `math-op-rank` | `rank` | `\operatorname{rank}` | math | completion | 150 | all |
| `math-op-tr` | `tr` | `\operatorname{tr}` | math | completion | 150 | all |
| `math-op-diag` | `diag` | `\operatorname{diag}` | math | completion | 150 | all |
| `math-op-span` | `span` | `\operatorname{span}` | math | completion | 150 | all |
| `math-op-sgn` | `sgn` | `\operatorname{sgn}` | math | completion | 150 | all |
| `math-op-Var` | `Var` | `\operatorname{Var}` | math | completion | 150 | all |
| `math-op-Cov` | `Cov` | `\operatorname{Cov}` | math | completion | 150 | all |
| `math-op-Pr` | `Pr` | `\operatorname{Pr}` | math | completion | 150 | all |

## `rules/math/analysis/derivatives.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-derivative` | `diff` | `\frac{\mathrm{d}${1:y}}{\mathrm{d}${2:x}}$0` | math | completion | 210 | all |
| `math-second-derivative` | `2diff` | `\frac{\mathrm{d}^2${1:y}}{\mathrm{d}${2:x}^2}$0` | math | completion | 210 | all |
| `math-third-derivative` | `3diff` | `\frac{\mathrm{d}^3${1:y}}{\mathrm{d}${2:x}^3}$0` | math | completion | 210 | all |
| `math-partial-derivative` | `pd` | `\frac{\partial ${1:f}}{\partial ${2:x}}$0` | math | completion | 210 | all |

## `rules/math/analysis/integrals.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-integral-definite` | `int` | `\int_{${1:-\infty}}^{${2:\infty}} ${3:f(x)} \, \mathrm{d}${4:x}$0` | math | completion | 205 | all |
| `math-integral-indefinite` | `nint` | `\int ${1:f(x)} \, \mathrm{d}${2:x}$0` | math | completion | 204 | all |
| `math-double-integral` | `iint` | `\iint ${1:f(x,y)} \, \mathrm{d}${2:A}$0` | math | completion | 203 | all |
| `math-triple-integral` | `iiint` | `\iiint ${1:f(x,y,z)} \, \mathrm{d}${2:V}$0` | math | completion | 202 | all |
| `math-double-integral-alias` | `niint` | `\iint ${1:f(x,y)} \, \mathrm{d}${2:A}$0` | math | completion | 201 | all |
| `math-triple-integral-alias` | `niiint` | `\iiint ${1:f(x,y,z)} \, \mathrm{d}${2:V}$0` | math | completion | 200 | all |
| `math-contour-integral` | `oint` | `\oint ${1:f(z)} \, \mathrm{d}${2:z}$0` | math | completion | 199 | all |
| `math-summation` | `sum` | `\sum_{${1:k}=${2:0}}^{${3:\infty}} ${4:a_${1}}$0` | math | completion | 198 | all |
| `math-product` | `prod` | `\prod_{${1:k}=${2:1}}^{${3:n}} ${4:a_${1}}$0` | math | completion | 197 | all |

## `rules/math/analysis/operator-names.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-op-arccos` | `arccos` | `\arccos` | math | auto | 165 | all |
| `math-op-arcsin` | `arcsin` | `\arcsin` | math | auto | 165 | all |
| `math-op-arctan` | `arctan` | `\arctan` | math | auto | 165 | all |
| `math-op-cos` | `cos` | `\cos` | math | completion | 160 | all |
| `math-op-cosh` | `cosh` | `\cosh` | math | auto | 161 | all |
| `math-op-cot` | `cot` | `\cot` | math | completion | 160 | all |
| `math-op-coth` | `coth` | `\coth` | math | auto | 161 | all |
| `math-op-csc` | `csc` | `\csc` | math | auto | 160 | all |
| `math-op-deg` | `deg` | `\deg` | math | auto | 160 | all |
| `math-op-det` | `det` | `\det` | math | auto | 160 | all |
| `math-op-dim` | `dim` | `\dim` | math | auto | 160 | all |
| `math-op-exp` | `exp` | `\exp` | math | auto | 160 | all |
| `math-op-inf` | `inf` | `\inf` | math | auto | 160 | all |
| `math-op-ker` | `ker` | `\ker` | math | auto | 160 | all |
| `math-op-lg` | `lg` | `\lg` | math | auto | 160 | all |
| `math-op-lim` | `lim` | `\lim` | math | completion | 160 | all |
| `math-op-liminf` | `liminf` | `\liminf` | math | auto | 162 | all |
| `math-op-limsup` | `limsup` | `\limsup` | math | auto | 162 | all |
| `math-op-ln` | `ln` | `\ln` | math | auto | 160 | all |
| `math-op-log` | `log` | `\log` | math | auto | 160 | all |
| `math-op-max` | `max` | `\max` | math | auto | 160 | all |
| `math-op-min` | `min` | `\min` | math | auto | 160 | all |
| `math-op-sec` | `sec` | `\sec` | math | auto | 160 | all |
| `math-op-sin` | `sin` | `\sin` | math | completion | 160 | all |
| `math-op-sinh` | `sinh` | `\sinh` | math | auto | 161 | all |
| `math-op-tan` | `tan` | `\tan` | math | completion | 160 | all |
| `math-op-tanh` | `tanh` | `\tanh` | math | auto | 161 | all |

## `rules/math/analysis/vector-calculus.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-grad` | `grad` | `\nabla ${1:f}$0` | math | completion | 152 | all |
| `math-divg` | `divg` | `\nabla \cdot ${1:\mathbf{F}}$0` | math | completion | 152 | all |
| `math-curl` | `curl` | `\nabla \times ${1:\mathbf{F}}$0` | math | completion | 152 | all |
| `math-laplacian` | `lap` | `\Delta ${1:f}$0` | math | completion | 152 | all |
| `math-plain-laplacian` | `plap` | `\nabla^2 ${1:f}$0` | math | completion | 152 | all |

## `rules/math/core/auto-scripts.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-auto-numeric-subscript-latin` | `/(?<![A-Za-z0-9\\])([A-Za-z])(\d{1,2})/` | `{{match:1}}_{{bracedmatch:2}}` | math | auto | 170 | all |
| `math-auto-numeric-subscript-greek` | `/(?<![A-Za-z])(\\(?:alpha\|beta\|gamma\|delta\|epsilon\|varepsilon\|zeta\|eta\|theta\|vartheta\|iota\|kappa\|lambda\|mu\|nu\|xi\|pi\|rho\|sigma\|tau\|upsilon\|phi\|varphi\|chi\|psi\|omega\|Gamma\|Delta\|Theta\|Lambda\|Xi\|Pi\|Sigma\|Upsilon\|Phi\|Psi\|Omega))(\d{1,2})/` | `{{match:1}}_{{bracedmatch:2}}` | math | auto | 171 | all |

## `rules/math/core/fractions.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-frac` | `fr` | `\frac{$1}{$2}$0` | math | completion | 220 | all |
| `math-auto-fraction` | `/((?:\\?[A-Za-z]+\|\d+(?:\.\d+)?)(?:[_^]\{?[\w\d]+\}?)?)//` | `\frac{{bracedmatch:1}}{$1}$0` | math | auto | 250 | all |

## `rules/math/core/paired-delimiters.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-ceil` | `ceil` | `\left\lceil $1 \right\rceil$0` | math | completion | 195 | all |
| `math-floor` | `floor` | `\left\lfloor $1 \right\rfloor$0` | math | completion | 195 | all |
| `math-angle` | `angle` | `\left\langle $1 \right\rangle$0` | math | completion | 195 | all |
| `math-set` | `set` | `\left\{ $1 \right\}$0` | math | completion | 195 | all |
| `math-eval` | `eval` | `\left. $1 \right\|_{${2:0}}$0` | math | completion | 195 | all |

## `rules/math/core/powers.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-superscript-generic` | `pow` | `^{${1:2}}$0` | math | completion | 190 | all |
| `math-transpose` | `TR` | `^{\top}` | math | auto | 260 | all |

## `rules/math/core/roots-and-delimiters.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-sqrt` | `sq` | `\sqrt{$1}$0` | math | completion | 210 | all |
| `math-sqrt-nth` | `/sq([2-9])/` | `\sqrt[{{match:1}}]{$1}$0` | math | completion | 215 | all |
| `math-abs` | `abs` | `\left\| $1 \right\|$0` | math | completion | 200 | all |
| `math-norm` | `norm` | `\lVert $1 \rVert$0` | math | completion | 200 | all |

## `rules/math/core/subscripts.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-subscript-generic` | `sb` | `_{${1:2}}$0` | math | completion | 190 | all |

## `rules/math/direct-commands/delimiters.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cmd-left` | `left` | `\left` | math | completion | 40 | all |
| `math-cmd-right` | `right` | `\right` | math | completion | 40 | all |
| `math-cmd-middle` | `middle` | `\middle` | math | completion | 40 | all |
| `math-cmd-big` | `big` | `\big` | math | completion | 40 | all |
| `math-cmd-Big` | `Big` | `\Big` | math | completion | 40 | all |
| `math-cmd-bigg` | `bigg` | `\bigg` | math | completion | 40 | all |
| `math-cmd-Bigg` | `Bigg` | `\Bigg` | math | completion | 40 | all |
| `math-cmd-bigl` | `bigl` | `\bigl` | math | completion | 40 | all |
| `math-cmd-bigr` | `bigr` | `\bigr` | math | completion | 40 | all |
| `math-cmd-Bigl` | `Bigl` | `\Bigl` | math | completion | 40 | all |
| `math-cmd-Bigr` | `Bigr` | `\Bigr` | math | completion | 40 | all |
| `math-cmd-biggl` | `biggl` | `\biggl` | math | completion | 40 | all |
| `math-cmd-biggr` | `biggr` | `\biggr` | math | completion | 40 | all |
| `math-cmd-Biggl` | `Biggl` | `\Biggl` | math | completion | 40 | all |
| `math-cmd-Biggr` | `Biggr` | `\Biggr` | math | completion | 40 | all |
| `math-cmd-langle` | `langle` | `\langle` | math | completion | 40 | all |
| `math-cmd-rangle` | `rangle` | `\rangle` | math | completion | 40 | all |
| `math-cmd-lbrace` | `lbrace` | `\lbrace` | math | completion | 40 | all |
| `math-cmd-rbrace` | `rbrace` | `\rbrace` | math | completion | 40 | all |
| `math-cmd-lbrack` | `lbrack` | `\lbrack` | math | completion | 40 | all |
| `math-cmd-rbrack` | `rbrack` | `\rbrack` | math | completion | 40 | all |
| `math-cmd-lparen` | `lparen` | `\lparen` | math | completion | 40 | all |
| `math-cmd-rparen` | `rparen` | `\rparen` | math | completion | 40 | all |
| `math-cmd-lceil` | `lceil` | `\lceil` | math | completion | 40 | all |
| `math-cmd-rceil` | `rceil` | `\rceil` | math | completion | 40 | all |
| `math-cmd-lfloor` | `lfloor` | `\lfloor` | math | completion | 40 | all |
| `math-cmd-rfloor` | `rfloor` | `\rfloor` | math | completion | 40 | all |
| `math-cmd-lvert` | `lvert` | `\lvert` | math | completion | 40 | all |
| `math-cmd-rvert` | `rvert` | `\rvert` | math | completion | 40 | all |
| `math-cmd-lVert` | `lVert` | `\lVert` | math | completion | 40 | all |
| `math-cmd-rVert` | `rVert` | `\rVert` | math | completion | 40 | all |
| `math-cmd-vert` | `vert` | `\vert` | math | completion | 40 | all |
| `math-cmd-Vert` | `Vert` | `\Vert` | math | completion | 40 | all |
| `math-cmd-lgroup` | `lgroup` | `\lgroup` | math | completion | 40 | all |
| `math-cmd-rgroup` | `rgroup` | `\rgroup` | math | completion | 40 | all |
| `math-cmd-lmoustache` | `lmoustache` | `\lmoustache` | math | completion | 40 | all |
| `math-cmd-rmoustache` | `rmoustache` | `\rmoustache` | math | completion | 40 | all |

## `rules/math/direct-commands/layout-and-fonts.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cmd-mathbb` | `mathbb` | `\mathbb{$1}$0` | math | completion | 40 | all |
| `math-cmd-mathbf` | `mathbf` | `\mathbf{$1}$0` | math | completion | 40 | all |
| `math-cmd-mathcal` | `mathcal` | `\mathcal{$1}$0` | math | completion | 40 | all |
| `math-cmd-mathfrak` | `mathfrak` | `\mathfrak{$1}$0` | math | completion | 40 | all |
| `math-cmd-mathrm` | `mathrm` | `\mathrm{$1}$0` | math | completion | 40 | all |
| `math-cmd-mathsf` | `mathsf` | `\mathsf{$1}$0` | math | completion | 40 | all |
| `math-cmd-boldsymbol` | `boldsymbol` | `\boldsymbol{$1}$0` | math | completion | 40 | all |
| `math-cmd-operatorname` | `operatorname` | `\operatorname{$1}$0` | math | completion | 40 | all |
| `math-cmd-operatorname-star` | `operatorname*` | `\operatorname*{$1}$0` | math | completion | 40 | all |
| `math-cmd-text` | `text` | `\text{$1}$0` | math | completion | 40 | all |
| `math-cmd-textbf` | `textbf` | `\textbf{$1}$0` | math | completion | 40 | all |
| `math-cmd-textrm` | `textrm` | `\textrm{$1}$0` | math | completion | 40 | all |
| `math-cmd-boxed` | `boxed` | `\boxed{$1}$0` | math | completion | 40 | all |
| `math-cmd-binom` | `binom` | `\binom{$1}{$2}$0` | math | completion | 40 | all |
| `math-cmd-overline` | `overline` | `\overline{$1}$0` | math | completion | 40 | all |
| `math-cmd-substack` | `substack` | `\substack{$1}$0` | math | completion | 40 | all |

## `rules/math/direct-commands/letter-like-symbols.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cmd-aleph` | `aleph` | `\aleph` | math | completion | 40 | all |
| `math-cmd-beth` | `beth` | `\beth` | math | completion | 40 | all |
| `math-cmd-gimel` | `gimel` | `\gimel` | math | completion | 40 | all |
| `math-cmd-daleth` | `daleth` | `\daleth` | math | completion | 40 | all |
| `math-cmd-complement` | `complement` | `\complement` | math | completion | 40 | all |
| `math-cmd-backepsilon` | `backepsilon` | `\backepsilon` | math | completion | 40 | all |
| `math-cmd-eth` | `eth` | `\eth` | math | completion | 40 | all |
| `math-cmd-Finv` | `Finv` | `\Finv` | math | completion | 40 | all |
| `math-cmd-hbar` | `hbar` | `\hbar` | math | completion | 40 | all |
| `math-cmd-Im` | `Im` | `\Im` | math | completion | 40 | all |
| `math-cmd-imath` | `imath` | `\imath` | math | completion | 40 | all |
| `math-cmd-jmath` | `jmath` | `\jmath` | math | completion | 40 | all |
| `math-cmd-Bbbk` | `Bbbk` | `\Bbbk` | math | completion | 40 | all |
| `math-cmd-ell` | `ell` | `\ell` | math | completion | 40 | all |
| `math-cmd-mho` | `mho` | `\mho` | math | completion | 40 | all |
| `math-cmd-wp` | `wp` | `\wp` | math | completion | 40 | all |
| `math-cmd-Re` | `Re` | `\Re` | math | completion | 40 | all |
| `math-cmd-circledS` | `circledS` | `\circledS` | math | completion | 40 | all |
| `math-cmd-weierp` | `weierp` | `\weierp` | math | completion | 40 | all |
| `math-cmd-alefsym` | `alefsym` | `\alefsym` | math | completion | 40 | all |
| `math-cmd-hslash` | `hslash` | `\hslash` | math | completion | 40 | all |

## `rules/math/direct-commands/misc.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cmd-dagger` | `dagger` | `\dagger` | math | completion | 40 | all |
| `math-cmd-circ` | `circ` | `\circ` | math | completion | 40 | all |
| `math-cmd-dots` | `dots` | `\dots` | math | completion | 40 | all |

## `rules/math/direct-commands/mod-arithmetic.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cmd-pmod` | `pmod` | `\pmod{$1}$0` | math | completion | 40 | all |
| `math-cmd-bmod` | `bmod` | `\bmod ${1:b}$0` | math | completion | 40 | all |
| `math-cmd-mid` | `mid` | `\mid` | math | completion | 40 | all |
| `math-cmd-nmid` | `nmid` | `\nmid` | math | completion | 40 | all |
| `math-cmd-shortmid` | `shortmid` | `\shortmid` | math | completion | 40 | all |
| `math-cmd-nshortmid` | `nshortmid` | `\nshortmid` | math | completion | 40 | all |

## `rules/math/direct-commands/relations-and-sets.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cmd-forall` | `forall` | `\forall` | math | completion | 40 | all |
| `math-cmd-exists` | `exists` | `\exists` | math | completion | 40 | all |
| `math-cmd-nexists` | `nexists` | `\nexists` | math | completion | 40 | all |
| `math-cmd-in` | `in` | `\in` | math | completion | 40 | all |
| `math-cmd-ni` | `ni` | `\ni` | math | completion | 40 | all |
| `math-cmd-notin` | `notin` | `\notin` | math | completion | 40 | all |
| `math-cmd-emptyset` | `emptyset` | `\emptyset` | math | completion | 40 | all |
| `math-cmd-varnothing` | `varnothing` | `\varnothing` | math | completion | 40 | all |
| `math-cmd-subset` | `subset` | `\subset` | math | completion | 40 | all |
| `math-cmd-supset` | `supset` | `\supset` | math | completion | 40 | all |
| `math-cmd-subseteq` | `subseteq` | `\subseteq` | math | completion | 40 | all |
| `math-cmd-supseteq` | `supseteq` | `\supseteq` | math | completion | 40 | all |
| `math-cmd-subsetneq` | `subsetneq` | `\subsetneq` | math | completion | 40 | all |
| `math-cmd-supsetneq` | `supsetneq` | `\supsetneq` | math | completion | 40 | all |
| `math-cmd-cap` | `cap` | `\cap` | math | completion | 40 | all |
| `math-cmd-cup` | `cup` | `\cup` | math | completion | 40 | all |
| `math-cmd-bigcap` | `bigcap` | `\bigcap` | math | completion | 40 | all |
| `math-cmd-bigcup` | `bigcup` | `\bigcup` | math | completion | 40 | all |
| `math-cmd-setminus` | `setminus` | `\setminus` | math | completion | 40 | all |
| `math-cmd-smallsetminus` | `smallsetminus` | `\smallsetminus` | math | completion | 40 | all |
| `math-cmd-land` | `land` | `\land` | math | completion | 40 | all |
| `math-cmd-lor` | `lor` | `\lor` | math | completion | 40 | all |
| `math-cmd-wedge` | `wedge` | `\wedge` | math | completion | 40 | all |
| `math-cmd-vee` | `vee` | `\vee` | math | completion | 40 | all |
| `math-cmd-neg` | `neg` | `\neg` | math | completion | 40 | all |
| `math-cmd-lnot` | `lnot` | `\lnot` | math | completion | 40 | all |
| `math-cmd-therefore` | `therefore` | `\therefore` | math | completion | 40 | all |
| `math-cmd-because` | `because` | `\because` | math | completion | 40 | all |
| `math-cmd-vdash` | `vdash` | `\vdash` | math | completion | 40 | all |
| `math-cmd-dashv` | `dashv` | `\dashv` | math | completion | 40 | all |
| `math-cmd-models` | `models` | `\models` | math | completion | 40 | all |
| `math-cmd-cong` | `cong` | `\cong` | math | completion | 40 | all |
| `math-cmd-equiv` | `equiv` | `\equiv` | math | completion | 40 | all |
| `math-cmd-simeq` | `simeq` | `\simeq` | math | completion | 40 | all |
| `math-cmd-approx` | `approx` | `\approx` | math | completion | 40 | all |
| `math-cmd-sim` | `sim` | `\sim` | math | completion | 40 | all |
| `math-cmd-propto` | `propto` | `\propto` | math | completion | 40 | all |
| `math-cmd-asymp` | `asymp` | `\asymp` | math | completion | 40 | all |
| `math-cmd-doteq` | `doteq` | `\doteq` | math | completion | 40 | all |
| `math-cmd-ne` | `ne` | `\ne` | math | completion | 40 | all |
| `math-cmd-ge` | `ge` | `\ge` | math | completion | 40 | all |
| `math-cmd-le` | `le` | `\le` | math | completion | 40 | all |
| `math-cmd-geq` | `geq` | `\geq` | math | completion | 40 | all |
| `math-cmd-leq` | `leq` | `\leq` | math | completion | 40 | all |
| `math-cmd-geqslant` | `geqslant` | `\geqslant` | math | completion | 40 | all |
| `math-cmd-leqslant` | `leqslant` | `\leqslant` | math | completion | 40 | all |
| `math-cmd-gg` | `gg` | `\gg` | math | completion | 40 | all |
| `math-cmd-ll` | `ll` | `\ll` | math | completion | 40 | all |
| `math-cmd-prec` | `prec` | `\prec` | math | completion | 40 | all |
| `math-cmd-succ` | `succ` | `\succ` | math | completion | 40 | all |
| `math-cmd-preceq` | `preceq` | `\preceq` | math | completion | 40 | all |
| `math-cmd-succeq` | `succeq` | `\succeq` | math | completion | 40 | all |
| `math-cmd-parallel` | `parallel` | `\parallel` | math | completion | 40 | all |
| `math-cmd-nparallel` | `nparallel` | `\nparallel` | math | completion | 40 | all |
| `math-cmd-bot` | `bot` | `\bot` | math | completion | 40 | all |
| `math-cmd-top` | `top` | `\top` | math | completion | 40 | all |
| `math-cmd-perp` | `perp` | `\perp` | math | completion | 40 | all |
| `math-cmd-leftarrow` | `leftarrow` | `\leftarrow` | math | completion | 40 | all |
| `math-cmd-rightarrow` | `rightarrow` | `\rightarrow` | math | completion | 40 | all |
| `math-cmd-leftrightarrow` | `leftrightarrow` | `\leftrightarrow` | math | completion | 40 | all |
| `math-cmd-longleftarrow` | `longleftarrow` | `\longleftarrow` | math | completion | 40 | all |
| `math-cmd-longrightarrow` | `longrightarrow` | `\longrightarrow` | math | completion | 40 | all |
| `math-cmd-longleftrightarrow` | `longleftrightarrow` | `\longleftrightarrow` | math | completion | 40 | all |
| `math-cmd-Leftarrow` | `Leftarrow` | `\Leftarrow` | math | completion | 40 | all |
| `math-cmd-Rightarrow` | `Rightarrow` | `\Rightarrow` | math | completion | 40 | all |
| `math-cmd-Leftrightarrow` | `Leftrightarrow` | `\Leftrightarrow` | math | completion | 40 | all |
| `math-cmd-Longleftarrow` | `Longleftarrow` | `\Longleftarrow` | math | completion | 40 | all |
| `math-cmd-Longrightarrow` | `Longrightarrow` | `\Longrightarrow` | math | completion | 40 | all |
| `math-cmd-Longleftrightarrow` | `Longleftrightarrow` | `\Longleftrightarrow` | math | completion | 40 | all |
| `math-cmd-uparrow` | `uparrow` | `\uparrow` | math | completion | 40 | all |
| `math-cmd-downarrow` | `downarrow` | `\downarrow` | math | completion | 40 | all |
| `math-cmd-updownarrow` | `updownarrow` | `\updownarrow` | math | completion | 40 | all |
| `math-cmd-Uparrow` | `Uparrow` | `\Uparrow` | math | completion | 40 | all |
| `math-cmd-Downarrow` | `Downarrow` | `\Downarrow` | math | completion | 40 | all |
| `math-cmd-Updownarrow` | `Updownarrow` | `\Updownarrow` | math | completion | 40 | all |
| `math-cmd-hookleftarrow` | `hookleftarrow` | `\hookleftarrow` | math | completion | 40 | all |
| `math-cmd-hookrightarrow` | `hookrightarrow` | `\hookrightarrow` | math | completion | 40 | all |
| `math-cmd-twoheadleftarrow` | `twoheadleftarrow` | `\twoheadleftarrow` | math | completion | 40 | all |
| `math-cmd-twoheadrightarrow` | `twoheadrightarrow` | `\twoheadrightarrow` | math | completion | 40 | all |
| `math-cmd-leftharpoonup` | `leftharpoonup` | `\leftharpoonup` | math | completion | 40 | all |
| `math-cmd-leftharpoondown` | `leftharpoondown` | `\leftharpoondown` | math | completion | 40 | all |
| `math-cmd-rightharpoonup` | `rightharpoonup` | `\rightharpoonup` | math | completion | 40 | all |
| `math-cmd-rightharpoondown` | `rightharpoondown` | `\rightharpoondown` | math | completion | 40 | all |
| `math-cmd-rightleftharpoons` | `rightleftharpoons` | `\rightleftharpoons` | math | completion | 40 | all |
| `math-cmd-leftrightharpoons` | `leftrightharpoons` | `\leftrightharpoons` | math | completion | 40 | all |
| `math-cmd-mapsto` | `mapsto` | `\mapsto` | math | completion | 40 | all |
| `math-cmd-longmapsto` | `longmapsto` | `\longmapsto` | math | completion | 40 | all |
| `math-cmd-to` | `to` | `\to` | math | completion | 40 | all |
| `math-cmd-gets` | `gets` | `\gets` | math | completion | 40 | all |
| `math-cmd-xleftarrow` | `xleftarrow` | `\xleftarrow{$1}$0` | math | completion | 40 | all |
| `math-cmd-xrightarrow` | `xrightarrow` | `\xrightarrow{$1}$0` | math | completion | 40 | all |
| `math-cmd-infty` | `infty` | `\infty` | math | completion | 40 | all |
| `math-cmd-partial` | `partial` | `\partial` | math | completion | 40 | all |
| `math-cmd-times` | `times` | `\times` | math | completion | 40 | all |

## `rules/math/direct-commands/special-symbols.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cmd-amalg` | `amalg` | `\amalg` | math | completion | 40 | all |
| `math-cmd-ddagger` | `ddagger` | `\ddagger` | math | completion | 40 | all |
| `math-cmd-smile` | `smile` | `\smile` | math | completion | 40 | all |
| `math-cmd-frown` | `frown` | `\frown` | math | completion | 40 | all |
| `math-cmd-wr` | `wr` | `\wr` | math | completion | 40 | all |
| `math-cmd-triangleleft` | `triangleleft` | `\triangleleft` | math | completion | 40 | all |
| `math-cmd-triangleright` | `triangleright` | `\triangleright` | math | completion | 40 | all |
| `math-cmd-diamondsuit` | `diamondsuit` | `\diamondsuit` | math | completion | 40 | all |
| `math-cmd-heartsuit` | `heartsuit` | `\heartsuit` | math | completion | 40 | all |
| `math-cmd-clubsuit` | `clubsuit` | `\clubsuit` | math | completion | 40 | all |
| `math-cmd-spadesuit` | `spadesuit` | `\spadesuit` | math | completion | 40 | all |
| `math-cmd-Game` | `Game` | `\Game` | math | completion | 40 | all |
| `math-cmd-flat` | `flat` | `\flat` | math | completion | 40 | all |
| `math-cmd-natural` | `natural` | `\natural` | math | completion | 40 | all |
| `math-cmd-sharp` | `sharp` | `\sharp` | math | completion | 40 | all |
| `math-cmd-pm` | `pm` | `\pm` | math | completion | 40 | all |
| `math-cmd-mp` | `mp` | `\mp` | math | completion | 40 | all |
| `math-cmd-div` | `div` | `\div` | math | completion | 40 | all |
| `math-cmd-divideontimes` | `divideontimes` | `\divideontimes` | math | completion | 40 | all |
| `math-cmd-backslash` | `backslash` | `\backslash` | math | completion | 40 | all |
| `math-cmd-ast` | `ast` | `\ast` | math | completion | 40 | all |
| `math-cmd-star` | `star` | `\star` | math | completion | 40 | all |
| `math-cmd-bullet` | `bullet` | `\bullet` | math | completion | 40 | all |
| `math-cmd-surd` | `surd` | `\surd` | math | completion | 40 | all |

## `rules/math/fonts/basic.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-font-bb` | `bb` | `\mathbb{$1}$0` | math | completion | 190 | all |
| `math-font-bf` | `bf` | `\mathbf{$1}$0` | math | completion | 190 | all |
| `math-font-cal` | `cal` | `\mathcal{$1}$0` | math | completion | 190 | all |
| `math-font-frak` | `frak` | `\mathfrak{$1}$0` | math | completion | 190 | all |
| `math-font-rm` | `mrm` | `\mathrm{$1}$0` | math | completion | 185 | all |
| `math-font-sf` | `sf` | `\mathsf{$1}$0` | math | completion | 185 | all |
| `math-text-short` | `tt` | `\text{$1}$0` | math | completion | 185 | all |
| `math-font-mtt` | `mtt` | `\mathtt{$1}$0` | math | completion | 184 | all |
| `math-font-bm` | `bm` | `\boldsymbol{$1}$0` | math | completion | 185 | all |
| `math-font-opn` | `opn` | `\operatorname{$1}$0` | math | completion | 185 | all |

## `rules/math/linear-algebra/matrices.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-bmatrix-basic` | `bmat` | `\begin{bmatrix}<br>	$1<br>\end{bmatrix}$0` | math | completion | 160 | all |
| `math-dynamic-matrix` | `/(b\|p\|v)mat([1-9])/` | `dynamic matrix r:g2` | math | completion | 240 | all |
| `math-dynamic-rect-matrix` | `/(b\|p\|v)mat([1-9])x([1-9])/` | `dynamic matrix r:g2 c:g3` | math | completion | 245 | all |
| `math-dynamic-column-vector` | `/vec([1-9])/` | `dynamic column vector size:g1` | math | completion | 235 | all |
| `math-dynamic-row-vector` | `/vecr([1-9])/` | `dynamic row vector size:g1` | math | completion | 235 | all |

## `rules/math/structured/alignment.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-aligned` | `ali` | `\begin{aligned}<br>	$1<br>\end{aligned}$0` | math | completion | 180 | all |
| `math-cases` | `case` | `\begin{cases}<br>	$1 & $2 \\<br>	$3 & $4<br>\end{cases}$0` | math | completion | 170 | all |

## `rules/math/symbols/advanced-decorations.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-widehat` | `what` | `\widehat{$1}$0` | math | completion | 178 | all |
| `math-widetilde` | `wtilde` | `\widetilde{$1}$0` | math | completion | 178 | all |
| `math-underline` | `ul` | `\underline{$1}$0` | math | completion | 178 | all |
| `math-overbrace` | `obr` | `\overbrace{$1}^{${2:}}$0` | math | completion | 178 | all |
| `math-underbrace` | `ubr` | `\underbrace{$1}_{${2:}}$0` | math | completion | 178 | all |
| `math-overset` | `os` | `\overset{${1:}}{${2:}}$0` | math | completion | 178 | all |
| `math-underset` | `us` | `\underset{${1:}}{${2:}}$0` | math | completion | 178 | all |

## `rules/math/symbols/comparisons.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-geqslant` | `>=` | `\geqslant` | math | auto | 225 | all |
| `math-leqslant` | `<=` | `\leqslant` | math | auto | 225 | all |
| `math-neq` | `!=` | `\neq` | math | auto | 220 | all |
| `math-sim` | `sim` | `\sim` | math | auto | 180 | all |
| `math-approx` | `approx` | `\approx` | math | auto | 180 | all |
| `math-bot` | `bot` | `\bot` | math | auto | 180 | all |

## `rules/math/symbols/decorations.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-hat-postfix` | `/((?:\\[A-Za-z]+\|\{[^}]+\}\|[A-Za-z]))hat/` | `\hat{{bracedmatch:1}}` | math | auto | 260 | all |
| `math-bar-postfix` | `/((?:\\[A-Za-z]+\|\{[^}]+\}\|[A-Za-z]))bar/` | `\bar{{bracedmatch:1}}` | math | auto | 260 | all |
| `math-tilde-postfix` | `/((?:\\[A-Za-z]+\|\{[^}]+\}\|[A-Za-z]))tilde/` | `\tilde{{bracedmatch:1}}` | math | auto | 260 | all |
| `math-dot-postfix` | `/(?!(?:cdot\|ddot\|ldot\|vdot)$)((?:\\[A-Za-z]+\|\{[^}]+\}\|[A-Za-z]))dot/` | `\dot{{bracedmatch:1}}` | math | auto | 260 | all |
| `math-ddot-postfix` | `/((?:\\[A-Za-z]+\|\{[^}]+\}\|[A-Za-z]))ddot/` | `\ddot{{bracedmatch:1}}` | math | auto | 270 | all |
| `math-hat` | `hat` | `\hat{$1}$0` | math | completion | 180 | all |
| `math-bar` | `bar` | `\bar{$1}$0` | math | completion | 180 | all |
| `math-tilde` | `tilde` | `\tilde{$1}$0` | math | completion | 180 | all |
| `math-dot` | `dot` | `\dot{$1}$0` | math | completion | 180 | all |
| `math-ddot` | `ddot` | `\ddot{$1}$0` | math | completion | 180 | all |
| `math-vec` | `vec` | `\vec{$1}$0` | math | completion | 180 | all |

## `rules/math/symbols/dots.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-cdot` | `cdot` | `\cdot` | math | auto | 182 | all |
| `math-cdots` | `cdots` | `\cdots` | math | completion | 181 | all |
| `math-ldots` | `ldots` | `\ldots` | math | auto | 181 | all |
| `math-vdots` | `vdots` | `\vdots` | math | auto | 181 | all |
| `math-ddots` | `ddots` | `\ddots` | math | auto | 181 | all |
| `math-three-dots` | `...` | `\cdots` | math | auto | 183 | all |

## `rules/math/symbols/greek-at-aliases.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-at-alpha` | `@a` | `\alpha` | math | auto | 240 | all |
| `math-at-beta` | `@b` | `\beta` | math | auto | 240 | all |
| `math-at-gamma` | `@g` | `\gamma` | math | auto | 240 | all |
| `math-at-delta` | `@d` | `\delta` | math | auto | 240 | all |
| `math-at-epsilon` | `@e` | `\epsilon` | math | auto | 240 | all |
| `math-at-varepsilon` | `@ve` | `\varepsilon` | math | auto | 235 | all |
| `math-at-zeta` | `@z` | `\zeta` | math | auto | 240 | all |
| `math-at-eta` | `@h` | `\eta` | math | auto | 240 | all |
| `math-at-theta` | `@q` | `\theta` | math | auto | 240 | all |
| `math-at-vartheta` | `@vq` | `\vartheta` | math | auto | 235 | all |
| `math-at-iota` | `@i` | `\iota` | math | auto | 240 | all |
| `math-at-kappa` | `@k` | `\kappa` | math | auto | 240 | all |
| `math-at-lambda` | `@l` | `\lambda` | math | auto | 240 | all |
| `math-at-mu` | `@m` | `\mu` | math | auto | 240 | all |
| `math-at-nu` | `@n` | `\nu` | math | auto | 240 | all |
| `math-at-xi` | `@x` | `\xi` | math | auto | 240 | all |
| `math-at-pi` | `@p` | `\pi` | math | auto | 240 | all |
| `math-at-rho` | `@r` | `\rho` | math | auto | 240 | all |
| `math-at-sigma` | `@s` | `\sigma` | math | auto | 240 | all |
| `math-at-tau` | `@t` | `\tau` | math | auto | 240 | all |
| `math-at-upsilon` | `@u` | `\upsilon` | math | auto | 240 | all |
| `math-at-phi` | `@f` | `\phi` | math | auto | 240 | all |
| `math-at-varphi` | `@vf` | `\varphi` | math | auto | 235 | all |
| `math-at-chi` | `@c` | `\chi` | math | auto | 240 | all |
| `math-at-psi` | `@y` | `\psi` | math | auto | 240 | all |
| `math-at-omega` | `@o` | `\omega` | math | auto | 240 | all |
| `math-at-Gamma` | `@G` | `\Gamma` | math | auto | 230 | all |
| `math-at-Delta` | `@D` | `\Delta` | math | auto | 230 | all |
| `math-at-Theta` | `@Q` | `\Theta` | math | auto | 230 | all |
| `math-at-Lambda` | `@L` | `\Lambda` | math | auto | 230 | all |
| `math-at-Xi` | `@X` | `\Xi` | math | auto | 230 | all |
| `math-at-Pi` | `@P` | `\Pi` | math | auto | 230 | all |
| `math-at-Sigma` | `@S` | `\Sigma` | math | auto | 230 | all |
| `math-at-Upsilon` | `@U` | `\Upsilon` | math | auto | 230 | all |
| `math-at-Phi` | `@F` | `\Phi` | math | auto | 230 | all |
| `math-at-Psi` | `@Y` | `\Psi` | math | auto | 230 | all |
| `math-at-Omega` | `@O` | `\Omega` | math | auto | 230 | all |

## `rules/math/symbols/greek-plus-aliases.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-plus-alpha` | `a+` | `\alpha` | math | completion | 30 | all |
| `math-plus-beta` | `b+` | `\beta` | math | completion | 30 | all |
| `math-plus-gamma` | `g+` | `\gamma` | math | completion | 30 | all |
| `math-plus-delta` | `d+` | `\delta` | math | completion | 30 | all |
| `math-plus-epsilon` | `e+` | `\epsilon` | math | completion | 30 | all |
| `math-plus-varepsilon` | `ve+` | `\varepsilon` | math | completion | 30 | all |
| `math-plus-zeta` | `z+` | `\zeta` | math | completion | 30 | all |
| `math-plus-eta` | `h+` | `\eta` | math | completion | 30 | all |
| `math-plus-theta` | `q+` | `\theta` | math | completion | 30 | all |
| `math-plus-vartheta` | `vq+` | `\vartheta` | math | completion | 30 | all |
| `math-plus-iota` | `i+` | `\iota` | math | completion | 30 | all |
| `math-plus-kappa` | `k+` | `\kappa` | math | completion | 30 | all |
| `math-plus-lambda` | `l+` | `\lambda` | math | completion | 30 | all |
| `math-plus-mu` | `m+` | `\mu` | math | completion | 30 | all |
| `math-plus-nu` | `n+` | `\nu` | math | completion | 30 | all |
| `math-plus-xi` | `x+` | `\xi` | math | completion | 30 | all |
| `math-plus-pi` | `p+` | `\pi` | math | completion | 30 | all |
| `math-plus-rho` | `r+` | `\rho` | math | completion | 30 | all |
| `math-plus-sigma` | `s+` | `\sigma` | math | completion | 30 | all |
| `math-plus-tau` | `t+` | `\tau` | math | completion | 30 | all |
| `math-plus-upsilon` | `u+` | `\upsilon` | math | completion | 30 | all |
| `math-plus-phi` | `f+` | `\phi` | math | completion | 30 | all |
| `math-plus-varphi` | `vf+` | `\varphi` | math | completion | 30 | all |
| `math-plus-chi` | `c+` | `\chi` | math | completion | 30 | all |
| `math-plus-psi` | `y+` | `\psi` | math | completion | 30 | all |
| `math-plus-omega` | `o+` | `\omega` | math | completion | 30 | all |
| `math-plus-Gamma` | `G+` | `\Gamma` | math | completion | 25 | all |
| `math-plus-Delta` | `D+` | `\Delta` | math | completion | 25 | all |
| `math-plus-Theta` | `Q+` | `\Theta` | math | completion | 25 | all |
| `math-plus-Lambda` | `L+` | `\Lambda` | math | completion | 25 | all |
| `math-plus-Xi` | `X+` | `\Xi` | math | completion | 25 | all |
| `math-plus-Pi` | `P+` | `\Pi` | math | completion | 25 | all |
| `math-plus-Sigma` | `S+` | `\Sigma` | math | completion | 25 | all |
| `math-plus-Upsilon` | `U+` | `\Upsilon` | math | completion | 25 | all |
| `math-plus-Phi` | `F+` | `\Phi` | math | completion | 25 | all |
| `math-plus-Psi` | `Y+` | `\Psi` | math | completion | 25 | all |
| `math-plus-Omega` | `O+` | `\Omega` | math | completion | 25 | all |

## `rules/math/symbols/greek.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-alpha` | `alpha` | `\alpha` | math | completion | 130 | all |
| `math-beta` | `beta` | `\beta` | math | completion | 130 | all |
| `math-gamma` | `gamma` | `\gamma` | math | completion | 130 | all |
| `math-delta` | `delta` | `\delta` | math | completion | 130 | all |
| `math-epsilon` | `epsilon` | `\epsilon` | math | completion | 130 | all |
| `math-varepsilon` | `varepsilon` | `\varepsilon` | math | completion | 128 | all |
| `math-zeta` | `zeta` | `\zeta` | math | completion | 130 | all |
| `math-eta` | `eta` | `\eta` | math | completion | 130 | all |
| `math-theta` | `theta` | `\theta` | math | completion | 130 | all |
| `math-vartheta` | `vartheta` | `\vartheta` | math | completion | 128 | all |
| `math-iota` | `iota` | `\iota` | math | completion | 130 | all |
| `math-kappa` | `kappa` | `\kappa` | math | completion | 130 | all |
| `math-lambda` | `lambda` | `\lambda` | math | completion | 130 | all |
| `math-mu` | `mu` | `\mu` | math | completion | 130 | all |
| `math-nu` | `nu` | `\nu` | math | completion | 130 | all |
| `math-xi` | `xi` | `\xi` | math | completion | 130 | all |
| `math-pi` | `pi` | `\pi` | math | completion | 130 | all |
| `math-rho` | `rho` | `\rho` | math | completion | 130 | all |
| `math-sigma` | `sigma` | `\sigma` | math | completion | 130 | all |
| `math-tau` | `tau` | `\tau` | math | completion | 130 | all |
| `math-upsilon` | `upsilon` | `\upsilon` | math | completion | 130 | all |
| `math-phi` | `phi` | `\phi` | math | completion | 130 | all |
| `math-varphi` | `varphi` | `\varphi` | math | completion | 128 | all |
| `math-chi` | `chi` | `\chi` | math | completion | 130 | all |
| `math-psi` | `psi` | `\psi` | math | completion | 130 | all |
| `math-omega` | `omega` | `\omega` | math | completion | 130 | all |
| `math-Gamma` | `Gamma` | `\Gamma` | math | completion | 126 | all |
| `math-Delta` | `Delta` | `\Delta` | math | completion | 126 | all |
| `math-Theta` | `Theta` | `\Theta` | math | completion | 126 | all |
| `math-Lambda` | `Lambda` | `\Lambda` | math | completion | 126 | all |
| `math-Xi` | `Xi` | `\Xi` | math | completion | 126 | all |
| `math-Pi` | `Pi` | `\Pi` | math | completion | 126 | all |
| `math-Sigma` | `Sigma` | `\Sigma` | math | completion | 126 | all |
| `math-Upsilon` | `Upsilon` | `\Upsilon` | math | completion | 126 | all |
| `math-Phi` | `Phi` | `\Phi` | math | completion | 126 | all |
| `math-Psi` | `Psi` | `\Psi` | math | completion | 126 | all |
| `math-Omega` | `Omega` | `\Omega` | math | completion | 126 | all |

## `rules/math/symbols/note-derived.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-nabla` | `nabla` | `\nabla` | math | auto | 175 | all |
| `math-otimes` | `otimes` | `\otimes` | math | completion | 175 | all |
| `math-oplus` | `oplus` | `\oplus` | math | completion | 175 | all |
| `math-perp` | `perp` | `\perp` | math | completion | 175 | all |
| `math-iff` | `iff` | `\Longleftrightarrow` | math | completion | 175 | all |

## `rules/math/symbols/number-sets.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-real` | `RR` | `\mathbb{R}` | math | auto | 300 | all |
| `math-natural` | `NN` | `\mathbb{N}` | math | auto | 300 | all |
| `math-integer` | `ZZ` | `\mathbb{Z}` | math | auto | 300 | all |
| `math-rational` | `QQ` | `\mathbb{Q}` | math | auto | 300 | all |
| `math-complex` | `CC` | `\mathbb{C}` | math | auto | 300 | all |
| `math-quaternion` | `HH` | `\mathbb{H}` | math | auto | 300 | all |
| `math-probability` | `PP` | `\mathbb{P}` | math | auto | 300 | all |
| `math-expectation` | `bbE` | `\mathbb{E}` | math | auto | 295 | all |

## `rules/math/symbols/operators-and-arrows.json`

| ID | Trigger | Expansion | Context | Mode | Priority | Languages |
| --- | --- | --- | --- | --- | ---: | --- |
| `math-to` | `->` | `\to` | math | completion | 210 | all |
| `math-implies` | `=>` | `\implies` | math | completion | 210 | all |
| `math-mapsto` | `!>` | `\mapsto` | math | completion | 210 | all |
| `math-forall` | `AA` | `\forall` | math | auto | 200 | all |
| `math-exists` | `EE` | `\exists` | math | auto | 200 | all |
| `math-in` | `inn` | `\in` | math | auto | 190 | all |
| `math-subseteq` | `sse` | `\subseteq` | math | auto | 190 | all |
| `math-long-right-arrow-short` | `lra` | `\longrightarrow` | math | completion | 185 | all |
| `math-long-left-arrow-short` | `lla` | `\longleftarrow` | math | completion | 185 | all |
| `math-long-left-right-arrow-short` | `llra` | `\longleftrightarrow` | math | completion | 185 | all |
| `math-Long-right-arrow-short` | `Lra` | `\Longrightarrow` | math | completion | 185 | all |
| `math-Long-left-arrow-short` | `Lla` | `\Longleftarrow` | math | completion | 185 | all |
| `math-Long-left-right-arrow-short` | `LLra` | `\Longleftrightarrow` | math | completion | 185 | all |
| `math-hook-right-arrow-short` | `hra` | `\hookrightarrow` | math | completion | 180 | all |
| `math-hook-left-arrow-short` | `hla` | `\hookleftarrow` | math | completion | 180 | all |
