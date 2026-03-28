# 开发文档

这份文档面向扩展维护者和规则开发者。

## 项目目标

这个项目的重点不是做成一个通用 snippets 平台，而是做成一套可演进的数学输入引擎：

- 规则写在外部文件中，而不是硬编码在 TypeScript 里
- 规则可以按目录组织、按分组关闭
- Markdown 和 LaTeX 共用尽可能多的数学规则
- 文本规则和数学规则明确分层，减少冲突

## 目录结构

主要目录如下：

- `src`
  扩展入口、上下文识别、规则引擎、规则加载
- `rules`
  内置规则文件
- `docs`
  使用说明、测试总表、开发文档

规则目录当前分层：

- `rules/markdown/wrappers`
- `rules/math/core`
- `rules/math/analysis`
- `rules/math/symbols`
- `rules/math/fonts`
- `rules/math/structured`
- `rules/math/linear-algebra`
- `rules/math/direct-commands`
- `rules/latex/document`
- `rules/latex/environments`
- `rules/latex/theorem-like`
- `rules/latex/direct-commands`

## 开发命令

常用命令：

- `npm install`
- `npm run compile`
- `npm run watch`
- `npm run package`

调试方式：

1. 在 VS Code 中打开项目
2. 按 `F5`
3. 在新的 Extension Development Host 中测试 Markdown/LaTeX 文件

## 核心模块

- `src/extension.ts`
  扩展激活、命令注册、补全 provider、输入变化监听、建议框刷新
- `src/context.ts`
  数学环境识别
- `src/engine.ts`
  规则匹配、模板渲染、动态矩阵/向量生成
- `src/ruleLoader.ts`
  递归加载 `rules/**/*.json` 并归一化为内部规则
- `src/types.ts`
  规则结构与扩展内部类型定义

## 当前规则策略

当前作用域策略：

- 数学规则默认不显式限制语言，只要求处在数学环境中
- LaTeX 文本类规则显式限制为 `latex`
- 数学包裹器 `im` / `dm` / `mk` / `dmk` 显式允许 `markdown` 与 `latex`

当前触发策略：

- 高频短 trigger 可以自动展开
- 易冲突规则优先走候选栏
- 低优先级“直转命令”主要用于补 `\command{}` 输入

## 规则文件格式

每个规则文件都使用：

```json
{
  "rules": []
}
```

单条规则常用字段：

- `id`
- `description`
- `trigger`
- `context`
- `automatic`
- `inWord`
- `wordBoundary`
- `priority`
- `languages`
- `expansion`

`trigger.type` 当前支持：

- `literal`
- `regex`

`expansion.type` 当前支持：

- `snippet`
- `template`
- `matrix`
- `matrix-dynamic`
- `vector-dynamic`

## 分组关闭机制

设置项：

- `personalMathSnippets.disabledRuleGroups`

实现方式：

- `ruleLoader.ts` 在加载时给规则补上 `sourcePath` 和 `groupPath`
- `extension.ts` 在载入后按前缀过滤规则

因此可以直接关闭整组目录，例如：

- `math/symbols`
- `math/symbols/greek`
- `latex/environments`
- `markdown/wrappers`

## 内置命令

- `Personal Math Snippets: Reload Rules`
  重新加载内置规则
- `Personal Math Snippets: Open Rules Folder`
  打开扩展实际使用的 `rules` 目录，并复制路径

## 文档分工

- `README.md`
  面向普通用户
- `docs/testing-guide.md`
  规则总表与测试说明
- `docs/rule-baseline-outline.md`
  规则分类基线与设计大纲
- `docs/development.md`
  面向开发者的维护文档
