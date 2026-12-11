import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { LESSON_15_DATA, Lang, SeqLabItem } from '../../data/lesson15Data';
import { EXTRA_UI, t } from '../../utils/i18n';
import {
  compileSequenceExpr,
  findEpsilonN,
  findThresholdN,
  formatEpsilon,
  formatNumber,
  parseNumericAnswer,
  sampleSequence,
  signedLogTransform,
} from '../../utils/mathEval';
import { MathFormula, MathText } from '../MathText';

interface SequenceExplorerProps {
  lang: Lang;
  presetFilter?: 'finite' | 'infinite' | 'all';
  selectedId?: string;
  onSelectId?: (id: string) => void;
  compact?: boolean;
  allowCustom?: boolean;
  onJumpToSource?: (sourceId: string) => void;
}

const EPSILON_PRESETS = [0.5, 0.1, 0.05, 0.01, 0.001, 0.0001];

function defaultThresholdRange(seq: SeqLabItem): { min: number; max: number; step: number; presets: number[] } {
  if (seq.id === 'sl-10') {
    return { min: 100, max: 500000, step: 100, presets: [1000, 10000, 50000, 200000] };
  }
  if (seq.id === 'sl-9') {
    return { min: 10, max: 3500, step: 10, presets: [50, 250, 1000, 2500] };
  }
  return { min: 5, max: 200, step: 1, presets: [10, 25, 50, 80] };
}

