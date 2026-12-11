import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Mic,
  Search,
  Square,
  Turtle,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { GlossaryTerm, LESSON_15_DATA, Lang } from '../data/lesson15Data';
import { EXTRA_UI, t } from '../utils/i18n';
import { stripVietnameseDiacritics } from '../utils/mathEval';
import {
  PronunciationScore,
  SpeechRecognitionInstance,
  extractSpeakablePhrases,
  getSpeechRecognitionCtor,
  scoreBestAlternative,
  speakEnglish,
  warmUpVoices,
} from '../utils/speech';
import { MathFormula } from './MathText';

interface GlossaryTabProps {
  lang: Lang;
}

interface ActiveSpeechState {
  itemKey: string;
  targetText: string;
  listening: boolean;
  interim: string;
  score: PronunciationScore | null;
  error: string | null;
}

export const GlossaryTab: React.FC<GlossaryTabProps> = ({ lang }) => {
  const { glossary, ui } = LESSON_15_DATA;
  const [groupFilter, setGroupFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [ttsError, setTtsError] = useState<string | null>(null);
  const [speechState, setSpeechState] = useState<ActiveSpeechState | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const latestAlternativesRef = useRef<string[]>([]);

  useEffect(() => {
    warmUpVoices();
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        // Ignore cleanup errors
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  const groupKeys = useMemo(() => Object.keys(glossary.groups), [glossary.groups]);

  const filteredTerms = useMemo(() => {
    const q = stripVietnameseDiacritics(searchQuery.trim());
    return glossary.terms.filter((term) => {
      if (groupFilter !== 'all' && term.group !== groupFilter) return false;
      if (!q) return true;
      const hay = stripVietnameseDiacritics(
        `${term.en} ${term.vi} ${term.ipa} ${term.viSound} ${term.example.en} ${term.example.vi}`
      );
      return hay.includes(q);
    });
  }, [glossary.terms, groupFilter, searchQuery]);

  const groupedTerms = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    for (const term of filteredTerms) {
      const list = map.get(term.group) ?? [];
      list.push(term);
      map.set(term.group, list);
    }
    return groupKeys
      .map((key) => ({ key, label: glossary.groups[key], items: map.get(key) ?? [] }))
      .filter((g) => g.items.length > 0);
  }, [filteredTerms, groupKeys, glossary.groups]);

  const handleSpeak = (text: string, rate: number) => {
    const ok = speakEnglish(text, rate);
    if (!ok) {
      setTtsError(t(ui.messages.speechSynthesisMissing, lang));
    } else {
      setTtsError(null);
    }
  };

  const stopRecording = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      setSpeechState((prev) => (prev ? { ...prev, listening: false } : null));
    }
  };

  const startRecording = (itemKey: string, targetText: string) => {
    if (speechState?.listening && speechState.itemKey === itemKey && speechState.targetText === targetText) {
      stopRecording();
      return;
    }

    try {
      recognitionRef.current?.abort();
    } catch {
      // Ignore abort errors
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSpeechState({
        itemKey,
        targetText,
        listening: false,
        interim: '',
        score: null,
        error: t(ui.messages.speechRecognitionMissing, lang),
      });
      return;
    }

    const recognition = new Ctor();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.continuous = false;
    recognitionRef.current = recognition;
    latestAlternativesRef.current = [];
    let errored = false;

    setSpeechState({
      itemKey,
      targetText,
      listening: true,
      interim: '',
      score: null,
      error: null,
    });

    recognition.onresult = (event) => {
      const alternatives: string[] = [];
      let interimDisplay = '';
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.length > 0) {
          interimDisplay += (interimDisplay ? ' ' : '') + res[0].transcript;
        }
      }

      const last = event.results[event.results.length - 1];
      if (last) {
        const prefixParts: string[] = [];
        for (let i = 0; i < event.results.length - 1; i++) {
          if (event.results[i][0]) prefixParts.push(event.results[i][0].transcript);
        }
        const prefix = prefixParts.join(' ');
        for (let a = 0; a < Math.min(last.length, 3); a++) {
          const combined = `${prefix} ${last[a].transcript}`.trim();
          if (combined) alternatives.push(combined);
        }
      }

      if (alternatives.length > 0) {
        latestAlternativesRef.current = alternatives;
      }

      const isFinal = Boolean(last?.isFinal);
      if (isFinal && alternatives.length > 0) {
        const evaluated = scoreBestAlternative(targetText, alternatives);
        setSpeechState({
          itemKey,
          targetText,
          listening: false,
          interim: evaluated.transcript,
          score: evaluated,
          error: null,
        });
      } else {
        setSpeechState((prev) =>
          prev && prev.itemKey === itemKey ? { ...prev, interim: interimDisplay } : prev
        );
      }
    };

    recognition.onerror = (ev) => {
      errored = true;
      let message = t(EXTRA_UI.glossary.speechGenericError, lang);
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        message = t(ui.messages.micDenied, lang);
      } else if (ev.error === 'no-speech' || ev.error === 'audio-capture') {
        message = t(EXTRA_UI.glossary.noSpeechError, lang);
      } else if (ev.error === 'aborted') {
        return;
      }
      setSpeechState({
        itemKey,
        targetText,
        listening: false,
        interim: '',
        score: null,
        error: message,
      });
    };

    recognition.onend = () => {
      if (errored) return;
      setSpeechState((prev) => {
        if (!prev || prev.itemKey !== itemKey) return prev;
        if (prev.score || prev.error) return { ...prev, listening: false };
        if (latestAlternativesRef.current.length > 0) {
          const evaluated = scoreBestAlternative(targetText, latestAlternativesRef.current);
          return {
            ...prev,
            listening: false,
            interim: evaluated.transcript,
            score: evaluated,
          };
        }
        return {
          ...prev,
          listening: false,
          error: t(EXTRA_UI.glossary.noSpeechError, lang),
        };
      });
    };

    try {
      recognition.start();
    } catch {
      setSpeechState({
        itemKey,
        targetText,
        listening: false,
        interim: '',
        score: null,
        error: t(EXTRA_UI.glossary.speechGenericError, lang),
      });
    }
  };

  const renderFeedback = (itemKey: string) => {
    if (!speechState || speechState.itemKey !== itemKey) return null;

    return (
      <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/80">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1 space-y-2">
            {speechState.listening && (
              <div className="flex items-center gap-2 font-medium text-blue-700 dark:text-blue-300">
                <Mic className="h-3.5 w-3.5 shrink-0 animate-pulse" />
                <span>{t(ui.messages.listening, lang)}</span>
              </div>
            )}

            {speechState.listening && speechState.interim && (
              <div className="text-slate-600 italic dark:text-slate-300">
                “{speechState.interim}”
              </div>
            )}

            {speechState.error && (
              <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300" role="alert">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{speechState.error}</span>
              </div>
            )}

            {speechState.score && (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      speechState.score.passed
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {speechState.score.passed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    {t(ui.labels.match, lang)}:{' '}
                    <span className="font-mono tabular-nums">{speechState.score.percent}%</span> —{' '}
                    {t(speechState.score.passed ? ui.labels.greatJob : ui.labels.tryAgain, lang)}
                  </span>
                </div>

                <div className="text-slate-600 dark:text-slate-300">
                  <span className="font-medium">{t(ui.labels.yourReading, lang)}:</span>{' '}
                  “{speechState.score.transcript}”
                </div>

                <div className="flex flex-wrap gap-1.5 font-medium">
                  {speechState.score.words.map((w, idx) => (
                    <span
                      key={idx}
                      className={`rounded px-1.5 py-0.5 ${
                        w.matched
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200'
                          : 'bg-rose-100 text-rose-900 underline decoration-rose-400 decoration-dotted dark:bg-rose-950/70 dark:text-rose-200'
                      }`}
                    >
                      {w.matched ? '✓' : '×'} {w.word}
                    </span>
                  ))}
                </div>

                {!speechState.score.passed && (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5 text-slate-600 dark:text-slate-300">
                    <span>{t(EXTRA_UI.glossary.slowTip, lang)}</span>
                    <button
                      type="button"
                      onClick={() => handleSpeak(speechState.targetText, 0.6)}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <Turtle className="h-3.5 w-3.5" />
                      {t(ui.buttons.slow, lang)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {!speechState.listening && (
            <button
              type="button"
              onClick={() => setSpeechState(null)}
              aria-label={t(EXTRA_UI.glossary.closeResult, lang)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderSpeechButtons = (itemKey: string, rawText: string, splitSlashes = false) => {
    const phrases = splitSlashes ? extractSpeakablePhrases(rawText) : [rawText.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim()];
    const hasMultiple = phrases.length > 1;

    return (
      <div className="space-y-1.5">
        {phrases.map((phrase, idx) => {
          const phraseKey = hasMultiple ? `${itemKey}__${idx}` : itemKey;
          const isThisListening = Boolean(
            speechState?.listening && speechState.itemKey === itemKey && speechState.targetText === phrase
          );
          return (
            <div key={phraseKey} className="flex flex-wrap items-center gap-1.5">
              {hasMultiple && (
                <span className="mr-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  “{phrase}”
                </span>
              )}
              <button
                type="button"
                onClick={() => handleSpeak(phrase, 1)}
                aria-label={`${t(ui.buttons.listen, lang)}: ${phrase}`}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
              >
                <Volume2 className="h-3.5 w-3.5 shrink-0" />
                <span>{t(ui.buttons.listen, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSpeak(phrase, 0.6)}
                aria-label={`${t(ui.buttons.slow, lang)}: ${phrase}`}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
              >
                <Turtle className="h-3.5 w-3.5 shrink-0" />
                <span>{t(ui.buttons.slow, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => startRecording(itemKey, phrase)}
                aria-label={`${t(isThisListening ? ui.buttons.stop : ui.buttons.record, lang)}: ${phrase}`}
                className={`inline-flex min-h-[40px] items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isThisListening
                    ? 'border-rose-600 bg-rose-600 text-white hover:bg-rose-700'
                    : 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-950'
                }`}
              >
                {isThisListening ? (
                  <>
                    <Square className="h-3 w-3 shrink-0 fill-current" />
                    <span>{t(ui.buttons.stop, lang)}</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-3.5 w-3.5 shrink-0" />
                    <span>{t(ui.buttons.record, lang)}</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Spotlight strip (highlighted in English mode) */}
      <div
        className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
          lang === 'en'
            ? 'border-blue-300 bg-blue-50/80 text-blue-950 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-100'
            : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
        }`}
      >
        <p className="text-sm leading-relaxed">{t(EXTRA_UI.glossary.englishSpotlight, lang)}</p>
        <div className="flex shrink-0 flex-wrap gap-2 text-xs font-medium">
          <a
            href="#glossary-terms"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-300/80 bg-white px-3 py-1.5 text-slate-700 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {t(EXTRA_UI.glossary.jumpTerms, lang)} ({glossary.terms.length})
          </a>
          <a
            href="#glossary-math-reading"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-300/80 bg-white px-3 py-1.5 text-slate-700 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {t(EXTRA_UI.glossary.jumpSymbols, lang)} ({glossary.mathReading.length})
          </a>
          <a
            href="#glossary-sentences"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-300/80 bg-white px-3 py-1.5 text-slate-700 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {t(EXTRA_UI.glossary.jumpSentences, lang)} ({glossary.sentences.length})
          </a>
        </div>
      </div>

      {ttsError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <span className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {ttsError}
          </span>
          <button
            type="button"
            onClick={() => setTtsError(null)}
            aria-label={t(EXTRA_UI.glossary.closeResult, lang)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Section 1: 49 Terminology Lookup */}
      <section id="glossary-terms" className="scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
            {t(EXTRA_UI.glossary.termsHeading, lang)}
          </h2>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {filteredTerms.length} / {glossary.terms.length} {t(EXTRA_UI.glossary.termsCount, lang)}
          </span>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t(ui.labels.viSound, lang)}: {t(EXTRA_UI.glossary.viSoundNote, lang)}
        </p>

        {/* Group filter + search */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="group">
            <button
              type="button"
              aria-pressed={groupFilter === 'all'}
              onClick={() => setGroupFilter('all')}
              className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                groupFilter === 'all'
                  ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t(EXTRA_UI.glossary.allGroups, lang)}
            </button>
            {groupKeys.map((gk) => {
              const active = groupFilter === gk;
              return (
                <button
                  key={gk}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGroupFilter(gk)}
                  className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {t(glossary.groups[gk], lang)}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(ui.buttons.search, lang)}
              aria-label={t(ui.buttons.search, lang)}
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white py-2 pr-10 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t(EXTRA_UI.sgk.clearSearch, lang)}
                className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {groupedTerms.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            {t(EXTRA_UI.glossary.emptyTerms, lang)}
          </div>
        ) : (
          <div className="space-y-6">
            {groupedTerms.map((group) => (
              <div key={group.key} className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {t(group.label, lang)}{' '}
                  <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
                    ({group.items.length})
                  </span>
                </h3>

                {/* Desktop table */}
                <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                      <tr>
                        <th className="w-[18%] px-4 py-3 font-medium">
                          {t(EXTRA_UI.glossary.colEnglish, lang)}
                        </th>
                        <th className="w-[15%] px-4 py-3 font-medium">
                          {t(ui.labels.meaning, lang)}
                        </th>
                        <th className="w-[15%] px-4 py-3 font-medium">{t(ui.labels.ipa, lang)}</th>
                        <th className="w-[13%] px-4 py-3 font-medium">
                          {t(ui.labels.viSound, lang)}
                        </th>
                        <th className="w-[19%] px-4 py-3 font-medium">
                          {t(ui.labels.example, lang)}
                        </th>
                        <th className="w-[20%] px-4 py-3 font-medium">
                          {t(EXTRA_UI.glossary.colActions, lang)}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {group.items.map((term) => {
                        const key = `term-${term.id}`;
                        return (
                          <React.Fragment key={term.id}>
                            <tr className="align-top">
                              <td className="px-4 py-3">
                                <div className="font-semibold text-slate-900 dark:text-slate-50">
                                  {term.en}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                  {term.pos}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-slate-800 dark:text-slate-200">
                                {term.vi}
                              </td>
                              <td className="px-4 py-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                                {term.ipa}
                              </td>
                              <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                                {term.viSound}
                              </td>
                              <td className="px-4 py-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                                <div>{term.example.en}</div>
                                <div className="mt-0.5 text-slate-500 dark:text-slate-400">
                                  {term.example.vi}
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                {renderSpeechButtons(key, term.en, true)}
                              </td>
                            </tr>
                            {speechState?.itemKey === key && (
                              <tr>
                                <td colSpan={6} className="px-4 pt-0 pb-3">
                                  {renderFeedback(key)}
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & tablet stacked cards */}
                <div className="space-y-3 lg:hidden">
                  {group.items.map((term) => {
                    const key = `term-${term.id}`;
                    return (
                      <article
                        key={term.id}
                        className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <div className="text-base font-semibold text-slate-900 dark:text-slate-50">
                            {term.en}
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {term.pos}
                          </span>
                        </div>
                        <div className="mt-1 text-sm font-medium text-blue-800 dark:text-blue-300">
                          {term.vi}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                          <span className="font-mono text-slate-700 dark:text-slate-300">
                            {term.ipa}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">
                            ≈ {term.viSound}
                          </span>
                        </div>
                        <div className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          <div>{term.example.en}</div>
                          <div className="text-slate-500 dark:text-slate-400">{term.example.vi}</div>
                        </div>
                        <div className="mt-3">{renderSpeechButtons(key, term.en, true)}</div>
                        {renderFeedback(key)}
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: How to read math symbols */}
      <section id="glossary-math-reading" className="scroll-mt-20 space-y-4">
        <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
          {t(ui.labels.mathReading, lang)}
        </h2>
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {glossary.mathReading.map((item, idx) => {
            const key = `sym-${idx}`;
            return (
              <div key={key} className="p-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
                    <div className="min-w-[140px] py-1 text-base text-slate-900 dark:text-slate-50">
                      <MathFormula latex={item.latex} />
                    </div>
                    <div className="space-y-0.5 text-sm">
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {item.say}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{item.vi}</div>
                    </div>
                  </div>
                  <div className="shrink-0">{renderSpeechButtons(key, item.say)}</div>
                </div>
                {renderFeedback(key)}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Practice sentences */}
      <section id="glossary-sentences" className="scroll-mt-20 space-y-4">
        <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
          {t(ui.labels.sentences, lang)}
        </h2>
        <div className="space-y-3">
          {glossary.sentences.map((sent, idx) => {
            const key = `sent-${sent.id}`;
            return (
              <article
                key={sent.id}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 space-y-1">
                    <div className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-50">
                      <span className="mr-2 font-mono text-xs text-slate-400">0{idx + 1}.</span>
                      {sent.en}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{sent.vi}</p>
                  </div>
                  <div className="shrink-0">{renderSpeechButtons(key, sent.en)}</div>
                </div>
                {renderFeedback(key)}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
