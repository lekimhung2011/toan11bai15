import React, { useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Search,
  X,
} from 'lucide-react';
import { LESSON_15_DATA, Lang, SgkItem, SgkKind, StudyMode } from '../data/lesson15Data';
import { EXTRA_UI, t } from '../utils/i18n';
import { stripVietnameseDiacritics } from '../utils/mathEval';
import { MathText } from './MathText';
import { StudyModeBar } from './StudyModeBar';
import { TextbookFigure } from './visuals/TextbookFigures';

interface TextbookTabProps {
  lang: Lang;
  studyMode: StudyMode;
  onChangeStudyMode: (mode: StudyMode) => void;
  doneIds: string[];
  onToggleDone: (id: string) => void;
  hintCounts: Record<string, number>;
  onRevealNextHint: (id: string, maxHints: number) => void;
  onResetHints: (id: string) => void;
  openSolutions: Record<string, boolean>;
  onToggleSolution: (id: string) => void;
  kindFilter: SgkKind | 'all';
  onChangeKindFilter: (kind: SgkKind | 'all') => void;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  highlightedId: string | null;
  relatedGroup: { sectionTitle: string; ids: string[] } | null;
  onClearRelatedGroup: () => void;
  onAskTutor: (promptText: string) => void;
}

const KIND_ORDER: Array<SgkKind | 'all'> = [
  'all',
  'activity',
  'example',
  'practice',
  'application',
  'exercise',
];

