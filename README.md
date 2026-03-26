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

- `rules/markdown/wrappers/math.json`
- `rules/math/core/fractions.json`
- `rules/math/symbols/blackboard.json`
- `rules/math/structured/alignment.json`
- `rules/math/linear-algebra/matrices.json`
- `rules/latex/document/sectioning.json`
- `rules/latex/environments/lists.json`
- `rules/latex/theorem-like/basic.json`

The extension watches `rules/**/*.json` and reloads automatically. You can also run the command `Personal Math Snippets: Reload Rules`.

## Current sample rules

- `im` / `dm` for Markdown math wrappers
- `RR` -> `\mathbb{R}`
- `@a` -> `\alpha`, `@g` -> `\gamma`, `@o` -> `\omega`, `@Q` -> `\Theta`
- `alpha` / `delta` / `omega` via completion suggestions
- `>=` / `<=` -> `\geqslant` / `\leqslant`
- `sim` / `approx` / `bot` / `...` / `cdot` for common math symbols
- `sinh` / `cosh` / `ln` / `log` / `limsup` as automatic operator names
- `sin` / `cos` / `tan` / `lim` via completion to avoid prefix conflicts
- postfix decorations like `xhat` / `xdot` / `xtilde`, plus `dot` / `ddot` / `tilde` templates
- note-derived symbols like `nabla` / `otimes` / `oplus` / `perp` / `iff`
- low-priority direct command aliases like `mathbb` -> `\mathbb`, `rightarrow` -> `\rightarrow`, `section` -> `\section`
- `fr` -> `\frac{$1}{$2}`
- `int` / `nint` / `iint` / `iiint` / `oint` for integral templates
- `sum` / `prod` for large operator templates
- `ali` -> `aligned` environment
- `case` -> `cases` environment
- `bmat4` -> 4x4 `bmatrix`
- `sec` / `subsec` / `para` for LaTeX sectioning
- `item` / `enum` / `beg` for LaTeX environments
- `thm` / `def` / `exa` / `proof` for theorem-like environments
- `lem` / `cor` for theorem-like environments used in notes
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
