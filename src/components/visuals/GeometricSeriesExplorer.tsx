import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowUpRight, RotateCcw } from 'lucide-react';
import { GeoLabItem, LESSON_15_DATA, Lang } from '../../data/lesson15Data';
import { EXTRA_UI, t } from '../../utils/i18n';
import { formatNumber } from '../../utils/mathEval';
import { MathFormula, MathText } from '../MathText';
import { ZenoRaceVisual } from './TextbookFigures';

interface GeometricSeriesExplorerProps {
  lang: Lang;
  compact?: boolean;
  onJumpToSource?: (sourceId: string) => void;
}

export const GeometricSeriesExplorer: React.FC<GeometricSeriesExplorerProps> = ({
  lang,
  compact = false,
  onJumpToSource,
}) => {
  const presets = LESSON_15_DATA.geoLab;
  const [selectedId, setSelectedId] = useState<string>(presets[0].id);
  const preset: GeoLabItem = presets.find((p) => p.id === selectedId) ?? presets[0];

  const [u1, setU1] = useState<number>(preset.u1);
  const [q, setQ] = useState<number>(preset.q);
  const [nTerms, setNTerms] = useState<number>(preset.nTerms);
  const [allowDivergent, setAllowDivergent] = useState<boolean>(Boolean(preset.isCounterexample));
  const [hoveredK, setHoveredK] = useState<number | null>(null);

  const selectPreset = (item: GeoLabItem) => {
    setSelectedId(item.id);
    setU1(item.u1);
    setQ(item.q);
    setNTerms(item.nTerms);
    setAllowDivergent(Boolean(item.isCounterexample));
    setHoveredK(null);
  };

  const u1Bounds = useMemo(() => {
    const absPreset = Math.abs(preset.u1);
    if (absPreset > 20 || Math.abs(u1) > 20) {
      return { min: -200, max: 200, step: 1 };
    }
    return { min: -10, max: 10, step: 0.25 };
  }, [preset.u1, u1]);

  const qMin = allowDivergent ? -2.2 : -0.99;
  const qMax = allowDivergent ? 2.2 : 0.99;

  const isConvergent = Math.abs(q) < 1;
  const exactSum = isConvergent ? u1 / (1 - q) : null;
  const matchesPreset =
    Math.abs(u1 - preset.u1) < 1e-9 && Math.abs(q - preset.q) < 1e-9;

  const data = useMemo(() => {
    const rows: { k: number; term: number; partial: number }[] = [];
    for (let k = 1; k <= nTerms; k++) {
      const term = u1 * Math.pow(q, k - 1);
      const partial = Math.abs(1 - q) < 1e-12 ? u1 * k : (u1 * (1 - Math.pow(q, k))) / (1 - q);
      if (Number.isFinite(term) && Number.isFinite(partial)) {
        rows.push({ k, term, partial });
      }
    }
    return rows;
  }, [u1, q, nTerms]);

  const lastRow = data[data.length - 1];
  const activeRow = hoveredK !== null ? data.find((r) => r.k === hoveredK) ?? lastRow : lastRow;

  const width = 660;
  const height = compact ? 245 : 300;
  const pad = { top: 20, right: 24, bottom: 36, left: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const { yMin, yMax, yTicks } = useMemo(() => {
    const values = [0];
    for (const r of data) {
      values.push(r.term, r.partial);
    }
    if (exactSum !== null && Number.isFinite(exactSum)) {
      values.push(exactSum);
    }
    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const span = Math.max(rawMax - rawMin, 0.5);
    const lo = rawMin - span * 0.14;
    const hi = rawMax + span * 0.14;
    const ticks = Array.from({ length: 5 }, (_, i) => lo + ((hi - lo) * i) / 4);
    return { yMin: lo, yMax: hi, yTicks: ticks };
  }, [data, exactSum]);

  const toY = (v: number) => pad.top + ((yMax - v) / Math.max(yMax - yMin, 1e-9)) * plotH;
  const zeroY = toY(0);
  const slotW = plotW / Math.max(data.length, 1);
  const barW = Math.max(5, Math.min(28, slotW * 0.58));
  const toCenterX = (idx: number) => pad.left + (idx + 0.5) * slotW;

  const polylinePts = data
    .map((r, idx) => `${toCenterX(idx).toFixed(1)},${toY(r.partial).toFixed(1)}`)
    .join(' ');

  const picker = (
    <div className={compact ? 'mb-4' : 'space-y-2'}>
      <div className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        {t(EXTRA_UI.lab.selectSeries, lang)}
      </div>
      <div
        className={
          compact
            ? 'flex gap-2 overflow-x-auto pb-1 no-scrollbar'
            : 'grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1'
        }
      >
        {presets.map((item) => {
          const active = item.id === preset.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectPreset(item)}
              className={`flex min-h-[44px] shrink-0 flex-col items-start justify-center rounded-lg border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                active
                  ? 'border-blue-600 bg-blue-50/90 text-slate-900 dark:border-blue-400 dark:bg-blue-950/50 dark:text-slate-50'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700'
              }`}
            >
              <span>
                <MathFormula latex={item.latex} />
              </span>
              {(item.isCounterexample || item.isExtension) && (
                <span className="mt-0.5 text-[11px] text-rose-700 dark:text-rose-400">
                  {t(EXTRA_UI.lab.counterexample, lang)}
                  {item.isExtension ? ` · ${t(EXTRA_UI.lab.extension, lang)}` : ''}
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-base font-medium text-slate-900 sm:text-lg dark:text-slate-50">
          <MathFormula latex={preset.latex} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={allowDivergent}
            onClick={() => {
              setAllowDivergent((prev) => {
                const next = !prev;
                if (!next && Math.abs(q) >= 1) {
                  setQ(Math.sign(q) * 0.9);
                }
                return next;
              });
            }}
            className={`min-h-[38px] whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              allowDivergent
                ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-400 dark:bg-amber-950/50 dark:text-amber-200'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {t(EXTRA_UI.lab.allowDivergent, lang)}
          </button>
          <button
            type="button"
            onClick={() => selectPreset(preset)}
            className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t(EXTRA_UI.lab.resetPreset, lang)}
          </button>
        </div>
      </div>

      {/* Parameter sliders */}
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900/70">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
            <label htmlFor={`geo-u1-${compact ? 'c' : 'f'}`}>{t(EXTRA_UI.lab.firstTermU1, lang)}</label>
            <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
              {formatNumber(u1, lang, 3)}
            </span>
          </div>
          <input
            id={`geo-u1-${compact ? 'c' : 'f'}`}
            type="range"
            min={u1Bounds.min}
            max={u1Bounds.max}
            step={u1Bounds.step}
            value={Math.max(u1Bounds.min, Math.min(u1Bounds.max, u1))}
            onChange={(e) => setU1(Number(e.target.value))}
            className="h-2 w-full"
          />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
            <label htmlFor={`geo-q-${compact ? 'c' : 'f'}`}>{t(EXTRA_UI.lab.ratioQ, lang)}</label>
            <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
              {formatNumber(q, lang, 4)}
            </span>
          </div>
          <input
            id={`geo-q-${compact ? 'c' : 'f'}`}
            type="range"
            min={qMin}
            max={qMax}
            step={0.01}
            value={Math.max(qMin, Math.min(qMax, q))}
            onChange={(e) => setQ(Number(e.target.value))}
            className="h-2 w-full"
          />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
            <label htmlFor={`geo-n-${compact ? 'c' : 'f'}`}>{t(EXTRA_UI.lab.numTermsN, lang)}</label>
            <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
              {nTerms}
            </span>
          </div>
          <input
            id={`geo-n-${compact ? 'c' : 'f'}`}
            type="range"
            min={1}
            max={25}
            step={1}
            value={nTerms}
            onChange={(e) => setNTerms(Number(e.target.value))}
            className="h-2 w-full"
          />
        </div>
      </div>

      {/* Result readout or divergence alert */}
      {isConvergent && exactSum !== null ? (
        <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-sm sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{t(EXTRA_UI.lab.exactSum, lang)}</div>
            <div className="mt-0.5 font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
              {matchesPreset && preset.sumLatex ? (
                <>
                  <MathFormula latex={preset.sumLatex} />{' '}
                  {preset.sumValue !== null && !Number.isInteger(preset.sumValue) && (
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      (≈ {formatNumber(preset.sumValue, lang, 4)})
                    </span>
                  )}
                </>
              ) : (
                formatNumber(exactSum, lang, 5)
              )}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t(EXTRA_UI.lab.currentPartialSum, lang)} (n = {nTerms})
            </div>
            <div className="mt-0.5 font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
              {lastRow ? formatNumber(lastRow.partial, lang, 5) : '—'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t(EXTRA_UI.lab.remainingGap, lang)}
            </div>
            <div className="mt-0.5 font-mono font-semibold tabular-nums text-slate-800 dark:text-slate-100">
              {lastRow ? formatNumber(Math.abs(exactSum - lastRow.partial), lang, 6) : '—'}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-medium text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>
            {t(EXTRA_UI.lab.noFiniteSum, lang)} (|q| = {formatNumber(Math.abs(q), lang, 2)} ≥ 1)
          </span>
        </div>
      )}

      {/* Chart */}
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{t(EXTRA_UI.lab.hoverTip, lang)}</span>
          {activeRow && (
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              k = {activeRow.k} · uₖ = {formatNumber(activeRow.term, lang, 5)} · Sₖ ={' '}
              {formatNumber(activeRow.partial, lang, 5)}
            </span>
          )}
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
          role="img"
          aria-label="Geometric progression terms and partial sums chart"
        >
          {yTicks.map((yt, idx) => {
            const py = toY(yt);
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
                  {formatNumber(yt, lang, 2)}
                </text>
              </g>
            );
          })}

          {/* Zero baseline */}
          <line
            x1={pad.left}
            y1={zeroY}
            x2={width - pad.right}
            y2={zeroY}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.1}
          />
          <line
            x1={pad.left}
            y1={pad.top}
            x2={pad.left}
            y2={height - pad.bottom}
            className="stroke-slate-300 dark:stroke-slate-700"
          />

          {/* Term bars u_k */}
          {data.map((r, idx) => {
            const cx = toCenterX(idx);
            const ty = toY(r.term);
            const yTop = Math.min(ty, zeroY);
            const barH = Math.max(1.5, Math.abs(ty - zeroY));
            const isActive = activeRow?.k === r.k;
            return (
              <g
                key={r.k}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredK(r.k)}
                onClick={() => setHoveredK(r.k)}
              >
                <rect
                  x={cx - barW / 2}
                  y={yTop}
                  width={barW}
                  height={barH}
                  rx={2}
                  className={
                    r.term >= 0
                      ? isActive
                        ? 'fill-sky-500 dark:fill-sky-400'
                        : 'fill-sky-400/55 dark:fill-sky-500/45'
                      : isActive
                      ? 'fill-amber-500 dark:fill-amber-400'
                      : 'fill-amber-400/60 dark:fill-amber-500/45'
                  }
                />
                {(data.length <= 15 || r.k === 1 || r.k % 5 === 0 || r.k === data.length) && (
                  <text
                    x={cx}
                    y={height - 12}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[10.5px] dark:fill-slate-400"
                  >
                    {r.k}
                  </text>
                )}
              </g>
            );
          })}

          {/* Horizontal sum line S = u1 / (1 - q) */}
          {isConvergent && exactSum !== null && (
            <g>
              <line
                x1={pad.left}
                y1={toY(exactSum)}
                x2={width - pad.right}
                y2={toY(exactSum)}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth={1.8}
                strokeDasharray="6 4"
              />
              <text
                x={width - pad.right - 4}
                y={Math.max(pad.top + 12, toY(exactSum) - 6)}
                textAnchor="end"
                className="fill-emerald-700 font-mono text-[11px] font-semibold dark:fill-emerald-300"
              >
                S = {formatNumber(exactSum, lang, 3)}
              </text>
            </g>
          )}

          {/* Partial sums polyline S_k */}
          {data.length > 1 && (
            <polyline
              points={polylinePts}
              fill="none"
              className="stroke-blue-700 dark:stroke-blue-400"
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
          )}
          {data.map((r, idx) => (
            <circle
              key={`pt-${r.k}`}
              cx={toCenterX(idx)}
              cy={toY(r.partial)}
              r={activeRow?.k === r.k ? 5 : 3.5}
              className="cursor-pointer fill-blue-700 stroke-white dark:fill-blue-400 dark:stroke-slate-950"
              strokeWidth={1.2}
              onMouseEnter={() => setHoveredK(r.k)}
              onClick={() => setHoveredK(r.k)}
            />
          ))}
        </svg>

        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-sky-400/70 dark:bg-sky-500/60" />
            {t(EXTRA_UI.lab.legendTermBar, lang)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-700 dark:bg-blue-400" />
            {t(EXTRA_UI.lab.legendPartialSum, lang)}
          </span>
          {isConvergent && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-emerald-600 dark:border-emerald-400" />
              {t(EXTRA_UI.lab.legendTotalSum, lang)}
            </span>
          )}
        </div>
      </div>

      {/* Special Zeno race simulation for geo-5 */}
      {!compact && preset.id === 'geo-5' && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
          <ZenoRaceVisual achillesSpeed={100} tortoiseSpeed={1} gap={100} lang={lang} />
        </div>
      )}

      {/* Note + jump to textbook source */}
      <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
        <MathText text={t(preset.note, lang)} className="text-sm" />
        {onJumpToSource && preset.sourceId && (
          <button
            type="button"
            onClick={() => onJumpToSource(preset.sourceId)}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300 dark:hover:bg-slate-700"
          >
            {t(EXTRA_UI.lab.viewSource, lang)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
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
