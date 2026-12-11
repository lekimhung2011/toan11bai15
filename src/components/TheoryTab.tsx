import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Info,
  Lightbulb,
  Scale,
  Sigma,
  Sparkles,
} from 'lucide-react';
import { LESSON_15_DATA, Lang, LessonSection, StudyMode, TheoryKind } from '../data/lesson15Data';
import { EXTRA_UI, t } from '../utils/i18n';
import { MathText } from './MathText';
import { StudyModeBar } from './StudyModeBar';
import { SequenceExplorer } from './visuals/SequenceExplorer';
import { GeometricSeriesExplorer } from './visuals/GeometricSeriesExplorer';

interface TheoryTabProps {
  lang: Lang;
  studyMode: StudyMode;
  onChangeStudyMode: (mode: StudyMode) => void;
  collapsedSections: Record<string, boolean>;
  onToggleSection: (id: string) => void;
  onJumpToSgk: (itemId: string, relatedGroup?: { sectionTitle: string; ids: string[] }) => void;
  onOpenSeqInLab: (seqId: string) => void;
  onJumpToSource: (sourceId: string) => void;
  highlightedId: string | null;
}

const THEORY_STYLE: Record<
  TheoryKind,
  { wrapper: string; label: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  def: {
    wrapper: 'border-indigo-200/80 bg-indigo-50/55 dark:border-indigo-900/60 dark:bg-indigo-950/30',
    label: 'text-indigo-800 dark:text-indigo-300',
    Icon: BookOpen,
  },
  rule: {
    wrapper: 'border-teal-200/80 bg-teal-50/55 dark:border-teal-900/60 dark:bg-teal-950/30',
    label: 'text-teal-800 dark:text-teal-300',
    Icon: Scale,
  },
  formula: {
    wrapper: 'border-blue-200/80 bg-blue-50/55 dark:border-blue-900/60 dark:bg-blue-950/30',
    label: 'text-blue-800 dark:text-blue-300',
    Icon: Sigma,
  },
  note: {
    wrapper: 'border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60',
    label: 'text-slate-700 dark:text-slate-300',
    Icon: Info,
  },
};

