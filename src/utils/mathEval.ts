import { compile, EvalFunction } from 'mathjs';
import { Lang } from '../data/lesson15Data';

const compiledCache = new Map<string, EvalFunction | null>();

export function compileSequenceExpr(expr: string): { fn: EvalFunction | null; error: boolean } {
  const trimmed = expr.trim();
  if (!trimmed) return { fn: null, error: true };

  if (compiledCache.has(trimmed)) {
    const cached = compiledCache.get(trimmed) ?? null;
    return { fn: cached, error: cached === null };
  }

  try {
    const compiled = compile(trimmed);
    compiledCache.set(trimmed, compiled);
    return { fn: compiled, error: false };
  } catch {
    compiledCache.set(trimmed, null);
    return { fn: null, error: true };
  }
}

export function evalAtN(fn: EvalFunction, n: number): number | null {
  try {
    const raw: unknown = fn.evaluate({ n });
    if (typeof raw === 'number' && Number.isFinite(raw)) {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export interface SeqPoint {
  n: number;
  y: number;
}

export function sampleSequence(expr: string, nMin: number, nMax: number): SeqPoint[] {
  const { fn } = compileSequenceExpr(expr);
  if (!fn) return [];
  const start = Math.ceil(nMin);
  const end = Math.floor(nMax);
  const points: SeqPoint[] = [];
  for (let n = start; n <= end; n++) {
    const y = evalAtN(fn, n);
    if (y !== null) {
      points.push({ n, y });
    }
  }
  return points;
}

export interface EpsilonSearchResult {
  foundN: number | null;
  checkedUpTo: number;
}

/**
 * Finds the smallest integer N >= nMin such that |u_n - limitValue| < epsilon
 * for every valid finite integer n from N up to checkedUpTo.
 * Extends past nMax (up to 25,000) so e.g. (-1)^n/n with eps=0.01 finds N=101
 * even when default plot range nMax is 60. Stops safely before float overflow.
 */
export function findEpsilonN(
  expr: string,
  limitValue: number,
  nMin: number,
  nMax: number,
  epsilon: number,
  maxScan = 25000
): EpsilonSearchResult {
  const { fn } = compileSequenceExpr(expr);
  if (!fn || !Number.isFinite(epsilon) || epsilon <= 0) {
    return { foundN: null, checkedUpTo: nMax };
  }

  const ceiling = Math.max(Math.floor(nMax), maxScan);
  const start = Math.ceil(nMin);
  // Relative guard prevents IEEE-754 artefacts such as |(2*100+1)/100 - 2| = 0.009999999999999787 < 0.01
  const threshold = epsilon * (1 - 1e-12);

  let candidateN: number | null = null;
  let lastValidN = start - 1;
  let sawFinite = false;
  let consecutiveInvalid = 0;

  for (let n = start; n <= ceiling; n++) {
    const y = evalAtN(fn, n);
    if (y === null) {
      if (sawFinite) {
        consecutiveInvalid++;
        if (consecutiveInvalid >= 5) {
          break;
        }
      }
      continue;
    }
    sawFinite = true;
    consecutiveInvalid = 0;
    lastValidN = n;

    if (Math.abs(y - limitValue) < threshold) {
      if (candidateN === null) {
        candidateN = n;
      }
    } else {
      candidateN = null;
    }
  }

  return {
    foundN: candidateN,
    checkedUpTo: Math.max(lastValidN, start),
  };
}

/**
 * Finds the smallest integer N >= nMin such that u_n > threshold
 * for every valid finite integer n from N up to checkedUpTo.
 */
export function findThresholdN(
  expr: string,
  threshold: number,
  nMin: number,
  nMax: number,
  maxScan = 10000
): { foundN: number | null; valueAtN: number | null; checkedUpTo: number } {
  const { fn } = compileSequenceExpr(expr);
  if (!fn || !Number.isFinite(threshold)) {
    return { foundN: null, valueAtN: null, checkedUpTo: nMax };
  }

  const ceiling = Math.max(Math.floor(nMax), maxScan);
  const start = Math.ceil(nMin);
  const guard = threshold > 0 ? threshold * (1 + 1e-12) : threshold + 1e-12;

  let candidateN: number | null = null;
  let candidateVal: number | null = null;
  let lastValidN = start - 1;
  let sawFinite = false;
  let consecutiveInvalid = 0;

  for (let n = start; n <= ceiling; n++) {
    const y = evalAtN(fn, n);
    if (y === null) {
      if (sawFinite) {
        consecutiveInvalid++;
        if (consecutiveInvalid >= 5) {
          break;
        }
      }
      continue;
    }
    sawFinite = true;
    consecutiveInvalid = 0;
    lastValidN = n;

    if (y > guard) {
      if (candidateN === null) {
        candidateN = n;
        candidateVal = y;
      }
    } else {
      candidateN = null;
      candidateVal = null;
    }
  }

  return {
    foundN: candidateN,
    valueAtN: candidateVal,
    checkedUpTo: Math.max(lastValidN, start),
  };
}

export function formatNumber(value: number, lang: Lang, maxDecimals = 4): string {
  if (!Number.isFinite(value)) {
    return value > 0 ? '+∞' : value < 0 ? '−∞' : '—';
  }
  const cleaned = Math.abs(value) < 1e-14 ? 0 : value;
  const abs = Math.abs(cleaned);
  const locale = lang === 'vi' ? 'vi-VN' : 'en-US';

  if (abs !== 0 && (abs >= 1e7 || abs < 1e-4)) {
    const exp = cleaned.toExponential(3).replace('+', '');
    return lang === 'vi' ? exp.replace('.', ',').replace('-', '−') : exp.replace('-', '−');
  }

  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: maxDecimals,
    minimumFractionDigits: 0,
  }).format(cleaned);
  return formatted.replace('-', '−');
}

export function formatEpsilon(eps: number, lang: Lang): string {
  const fixed = eps >= 0.1 ? eps.toFixed(3) : eps >= 0.01 ? eps.toFixed(4) : eps >= 0.001 ? eps.toFixed(5) : eps.toFixed(6);
  const trimmed = fixed.replace(/\.?0+$/, '');
  return lang === 'vi' ? trimmed.replace('.', ',') : trimmed;
}

export function normalizeNumericText(raw: string): string {
  return raw
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/[\u2212\u2013\u2014]/g, '-')
    .trim();
}

