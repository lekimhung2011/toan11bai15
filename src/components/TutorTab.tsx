import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  History,
  Loader2,
  MessageSquarePlus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { LESSON_15_DATA, Lang } from '../data/lesson15Data';
import { EXTRA_UI, t } from '../utils/i18n';
import { ConfirmDialog } from './ConfirmDialog';
import { MathText } from './MathText';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  createdAt: number;
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessage[];
}

interface TutorTabProps {
  lang: Lang;
  sessions: ChatSession[];
  activeSessionId: string;
  onChangeSessions: React.Dispatch<React.SetStateAction<ChatSession[]>>;
  onSelectSession: (id: string) => void;
  onCreateSession: () => void;
  onDeleteSession: (id: string) => void;
  draft: string;
  onChangeDraft: (val: string) => void;
  prefillNoticeVisible: boolean;
  onDismissPrefillNotice: () => void;
  focusNonce: number;
}

interface FormulaShortcut {
  label: string;
  insert: string;
  cursorOffset: number;
}

const FORMULA_SHORTCUTS: FormulaShortcut[] = [
  { label: 'a/b', insert: '\\dfrac{ }{ }', cursorOffset: 7 },
  { label: '√', insert: '\\sqrt{ }', cursorOffset: 6 },
  { label: 'xⁿ', insert: 'x^{ }', cursorOffset: 3 },
  { label: 'lim n→+∞', insert: '\\lim_{n\\to+\\infty} ', cursorOffset: 19 },
  { label: 'lim x→', insert: '\\lim_{x\\to }', cursorOffset: 11 },
  { label: '+∞', insert: '+\\infty', cursorOffset: 7 },
  { label: '−∞', insert: '-\\infty', cursorOffset: 7 },
  { label: '≠', insert: '\\ne ', cursorOffset: 4 },
  { label: '≥', insert: '\\ge ', cursorOffset: 4 },
  { label: '≤', insert: '\\le ', cursorOffset: 4 },
  { label: '|x|', insert: '|x|', cursorOffset: 2 },
];

function isInsideMathDelimiter(text: string, pos: number): boolean {
  let inInline = false;
  let inDisplay = false;
  for (let i = 0; i < pos; i++) {
    if (text[i] === '\\') {
      i++;
      continue;
    }
    if (!inInline && text[i] === '$' && text[i + 1] === '$') {
      inDisplay = !inDisplay;
      i++;
    } else if (!inDisplay && text[i] === '$') {
      inInline = !inInline;
    }
  }
  return inInline || inDisplay;
}

function makeChatTitle(raw: string): string {
  const cleaned = raw.replace(/\$/g, '').replace(/\s+/g, ' ').trim();
  return cleaned.length > 46 ? `${cleaned.slice(0, 46)}…` : cleaned;
}

