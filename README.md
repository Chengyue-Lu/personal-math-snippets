# Personal Math Snippets Prototype

This folder contains a minimal VS Code extension prototype for math-aware snippets.

Current prototype features:

- math-context detection for `markdown` and `latex`
- static string rules
- regex rules
- automatic expansion
- completion-based expansion
- external rule files loaded from `rules/**/*.json`
- multi-file rule organization by category

## Quick start

1. Run `npm install`
2. Run `npm run compile`
3. Open this folder in VS Code
4. Press `F5` to launch an Extension Development Host
5. In the new window, test inside Markdown or LaTeX files

## Rule layout

Rules now live outside the TypeScript source:

- `rules/math/basic.json`
- `rules/math/environments.json`
- `rules/math/matrix.json`
- `rules/math/regex.json`

The extension watches `rules/**/*.json` and reloads automatically. You can also run the command `Personal Math Snippets: Reload Rules`.

## Current sample rules

- `RR` -> `\mathbb{R}`
- `fr` -> `\frac{$1}{$2}`
- `ali` -> `aligned` environment
- `bmat3` -> 3x3 `bmatrix`
- regex `expr/` -> `\frac{expr}{$1}`

## Rule schema

Each JSON file contains:

```json
{
  "rules": []
}
```

Each rule currently supports:

- `trigger.type`: `literal` or `regex`
- `context`: `math`, `text`, or `any`
- `expansion.type`: `snippet`, `template`, or `matrix`

The goal of this prototype is to establish the engine shape first, then adapt the trigger design to your writing habits.
