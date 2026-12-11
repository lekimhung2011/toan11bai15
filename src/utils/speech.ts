export interface WordEval {
  word: string;
  matched: boolean;
}

export interface PronunciationScore {
  transcript: string;
  percent: number;
  words: WordEval[];
  passed: boolean;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

export interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

let cachedVoices: SpeechSynthesisVoice[] = [];
let listenerAttached = false;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const list = window.speechSynthesis.getVoices();
  if (list && list.length > 0) {
    cachedVoices = list;
  }
  if (!listenerAttached && typeof window.speechSynthesis.addEventListener === 'function') {
    listenerAttached = true;
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      const updated = window.speechSynthesis.getVoices();
      if (updated && updated.length > 0) {
        cachedVoices = updated;
      }
    });
  }
  return cachedVoices;
}

export function pickEnglishUsVoice(): SpeechSynthesisVoice | null {
  const voices = refreshVoices();
  if (voices.length === 0) return null;

  const isVietnamese = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith('vi');
  const enUs = voices.filter((v) => v.lang.toLowerCase().startsWith('en-us') && !isVietnamese(v));

  if (enUs.length > 0) {
    const preferred = enUs.find((v) =>
      /google us english|natural|samantha|aria|jenny|guy|alex/i.test(v.name)
    );
    return preferred ?? enUs[0];
  }

  const anyEn = voices.filter((v) => v.lang.toLowerCase().startsWith('en') && !isVietnamese(v));
  return anyEn[0] ?? null;
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function speakEnglish(text: string, rate = 1): boolean {
  if (!isSpeechSynthesisSupported()) return false;
  const cleaned = text.trim();
  if (!cleaned) return true;

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    const voice = pickEnglishUsVoice();
    if (voice) {
      utterance.voice = voice;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * Splits a glossary English headword like "exist / does not exist" into separate speakable
 * phrases and removes parenthetical notes like "(of a sequence)" or "(expression)".
 */
export function extractSpeakablePhrases(rawEnglish: string): string[] {
  const noParens = rawEnglish.replace(/\([^)]*\)/g, ' ');
  const parts = noParens
    .split('/')
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [rawEnglish.trim()];
}

const DIGIT_WORDS: Record<string, string> = {
  '0': 'zero',
  '1': 'one',
  '2': 'two',
  '3': 'three',
  '4': 'four',
  '5': 'five',
  '6': 'six',
  '7': 'seven',
  '8': 'eight',
  '9': 'nine',
  '10': 'ten',
};

function tokenizeNormalized(text: string): { display: string[]; norm: string[] } {
  const display = text
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[.,!?;:"""''()[\]{}…—–]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);

  const norm = display.map((w) => {
    const clean = w.toLowerCase().replace(/^'+|'+$/g, '').replace(/'/g, '');
    return DIGIT_WORDS[clean] ?? clean;
  });

  return { display, norm };
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function wordSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  const dist = levenshtein(a, b);
  return Math.max(0, 1 - dist / maxLen);
}

function scoreSingleCandidate(target: string, spoken: string): PronunciationScore {
  const targetTokens = tokenizeNormalized(target);
  const spokenTokens = tokenizeNormalized(spoken);

  if (targetTokens.norm.length === 0) {
    return { transcript: spoken, percent: 0, words: [], passed: false };
  }

  const m = targetTokens.norm.length;
  const n = spokenTokens.norm.length;

  // Dynamic programming alignment maximizing total word similarity in sequence
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const sim: number[][] = Array.from({ length: m }, (_, i) =>
    Array.from({ length: n }, (_, j) => wordSimilarity(targetTokens.norm[i], spokenTokens.norm[j]))
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const matchVal = dp[i - 1][j - 1] + (sim[i - 1][j - 1] >= 0.65 ? sim[i - 1][j - 1] : 0);
      dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], matchVal);
    }
  }

  const matchedFlags = Array<boolean>(m).fill(false);
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    const s = sim[i - 1][j - 1];
    const matchVal = dp[i - 1][j - 1] + (s >= 0.65 ? s : 0);
    if (s >= 0.78 && Math.abs(dp[i][j] - matchVal) < 1e-9) {
      matchedFlags[i - 1] = true;
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  // Soft boost check for very short 1-char math variables (a, n, q, S, u)
  for (let k = 0; k < m; k++) {
    if (!matchedFlags[k] && targetTokens.norm[k].length === 1) {
      const ch = targetTokens.norm[k];
      const aliases: Record<string, string[]> = {
        u: ['you', 'u', 'ew'],
        n: ['in', 'and', 'en', 'an', 'n'],
        q: ['queue', 'cue', 'cute', 'q'],
        s: ['as', 'es', 'ass', 'us', 's'],
        a: ['a', 'hey', 'eh', 'eight'],
        x: ['ex', 'eggs', 'x'],
      };
      if (spokenTokens.norm.some((tok) => (aliases[ch] ?? [ch]).includes(tok))) {
        matchedFlags[k] = true;
      }
    }
  }

  const matchedCount = matchedFlags.filter(Boolean).length;
  const percent = Math.round((matchedCount / m) * 100);
  const words: WordEval[] = targetTokens.display.map((word, idx) => ({
    word,
    matched: matchedFlags[idx],
  }));

  return {
    transcript: spoken.trim(),
    percent,
    words,
    passed: percent >= 85,
  };
}

export function scoreBestAlternative(target: string, alternatives: string[]): PronunciationScore {
  const filtered = alternatives.map((a) => a.trim()).filter(Boolean);
  if (filtered.length === 0) {
    return scoreSingleCandidate(target, '');
  }
  let best = scoreSingleCandidate(target, filtered[0]);
  for (let i = 1; i < filtered.length; i++) {
    const candidate = scoreSingleCandidate(target, filtered[i]);
    if (candidate.percent > best.percent) {
      best = candidate;
    }
  }
  return best;
}

export function warmUpVoices(): void {
  refreshVoices();
}
