# Development Notes

This document is for maintainers and rule authors.

## Project Goal

The extension is not meant to be a generic snippet platform. It is a math-input engine tailored for Markdown and LaTeX writing, with:

- rules defined outside TypeScript
- grouped rule files under `rules/`
- clear separation between text-context and math-context behavior
- dynamic expansion support for matrices, vectors, and regex-driven templates

## Structure

- `src`
  Extension entry, context detection, rule loading, and expansion engine
- `rules`
  Built-in rule definitions
- `docs`
  User-facing and maintainer-facing documentation

Current rule layout:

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

## Commands

- `npm install`
- `npm run compile`
- `npm run watch`
- `npm run package`

## Notes

- Built-in rules are loaded recursively from `rules/**/*.json`.
- Rule groups are identified by relative path prefixes.
- Users can disable or force-automatic built-in groups through extension settings.
- The user-facing rule index is generated into `docs/rule-reference.md`.