export const TextbookTab: React.FC<TextbookTabProps> = ({
  lang,
  studyMode,
  onChangeStudyMode,
  doneIds,
  onToggleDone,
  hintCounts,
  onRevealNextHint,
  onResetHints,
  openSolutions,
  onToggleSolution,
  kindFilter,
  onChangeKindFilter,
  searchQuery,
  onChangeSearchQuery,
  highlightedId,
  relatedGroup,
  onClearRelatedGroup,
  onAskTutor,
}) => {
  const { sgk, ui } = LESSON_15_DATA;
  const doneSet = useMemo(() => new Set(doneIds), [doneIds]);
  const relatedSet = useMemo(() => new Set(relatedGroup?.ids ?? []), [relatedGroup]);

  const filteredItems = useMemo(() => {
    const qNorm = stripVietnameseDiacritics(searchQuery.trim());
    return sgk.filter((item) => {
      if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
      if (!qNorm) return true;
      const haystack = stripVietnameseDiacritics(
        `${item.name.vi} ${item.name.en} ${item.problem.vi} ${item.problem.en} ${item.page}`
      );
      return haystack.includes(qNorm);
    });
  }, [sgk, kindFilter, searchQuery]);

  const groupedByPage = useMemo(() => {
    const map = new Map<number, SgkItem[]>();
    for (const item of filteredItems) {
      const arr = map.get(item.page) ?? [];
      arr.push(item);
      map.set(item.page, arr);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [filteredItems]);

  const pct = Math.round((doneIds.length / sgk.length) * 100);
  const proseSize = studyMode === 'basic' ? 'text-[1.06rem]' : 'text-[0.98rem]';

  return (
    <div className="space-y-6">
      <StudyModeBar lang={lang} mode={studyMode} onChange={onChangeStudyMode} />

      {/* Progress strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-slate-900 dark:text-slate-50">
            {t(EXTRA_UI.sgk.progressLabel, lang)}
          </span>
          <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-400">
            {doneIds.length} / {sgk.length} {t(EXTRA_UI.sgk.itemsDone, lang)} ({pct}%)
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-300 dark:bg-blue-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Filters and search */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="group">
          {KIND_ORDER.map((k) => {
            const active = kindFilter === k;
            const count = k === 'all' ? sgk.length : sgk.filter((x) => x.kind === k).length;
            const label = k === 'all' ? t(EXTRA_UI.sgk.allKinds, lang) : t(EXTRA_UI.sgk.kinds[k], lang);
            return (
              <button
                key={k}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeKindFilter(k)}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label} <span className="font-mono text-xs opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearchQuery(e.target.value)}
            placeholder={t(EXTRA_UI.sgk.searchPlaceholder, lang)}
            aria-label={t(EXTRA_UI.sgk.searchPlaceholder, lang)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white py-2 pr-10 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearchQuery('')}
              aria-label={t(EXTRA_UI.sgk.clearSearch, lang)}
              className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Active related-section context strip */}
      {relatedGroup && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-200 bg-blue-50/80 px-4 py-2.5 text-sm text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200">
          <span>
            {t(EXTRA_UI.sgk.relatedBanner, lang)}{' '}
            <strong className="font-semibold">{relatedGroup.sectionTitle}</strong>
          </span>
          <button
            type="button"
            onClick={onClearRelatedGroup}
            className="min-h-[36px] rounded-md px-2.5 py-1 text-xs font-semibold text-blue-800 underline-offset-2 hover:underline dark:text-blue-300"
          >
            {t(EXTRA_UI.sgk.clearRelated, lang)}
          </button>
        </div>
      )}

      {/* Empty state */}
      {groupedByPage.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">{t(EXTRA_UI.sgk.emptyResult, lang)}</p>
          <button
            type="button"
            onClick={() => {
              onChangeKindFilter('all');
              onChangeSearchQuery('');
            }}
            className="mt-4 min-h-[44px] rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 dark:bg-blue-600"
          >
            {t(EXTRA_UI.sgk.resetFilters, lang)}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByPage.map(([page, items]) => (
            <section key={page} className="space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="shrink-0 font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {t(ui.labels.page, lang)} {page}
                </h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="shrink-0 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  {items.length}
                </span>
              </div>

              <div className="space-y-4">
                {items.map((item) => {
                  const isDone = doneSet.has(item.id);
                  const shownHints = hintCounts[item.id] ?? 0;
                  const totalHints = item.hints.length;
                  const isSolOpen = Boolean(openSolutions[item.id]);
                  const isFocused = highlightedId === item.id;
                  const isRelated = relatedSet.has(item.id);

                  return (
                    <article
                      key={item.id}
                      id={`sgk-${item.id}`}
                      className={`scroll-mt-20 rounded-xl border bg-white p-5 transition-colors sm:p-6 dark:bg-slate-900 ${
                        isFocused
                          ? 'border-blue-600 ring-2 ring-blue-500/25 dark:border-blue-400'
                          : isRelated
                          ? 'border-blue-300 dark:border-blue-800'
                          : isDone
                          ? 'border-emerald-200 dark:border-emerald-900/60'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {/* Title + quiet metadata row */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                            <span>{t(EXTRA_UI.sgk.kinds[item.kind], lang)}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {t(ui.labels.page, lang)} {item.page}
                            </span>
                            {isDone && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  {t(EXTRA_UI.sgk.completed, lang)}
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                            {t(item.name, lang)}
                          </h3>
                        </div>

                        <button
                          type="button"
                          aria-pressed={isDone}
                          onClick={() => onToggleDone(item.id)}
                          className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                            isDone
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-400" />
                          )}
                          {isDone ? t(EXTRA_UI.sgk.completed, lang) : t(ui.buttons.markDone, lang)}
                        </button>
                      </div>

                      {/* Problem statement */}
                      <div className="mt-3">
                        <MathText
                          text={t(item.problem, lang)}
                          className={`text-slate-800 dark:text-slate-100 ${proseSize}`}
                        />
                      </div>

                      {/* Interactive textbook figure if available */}
                      {item.figure && <TextbookFigure figure={item.figure} lang={lang} />}

                      {/* Action bar */}
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        {totalHints > 0 && (
                          <button
                            type="button"
                            disabled={shownHints >= totalHints}
                            onClick={() => onRevealNextHint(item.id, totalHints)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-amber-300/90 bg-amber-50 px-3.5 py-2 text-sm font-medium text-amber-900 transition-colors hover:bg-amber-100 disabled:opacity-55 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950/70"
                          >
                            <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                            <span>
                              {shownHints === 0
                                ? t(ui.buttons.hint, lang)
                                : `${t(ui.buttons.nextHint, lang)} (${shownHints}/${totalHints})`}
                            </span>
                          </button>
                        )}

                        {shownHints > 0 && (
                          <button
                            type="button"
                            onClick={() => onResetHints(item.id)}
                            className="min-h-[44px] px-2 text-xs font-medium text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
                          >
                            {t(EXTRA_UI.sgk.hideHints, lang)}
                          </button>
                        )}

                        <button
                          type="button"
                          aria-expanded={isSolOpen}
                          onClick={() => onToggleSolution(item.id)}
                          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                            isSolOpen
                              ? 'border border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200/70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                              : 'bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                          }`}
                        >
                          {isSolOpen ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          {t(isSolOpen ? ui.buttons.hideSolution : ui.buttons.showSolution, lang)}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onAskTutor(
                              `${t(EXTRA_UI.sgk.openInTutorPrompt, lang)}[${t(item.name, lang)} — ${t(ui.labels.page, lang)} ${item.page}]\n${t(item.problem, lang)}`
                            )
                          }
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-300"
                        >
                          <HelpCircle className="h-4 w-4 shrink-0" />
                          {t(ui.buttons.stuck, lang)}
                        </button>
                      </div>

                      {/* Revealed step-by-step hints */}
                      {shownHints > 0 && (
                        <div className="mt-4 space-y-2">
                          {item.hints.slice(0, shownHints).map((hint, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg border border-amber-200/80 bg-amber-50/70 p-3.5 text-sm text-slate-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-slate-100"
                            >
                              <div className="mb-1 text-xs font-semibold text-amber-900 dark:text-amber-300">
                                {t(ui.labels.hint, lang)} {idx + 1}/{totalHints}
                              </div>
                              <MathText text={t(hint, lang)} className="text-sm" />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Detailed solution */}
                      {isSolOpen && (
                        <div className="mt-4 rounded-xl border border-emerald-200/90 bg-emerald-50/55 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/25">
                          <div className="mb-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                            {t(ui.labels.solution, lang)}
                          </div>
                          <MathText
                            text={t(item.solution, lang)}
                            className={`text-slate-800 dark:text-slate-100 ${proseSize}`}
                          />
                          {item.authorNote && (
                            <p className="mt-3 border-t border-emerald-200/70 pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-emerald-900/50 dark:text-slate-400">
                              <span className="font-semibold text-slate-700 dark:text-slate-300">
                                {t(EXTRA_UI.sgk.compilerLabel, lang)}:
                              </span>{' '}
                              {t(item.authorNote, lang)}
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
