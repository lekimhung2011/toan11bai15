import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LESSON_15_DATA, Lang, QuizLevel, StudyMode } from '../data/lesson15Data';
import { EXTRA_UI, t } from '../utils/i18n';
import { checkShortAnswer, formatNumber } from '../utils/mathEval';
import { ConfirmDialog } from './ConfirmDialog';
import { MathText } from './MathText';
import { StudyModeBar } from './StudyModeBar';

export interface PracticeState {
  mcq: Record<string, number>;
  tfDraft: Record<string, Record<number, boolean>>;
  tfSubmitted: Record<string, boolean>;
  saDraft: Record<string, string>;
  saChecked: Record<string, { submittedValue: string; isCorrect: boolean }>;
}

export const EMPTY_PRACTICE_STATE: PracticeState = {
  mcq: {},
  tfDraft: {},
  tfSubmitted: {},
  saDraft: {},
  saChecked: {},
};

export function computePracticeScores(state: PracticeState) {
  const { multipleChoice, trueFalse, shortAnswer, scoring } = LESSON_15_DATA.quiz;

  let partI = 0;
  let partIAnswered = 0;
  const wrongBySkill: Record<string, number> = {};

  const recordWrong = (skill: string) => {
    wrongBySkill[skill] = (wrongBySkill[skill] ?? 0) + 1;
  };

  for (const q of multipleChoice) {
    const picked = state.mcq[q.id];
    if (picked !== undefined) {
      partIAnswered++;
      if (picked === q.correctIndex) {
        partI += scoring.multipleChoice.perQuestion;
      } else {
        recordWrong(q.skill);
      }
    }
  }

  let partII = 0;
  let partIIAnswered = 0;
  for (const q of trueFalse) {
    if (state.tfSubmitted[q.id]) {
      partIIAnswered++;
      const draft = state.tfDraft[q.id] ?? {};
      let correctCount = 0;
      q.statements.forEach((st, idx) => {
        if (draft[idx] === st.isTrue) {
          correctCount++;
        } else {
          recordWrong(q.skill);
        }
      });
      const pts = scoring.trueFalse.byCorrectCount[String(correctCount)] ?? 0;
      partII = Math.round((partII + pts) * 100) / 100;
    }
  }

  let partIII = 0;
  let partIIIAnswered = 0;
  for (const q of shortAnswer) {
    const res = state.saChecked[q.id];
    if (res) {
      partIIIAnswered++;
      if (res.isCorrect) {
        partIII += scoring.shortAnswer.perQuestion;
      } else {
        recordWrong(q.skill);
      }
    }
  }

  const maxI = multipleChoice.length * scoring.multipleChoice.perQuestion;
  const maxII = trueFalse.length * (scoring.trueFalse.byCorrectCount['4'] ?? 1);
  const maxIII = shortAnswer.length * scoring.shortAnswer.perQuestion;
  const total = Math.round((partI + partII + partIII) * 100) / 100;
  const maxTotal = maxI + maxII + maxIII;
  const totalAnswered = partIAnswered + partIIAnswered + partIIIAnswered;
  const totalQuestions = multipleChoice.length + trueFalse.length + shortAnswer.length;

  let weakestSkill: string | null = null;
  let maxWrong = 0;
  for (const [skill, count] of Object.entries(wrongBySkill)) {
    if (count > maxWrong) {
      maxWrong = count;
      weakestSkill = skill;
    }
  }

  return {
    partI,
    partII,
    partIII,
    maxI,
    maxII,
    maxIII,
    total,
    maxTotal,
    totalAnswered,
    totalQuestions,
    weakestSkill,
  };
}

interface PracticeTabProps {
  lang: Lang;
  studyMode: StudyMode;
  onChangeStudyMode: (mode: StudyMode) => void;
  state: PracticeState;
  onChangeState: React.Dispatch<React.SetStateAction<PracticeState>>;
  onGoToTheorySection: (sectionId: string) => void;
  onAskTutor: (promptText: string) => void;
}

