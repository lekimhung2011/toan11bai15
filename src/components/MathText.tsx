import React, { useMemo } from 'react';
import katex from 'katex';

interface MathToken {
  type: 'text' | 'inline' | 'display';
  value: string;
}

/**
 * Ensures \lim_{...} renders its subscript directly beneath "lim" (textbook notation)
 * without duplicating \limits if already written.
 */
export function normalizeLatex(raw: string): string {
  return raw.replace(/\\lim(?!\s*\\limits)\s*_/g, '\\lim\\limits_');
}

function renderKatexHtml(latex: string, displayMode: boolean): string {
  return katex.renderToString(normalizeLatex(latex.trim()), {
    displayMode,
    throwOnError: false,
    strict: 'ignore',
    trust: false,
  });
}

function tokenizeMath(input: string): MathToken[] {
  const tokens: MathToken[] = [];
  const len = input.length;
  let i = 0;
  let textStart = 0;

  const flushText = (end: number) => {
    if (end > textStart) {
      tokens.push({ type: 'text', value: input.slice(textStart, end) });
    }
  };

  while (i < len) {
    // Escaped dollar sign \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      flushText(i);
      tokens.push({ type: 'text', value: '$' });
      i += 2;
      textStart = i;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      let end = input.indexOf('$$', i + 2);
      while (end !== -1 && input[end - 1] === '\\') {
        end = input.indexOf('$$', end + 2);
      }
      if (end !== -1) {
        flushText(i);
        tokens.push({ type: 'display', value: input.slice(i + 2, end) });
        i = end + 2;
        textStart = i;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      let j = i + 1;
      let found = -1;
      while (j < len) {
        if (input[j] === '\\') {
          j += 2;
          continue;
        }
        if (input[j] === '$') {
          found = j;
          break;
        }
        j++;
      }
      if (found !== -1 && found > i + 1) {
        const inner = input.slice(i + 1, found);
        // Guard against plain prose with currency spans containing double newlines
        if (!inner.includes('\n\n')) {
          flushText(i);
          tokens.push({ type: 'inline', value: inner });
          i = found + 1;
          textStart = i;
          continue;
        }
      }
    }

    i++;
  }

  flushText(len);
  return tokens;
}

function renderInlineMarkdown(segment: string, keyPrefix: string): React.ReactNode {
  const parts = segment.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  if (parts.length === 1) return segment;
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-slate-900 dark:text-slate-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] dark:bg-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

interface MathTextProps {
  text: string;
  className?: string;
  as?: 'div' | 'p' | 'span';
  allowBasicMarkdown?: boolean;
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  as: Tag = 'div',
  allowBasicMarkdown = false,
}) => {
  const rendered = useMemo(() => {
    const tokens = tokenizeMath(text);
    return tokens.map((tok, idx) => {
      if (tok.type === 'display') {
        const html = renderKatexHtml(tok.value, true);
        return (
          <span
            key={idx}
            className="math-block"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      if (tok.type === 'inline') {
        const html = renderKatexHtml(tok.value, false);
        // No overflow-x: auto or align-middle on inline math so limit subscripts stay unclipped and baseline-aligned
        return (
          <span
            key={idx}
            className="math-inline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      if (allowBasicMarkdown) {
        return (
          <React.Fragment key={idx}>
            {renderInlineMarkdown(tok.value, String(idx))}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
    });
  }, [text, allowBasicMarkdown]);

  return <Tag className={`math-prose ${className}`}>{rendered}</Tag>;
};

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  latex,
  displayMode = false,
  className = '',
}) => {
  const html = useMemo(() => renderKatexHtml(latex, displayMode), [latex, displayMode]);

  if (displayMode) {
    return (
      <div
        className={`math-block ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`math-inline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