export const TheoryTab: React.FC<TheoryTabProps> = ({
  lang,
  studyMode,
  onChangeStudyMode,
  collapsedSections,
  onToggleSection,
  onJumpToSgk,
  onOpenSeqInLab,
  onJumpToSource,
  highlightedId,
}) => {
  const { meta, sections, extras, sgk, ui } = LESSON_15_DATA;
  const [expandedDefs, setExpandedDefs] = useState<Record<string, boolean>>({});
  const [expandedTips, setExpandedTips] = useState<Record<string, boolean>>({});
  const [embeddedSeq1a, setEmbeddedSeq1a] = useState('sl-1');
  const [embeddedSeq1b, setEmbeddedSeq1b] = useState('sl-3');
  const [embeddedSeq4, setEmbeddedSeq4] = useState('sl-10');

  const isBasic = studyMode === 'basic';
  const isAdvanced = studyMode === 'advanced';
  const proseSize = isBasic ? 'text-[1.06rem]' : 'text-[0.98rem]';

  const getRelatedNames = (ids: string[]) =>
    ids
      .map((id) => sgk.find((item) => item.id === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .map((item) => t(item.name, lang));

  const renderSectionInteractive = (section: LessonSection) => {
    if (section.id === 'sec-1a') {
      return (
        <div className="space-y-2 pt-1">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {t(EXTRA_UI.theory.epsilonDetector, lang)}
          </div>
          <SequenceExplorer
            lang={lang}
            presetFilter="finite"
            selectedId={embeddedSeq1a}
            onSelectId={setEmbeddedSeq1a}
            compact
            onJumpToSource={onJumpToSource}
          />
        </div>
      );
    }
    if (section.id === 'sec-1b') {
      return (
        <div className="space-y-2 pt-1">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {t(EXTRA_UI.theory.epsilonDetector, lang)}
          </div>
          <SequenceExplorer
            lang={lang}
            presetFilter="finite"
            selectedId={embeddedSeq1b}
            onSelectId={setEmbeddedSeq1b}
            compact
            onJumpToSource={onJumpToSource}
          />
        </div>
      );
    }
    if (section.id === 'sec-3') {
      return (
        <div className="space-y-2 pt-1">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {t(EXTRA_UI.theory.partialSumTool, lang)}
          </div>
          <GeometricSeriesExplorer
            lang={lang}
            compact
            onJumpToSource={onJumpToSource}
          />
        </div>
      );
    }
    if (section.id === 'sec-4') {
      return (
        <div className="space-y-2 pt-1">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {t(EXTRA_UI.theory.thresholdTool, lang)}
          </div>
          <SequenceExplorer
            lang={lang}
            presetFilter="infinite"
            selectedId={embeddedSeq4}
            onSelectId={setEmbeddedSeq4}
            compact
            onJumpToSource={onJumpToSource}
          />
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <StudyModeBar lang={lang} mode={studyMode} onChange={onChangeStudyMode} />

      {/* Opening paradox + learning objectives */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t(EXTRA_UI.theory.openingTitle, lang)} · {t(ui.labels.page, lang)} {meta.opening.page}
            </div>
            <MathText
              text={t(meta.opening.problem, lang)}
              className={`mt-3 text-slate-800 dark:text-slate-200 ${proseSize}`}
            />
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onJumpToSgk(meta.opening.answerRef)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              {t(EXTRA_UI.theory.viewAnswer, lang)}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            {t(EXTRA_UI.theory.objectivesTitle, lang)}
          </h2>
          <ol className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {meta.objectives.map((obj, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                  0{idx + 1}.
                </span>
                <span>{t(obj, lang)}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Quick section anchors */}
      <nav
        aria-label={t(ui.tabs.theory, lang)}
        className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        {sections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => {
              if (collapsedSections[sec.id]) onToggleSection(sec.id);
              const el = document.getElementById(sec.id);
              el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[40px] shrink-0 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-300"
          >
            {t(sec.title, lang)}
          </button>
        ))}
      </nav>

      {/* 5 Main theory section cards */}
      <div className="space-y-6">
        {sections.map((sec) => {
          const isCollapsed = Boolean(collapsedSections[sec.id]);
          const showTheory = !isBasic || Boolean(expandedDefs[sec.id]);
          const showTips = isAdvanced || Boolean(expandedTips[sec.id]);
          const relatedNames = getRelatedNames(sec.exampleIds);
          const isHighlighted = highlightedId === sec.id;

          return (
            <article
              key={sec.id}
              id={sec.id}
              className={`scroll-mt-20 rounded-xl border bg-white transition-colors dark:bg-slate-900 ${
                isHighlighted
                  ? 'border-blue-600 ring-2 ring-blue-500/20 dark:border-blue-400'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <button
                type="button"
                aria-expanded={!isCollapsed}
                aria-label={t(isCollapsed ? EXTRA_UI.theory.expandSection : EXTRA_UI.theory.collapseSection, lang)}
                onClick={() => onToggleSection(sec.id)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t(ui.labels.page, lang)} {sec.pages}
                  </div>
                  <h2 className="mt-0.5 font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
                    {t(sec.title, lang)}
                  </h2>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                  {isCollapsed ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
                </span>
              </button>

              {!isCollapsed && (
                <div className="space-y-5 border-t border-slate-100 px-5 py-5 sm:px-6 dark:border-slate-800/80">
                  {/* 1. In plain words */}
                  <div
                    className={`rounded-xl border border-sky-200/90 bg-sky-50/85 p-4 dark:border-sky-900/60 dark:bg-sky-950/35 ${
                      isBasic ? 'ring-1 ring-sky-300/60 dark:ring-sky-700/50' : ''
                    }`}
                  >
                    <div className="mb-1 text-xs font-semibold text-sky-800 dark:text-sky-300">
                      {t(ui.labels.plain, lang)}
                    </div>
                    <MathText
                      text={t(sec.plain, lang)}
                      className={`text-slate-800 dark:text-slate-100 ${isBasic ? 'text-[1.09rem]' : proseSize}`}
                    />
                  </div>

                  {/* 2. Definitions, rules, formulas, notes */}
                  {isBasic && (
                    <button
                      type="button"
                      aria-expanded={showTheory}
                      onClick={() =>
                        setExpandedDefs((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }))
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      {t(showTheory ? EXTRA_UI.theory.hideFullDef : EXTRA_UI.theory.showFullDef, lang)}
                      {showTheory ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  )}

                  {showTheory && (
                    <div className="space-y-3">
                      {sec.theory.map((block, idx) => {
                        const style = THEORY_STYLE[block.kind];
                        const Icon = style.Icon;
                        return (
                          <div
                            key={idx}
                            className={`rounded-xl border p-4 ${style.wrapper}`}
                          >
                            <div className={`mb-1.5 flex items-center gap-2 text-sm font-semibold ${style.label}`}>
                              <Icon className="h-4 w-4 shrink-0" />
                              <MathText text={t(block.title, lang)} as="span" className="leading-snug" />
                              <span className="text-xs font-normal opacity-75">
                                · {t(EXTRA_UI.theory.kindLabels[block.kind], lang)}
                              </span>
                            </div>
                            <MathText
                              text={t(block.body, lang)}
                              className={`text-slate-800 dark:text-slate-100 ${proseSize}`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 3. Method tip & common pitfall */}
                  {!isAdvanced && (
                    <button
                      type="button"
                      aria-expanded={showTips}
                      onClick={() =>
                        setExpandedTips((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }))
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-blue-700 transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      <Lightbulb className="h-4 w-4" />
                      {t(showTips ? EXTRA_UI.theory.hideTips : EXTRA_UI.theory.showTips, lang)}
                      {showTips ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  )}

                  {showTips && (
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-xl border border-amber-200/90 bg-amber-50/80 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                        <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
                          <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          {t(ui.labels.method, lang)}
                        </div>
                        <MathText
                          text={t(sec.method, lang)}
                          className="text-sm text-slate-800 dark:text-slate-200"
                        />
                      </div>

                      <div className="rounded-xl border border-rose-200/90 bg-rose-50/80 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
                        <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-rose-900 dark:text-rose-300">
                          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          {t(ui.labels.pitfall, lang)}
                        </div>
                        <MathText
                          text={t(sec.pitfall, lang)}
                          className="text-sm text-slate-800 dark:text-slate-200"
                        />
                      </div>
                    </div>
                  )}

                  {/* 4. Embedded interactive visual matching section */}
                  {renderSectionInteractive(sec)}

                  {/* 5. Jump to related SGK items */}
                  <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/80">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {relatedNames.join(' · ')}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToSgk(sec.exampleIds[0], {
                          sectionTitle: t(sec.title, lang),
                          ids: sec.exampleIds,
                        })
                      }
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-950"
                    >
                      {t(EXTRA_UI.theory.doRelated, lang)} ({sec.exampleIds.length})
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Extras: Did you know? (p. 110) */}
      <section className="space-y-4 pt-2">
        <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
          {t(EXTRA_UI.theory.didYouKnow, lang)}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {extras.map((extra) => {
            const isHighlighted = highlightedId === extra.id;
            return (
              <article
                key={extra.id}
                id={extra.id}
                className={`scroll-mt-20 flex flex-col justify-between rounded-xl border bg-white p-5 sm:p-6 dark:bg-slate-900 ${
                  isHighlighted
                    ? 'border-blue-600 ring-2 ring-blue-500/20 dark:border-blue-400'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    <span>
                      {t(ui.labels.page, lang)} {extra.page}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {t(extra.title, lang)}
                  </h3>
                  <MathText
                    text={t(extra.body, lang)}
                    className="mt-3 text-sm text-slate-700 dark:text-slate-300"
                  />
                </div>

                {extra.id === 'extra-fibonacci' && (
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onOpenSeqInLab('sl-13')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300 dark:hover:bg-slate-700"
                    >
                      <FlaskConical className="h-4 w-4" />
                      {t(EXTRA_UI.theory.openFibInLab, lang)}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