export function parseNumericAnswer(raw: string): number | null {
  const s = normalizeNumericText(raw);
  if (!s) return null;

  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length !== 2) return null;
    const num = Number(parts[0]);
    const den = Number(parts[1]);
    if (!parts[0] || !parts[1] || !Number.isFinite(num) || !Number.isFinite(den) || den === 0) {
      return null;
    }
    return num / den;
  }

  const val = Number(s);
  return Number.isFinite(val) ? val : null;
}

export function checkShortAnswer(
  userInput: string,
  answer: string,
  acceptedAnswers: string[]
): boolean {
  const normUser = normalizeNumericText(userInput);
  if (!normUser) return false;

  const allAccepted = [answer, ...acceptedAnswers];
  for (const acc of allAccepted) {
    if (normUser.toLowerCase() === normalizeNumericText(acc).toLowerCase()) {
      return true;
    }
  }

  const userNum = parseNumericAnswer(normUser);
  if (userNum === null) return false;

  for (const acc of allAccepted) {
    const accNum = parseNumericAnswer(acc);
    if (accNum !== null && Math.abs(userNum - accNum) <= 1e-9) {
      return true;
    }
  }
  return false;
}

export function signedLogTransform(y: number): number {
  return Math.sign(y) * Math.log10(1 + Math.abs(y));
}

export function stripVietnameseDiacritics(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}
