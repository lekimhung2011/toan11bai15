const memoryStore = new Map<string, string>();

function canUseLocalStorage(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    const probeKey = '__l15_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

const hasLocalStorage = canUseLocalStorage();

export function readStorage(key: string): string | null {
  try {
    if (hasLocalStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Fallback to memory store below
  }
  return memoryStore.get(key) ?? null;
}

export function writeStorage(key: string, value: string): void {
  memoryStore.set(key, value);
  try {
    if (hasLocalStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Keep value in memory store when storage quota is exceeded or restricted
  }
}

export function readJsonStorage<T>(key: string, fallback: T): T {
  const raw = readStorage(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJsonStorage<T>(key: string, value: T): void {
  try {
    writeStorage(key, JSON.stringify(value));
  } catch {
    // Ignore serialization failures
  }
}

export const STORAGE_KEYS = {
  lang: 'l15_lang_v1',
  studyMode: 'l15_study_mode_v1',
  theme: 'l15_theme_v1',
  fontScale: 'l15_font_scale_v1',
  doneSgk: 'l15_done_sgk_v1',
  practice: 'l15_practice_v1',
  tutorChats: 'l15_tutor_chats_v1',
  tutorActiveChat: 'l15_tutor_active_chat_v1',
} as const;
