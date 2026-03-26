import * as vscode from 'vscode';

type MathOpenerType = '$' | '$$' | '\\(' | '\\[' | 'environment';

interface MathOpener {
  type: MathOpenerType;
  start: number;
  envName?: string;
}

const MATH_ENVIRONMENTS = new Set([
  'equation',
  'equation*',
  'align',
  'align*',
  'gather',
  'gather*',
  'multline',
  'multline*',
  'flalign',
  'flalign*',
  'array',
  'cases',
  'matrix',
  'pmatrix',
  'bmatrix',
  'vmatrix',
  'Vmatrix',
  'smallmatrix',
]);

const TEXT_COMMANDS = ['text', 'mathrm', 'operatorname', 'textnormal'];

export function isMathContext(
  document: vscode.TextDocument,
  position: vscode.Position
): boolean {
  const languageId = document.languageId.toLowerCase();
  const text = document.getText(new vscode.Range(new vscode.Position(0, 0), position));
  const prepared = languageId === 'markdown' ? stripMarkdownCode(text) : text;
  const state = scanMathState(prepared);

  if (!state.inMath || !state.activeSegment) {
    return false;
  }

  return !isInsideLatexTextCommand(state.activeSegment);
}

function stripMarkdownCode(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, (m) => ' '.repeat(m.length))
    .replace(/`[^`\n]*`/g, (m) => ' '.repeat(m.length))
    .replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));
}

function scanMathState(text: string): { inMath: boolean; activeSegment?: string } {
  const stack: MathOpener[] = [];
  let i = 0;

  while (i < text.length) {
    if (text[i] === '\\') {
      const beginMatch = text.slice(i).match(/^\\begin\{([A-Za-z*]+)\}/);
      if (beginMatch) {
        const envName = beginMatch[1];
        if (MATH_ENVIRONMENTS.has(envName)) {
          stack.push({ type: 'environment', start: i, envName });
        }
        i += beginMatch[0].length;
        continue;
      }

      const endMatch = text.slice(i).match(/^\\end\{([A-Za-z*]+)\}/);
      if (endMatch) {
        const envName = endMatch[1];
        const last = stack[stack.length - 1];
        if (last?.type === 'environment' && last.envName === envName) {
          stack.pop();
        }
        i += endMatch[0].length;
        continue;
      }

      const nextTwo = text.slice(i, i + 2);
      if (nextTwo === '\\(' || nextTwo === '\\[') {
        stack.push({ type: nextTwo as '\\(' | '\\[', start: i });
        i += 2;
        continue;
      }
      if (nextTwo === '\\)' || nextTwo === '\\]') {
        const expected = nextTwo === '\\)' ? '\\(' : '\\[';
        const last = stack[stack.length - 1];
        if (last?.type === expected) {
          stack.pop();
        }
        i += 2;
        continue;
      }

      i += 2;
      continue;
    }

    if (text[i] === '$') {
      const isDouble = text[i + 1] === '$';
      const type: MathOpenerType = isDouble ? '$$' : '$';
      const step = isDouble ? 2 : 1;
      const last = stack[stack.length - 1];

      if (last?.type === type) {
        stack.pop();
      } else {
        stack.push({ type, start: i });
      }

      i += step;
      continue;
    }

    i += 1;
  }

  const active = stack[stack.length - 1];
  return {
    inMath: Boolean(active),
    activeSegment: active ? text.slice(active.start) : undefined,
  };
}

function isInsideLatexTextCommand(segment: string): boolean {
  let braceDepth = 0;
  const textBraceTargets: number[] = [];
  let i = 0;

  while (i < segment.length) {
    if (segment[i] === '\\') {
      const command = TEXT_COMMANDS.find((name) =>
        segment.slice(i).startsWith(`\\${name}{`)
      );
      if (command) {
        braceDepth += 1;
        textBraceTargets.push(braceDepth);
        i += command.length + 2;
        continue;
      }

      i += 2;
      continue;
    }

    if (segment[i] === '{') {
      braceDepth += 1;
      i += 1;
      continue;
    }

    if (segment[i] === '}') {
      if (textBraceTargets[textBraceTargets.length - 1] === braceDepth) {
        textBraceTargets.pop();
      }
      braceDepth = Math.max(braceDepth - 1, 0);
      i += 1;
      continue;
    }

    i += 1;
  }

  return textBraceTargets.length > 0;
}
