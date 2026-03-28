import * as vscode from 'vscode';

export type MathContextMode = 'math' | 'text' | 'any';

export interface LiteralTriggerDefinition {
  type: 'literal';
  value: string;
}

export interface RegexTriggerDefinition {
  type: 'regex';
  pattern: string;
  flags?: string;
}

export type RuleTriggerDefinition =
  | LiteralTriggerDefinition
  | RegexTriggerDefinition;

export interface SnippetExpansionDefinition {
  type: 'snippet';
  body: string;
}

export interface TemplateExpansionDefinition {
  type: 'template';
  body: string;
}

export interface MatrixExpansionDefinition {
  type: 'matrix';
  environment: string;
  rows: number;
  cols: number;
  tabstopStart?: number;
  order?: 'row';
}

export interface DynamicMatrixExpansionDefinition {
  type: 'matrix-dynamic';
  environmentMap: Record<string, string>;
  rowsFromGroup: number;
  colsFromGroup?: number;
  tabstopStart?: number;
  order?: 'row';
}

export interface DynamicVectorExpansionDefinition {
  type: 'vector-dynamic';
  orientation: 'column' | 'row';
  sizeFromGroup: number;
  environment?: string;
  tabstopStart?: number;
}

export type RuleExpansionDefinition =
  | SnippetExpansionDefinition
  | TemplateExpansionDefinition
  | MatrixExpansionDefinition
  | DynamicMatrixExpansionDefinition
  | DynamicVectorExpansionDefinition;

export interface MatchResult {
  matched: boolean;
  replaceRange?: vscode.Range;
  matchedText?: string;
  groups?: string[];
  completionPrefix?: string;
}

export interface RuleExecutionContext {
  document: vscode.TextDocument;
  position: vscode.Position;
  languageId: string;
  isMath: boolean;
  beforeCursor: string;
  lineBeforeCursor: string;
}

export interface ExternalRuleDefinition {
  id: string;
  description: string;
  trigger: RuleTriggerDefinition;
  context: MathContextMode;
  automatic?: boolean;
  inWord?: boolean;
  wordBoundary?: boolean;
  priority?: number;
  languages?: string[];
  expansion: RuleExpansionDefinition;
}

export interface ExternalRuleCollection {
  rules: ExternalRuleDefinition[];
}

export interface RuleDefinition {
  id: string;
  description: string;
  trigger: string | RegExp;
  context: MathContextMode;
  automatic?: boolean;
  inWord?: boolean;
  wordBoundary?: boolean;
  priority?: number;
  languages?: string[];
  expansion: RuleExpansionDefinition;
  sourcePath?: string;
  groupPath?: string;
}

export interface CompletionCommandArgs {
  range: {
    start: { line: number; character: number };
    end: { line: number; character: number };
  };
  snippet: string;
}
