# Personal Math Snippets

Personal Math Snippets 是一个面向 `Markdown` 和 `LaTeX` 的 VS Code 数学输入扩展。

它的目标不是提供一套通用模板库，而是提供更顺手的数学输入体验：

- 识别数学环境与文本环境
- 同时支持自动展开和候选栏展开
- 支持动态矩阵、动态向量、动态根式
- 支持 Markdown 与 LaTeX 共用的大部分数学规则
- 支持按分组关闭内置规则

## 安装

如果你已经拿到了 `.vsix` 安装包：

1. 在 VS Code 中执行 `Extensions: Install from VSIX...`
2. 选择扩展安装包
3. 安装完成后重载 VS Code

## 使用方式

本扩展有两种主要触发方式：

- 自动展开：输入完整 trigger 后立即替换
- 候选栏展开：输入完整 trigger 后，从建议列表中确认展开

常见示例：

- `im`、`dm`：插入行内/行间数学环境
- `fr`：插入 `\frac{...}{...}`
- `@a`：自动展开为 `\alpha`
- `alpha`：在候选栏中展开为 `\alpha`
- `bmat4`：生成 `4x4` 矩阵模板
- `sq3`：生成 `\sqrt[3]{...}`
- `tt`：生成 `\text{...}`
- `sum`、`prod`、`int`、`oint`：常用大算子模板

## 作用域

- 在 `Markdown` 中，数学规则只在数学环境内生效；数学包裹器规则可在普通文本中使用
- 在 `LaTeX` 中，数学规则只在数学环境内生效；文档结构、环境、文本格式规则可在普通文本中使用
- 数学包裹器 `im` / `dm` / `mk` / `dmk` 同时支持 Markdown 和 LaTeX 文本环境

## 命令

命令面板中可用：

- `Personal Math Snippets: Reload Rules`
- `Personal Math Snippets: Open Rule Reference`
- `Personal Math Snippets: Open Rules Folder`

安装完成后，如果想查看完整规则总表与测试说明，直接在命令面板运行 `Personal Math Snippets: Open Rule Reference` 即可。

`Personal Math Snippets: Open Rules Folder` 会打开当前扩展实际使用的内置规则目录，方便查看或修改规则文件。

## 设置

支持通过设置按分组关闭内置规则：

- `personalMathSnippets.disabledRuleGroups`

这个设置接收一个字符串数组，每项都是相对 `rules/` 的路径前缀。

示例：

```json
{
  "personalMathSnippets.disabledRuleGroups": [
    "math/symbols",
    "latex/environments",
    "markdown/wrappers"
  ]
}
```

## 规则说明

完整规则总表与测试说明请查看：

- `docs/testing-guide.md`

## 开发说明

如果你需要扩展规则、修改加载逻辑或参与开发，请查看：

- `docs/development.md`
