# Changelog

## 0.1.1

- Merged `RR` into the shared number-set rule file with `NN`, `ZZ`, `QQ`, `CC`, `HH`, `PP`, and `bbE`
- Reduced `note-derived` automatic expansion so only `nabla` remains automatic

## 0.1.0

- Expanded arrow, relation, set-logic, and delimiter direct-command coverage
- Added short aliases for common long arrows such as `lra`, `lla`, and `llra`
- Added Greek `letter+` aliases as an optional low-priority completion layer
- Improved symbol-table coverage for special operators, letter-like symbols, and modular arithmetic
- Reworked rule reference into a file-ordered complete rule index
- Added blackboard-bold number sets and probability notation such as `NN`, `ZZ`, `PP`, and `bbE`
- Added advanced operator-name rules such as `argmax`, `rank`, `tr`, `Var`, and `Cov`
- Added paired-delimiter templates, vector-calculus templates, and advanced decoration templates

## 0.0.2

- Added user-facing rule reference access from the command palette
- Added rule-group disabling through extension settings
- Expanded Markdown and LaTeX wrapper support
- Improved completion refresh behavior to reduce stale suggestion popups
- Improved direct-command snippets to insert braces where appropriate
- Added `tt -> \text{}` and moved `\mathtt{}` to `mtt`

## 0.0.1

- Initial prototype release
