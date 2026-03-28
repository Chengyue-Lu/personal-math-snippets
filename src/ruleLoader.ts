import { existsSync, readdirSync, readFileSync, statSync } from 'fs';
import * as path from 'path';
import {
  ExternalRuleCollection,
  ExternalRuleDefinition,
  RuleDefinition,
  RuleExpansionDefinition,
  RuleTriggerDefinition,
} from './types';

export interface LoadedRuleSet {
  rules: RuleDefinition[];
  files: string[];
}

export function loadRulesFromExtension(extensionPath: string): LoadedRuleSet {
  const rulesDir = path.join(extensionPath, 'rules');
  const files = collectRuleFiles(rulesDir);
  const rules: RuleDefinition[] = [];

  for (const file of files) {
    const parsed = parseRuleFile(file);
    for (const externalRule of parsed.rules) {
      rules.push(normalizeRule(externalRule, file, rulesDir));
    }
  }

  return { rules, files };
}

function collectRuleFiles(rootDir: string): string[] {
  if (!existsSync(rootDir)) {
    return [];
  }

  const files: string[] = [];
  const entries = readdirSync(rootDir);

  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      files.push(...collectRuleFiles(fullPath));
      continue;
    }

    if (entry.toLowerCase().endsWith('.json')) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

function parseRuleFile(filePath: string): ExternalRuleCollection {
  const raw = readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(raw) as Partial<ExternalRuleCollection>;

  if (!parsed || !Array.isArray(parsed.rules)) {
    throw new Error(`Invalid rule file: ${filePath}`);
  }

  return { rules: parsed.rules };
}

function normalizeRule(
  externalRule: ExternalRuleDefinition,
  filePath: string,
  rulesDir: string
): RuleDefinition {
  validateTrigger(externalRule.trigger, filePath, externalRule.id);
  validateExpansion(externalRule.expansion, filePath, externalRule.id);
  const sourcePath = toPosixPath(path.relative(rulesDir, filePath));
  const groupPath = sourcePath.replace(/\.json$/i, '');

  return {
    id: externalRule.id,
    description: externalRule.description,
    trigger:
      externalRule.trigger.type === 'literal'
        ? externalRule.trigger.value
        : new RegExp(
            externalRule.trigger.pattern,
            externalRule.trigger.flags ?? ''
          ),
    context: externalRule.context,
    automatic: externalRule.automatic ?? false,
    inWord: externalRule.inWord ?? false,
    wordBoundary: externalRule.wordBoundary ?? false,
    priority: externalRule.priority ?? 0,
    languages: externalRule.languages,
    expansion: externalRule.expansion,
    sourcePath,
    groupPath,
  };
}

function toPosixPath(input: string): string {
  return input.split(path.sep).join('/');
}

function validateTrigger(
  trigger: RuleTriggerDefinition,
  filePath: string,
  ruleId: string
): void {
  if (trigger.type === 'literal' && !trigger.value) {
    throw new Error(`Empty literal trigger in ${filePath} for rule ${ruleId}`);
  }

  if (trigger.type === 'regex' && !trigger.pattern) {
    throw new Error(`Empty regex trigger in ${filePath} for rule ${ruleId}`);
  }
}

function validateExpansion(
  expansion: RuleExpansionDefinition,
  filePath: string,
  ruleId: string
): void {
  if (expansion.type === 'snippet' || expansion.type === 'template') {
    if (!expansion.body) {
      throw new Error(`Empty expansion body in ${filePath} for rule ${ruleId}`);
    }
    return;
  }

  if (expansion.type === 'matrix') {
    if (expansion.rows <= 0 || expansion.cols <= 0) {
      throw new Error(`Invalid matrix size in ${filePath} for rule ${ruleId}`);
    }
    return;
  }

  if (expansion.type === 'matrix-dynamic') {
    if (expansion.rowsFromGroup <= 0) {
      throw new Error(`Invalid dynamic matrix group in ${filePath} for rule ${ruleId}`);
    }
    return;
  }

  if (expansion.sizeFromGroup <= 0) {
    throw new Error(`Invalid dynamic vector group in ${filePath} for rule ${ruleId}`);
  }
}
