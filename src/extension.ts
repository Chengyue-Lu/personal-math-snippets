import * as vscode from 'vscode';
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
import { CompletionCommandArgs } from './types';

const COMMAND_EXPAND_COMPLETION = 'personalMathSnippets.expandCompletion';
const COMPLETION_TRIGGER_CHARACTERS = [
  ...'abcdefghijklmnopqrstuvwxyz',
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  ...'0123456789',
  '@',
  '_',
  '-',
  '>',
  '=',
  '!',
  '/',
];

export function activate(context: vscode.ExtensionContext): void {
  let rules = loadAndSortRules(context.extensionPath);
  let suggestRefreshHandle: NodeJS.Timeout | undefined;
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
        if (!change || change.text.length !== 1) {
          return;
        }

        const position = change.range.start.translate(0, change.text.length);
        const executionContext = buildExecutionContext(event.document, position);
        const prepared = findAutomaticMatch(executionContext, rules);

        if (!prepared) {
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
    if (suggestRefreshHandle) {
      clearTimeout(suggestRefreshHandle);
    }

    suggestRefreshHandle = setTimeout(async () => {
      suggestRefreshHandle = undefined;

      if (hardRefresh) {
        await vscode.commands.executeCommand('hideSuggestWidget');
      }

      await vscode.commands.executeCommand('editor.action.triggerSuggest');
    }, 15);
  }
}

export function deactivate(): void {}

function loadAndSortRules(
  extensionPath: string,
  notify = false
): ReturnType<typeof sortRules> {
  try {
    const loaded = loadRulesFromExtension(extensionPath);
    const sorted = sortRules(loaded.rules);

    if (notify) {
      vscode.window.showInformationMessage(
        `Loaded ${sorted.length} rules from ${loaded.files.length} rule files.`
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
