import * as vscode from 'vscode';
import { isMathContext } from './context';
import {
  CompletionCommandArgs,
  DynamicMatrixExpansionDefinition,
  DynamicVectorExpansionDefinition,
  MatrixExpansionDefinition,
  MatchResult,
  RuleDefinition,
  RuleExecutionContext,
  TemplateExpansionDefinition,
} from './types';

export interface PreparedMatch {
  rule: RuleDefinition;
  match: MatchResult;
  context: RuleExecutionContext;
}

export function sortRules(rules: RuleDefinition[]): RuleDefinition[] {
  return [...rules].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
}

export function buildExecutionContext(
  document: vscode.TextDocument,
  position: vscode.Position
): RuleExecutionContext {
  const line = document.lineAt(position.line).text;
  return {
    document,
    position,
    languageId: document.languageId.toLowerCase(),
    isMath: isMathContext(document, position),
    beforeCursor: document.getText(new vscode.Range(new vscode.Position(0, 0), position)),
    lineBeforeCursor: line.slice(0, position.character),
  };
}

export function findAutomaticMatch(
  context: RuleExecutionContext,
  rules: RuleDefinition[]
): PreparedMatch | undefined {
  for (const rule of rules) {
    if (!rule.automatic) {
      continue;
    }

    if (!isRuleEnabled(rule, context)) {
      continue;
    }

    const match = matchRule(rule, context, false);
    if (match.matched) {
      return { rule, match, context };
    }
  }

  return undefined;
}

export function findCompletionMatches(
  context: RuleExecutionContext,
  rules: RuleDefinition[]
): PreparedMatch[] {
  const matches: PreparedMatch[] = [];

  for (const rule of rules) {
    if (!isRuleEnabled(rule, context)) {
      continue;
    }

    const match = matchRule(rule, context, true);
    if (match.matched && match.completionPrefix) {
      matches.push({ rule, match, context });
    }
  }

  return matches;
}

export async function applyPreparedMatch(
  editor: vscode.TextEditor,
  prepared: PreparedMatch
): Promise<void> {
  if (!prepared.match.replaceRange) {
    return;
  }

  const snippet = renderRuleExpansion(prepared.rule, prepared.match, prepared.context);
  await editor.insertSnippet(new vscode.SnippetString(snippet), prepared.match.replaceRange);
}

export async function applyCompletionArgs(
  editor: vscode.TextEditor,
  args: CompletionCommandArgs
): Promise<void> {
  const range = new vscode.Range(
    new vscode.Position(args.range.start.line, args.range.start.character),
    new vscode.Position(args.range.end.line, args.range.end.character)
  );

  await editor.insertSnippet(new vscode.SnippetString(args.snippet), range);
}

function isRuleEnabled(rule: RuleDefinition, context: RuleExecutionContext): boolean {
  if (rule.languages && !rule.languages.includes(context.languageId)) {
    return false;
  }

  if (rule.context === 'math' && !context.isMath) {
    return false;
  }

  if (rule.context === 'text' && context.isMath) {
    return false;
  }

  return true;
}

function matchRule(
  rule: RuleDefinition,
  context: RuleExecutionContext,
  allowPrefix: boolean
): MatchResult {
  if (typeof rule.trigger === 'string') {
    return matchStringRule(rule, context, allowPrefix);
  }

  return matchRegexRule(rule, context, allowPrefix);
}

function matchStringRule(
  rule: RuleDefinition,
  context: RuleExecutionContext,
  allowPrefix: boolean
): MatchResult {
  const line = context.lineBeforeCursor;
  const trigger = rule.trigger as string;

  if (line.endsWith(trigger) && respectsBoundary(rule, line, trigger.length)) {
    const start = context.position.translate(0, -trigger.length);
    return {
      matched: true,
      matchedText: trigger,
      completionPrefix: trigger,
      replaceRange: new vscode.Range(start, context.position),
      groups: [],
    };
  }

  if (!allowPrefix) {
    return { matched: false };
  }

  const suffix = longestSuffixPrefix(line, trigger);
  if (!suffix) {
    return { matched: false };
  }

  if (!respectsBoundary(rule, line, suffix.length)) {
    return { matched: false };
  }

  const start = context.position.translate(0, -suffix.length);
  return {
    matched: true,
    matchedText: suffix,
    completionPrefix: suffix,
    replaceRange: new vscode.Range(start, context.position),
    groups: [],
  };
}

