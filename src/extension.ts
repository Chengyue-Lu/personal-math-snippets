import * as vscode from 'vscode';
import * as path from 'path';
import {
  applyCompletionArgs,
  applyPreparedMatch,
  buildExecutionContext,
  findAutomaticMatch,
  findCompletionMatches,
  renderRuleExpansion,
  sortRules,
} from './engine';
import { loadRulesFromExtension } from './ruleLoader';
import { CompletionCommandArgs, RuleDefinition } from './types';

const COMMAND_EXPAND_COMPLETION = 'personalMathSnippets.expandCompletion';
const COMMAND_OPEN_RULES_FOLDER = 'personalMathSnippets.openRulesFolder';
const COMMAND_OPEN_RULE_REFERENCE = 'personalMathSnippets.openRuleReference';
const CONFIG_SECTION = 'personalMathSnippets';
const CONFIG_DISABLED_GROUPS = 'disabledRuleGroups';
const CONFIG_AUTOMATIC_GROUPS = 'automaticRuleGroups';
const COMPLETION_TRIGGER_CHARACTERS = [
  ...'abcdefghijklmnopqrstuvwxyz',
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  ...'0123456789',
  '@',
  '+',
  '_',
  '-',
  '>',
  '=',
  '!',
  '/',
];
const SUGGEST_REFRESH_CHARACTERS = new Set([
  ...COMPLETION_TRIGGER_CHARACTERS,
  '<',
  '.',
]);

export function activate(context: vscode.ExtensionContext): void {
  let rules = loadAndSortRules(context.extensionPath);
  let suggestRefreshHandle: NodeJS.Timeout | undefined;
  const rulesDirectory = path.join(context.extensionPath, 'rules');
  const ruleReferencePath = path.join(context.extensionPath, 'docs', 'rule-reference.md');
  const selector: vscode.DocumentSelector = [
    { language: 'markdown', scheme: 'file' },
    { language: 'markdown', scheme: 'untitled' },
    { language: 'latex', scheme: 'file' },
    { language: 'latex', scheme: 'untitled' },
  ];

  context.subscriptions.push(
    vscode.commands.registerCommand('personalMathSnippets.reloadRules', () => {
      rules = loadAndSortRules(context.extensionPath, true);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_OPEN_RULES_FOLDER, async () => {
      const uri = vscode.Uri.file(rulesDirectory);
      await vscode.commands.executeCommand('revealFileInOS', uri);
      void vscode.env.clipboard.writeText(rulesDirectory);
      vscode.window.showInformationMessage(
        `Opened rules folder and copied its path: ${rulesDirectory}`
      );
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_OPEN_RULE_REFERENCE, async () => {
      try {
        const document = await vscode.workspace.openTextDocument(
          vscode.Uri.file(ruleReferencePath)
        );
        await vscode.window.showTextDocument(document, {
          preview: false,
          preserveFocus: false,
        });
      } catch {
        vscode.window.showErrorMessage(
          'Rule reference is not available in the current extension package.'
        );
      }
    })
  );

  const watcher = vscode.workspace.createFileSystemWatcher(
    new vscode.RelativePattern(context.extensionPath, 'rules/**/*.json')
  );
  const handleRuleChange = () => {
    rules = loadAndSortRules(context.extensionPath);
  };
  watcher.onDidCreate(handleRuleChange);
  watcher.onDidChange(handleRuleChange);
  watcher.onDidDelete(handleRuleChange);
  context.subscriptions.push(watcher);

  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration(CONFIG_SECTION)) {
        rules = loadAndSortRules(context.extensionPath);
      }
    })
  );

  context.subscriptions.push(
    vscode.commands.registerTextEditorCommand(
      COMMAND_EXPAND_COMPLETION,
      async (
        editor: vscode.TextEditor,
        _edit: vscode.TextEditorEdit,
        args?: CompletionCommandArgs
      ) => {
        if (!args) {
          return;
        }

        await applyCompletionArgs(editor, args);
      }
    )
  );

  context.subscriptions.push(
    vscode.workspace.onDidChangeTextDocument(
      async (event: vscode.TextDocumentChangeEvent) => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || event.document !== editor.document) {
          return;
        }

        const change = event.contentChanges[0];
        if (!change) {
          return;
        }

        if (change.text.length !== 1) {
          clearSuggestRefresh();
          await vscode.commands.executeCommand('hideSuggestWidget');
          return;
        }

        const position = change.range.start.translate(0, change.text.length);
        const executionContext = buildExecutionContext(event.document, position);
        const prepared = findAutomaticMatch(executionContext, rules);

        if (!prepared) {
          if (!shouldRefreshSuggestForCharacter(change.text)) {
            clearSuggestRefresh();
            await vscode.commands.executeCommand('hideSuggestWidget');
            return;
          }

          const completionMatches = findCompletionMatches(executionContext, rules);
          if (completionMatches.length > 0) {
            const needsHardRefresh = completionMatches.some(
              ({ rule }) => rule.trigger instanceof RegExp
            );
            scheduleSuggestRefresh(needsHardRefresh);
          }
          return;
        }

        await applyPreparedMatch(editor, prepared);
      }
    )
  );

  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(selector, {
      provideCompletionItems(
        document: vscode.TextDocument,
        position: vscode.Position
      ) {
        const executionContext = buildExecutionContext(document, position);
        const matches = findCompletionMatches(executionContext, rules);

        return matches.map(({ rule, match, context: matchContext }) => {
          const label =
            typeof rule.trigger === 'string' ? rule.trigger : (match.completionPrefix ?? rule.id);
          const item = new vscode.CompletionItem(
            label,
            vscode.CompletionItemKind.Snippet
          );

          item.detail = rule.description;
          item.filterText = label;
          item.sortText = String(999999 - (rule.priority ?? 0)).padStart(6, '0');
          item.insertText = match.completionPrefix ?? '';
          item.range = match.replaceRange;
          item.command = {
            command: COMMAND_EXPAND_COMPLETION,
            title: 'Expand personal math snippet',
            arguments: [
              {
                range: serializeRange(
                  match.replaceRange ??
                    new vscode.Range(position, position)
                ),
                snippet: renderRuleExpansion(rule, match, matchContext),
              } satisfies CompletionCommandArgs,
            ],
          };

          return item;
        });
      },
    }, ...COMPLETION_TRIGGER_CHARACTERS)
  );

  context.subscriptions.push({
    dispose() {
      if (suggestRefreshHandle) {
        clearTimeout(suggestRefreshHandle);
      }
    },
  });

  function scheduleSuggestRefresh(hardRefresh: boolean): void {
    clearSuggestRefresh();

    suggestRefreshHandle = setTimeout(async () => {
      suggestRefreshHandle = undefined;

      if (hardRefresh) {
        await vscode.commands.executeCommand('hideSuggestWidget');
      }

      await vscode.commands.executeCommand('editor.action.triggerSuggest');
    }, 15);
  }

  function clearSuggestRefresh(): void {
    if (suggestRefreshHandle) {
      clearTimeout(suggestRefreshHandle);
      suggestRefreshHandle = undefined;
    }
  }
}