export const SequenceExplorer: React.FC<SequenceExplorerProps> = ({
  lang,
  presetFilter = 'all',
  selectedId: controlledId,
  onSelectId,
  compact = false,
  allowCustom = false,
  onJumpToSource,
}) => {
  const options = useMemo(() => {
    if (presetFilter === 'all') return LESSON_15_DATA.seqLab;
    return LESSON_15_DATA.seqLab.filter((item) => item.kind === presetFilter);
  }, [presetFilter]);

  const [internalId, setInternalId] = useState<string>(controlledId ?? options[0]?.id ?? 'sl-1');
  const activeId = controlledId ?? internalId;

  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customExprDraft, setCustomExprDraft] = useState('(3*n - 1)/(n + 2)');
  const [customNMinDraft, setCustomNMinDraft] = useState('1');
  const [customNMaxDraft, setCustomNMaxDraft] = useState('60');
  const [customLimitDraft, setCustomLimitDraft] = useState('3');
  const [customError, setCustomError] = useState<string | null>(null);
  const [customSeq, setCustomSeq] = useState<SeqLabItem | null>(null);

  const activeSeq: SeqLabItem = useMemo(() => {
    if (isCustomMode && customSeq) return customSeq;
    return options.find((s) => s.id === activeId) ?? options[0] ?? LESSON_15_DATA.seqLab[0];
  }, [isCustomMode, customSeq, options, activeId]);

  // Log10(epsilon) in [-4, 0], default -2 => epsilon = 0.01 (shows N = 101 immediately on sl-1)
  const [logEps, setLogEps] = useState<number>(-2);
  const epsilon = useMemo(() => {
    const raw = Math.pow(10, logEps);
    return Number(raw.toPrecision(3));
  }, [logEps]);

  const [thresholdM, setThresholdM] = useState<number>(activeSeq.threshold ?? 100);
  const [useLogY, setUseLogY] = useState<boolean>(activeSeq.id === 'sl-10');
  const [extendToN, setExtendToN] = useState<boolean>(true);
  const [hoveredN, setHoveredN] = useState<number | null>(null);

  useEffect(() => {
    setThresholdM(activeSeq.threshold ?? 100);
    setUseLogY(activeSeq.id === 'sl-10');
    setHoveredN(null);
  }, [activeSeq.id, activeSeq.threshold]);

  const handleChoosePreset = (id: string) => {
    setIsCustomMode(false);
    setInternalId(id);
    onSelectId?.(id);
  };

  const handleApplyCustom = () => {
    const expr = customExprDraft.trim();
    if (!expr) {
      setCustomError(t(EXTRA_UI.lab.customErrorEmpty, lang));
      return;
    }
    const { error } = compileSequenceExpr(expr);
    if (error) {
      setCustomError(t(EXTRA_UI.lab.customErrorInvalid, lang));
      return;
    }
    const nMin = Math.max(0, Math.min(500, Math.floor(Number(customNMinDraft) || 1)));
    const nMax = Math.max(nMin + 5, Math.min(nMin + 300, Math.floor(Number(customNMaxDraft) || 60)));
    const testPts = sampleSequence(expr, nMin, Math.min(nMax, nMin + 20));
    if (testPts.length === 0) {
      setCustomError(t(EXTRA_UI.lab.customErrorNoValues, lang));
      return;
    }

    const trimmedLimit = customLimitDraft.trim();
    let parsedLimit: number | null = null;
    if (trimmedLimit !== '') {
      parsedLimit = parseNumericAnswer(trimmedLimit);
      if (parsedLimit === null) {
        setCustomError(t(EXTRA_UI.lab.customLimitInvalid, lang));
        return;
      }
    }

    setCustomError(null);
    setCustomSeq({
      id: 'custom',
      latex: `u_n = \\text{${expr.replace(/[\\{}]/g, '')}}`,
      expr,
      nMin,
      nMax,
      kind: parsedLimit !== null ? 'finite' : 'none',
      limit: parsedLimit !== null ? String(parsedLimit) : null,
      limitValue: parsedLimit,
      note: {
        vi: `Dãy tự nhập: u_n = ${expr}.`,
        en: `Custom sequence: u_n = ${expr}.`,
      },
      sourceId: '',
    });
    setIsCustomMode(true);
  };

  const epsilonResult = useMemo(() => {
    if (activeSeq.kind !== 'finite' || activeSeq.limitValue === null) return null;
    return findEpsilonN(activeSeq.expr, activeSeq.limitValue, activeSeq.nMin, activeSeq.nMax, epsilon);
  }, [activeSeq, epsilon]);

  const thresholdResult = useMemo(() => {
    if (activeSeq.kind !== 'infinite') return null;
    return findThresholdN(activeSeq.expr, thresholdM, activeSeq.nMin, activeSeq.nMax);
  }, [activeSeq, thresholdM]);

  const canExtendToN = useMemo(() => {
    const targetN = activeSeq.kind === 'finite' ? epsilonResult?.foundN : thresholdResult?.foundN;
    return targetN !== null && targetN !== undefined && targetN > activeSeq.nMax && targetN <= 260;
  }, [activeSeq, epsilonResult, thresholdResult]);

  const plotNMax = useMemo(() => {
    const targetN = activeSeq.kind === 'finite' ? epsilonResult?.foundN : thresholdResult?.foundN;
    if (extendToN && targetN && targetN > activeSeq.nMax && targetN <= 260) {
      return Math.min(275, targetN + 15);
    }
    return activeSeq.nMax;
  }, [activeSeq, epsilonResult, thresholdResult, extendToN]);

  const points = useMemo(
    () => sampleSequence(activeSeq.expr, activeSeq.nMin, plotNMax),
    [activeSeq.expr, activeSeq.nMin, plotNMax]
  );

  const defaultPointsForTable = useMemo(() => {
    if (compact) return [];
    const base = sampleSequence(activeSeq.expr, activeSeq.nMin, activeSeq.nMax);
    return base;
  }, [compact, activeSeq.expr, activeSeq.nMin, activeSeq.nMax]);

  const showLogToggle = useMemo(() => {
    if (points.length === 0) return false;
    const maxAbs = Math.max(...points.map((p) => Math.abs(p.y)));
    return maxAbs >= 30 || activeSeq.kind === 'infinite';
  }, [points, activeSeq.kind]);

  const mapY = (y: number) => (useLogY ? signedLogTransform(y) : y);

  // SVG viewport calculations
  const width = 660;
  const height = compact ? 245 : 310;
  const pad = { top: 20, right: 24, bottom: 36, left: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const { yMinT, yMaxT, yTicks } = useMemo(() => {
    const extras: number[] = [];
    if (activeSeq.kind === 'finite' && activeSeq.limitValue !== null) {
      extras.push(activeSeq.limitValue, activeSeq.limitValue - epsilon, activeSeq.limitValue + epsilon);
    }
    if (activeSeq.kind === 'infinite') {
      extras.push(thresholdM);
    }
    const vals = points.map((p) => mapY(p.y)).concat(extras.map((v) => mapY(v)));
    if (vals.length === 0) {
      return { yMinT: -1, yMaxT: 1, yTicks: [-1, 0, 1] };
    }
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const span = Math.max(maxV - minV, useLogY ? 0.3 : 0.08);
    const lo = minV - span * 0.14;
    const hi = maxV + span * 0.14;
    const tickCount = 5;
    const ticks: number[] = [];
    for (let i = 0; i <= tickCount; i++) {
      ticks.push(lo + ((hi - lo) * i) / tickCount);
    }
    return { yMinT: lo, yMaxT: hi, yTicks: ticks };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points, activeSeq.kind, activeSeq.limitValue, epsilon, thresholdM, useLogY]);

  const invMapY = (yt: number) => {
    if (!useLogY) return yt;
    return Math.sign(yt) * (Math.pow(10, Math.abs(yt)) - 1);
  };

  const toX = (n: number) =>
    pad.left + ((n - activeSeq.nMin) / Math.max(plotNMax - activeSeq.nMin, 1)) * plotW;
  const toY = (yRaw: number) => {
    const yt = mapY(yRaw);
    const clamped = Math.max(yMinT, Math.min(yMaxT, yt));
    return pad.top + ((yMaxT - clamped) / Math.max(yMaxT - yMinT, 1e-9)) * plotH;
  };

  const xTicks = useMemo(() => {
    const total = plotNMax - activeSeq.nMin;
    const step = Math.max(1, Math.ceil(total / 6 / 5) * 5);
    const arr: number[] = [activeSeq.nMin];
    let cur = Math.ceil((activeSeq.nMin + 1) / step) * step;
    while (cur < plotNMax) {
      arr.push(cur);
      cur += step;
    }
    if (arr[arr.length - 1] !== plotNMax) arr.push(plotNMax);
    return arr;
  }, [activeSeq.nMin, plotNMax]);

  const activePoint =
    hoveredN !== null
      ? points.find((p) => p.n === hoveredN) ?? null
      : points[Math.min(4, points.length - 1)] ?? null;

  const thresholdCfg = defaultThresholdRange(activeSeq);
  const foundN = activeSeq.kind === 'finite' ? epsilonResult?.foundN ?? null : thresholdResult?.foundN ?? null;

  const tableRows = useMemo(() => {
    if (defaultPointsForTable.length <= 15) {
      return { split: false, head: defaultPointsForTable, tail: [] as typeof defaultPointsForTable };
    }
    return {
      split: true,
      head: defaultPointsForTable.slice(0, 10),
      tail: defaultPointsForTable.slice(-5),
    };
  }, [defaultPointsForTable]);

  const picker = (
    <div className={compact ? 'mb-4' : 'space-y-2'}>
      <div className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        {t(EXTRA_UI.lab.selectSequence, lang)}
      </div>
      <div
        className={
          compact
            ? 'flex gap-2 overflow-x-auto pb-1 no-scrollbar'
            : 'grid max-h-[380px] gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:max-h-[540px] lg:grid-cols-1'
        }
      >
        {options.map((seq) => {
          const isSelected = !isCustomMode && seq.id === activeSeq.id;
          return (
            <button
              key={seq.id}
              type="button"
              onClick={() => handleChoosePreset(seq.id)}
              className={`flex min-h-[44px] shrink-0 flex-col items-start justify-center rounded-lg border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/90 text-slate-900 dark:border-blue-400 dark:bg-blue-950/50 dark:text-slate-50'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700'
              }`}
            >
              <span className="leading-snug">
                <MathFormula latex={seq.latex} />
              </span>
              {(seq.isCounterexample || seq.isExtension) && (
                <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {[
                    seq.isCounterexample ? t(EXTRA_UI.lab.counterexample, lang) : null,
                    seq.isExtension ? t(EXTRA_UI.lab.extension, lang) : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  const stage = (
    <div className="min-w-0 space-y-4">
      {/* Header formula & axis toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-base font-medium text-slate-900 sm:text-lg dark:text-slate-50">
            {isCustomMode ? (
              <span className="font-mono text-base">uₙ = {activeSeq.expr}</span>
            ) : (
              <MathFormula latex={activeSeq.latex} />
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span>
              n ∈ [{activeSeq.nMin}; {plotNMax}]
            </span>
            {activeSeq.limit && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 dark:text-slate-200">
                  {t(EXTRA_UI.lab.limitLabel, lang)}: <MathFormula latex={activeSeq.limit} />
                </span>
              </>
            )}
            {activeSeq.isCounterexample && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-rose-700 dark:text-rose-400">
                  {t(EXTRA_UI.lab.counterexample, lang)}
                </span>
              </>
            )}
            {activeSeq.isExtension && (
              <>
                <span aria-hidden="true">·</span>
                <span>{t(EXTRA_UI.lab.extension, lang)}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canExtendToN && (
            <button
              type="button"
              onClick={() => setExtendToN((v) => !v)}
              className="min-h-[38px] whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {t(extendToN ? EXTRA_UI.lab.defaultRange : EXTRA_UI.lab.fitToN, lang)}
            </button>
          )}
          {showLogToggle && (
            <button
              type="button"
              aria-pressed={useLogY}
              onClick={() => setUseLogY((v) => !v)}
              className={`min-h-[38px] whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                useLogY
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {t(useLogY ? EXTRA_UI.lab.yLog : EXTRA_UI.lab.yLinear, lang)}
            </button>
          )}
        </div>
      </div>

      {/* Controls: Epsilon (finite) or Threshold M (infinite) */}
      {activeSeq.kind === 'finite' && activeSeq.limitValue !== null && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <label htmlFor={`eps-slider-${activeSeq.id}-${compact ? 'c' : 'f'}`} className="font-medium text-slate-800 dark:text-slate-100">
              {t(EXTRA_UI.lab.epsilonLabel, lang)}
            </label>
            <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
              ε = {formatEpsilon(epsilon, lang)}
            </span>
          </div>
          <input
            id={`eps-slider-${activeSeq.id}-${compact ? 'c' : 'f'}`}
            type="range"
            min={-4}
            max={0}
            step={0.02}
            value={logEps}
            onChange={(e) => setLogEps(Number(e.target.value))}
            className="h-2 w-full"
          />
          <div className="flex flex-wrap gap-1.5">
            {EPSILON_PRESETS.map((val) => {
              const selected = Math.abs(epsilon - val) < val * 0.02;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setLogEps(Math.log10(val))}
                  className={`min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors ${
                    selected
                      ? 'border-blue-600 bg-blue-700 text-white dark:border-blue-400 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {formatEpsilon(val, lang)}
                </button>
              );
            })}
          </div>
          <div
            className={`flex items-start gap-2 rounded-lg p-2.5 text-sm ${
              epsilonResult?.foundN !== null
                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                : 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
            }`}
          >
            {epsilonResult?.foundN !== null ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            )}
            <span>
              {epsilonResult?.foundN !== null && epsilonResult ? (
                <>
                  {t(EXTRA_UI.lab.foundNPrefix, lang)}{' '}
                  <strong className="font-mono font-bold tabular-nums">
                    N = {epsilonResult.foundN}
                  </strong>{' '}
                  {t(EXTRA_UI.lab.foundNMiddle, lang)}{' '}
                  <span className="font-mono tabular-nums">
                    |uₙ − {formatNumber(activeSeq.limitValue, lang, 4)}| &lt; {formatEpsilon(epsilon, lang)}
                  </span>
                </>
              ) : (
                <>
                  {t(EXTRA_UI.lab.foundNNotReached, lang)}{' '}
                  <span className="font-mono tabular-nums">{epsilonResult?.checkedUpTo ?? activeSeq.nMax}</span>.
                </>
              )}
            </span>
          </div>
        </div>
      )}

      {activeSeq.kind === 'infinite' && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <label htmlFor={`m-slider-${activeSeq.id}-${compact ? 'c' : 'f'}`} className="font-medium text-slate-800 dark:text-slate-100">
              {t(EXTRA_UI.lab.thresholdLabel, lang)}
            </label>
            <input
              type="number"
              value={thresholdM}
              min={0}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (Number.isFinite(v) && v >= 0) setThresholdM(v);
              }}
              aria-label={t(EXTRA_UI.lab.thresholdLabel, lang)}
              className="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-right font-mono text-sm font-semibold tabular-nums text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400"
            />
          </div>
          <input
            id={`m-slider-${activeSeq.id}-${compact ? 'c' : 'f'}`}
            type="range"
            min={thresholdCfg.min}
            max={thresholdCfg.max}
            step={thresholdCfg.step}
            value={Math.min(thresholdCfg.max, Math.max(thresholdCfg.min, thresholdM))}
            onChange={(e) => setThresholdM(Number(e.target.value))}
            className="h-2 w-full"
          />
          <div className="flex flex-wrap gap-1.5">
            {thresholdCfg.presets.map((val) => {
              const selected = thresholdM === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setThresholdM(val)}
                  className={`min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors ${
                    selected
                      ? 'border-blue-600 bg-blue-700 text-white dark:border-blue-400 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {formatNumber(val, lang, 0)}
                </button>
              );
            })}
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-emerald-50 p-2.5 text-sm text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              {thresholdResult?.foundN !== null && thresholdResult ? (
                <div>
                  {t(EXTRA_UI.lab.foundNPrefix, lang)}{' '}
                  <strong className="font-mono font-bold tabular-nums">
                    n = {thresholdResult.foundN}
                  </strong>{' '}
                  {t(EXTRA_UI.lab.foundNMiddle, lang)}{' '}
                  <span className="font-mono tabular-nums">
                    uₙ &gt; {formatNumber(thresholdM, lang, 0)}
                  </span>
                  {thresholdResult.valueAtN !== null && (
                    <span className="font-mono tabular-nums">
                      {' '}
                      (u<sub>{thresholdResult.foundN}</sub> = {formatNumber(thresholdResult.valueAtN, lang, 2)}
                      {activeSeq.id === 'sl-10'
                        ? `, ${thresholdResult.foundN * 4} ${t(EXTRA_UI.lab.hoursSuffix, lang)}`
                        : ''}
                      )
                    </span>
                  )}
                </div>
              ) : (
                <div>
                  {t(EXTRA_UI.lab.foundNNotReached, lang)}{' '}
                  <span className="font-mono tabular-nums">{thresholdResult?.checkedUpTo ?? activeSeq.nMax}</span>.
                </div>
              )}
              <div className="mt-0.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                {t(EXTRA_UI.lab.foundInfiniteConclusion, lang)}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSeq.kind === 'none' && !isCustomMode && (
        <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{t(EXTRA_UI.lab.noLimitBanner, lang)}</span>
        </div>
      )}

      {/* Plot area */}
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {useLogY ? t(EXTRA_UI.lab.logNote, lang) : t(EXTRA_UI.lab.hoverTip, lang)}
          </span>
          {activePoint && (
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              n = {activePoint.n} · uₙ = {formatNumber(activePoint.y, lang, 5)}
              {activeSeq.kind === 'finite' && activeSeq.limitValue !== null && (
                <> · |uₙ − a| = {formatNumber(Math.abs(activePoint.y - activeSeq.limitValue), lang, 5)}</>
              )}
            </span>
          )}
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
          role="img"
          aria-label={`Scatter plot of ${activeSeq.expr}`}
        >
          {/* Finite epsilon band */}
          {activeSeq.kind === 'finite' && activeSeq.limitValue !== null && (() => {
            const topY = toY(activeSeq.limitValue + epsilon);
            const botY = toY(activeSeq.limitValue - epsilon);
            const bandH = Math.max(2, botY - topY);
            const limY = toY(activeSeq.limitValue);
            return (
              <g>
                <rect
                  x={pad.left}
                  y={topY}
                  width={plotW}
                  height={bandH}
                  className="fill-emerald-500/15 dark:fill-emerald-400/15"
                />
                <line
                  x1={pad.left}
                  y1={topY}
                  x2={width - pad.right}
                  y2={topY}
                  className="stroke-emerald-500/50 dark:stroke-emerald-400/50"
                  strokeDasharray="3 3"
                />
                <line
                  x1={pad.left}
                  y1={botY}
                  x2={width - pad.right}
                  y2={botY}
                  className="stroke-emerald-500/50 dark:stroke-emerald-400/50"
                  strokeDasharray="3 3"
                />
                <line
                  x1={pad.left}
                  y1={limY}
                  x2={width - pad.right}
                  y2={limY}
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth={1.6}
                  strokeDasharray="6 4"
                />
              </g>
            );
          })()}

          {/* Infinite threshold region */}
          {activeSeq.kind === 'infinite' && (() => {
            const my = toY(thresholdM);
            return (
              <g>
                <rect
                  x={pad.left}
                  y={pad.top}
                  width={plotW}
                  height={Math.max(0, my - pad.top)}
                  className="fill-emerald-500/12 dark:fill-emerald-400/12"
                />
                <line
                  x1={pad.left}
                  y1={my}
                  x2={width - pad.right}
                  y2={my}
                  className="stroke-amber-600 dark:stroke-amber-400"
                  strokeWidth={1.6}
                  strokeDasharray="6 4"
                />
                <text
                  x={width - pad.right - 4}
                  y={Math.max(pad.top + 12, my - 6)}
                  textAnchor="end"
                  className="fill-amber-700 font-mono text-[11px] font-medium dark:fill-amber-300"
                >
                  y = M
                </text>
              </g>
            );
          })()}

          {/* Horizontal grid & y labels */}
          {yTicks.map((yt, idx) => {
            const py = pad.top + ((yMaxT - yt) / Math.max(yMaxT - yMinT, 1e-9)) * plotH;
            return (
              <g key={idx}>
                <line
                  x1={pad.left}
                  y1={py}
                  x2={width - pad.right}
                  y2={py}
                  className="stroke-slate-200/80 dark:stroke-slate-800"
                  strokeWidth={0.9}
                />
                <text
                  x={pad.left - 8}
                  y={py + 4}
                  textAnchor="end"
                  className="fill-slate-500 font-mono text-[10.5px] dark:fill-slate-400"
                >
                  {formatNumber(invMapY(yt), lang, 3)}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={pad.left}
            y1={pad.top}
            x2={pad.left}
            y2={height - pad.bottom}
            className="stroke-slate-300 dark:stroke-slate-700"
          />
          <line
            x1={pad.left}
            y1={height - pad.bottom}
            x2={width - pad.right}
            y2={height - pad.bottom}
            className="stroke-slate-300 dark:stroke-slate-700"
          />

          {/* X ticks */}
          {xTicks.map((n) => (
            <g key={n} transform={`translate(${toX(n)}, 0)`}>
              <line
                y1={height - pad.bottom}
                y2={height - pad.bottom + 5}
                className="stroke-slate-300 dark:stroke-slate-700"
              />
              <text
                y={height - 12}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
              >
                {n}
              </text>
            </g>
          ))}

          {/* Vertical marker for N */}
          {foundN !== null && foundN >= activeSeq.nMin && foundN <= plotNMax && (
            <g>
              <line
                x1={toX(foundN)}
                y1={pad.top}
                x2={toX(foundN)}
                y2={height - pad.bottom}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
              <text
                x={Math.min(width - pad.right - 22, Math.max(pad.left + 22, toX(foundN)))}
                y={pad.top + 12}
                textAnchor="middle"
                className="fill-emerald-700 font-mono text-[11px] font-semibold dark:fill-emerald-300"
              >
                N = {foundN}
              </text>
            </g>
          )}

          {/* Faint connecting trace for oscillating sequence */}
          {activeSeq.kind === 'none' && !isCustomMode && points.length > 1 && (
            <polyline
              points={points.map((p) => `${toX(p.n).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ')}
              fill="none"
              className="stroke-rose-300 dark:stroke-rose-800"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
          )}

          {/* Sequence dots */}
          {points.map((p) => {
            const cx = toX(p.n);
            const cy = toY(p.y);
            const isActive = activePoint?.n === p.n;
            const meetsCriterion =
              (activeSeq.kind === 'finite' && foundN !== null && p.n >= foundN) ||
              (activeSeq.kind === 'infinite' && p.y > thresholdM);
            const fillClass =
              activeSeq.kind === 'none' && !isCustomMode
                ? 'fill-rose-600 dark:fill-rose-400'
                : meetsCriterion
                ? 'fill-emerald-600 dark:fill-emerald-400'
                : 'fill-blue-700 dark:fill-blue-400';
            const radius = points.length > 120 ? (isActive ? 4.5 : 2.3) : isActive ? 5.2 : 3.3;

            return (
              <circle
                key={p.n}
                cx={cx}
                cy={cy}
                r={radius}
                className={`cursor-pointer ${fillClass}`}
                onMouseEnter={() => setHoveredN(p.n)}
                onClick={() => setHoveredN(p.n)}
              />
            );
          })}
        </svg>

        {/* Legend */}
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
          {activeSeq.kind === 'finite' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-700 dark:bg-blue-400" />
                {t(EXTRA_UI.lab.legendBeforeN, lang)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                {t(EXTRA_UI.lab.legendAfterN, lang)}
              </span>
            </>
          )}
          {activeSeq.kind === 'infinite' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-700 dark:bg-blue-400" />
                {t(EXTRA_UI.lab.legendBelowM, lang)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                {t(EXTRA_UI.lab.legendAboveM, lang)}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Note + jump to textbook source */}
      <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
        <MathText text={t(activeSeq.note, lang)} className="text-sm" />
        {onJumpToSource && activeSeq.sourceId && (
          <button
            type="button"
            onClick={() => onJumpToSource(activeSeq.sourceId)}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300 dark:hover:bg-slate-700"
          >
            {activeSeq.sourceId === 'extra-fibonacci'
              ? t(EXTRA_UI.lab.viewFibonacciCard, lang)
              : t(EXTRA_UI.lab.viewSource, lang)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* First 10 & last 5 terms table (full Lab mode) */}
      {!compact && defaultPointsForTable.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {t(tableRows.split ? EXTRA_UI.lab.tableTitle : EXTRA_UI.lab.tableTitleAll, lang)}
          </h4>
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[300px] text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2 font-medium">{t(EXTRA_UI.lab.termIndex, lang)}</th>
                  <th className="px-3 py-2 font-medium">{t(EXTRA_UI.lab.termValue, lang)}</th>
                  {activeSeq.kind === 'finite' && activeSeq.limitValue !== null && (
                    <th className="px-3 py-2 font-medium">{t(EXTRA_UI.lab.distToLimit, lang)}</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono tabular-nums dark:divide-slate-800">
                {tableRows.head.map((pt) => (
                  <tr key={`h-${pt.n}`} className="bg-white dark:bg-slate-950">
                    <td className="px-3 py-1.5 font-medium text-slate-700 dark:text-slate-200">{pt.n}</td>
                    <td className="px-3 py-1.5 text-slate-800 dark:text-slate-100">{formatNumber(pt.y, lang, 6)}</td>
                    {activeSeq.kind === 'finite' && activeSeq.limitValue !== null && (
                      <td className="px-3 py-1.5 text-slate-600 dark:text-slate-400">
                        {formatNumber(Math.abs(pt.y - activeSeq.limitValue), lang, 6)}
                      </td>
                    )}
                  </tr>
                ))}
                {tableRows.split && (
                  <tr className="bg-slate-50 dark:bg-slate-900">
                    <td
                      colSpan={activeSeq.kind === 'finite' && activeSeq.limitValue !== null ? 3 : 2}
                      className="px-3 py-1.5 text-center text-slate-400"
                    >
                      ···
                    </td>
                  </tr>
                )}
                {tableRows.tail.map((pt) => (
                  <tr key={`t-${pt.n}`} className="bg-white dark:bg-slate-950">
                    <td className="px-3 py-1.5 font-medium text-slate-700 dark:text-slate-200">{pt.n}</td>
                    <td className="px-3 py-1.5 text-slate-800 dark:text-slate-100">{formatNumber(pt.y, lang, 6)}</td>
                    {activeSeq.kind === 'finite' && activeSeq.limitValue !== null && (
                      <td className="px-3 py-1.5 text-slate-600 dark:text-slate-400">
                        {formatNumber(Math.abs(pt.y - activeSeq.limitValue), lang, 6)}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Custom math.js expression tester */}
      {allowCustom && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t(EXTRA_UI.lab.customTitle, lang)}
            </h4>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t(EXTRA_UI.lab.customHint, lang)}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label htmlFor="custom-expr" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                {t(EXTRA_UI.lab.customExprLabel, lang)}
              </label>
              <input
                id="custom-expr"
                type="text"
                value={customExprDraft}
                onChange={(e) => setCustomExprDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleApplyCustom();
                }}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="custom-limit" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                {t(EXTRA_UI.lab.customLimitLabel, lang)}
              </label>
              <input
                id="custom-limit"
                type="text"
                value={customLimitDraft}
                onChange={(e) => setCustomLimitDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleApplyCustom();
                }}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:col-span-2">
              <div>
                <label htmlFor="custom-nmin" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  n min
                </label>
                <input
                  id="custom-nmin"
                  type="number"
                  value={customNMinDraft}
                  onChange={(e) => setCustomNMinDraft(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-2 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="custom-nmax" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  n max
                </label>
                <input
                  id="custom-nmax"
                  type="number"
                  value={customNMaxDraft}
                  onChange={(e) => setCustomNMaxDraft(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-2 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
            <div className="flex items-end sm:col-span-2">
              <button
                type="button"
                onClick={handleApplyCustom}
                className="min-h-[44px] w-full whitespace-nowrap rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                {t(EXTRA_UI.lab.customApply, lang)}
              </button>
            </div>
          </div>
          {customError && (
            <div className="flex items-center gap-2 text-xs font-medium text-rose-700 dark:text-rose-400" role="alert">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>{customError}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (compact) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        {picker}
        {stage}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-4">{picker}</div>
      <div className="lg:col-span-8">{stage}</div>
    </div>
  );
};