function matchRegexRule(
  rule: RuleDefinition,
  context: RuleExecutionContext,
  allowPrefix: boolean
): MatchResult {
  const trigger = rule.trigger as RegExp;
  const source = trigger.source.endsWith('$')
    ? trigger.source
    : `${trigger.source}$`;
  const flags = trigger.flags.includes('m')
    ? trigger.flags
    : `${trigger.flags}m`;
  const regexp = new RegExp(source, flags);
  const match = regexp.exec(context.lineBeforeCursor);

  if (!match || match.index === undefined) {
    return { matched: false };
  }

  const matchedText = match[0];
  const start = context.position.translate(0, -matchedText.length);
  return {
    matched: true,
    matchedText,
    replaceRange: new vscode.Range(start, context.position),
    groups: [...match],
    completionPrefix: allowPrefix ? matchedText : undefined,
  };
}

function respectsBoundary(
  rule: RuleDefinition,
  line: string,
  matchLength: number
): boolean {
  if (rule.inWord) {
    return true;
  }

  const index = line.length - matchLength;
  const prev = index > 0 ? line[index - 1] : '';

  if (!prev) {
    return true;
  }

  if (rule.wordBoundary) {
    return /\W/.test(prev);
  }

  return !/[A-Za-z0-9_]/.test(prev);
}

function longestSuffixPrefix(text: string, target: string): string | undefined {
  for (let len = Math.min(text.length, target.length); len > 0; len -= 1) {
    const suffix = text.slice(-len);
    if (target.startsWith(suffix)) {
      return suffix;
    }
  }

  return undefined;
}

export function renderRuleExpansion(
  rule: RuleDefinition,
  match: MatchResult,
  context: RuleExecutionContext
): string {
  switch (rule.expansion.type) {
    case 'snippet':
      return rule.expansion.body;
    case 'template':
      return renderTemplate(rule.expansion, match, context);
    case 'matrix':
      return renderMatrix(rule.expansion);
    case 'matrix-dynamic':
      return renderDynamicMatrix(rule.expansion, match);
    case 'vector-dynamic':
      return renderDynamicVector(rule.expansion, match);
    default:
      return '';
  }
}

function renderTemplate(
  expansion: TemplateExpansionDefinition,
  match: MatchResult,
  context: RuleExecutionContext
): string {
  return expansion.body.replace(/\{\{\s*([a-z]+)(?::(\d+))?\s*\}\}/gi, (_all, kind, index) => {
    const normalizedKind = String(kind).toLowerCase();
    const groupIndex = index ? Number(index) : undefined;

    if (normalizedKind === 'match') {
      if (groupIndex !== undefined) {
        return match.groups?.[groupIndex] ?? '';
      }
      return match.matchedText ?? '';
    }

    if (normalizedKind === 'bracedmatch') {
      if (groupIndex !== undefined) {
        const value = match.groups?.[groupIndex] ?? '';
        return `{${value}}`;
      }
      return `{${match.matchedText ?? ''}}`;
    }

    if (normalizedKind === 'lang') {
      return context.languageId;
    }

    return '';
  });
}

function renderMatrix(expansion: MatrixExpansionDefinition): string {
  const rows: string[] = [];
  let tabstop = expansion.tabstopStart ?? 1;

  for (let row = 0; row < expansion.rows; row += 1) {
    const cols: string[] = [];
    for (let col = 0; col < expansion.cols; col += 1) {
      cols.push(`$${tabstop}`);
      tabstop += 1;
    }
    rows.push(`\t${cols.join(' & ')} \\\\`);
  }

  return [
    `\\begin{${expansion.environment}}`,
    ...rows,
    `\\end{${expansion.environment}}$0`,
  ].join('\n');
}

function renderDynamicMatrix(
  expansion: DynamicMatrixExpansionDefinition,
  match: MatchResult
): string {
  const envKey = match.groups?.[1] ?? '';
  const environment = expansion.environmentMap[envKey] ?? expansion.environmentMap.default;
  const rows = Number(match.groups?.[expansion.rowsFromGroup] ?? 0);
  const cols = expansion.colsFromGroup
    ? Number(match.groups?.[expansion.colsFromGroup] ?? 0)
    : rows;

  return renderMatrix({
    type: 'matrix',
    environment,
    rows,
    cols,
    tabstopStart: expansion.tabstopStart,
    order: expansion.order,
  });
}

function renderDynamicVector(
  expansion: DynamicVectorExpansionDefinition,
  match: MatchResult
): string {
  const size = Number(match.groups?.[expansion.sizeFromGroup] ?? 0);
  const environment = expansion.environment ?? 'bmatrix';

  return renderMatrix({
    type: 'matrix',
    environment,
    rows: expansion.orientation === 'column' ? size : 1,
    cols: expansion.orientation === 'row' ? size : 1,
    tabstopStart: expansion.tabstopStart,
    order: 'row',
  });
}