export function deactivate(): void {}

function loadAndSortRules(
  extensionPath: string,
  notify = false
): ReturnType<typeof sortRules> {
  try {
    const loaded = loadRulesFromExtension(extensionPath);
    const filtered = applyRuleGroupSettings(loaded.rules);
    const sorted = sortRules(filtered);

    if (notify) {
      const disabledGroups = getDisabledRuleGroups();
      const disabledSuffix =
        disabledGroups.length > 0
          ? ` Disabled groups: ${disabledGroups.join(', ')}.`
          : '';
      vscode.window.showInformationMessage(
        `Loaded ${sorted.length} rules from ${loaded.files.length} rule files.${disabledSuffix}`
      );
    }

    return sorted;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown rule loading error';
    vscode.window.showErrorMessage(`Failed to load snippet rules: ${message}`);
    return [];
  }
}

function serializeRange(range: vscode.Range): CompletionCommandArgs['range'] {
  return {
    start: { line: range.start.line, character: range.start.character },
    end: { line: range.end.line, character: range.end.character },
  };
}

function applyRuleGroupSettings(rules: RuleDefinition[]): RuleDefinition[] {
  const disabledGroups = getDisabledRuleGroups();
  const automaticGroups = getAutomaticRuleGroups();
  const visibleRules =
    disabledGroups.length === 0
      ? rules
      : rules.filter((rule) => !isRuleGroupDisabled(rule, disabledGroups));

  if (automaticGroups.length === 0) {
    return visibleRules;
  }

  return visibleRules.map((rule) =>
    isRuleGroupAutomatic(rule, automaticGroups)
      ? { ...rule, automatic: true }
      : rule
  );
}

function getDisabledRuleGroups(): string[] {
  return getNormalizedGroupSetting(CONFIG_DISABLED_GROUPS);
}

function getAutomaticRuleGroups(): string[] {
  return getNormalizedGroupSetting(CONFIG_AUTOMATIC_GROUPS);
}

function getNormalizedGroupSetting(settingName: string): string[] {
  const config = vscode.workspace.getConfiguration(CONFIG_SECTION);
  const values = config.get<string[]>(settingName, []);
  return values
    .map((value) => value.trim().replace(/\\/g, '/').replace(/^\/+|\/+$/g, ''))
    .filter(Boolean);
}

function isRuleGroupDisabled(
  rule: RuleDefinition,
  disabledGroups: string[]
): boolean {
  const candidates = [rule.groupPath, rule.sourcePath].filter(
    (value): value is string => Boolean(value)
  );

  return candidates.some((candidate) =>
    disabledGroups.some(
      (prefix) => candidate === prefix || candidate.startsWith(`${prefix}/`)
    )
  );
}

function isRuleGroupAutomatic(
  rule: RuleDefinition,
  automaticGroups: string[]
): boolean {
  const candidates = [rule.groupPath, rule.sourcePath].filter(
    (value): value is string => Boolean(value)
  );

  return candidates.some((candidate) =>
    automaticGroups.some(
      (prefix) => candidate === prefix || candidate.startsWith(`${prefix}/`)
    )
  );
}

function shouldRefreshSuggestForCharacter(character: string): boolean {
  return SUGGEST_REFRESH_CHARACTERS.has(character);
}