const LEVELS: Array<QuizLevel | 'all'> = ['all', 'recognition', 'comprehension', 'application'];
const LEVEL_RANK_ADVANCED: Record<QuizLevel, number> = {
  application: 0,
  comprehension: 1,
  recognition: 2,
};
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const STATEMENT_LETTERS = ['a', 'b', 'c', 'd'];

export const PracticeTab: React.FC<PracticeTabProps> = ({
  lang,
  studyMode,
  onChangeStudyMode,
  state,
  onChangeState,
  onGoToTheorySection,
  onAskTutor,
}) => {
  const { quiz, ui, sections } = LESSON_15_DATA;
  const [levelFilter, setLevelFilter] = useState<QuizLevel | 'all'>('all');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [pendingTfSubmitId, setPendingTfSubmitId] = useState<string | null>(null);
  const [emptySaHintId, setEmptySaHintId] = useState<string | null>(null);

  const filterAndOrder = <T extends { level: QuizLevel }>(list: T[]): T[] => {
    const filtered = levelFilter === 'all' ? [...list] : list.filter((x) => x.level === levelFilter);
    if (studyMode === 'advanced') {
      filtered.sort((a, b) => LEVEL_RANK_ADVANCED[a.level] - LEVEL_RANK_ADVANCED[b.level]);
    }
    return filtered;
  };

  const mcqList = useMemo(
    () => filterAndOrder(quiz.multipleChoice),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quiz.multipleChoice, levelFilter, studyMode]
  );
  const tfList = useMemo(
    () => filterAndOrder(quiz.trueFalse),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quiz.trueFalse, levelFilter, studyMode]
  );
  const saList = useMemo(
    () => filterAndOrder(quiz.shortAnswer),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quiz.shortAnswer, levelFilter, studyMode]
  );

  const scores = useMemo(() => computePracticeScores(state), [state]);
  const weakestSection = scores.weakestSkill
    ? sections.find((s) => s.id === scores.weakestSkill) ?? null
    : null;
  const progressPct = Math.round((scores.totalAnswered / Math.max(scores.totalQuestions, 1)) * 100);
  const proseSize = studyMode === 'basic' ? 'text-[1.06rem]' : 'text-[0.98rem]';

  const handleSelectMcq = (qid: string, idx: number) => {
    onChangeState((prev) => {
      if (prev.mcq[qid] !== undefined) return prev;
      return { ...prev, mcq: { ...prev.mcq, [qid]: idx } };
    });
  };

  const handleSelectTf = (qid: string, sIdx: number, val: boolean) => {
    onChangeState((prev) => {
      if (prev.tfSubmitted[qid]) return prev;
      return {
        ...prev,
        tfDraft: {
          ...prev.tfDraft,
          [qid]: { ...(prev.tfDraft[qid] ?? {}), [sIdx]: val },
        },
      };
    });
  };

  const handleRequestSubmitTf = (qid: string, totalStatements: number) => {
    const answered = Object.keys(state.tfDraft[qid] ?? {}).length;
    if (answered < totalStatements) {
      setPendingTfSubmitId(qid);
      return;
    }
    onChangeState((prev) => ({
      ...prev,
      tfSubmitted: { ...prev.tfSubmitted, [qid]: true },
    }));
  };

  const handleCheckSa = (qid: string, answer: string, acceptedAnswers: string[]) => {
    const raw = (state.saDraft[qid] ?? '').trim();
    if (!raw) {
      setEmptySaHintId(qid);
      return;
    }
    setEmptySaHintId(null);
    const isCorrect = checkShortAnswer(raw, answer, acceptedAnswers);
    onChangeState((prev) => ({
      ...prev,
      saChecked: { ...prev.saChecked, [qid]: { submittedValue: raw, isCorrect } },
    }));
  };

  const handleRetrySa = (qid: string) => {
    onChangeState((prev) => {
      const nextChecked = { ...prev.saChecked };
      delete nextChecked[qid];
      return { ...prev, saChecked: nextChecked };
    });
  };

  const handleRetryTf = (qid: string) => {
    onChangeState((prev) => {
      const nextSub = { ...prev.tfSubmitted };
      const nextDraft = { ...prev.tfDraft };
      delete nextSub[qid];
      delete nextDraft[qid];
      return { ...prev, tfSubmitted: nextSub, tfDraft: nextDraft };
    });
  };

  return (
    <div className="space-y-8">
      <StudyModeBar lang={lang} mode={studyMode} onChange={onChangeStudyMode} />

      {/* Level filter & reset bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="group">
          {LEVELS.map((lvl) => {
            const active = levelFilter === lvl;
            const label =
              lvl === 'all' ? t(EXTRA_UI.practice.allLevels, lang) : t(quiz.levels[lvl], lang);
            return (
              <button
                key={lvl}
                type="button"
                aria-pressed={active}
                onClick={() => setLevelFilter(lvl)}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-4 w-4" />
          {t(ui.buttons.retry, lang)}
        </button>
      </div>

      {studyMode === 'advanced' && (
        <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
          {t(EXTRA_UI.practice.advancedOrderNote, lang)}
        </p>
      )}

      {/* PART I: Multiple choice */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
              {t(ui.labels.partI, lang)}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t(quiz.scoring.multipleChoice.note, lang)}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-400">
            {formatNumber(scores.partI, lang, 2)} / {scores.maxI}
          </span>
        </div>

        {mcqList.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t(EXTRA_UI.practice.noItemsInLevel, lang)}
          </p>
        ) : (
          <div className="space-y-4">
            {mcqList.map((q) => {
              const originalIndex = quiz.multipleChoice.findIndex((x) => x.id === q.id) + 1;
              const picked = state.mcq[q.id];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {originalIndex} · {t(quiz.levels[q.level], lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onAskTutor(
                          `${t(EXTRA_UI.sgk.openInTutorPrompt, lang)}${t(q.question, lang)}\n${q.options
                            .map((opt, i) => `${OPTION_LETTERS[i]}. ${t(opt, lang)}`)
                            .join('\n')}`
                        )
                      }
                      className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      {t(ui.buttons.stuck, lang)}
                    </button>
                  </div>

                  <MathText
                    text={t(q.question, lang)}
                    className={`mt-2 font-medium text-slate-900 dark:text-slate-50 ${proseSize}`}
                  />

                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const isThisPicked = picked === idx;
                      const isThisCorrect = idx === q.correctIndex;
                      let stateClass =
                        'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:border-blue-500';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          stateClass =
                            'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100';
                        } else if (isThisPicked) {
                          stateClass =
                            'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-100';
                        } else {
                          stateClass =
                            'border-slate-200 bg-slate-50/60 text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectMcq(q.id, idx)}
                          className={`flex min-h-[50px] items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left transition-colors ${stateClass}`}
                        >
                          <span className="flex items-baseline gap-2.5">
                            <span className="font-mono text-sm font-semibold">
                              {OPTION_LETTERS[idx]}.
                            </span>
                            <MathText text={t(opt, lang)} as="span" className="leading-normal" />
                          </span>
                          {isAnswered && isThisCorrect && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {isAnswered && isThisPicked && !isThisCorrect && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-4 rounded-lg border p-3.5 text-sm ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50/60 text-slate-800 dark:border-emerald-900/60 dark:bg-emerald-950/25 dark:text-slate-100'
                          : 'border-rose-200 bg-rose-50/60 text-slate-800 dark:border-rose-900/60 dark:bg-rose-950/25 dark:text-slate-100'
                      }`}
                    >
                      <div
                        className={`mb-1 flex items-center gap-1.5 text-xs font-semibold ${
                          isCorrect
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        {t(isCorrect ? ui.labels.correct : ui.labels.incorrect, lang)}
                      </div>
                      <MathText text={t(q.explanation, lang)} className="text-sm" />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* PART II: True / False */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
              {t(ui.labels.partII, lang)}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t(quiz.scoring.trueFalse.note, lang)}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-400">
            {formatNumber(scores.partII, lang, 2)} / {scores.maxII}
          </span>
        </div>

        {tfList.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t(EXTRA_UI.practice.noItemsInLevel, lang)}
          </p>
        ) : (
          <div className="space-y-4">
            {tfList.map((q) => {
              const originalIndex = quiz.trueFalse.findIndex((x) => x.id === q.id) + 1;
              const draft = state.tfDraft[q.id] ?? {};
              const submitted = Boolean(state.tfSubmitted[q.id]);
              const correctCount = submitted
                ? q.statements.filter((st, idx) => draft[idx] === st.isTrue).length
                : 0;
              const stemScore = submitted
                ? quiz.scoring.trueFalse.byCorrectCount[String(correctCount)] ?? 0
                : 0;

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {originalIndex} · {t(quiz.levels[q.level], lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onAskTutor(
                          `${t(EXTRA_UI.sgk.openInTutorPrompt, lang)}${t(q.stem, lang)}\n${q.statements
                            .map((s, i) => `${STATEMENT_LETTERS[i]}) ${t(s.text, lang)}`)
                            .join('\n')}`
                        )
                      }
                      className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      {t(ui.buttons.stuck, lang)}
                    </button>
                  </div>

                  <MathText
                    text={t(q.stem, lang)}
                    className={`mt-2 font-medium text-slate-900 dark:text-slate-50 ${proseSize}`}
                  />

                  <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {q.statements.map((st, idx) => {
                      const choice = draft[idx];
                      const right = submitted && choice === st.isTrue;
                      return (
                        <div key={idx} className="space-y-2.5 p-3.5 sm:p-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-baseline gap-2 text-slate-800 dark:text-slate-100">
                              <span className="font-mono text-sm font-semibold text-slate-500 dark:text-slate-400">
                                {STATEMENT_LETTERS[idx]})
                              </span>
                              <MathText text={t(st.text, lang)} as="span" className="text-sm sm:text-[0.96rem]" />
                            </div>
                            <div className="flex shrink-0 gap-2">
                              {[true, false].map((val) => {
                                const selected = choice === val;
                                let btnCls =
                                  'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                                if (submitted) {
                                  if (st.isTrue === val) {
                                    btnCls =
                                      'border-emerald-500 bg-emerald-50 font-semibold text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-200';
                                  } else if (selected) {
                                    btnCls =
                                      'border-rose-500 bg-rose-50 font-semibold text-rose-800 dark:border-rose-400 dark:bg-rose-950/60 dark:text-rose-200';
                                  } else {
                                    btnCls =
                                      'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                                  }
                                } else if (selected) {
                                  btnCls =
                                    'border-blue-700 bg-blue-700 font-semibold text-white dark:border-blue-500 dark:bg-blue-600';
                                }

                                return (
                                  <button
                                    key={String(val)}
                                    type="button"
                                    disabled={submitted}
                                    aria-pressed={selected}
                                    onClick={() => handleSelectTf(q.id, idx, val)}
                                    className={`min-h-[44px] min-w-[74px] rounded-lg border px-3 py-2 text-sm transition-colors ${btnCls}`}
                                  >
                                    {t(val ? ui.buttons.true : ui.buttons.false, lang)}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {submitted && (
                            <div
                              className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                                right
                                  ? 'bg-emerald-50/70 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100'
                                  : 'bg-rose-50/70 text-rose-950 dark:bg-rose-950/30 dark:text-rose-100'
                              }`}
                            >
                              <span className="mr-1.5 inline-flex items-center gap-1 font-semibold">
                                {right ? (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                  <XCircle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                                )}
                                {choice === undefined
                                  ? t(EXTRA_UI.practice.unanswered, lang)
                                  : t(right ? ui.labels.correct : ui.labels.incorrect, lang)}
                                {' · '}
                                {t(st.isTrue ? ui.buttons.true : ui.buttons.false, lang)}:
                              </span>
                              <MathText text={t(st.explanation, lang)} as="span" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    {!submitted ? (
                      <button
                        type="button"
                        onClick={() => handleRequestSubmitTf(q.id, q.statements.length)}
                        className="min-h-[44px] rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        {t(ui.buttons.submit, lang)}
                      </button>
                    ) : (
                      <>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {t(EXTRA_UI.practice.correctCountOf4, lang).replace(
                            '{c}',
                            String(correctCount)
                          )}{' '}
                          ·{' '}
                          <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400">
                            +{formatNumber(stemScore, lang, 2)} {t(ui.labels.score, lang).toLowerCase()}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRetryTf(q.id)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          {t(ui.buttons.retry, lang)}
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* PART III: Short answer */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
              {t(ui.labels.partIII, lang)}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t(quiz.scoring.shortAnswer.note, lang)}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-400">
            {formatNumber(scores.partIII, lang, 2)} / {scores.maxIII}
          </span>
        </div>

        {saList.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t(EXTRA_UI.practice.noItemsInLevel, lang)}
          </p>
        ) : (
          <div className="space-y-4">
            {saList.map((q) => {
              const originalIndex = quiz.shortAnswer.findIndex((x) => x.id === q.id) + 1;
              const draftVal = state.saDraft[q.id] ?? '';
              const result = state.saChecked[q.id];

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {originalIndex} · {t(quiz.levels[q.level], lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onAskTutor(`${t(EXTRA_UI.sgk.openInTutorPrompt, lang)}${t(q.question, lang)}`)
                      }
                      className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      {t(ui.buttons.stuck, lang)}
                    </button>
                  </div>

                  <MathText
                    text={t(q.question, lang)}
                    className={`mt-2 font-medium text-slate-900 dark:text-slate-50 ${proseSize}`}
                  />

                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      value={draftVal}
                      disabled={Boolean(result)}
                      onChange={(e) => {
                        setEmptySaHintId(null);
                        const val = e.target.value;
                        onChangeState((prev) => ({
                          ...prev,
                          saDraft: { ...prev.saDraft, [q.id]: val },
                        }));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !result) {
                          handleCheckSa(q.id, q.answer, q.acceptedAnswers);
                        }
                      }}
                      placeholder={t(ui.labels.enterNumber, lang)}
                      aria-label={`${t(ui.labels.yourAnswer, lang)} ${originalIndex}`}
                      className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:outline-none disabled:bg-slate-100 sm:max-w-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:disabled:bg-slate-800"
                    />
                    {!result ? (
                      <button
                        type="button"
                        onClick={() => handleCheckSa(q.id, q.answer, q.acceptedAnswers)}
                        className="min-h-[44px] shrink-0 rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        {t(ui.buttons.check, lang)}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRetrySa(q.id)}
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <RotateCcw className="h-4 w-4" />
                        {t(EXTRA_UI.practice.checkAgainPrompt, lang)}
                      </button>
                    )}
                  </div>

                  {emptySaHintId === q.id && (
                    <p className="mt-2 text-xs text-amber-700 dark:text-amber-400">
                      {t(EXTRA_UI.practice.enterValidHint, lang)}
                    </p>
                  )}

                  {result && (
                    <div
                      className={`mt-4 rounded-lg border p-3.5 text-sm ${
                        result.isCorrect
                          ? 'border-emerald-200 bg-emerald-50/60 text-slate-800 dark:border-emerald-900/60 dark:bg-emerald-950/25 dark:text-slate-100'
                          : 'border-rose-200 bg-rose-50/60 text-slate-800 dark:border-rose-900/60 dark:bg-rose-950/25 dark:text-slate-100'
                      }`}
                    >
                      <div
                        className={`mb-1 flex flex-wrap items-center gap-2 text-xs font-semibold ${
                          result.isCorrect
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {result.isCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        <span>{t(result.isCorrect ? ui.labels.correct : ui.labels.incorrect, lang)}</span>
                        {!result.isCorrect && (
                          <span className="font-mono text-slate-700 dark:text-slate-200">
                            · {t(EXTRA_UI.practice.referenceAnswer, lang)}{' '}
                            {lang === 'vi' ? q.answer.replace('.', ',') : q.answer}
                          </span>
                        )}
                      </div>
                      <MathText text={t(q.explanation, lang)} className="text-sm" />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom score summary & targeted review recommendation */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            {t(EXTRA_UI.practice.summaryTitle, lang)}
          </h2>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {t(EXTRA_UI.practice.answeredCount, lang)}: {scores.totalAnswered}/{scores.totalQuestions}
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-300 dark:bg-blue-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500 dark:text-slate-400">I. ABCD</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {formatNumber(scores.partI, lang, 2)} / {scores.maxI}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              II. {t(ui.buttons.true, lang)}/{t(ui.buttons.false, lang)}
            </div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {formatNumber(scores.partII, lang, 2)} / {scores.maxII}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500 dark:text-slate-400">III. {t(ui.labels.yourAnswer, lang)}</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {formatNumber(scores.partIII, lang, 2)} / {scores.maxIII}
            </div>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/80 p-3 dark:border-blue-900/60 dark:bg-blue-950/40">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-300">
              {t(EXTRA_UI.practice.totalScore, lang)}
            </div>
            <div className="mt-1 font-mono text-xl font-bold tabular-nums text-blue-800 dark:text-blue-200">
              {formatNumber(scores.total, lang, 2)} / {scores.maxTotal}
            </div>
          </div>
        </div>

        {weakestSection && (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-amber-900/60 dark:bg-amber-950/30">
            <div>
              <div className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                {t(EXTRA_UI.practice.reviewTitle, lang)}
              </div>
              <p className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">
                {t(EXTRA_UI.practice.reviewBody, lang)}{' '}
                <strong className="font-semibold">{t(weakestSection.title, lang)}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGoToTheorySection(weakestSection.id)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              {t(EXTRA_UI.practice.goToSection, lang)}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {!weakestSection && scores.totalAnswered > 0 && (
          <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {t(EXTRA_UI.practice.allCorrectNote, lang)}
          </p>
        )}
      </section>

      <ConfirmDialog
        open={confirmResetOpen}
        title={t(EXTRA_UI.practice.confirmResetTitle, lang)}
        body={t(EXTRA_UI.practice.confirmResetBody, lang)}
        confirmLabel={t(EXTRA_UI.practice.confirm, lang)}
        cancelLabel={t(EXTRA_UI.practice.cancel, lang)}
        destructive
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          onChangeState(EMPTY_PRACTICE_STATE);
          setConfirmResetOpen(false);
        }}
      />

      <ConfirmDialog
        open={pendingTfSubmitId !== null}
        title={t(EXTRA_UI.practice.confirmIncompleteTitle, lang)}
        body={t(EXTRA_UI.practice.confirmIncompleteBody, lang)}
        confirmLabel={t(ui.buttons.submit, lang)}
        cancelLabel={t(EXTRA_UI.practice.cancel, lang)}
        onCancel={() => setPendingTfSubmitId(null)}
        onConfirm={() => {
          if (pendingTfSubmitId) {
            const id = pendingTfSubmitId;
            onChangeState((prev) => ({
              ...prev,
              tfSubmitted: { ...prev.tfSubmitted, [id]: true },
            }));
          }
          setPendingTfSubmitId(null);
        }}
      />
    </div>
  );
};