function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export const TutorTab: React.FC<TutorTabProps> = ({
  lang,
  sessions,
  activeSessionId,
  onChangeSessions,
  onSelectSession,
  onCreateSession,
  onDeleteSession,
  draft,
  onChangeDraft,
  prefillNoticeVisible,
  onDismissPrefillNotice,
  focusNonce,
}) => {
  const { tutor } = LESSON_15_DATA;
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  const activeSession = sessions.find((s) => s.id === activeSessionId) ?? sessions[0] ?? null;

  useEffect(() => {
    if (focusNonce > 0) {
      textareaRef.current?.focus();
    }
  }, [focusNonce]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeSession?.messages.length, sending]);

  const insertShortcut = (shortcut: FormulaShortcut) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? draft.length;
    const end = el?.selectionEnd ?? draft.length;
    const inside = isInsideMathDelimiter(draft, start);
    const wrapped = inside ? shortcut.insert : `$${shortcut.insert}$`;
    const offset = inside ? shortcut.cursorOffset : shortcut.cursorOffset + 1;
    const next = draft.slice(0, start) + wrapped + draft.slice(end);
    onChangeDraft(next);
    window.requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.focus();
      const caret = start + offset;
      textareaRef.current.setSelectionRange(caret, caret);
    });
  };

  const sendMessage = async (overrideText?: string) => {
    const content = (overrideText ?? draft).trim();
    if (!content || sending) return;

    setErrorMsg(null);
    onDismissPrefillNotice();
    if (!overrideText) {
      onChangeDraft('');
    }

    const userMsg: ChatMessage = {
      id: makeId(),
      role: 'user',
      content,
      createdAt: Date.now(),
    };

    let targetSessionId = activeSession?.id ?? '';
    let conversationForApi: { role: 'user' | 'model'; content: string }[] = [];

    if (!activeSession) {
      const created: ChatSession = {
        id: makeId(),
        title: makeChatTitle(content),
        updatedAt: Date.now(),
        messages: [userMsg],
      };
      targetSessionId = created.id;
      conversationForApi = [{ role: 'user', content }];
      onChangeSessions([created]);
      onSelectSession(created.id);
    } else {
      const updatedMessages = [...activeSession.messages, userMsg];
      conversationForApi = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      onChangeSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id
            ? {
                ...s,
                title: s.messages.length === 0 ? makeChatTitle(content) : s.title,
                updatedAt: Date.now(),
                messages: updatedMessages,
              }
            : s
        )
      );
    }

    setSending(true);
    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          messages: conversationForApi,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        reply?: string;
        code?: string;
        error?: string;
      };

      if (!response.ok || !payload.reply) {
        if (payload.code === 'API_KEY_NOT_CONFIGURED') {
          setErrorMsg(t(EXTRA_UI.tutor.errorNotConfigured, lang));
        } else {
          setErrorMsg(payload.error || t(EXTRA_UI.tutor.errorNetwork, lang));
        }
        return;
      }

      const assistantMsg: ChatMessage = {
        id: makeId(),
        role: 'model',
        content: payload.reply,
        createdAt: Date.now(),
      };

      onChangeSessions((prev) =>
        prev.map((s) =>
          s.id === targetSessionId
            ? { ...s, updatedAt: Date.now(), messages: [...s.messages, assistantMsg] }
            : s
        )
      );
    } catch {
      setErrorMsg(t(EXTRA_UI.tutor.errorNetwork, lang));
    } finally {
      setSending(false);
    }
  };

  const formatTime = (ts: number) => {
    try {
      return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
      }).format(new Date(ts));
    } catch {
      return '';
    }
  };

  const historyList = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 pb-3">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {t(EXTRA_UI.tutor.historyTitle, lang)}
        </span>
        <button
          type="button"
          onClick={() => {
            onCreateSession();
            setErrorMsg(null);
            setMobileHistoryOpen(false);
          }}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" />
          {t(EXTRA_UI.tutor.newChat, lang)}
        </button>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto">
        {sessions.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            {t(EXTRA_UI.tutor.noHistory, lang)}
          </p>
        ) : (
          sessions.map((session) => {
            const active = session.id === activeSession?.id;
            return (
              <div
                key={session.id}
                className={`flex items-center gap-1 rounded-lg border transition-colors ${
                  active
                    ? 'border-blue-600 bg-blue-50/80 dark:border-blue-400 dark:bg-blue-950/50'
                    : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectSession(session.id);
                    setErrorMsg(null);
                    setMobileHistoryOpen(false);
                  }}
                  className="min-h-[44px] min-w-0 flex-1 px-3 py-2 text-left"
                >
                  <div className="truncate text-xs font-medium text-slate-900 dark:text-slate-100">
                    {session.title || t(EXTRA_UI.tutor.newChat, lang)}
                  </div>
                  <div className="mt-0.5 font-mono text-[10.5px] tabular-nums text-slate-500 dark:text-slate-400">
                    {formatTime(session.updatedAt)} · {session.messages.length}
                  </div>
                </button>
                <button
                  type="button"
                  aria-label={t(EXTRA_UI.tutor.deleteChatAria, lang)}
                  onClick={() => setPendingDeleteId(session.id)}
                  className="mr-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  const messages = activeSession?.messages ?? [];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Desktop conversation rail */}
      <aside className="hidden rounded-xl border border-slate-200 bg-white p-4 lg:col-span-3 lg:block lg:max-h-[680px] dark:border-slate-800 dark:bg-slate-900">
        {historyList}
      </aside>

      {/* Main chat pane */}
      <div className="flex min-h-[540px] flex-col rounded-xl border border-slate-200 bg-white lg:col-span-9 dark:border-slate-800 dark:bg-slate-900">
        {/* Pane top toolbar */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <h2 className="truncate font-display text-base font-semibold text-slate-900 dark:text-slate-50">
            {activeSession?.messages.length
              ? activeSession.title
              : t(EXTRA_UI.tutor.welcomeTitle, lang)}
          </h2>
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileHistoryOpen((v) => !v)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <History className="h-3.5 w-3.5" />
              {t(EXTRA_UI.tutor.toggleHistory, lang)} ({sessions.length})
            </button>
            <button
              type="button"
              onClick={() => {
                onCreateSession();
                setErrorMsg(null);
              }}
              aria-label={t(EXTRA_UI.tutor.newChat, lang)}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-blue-700 text-white dark:bg-blue-600"
            >
              <MessageSquarePlus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile expandable history */}
        {mobileHistoryOpen && (
          <div className="max-h-60 overflow-y-auto border-b border-slate-200 bg-slate-50 p-3 lg:hidden dark:border-slate-800 dark:bg-slate-950">
            {historyList}
          </div>
        )}

        {/* Messages area */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {messages.length === 0 ? (
            <div className="mx-auto max-w-xl space-y-5 py-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {t(EXTRA_UI.tutor.welcomeTitle, lang)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t(EXTRA_UI.tutor.welcomeBody, lang)}
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t(EXTRA_UI.tutor.starterLabel, lang)}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {tutor.starterQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendMessage(t(q, lang))}
                      className="min-h-[48px] rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left text-sm text-slate-800 transition-colors hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:border-blue-500"
                    >
                      <MathText text={t(q, lang)} className="text-sm leading-snug" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <span className="mb-1 px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {t(isUser ? EXTRA_UI.tutor.you : EXTRA_UI.tutor.assistant, lang)}
                  </span>
                  <div
                    className={`max-w-[90%] rounded-xl px-4 py-3 text-sm sm:max-w-[82%] sm:text-[0.96rem] ${
                      isUser
                        ? 'bg-blue-700 text-white dark:bg-blue-600'
                        : 'border border-slate-200 bg-slate-50/80 text-slate-900 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100'
                    }`}
                  >
                    <MathText text={msg.content} allowBasicMarkdown={!isUser} />
                  </div>
                </div>
              );
            })
          )}

          {sending && (
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-blue-600 dark:text-blue-400" />
              <span>{t(EXTRA_UI.tutor.sending, lang)}</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Composer with math shortcuts & live KaTeX preview */}
        <div className="space-y-2.5 border-t border-slate-200 p-3.5 sm:p-4 dark:border-slate-800">
          {prefillNoticeVisible && (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
              <span>{t(EXTRA_UI.tutor.prefilledNotice, lang)}</span>
              <button
                type="button"
                onClick={onDismissPrefillNotice}
                aria-label={t(EXTRA_UI.glossary.closeResult, lang)}
                className="inline-flex h-6 w-6 items-center justify-center rounded"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Quick math insert strip */}
          <div
            className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar"
            role="toolbar"
            aria-label={t(EXTRA_UI.tutor.formulaBarLabel, lang)}
          >
            {FORMULA_SHORTCUTS.map((sc) => (
              <button
                key={sc.label}
                type="button"
                onClick={() => insertShortcut(sc)}
                className="min-h-[36px] shrink-0 whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-800 transition-colors hover:border-blue-400 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-blue-400"
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <textarea
              ref={textareaRef}
              rows={3}
              value={draft}
              onChange={(e) => onChangeDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder={t(EXTRA_UI.tutor.inputPlaceholder, lang)}
              aria-label={t(EXTRA_UI.tutor.inputPlaceholder, lang)}
              className="w-full resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <button
              type="button"
              disabled={sending || !draft.trim()}
              onClick={() => sendMessage()}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-45 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Send className="h-4 w-4" />
              {t(EXTRA_UI.tutor.send, lang)}
            </button>
          </div>

          {/* Live KaTeX preview */}
          {draft.trim().length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t(EXTRA_UI.tutor.previewLabel, lang)}
              </div>
              <MathText text={draft} className="text-sm text-slate-800 dark:text-slate-100" />
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={pendingDeleteId !== null}
        title={t(EXTRA_UI.tutor.confirmDeleteTitle, lang)}
        body={t(EXTRA_UI.tutor.confirmDeleteBody, lang)}
        confirmLabel={t(EXTRA_UI.practice.confirm, lang)}
        cancelLabel={t(EXTRA_UI.practice.cancel, lang)}
        destructive
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId) {
            onDeleteSession(pendingDeleteId);
          }
          setPendingDeleteId(null);
        }}
      />
    </div>
  );
};
