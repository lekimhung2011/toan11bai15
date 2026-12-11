import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Lang, SgkFigure } from '../../data/lesson15Data';
import { EXTRA_UI, t } from '../../utils/i18n';
import { formatNumber, sampleSequence } from '../../utils/mathEval';
import { MathFormula, MathText } from '../MathText';

interface SequencePlotFigureProps {
  expr: string;
  nMin: number;
  nMax: number;
  limit: number;
  lang: Lang;
}

const SequencePlotFigure: React.FC<SequencePlotFigureProps> = ({
  expr,
  nMin,
  nMax,
  limit,
  lang,
}) => {
  const points = useMemo(() => sampleSequence(expr, nMin, nMax), [expr, nMin, nMax]);
  const [hoveredN, setHoveredN] = useState<number | null>(null);
  const firstFive = useMemo(() => points.slice(0, 5), [points]);

  const width = 620;
  const height = 220;
  const pad = { top: 20, right: 20, bottom: 32, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yValues = points.map((p) => p.y).concat(limit);
  const rawMin = Math.min(...yValues);
  const rawMax = Math.max(...yValues);
  const span = Math.max(rawMax - rawMin, 0.2);
  const yMin = rawMin - span * 0.14;
  const yMax = rawMax + span * 0.14;

  const toX = (n: number) =>
    pad.left + ((n - nMin) / Math.max(nMax - nMin, 1)) * plotW;
  const toY = (y: number) => pad.top + ((yMax - y) / (yMax - yMin)) * plotH;

  const activePoint =
    hoveredN !== null ? points.find((p) => p.n === hoveredN) ?? null : points[0] ?? null;

  // Number line coordinates for first 5 terms in [-1.15, 0.7]
  const nlW = 620;
  const nlH = 68;
  const nlToX = (val: number) => 40 + ((val + 1.15) / 1.85) * (nlW - 80);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          {t(EXTRA_UI.figures.numberLineFirst5, lang)}
        </div>
        <svg
          viewBox={`0 0 ${nlW} ${nlH}`}
          className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
          role="img"
          aria-label={t(EXTRA_UI.figures.numberLineFirst5, lang)}
        >
          <line
            x1={28}
            y1={36}
            x2={nlW - 24}
            y2={36}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.5}
          />
          <polygon
            points={`${nlW - 20},36 ${nlW - 28},32 ${nlW - 28},40`}
            className="fill-slate-400 dark:fill-slate-600"
          />
          {[-1, -0.5, 0, 0.5].map((tick) => (
            <g key={tick} transform={`translate(${nlToX(tick)}, 0)`}>
              <line
                y1={31}
                y2={41}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth={1.25}
              />
              <text
                y={56}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
              >
                {formatNumber(tick, lang, 1)}
              </text>
            </g>
          ))}
          <circle cx={nlToX(0)} cy={36} r={3.5} className="fill-emerald-600 dark:fill-emerald-400" />
          {firstFive.map((p, idx) => (
            <g key={p.n} transform={`translate(${nlToX(p.y)}, 0)`}>
              <circle
                cy={36}
                r={5}
                className="fill-blue-700 stroke-white dark:fill-blue-400 dark:stroke-slate-950"
                strokeWidth={1.5}
              />
              <text
                y={idx % 2 === 0 ? 20 : 25}
                textAnchor="middle"
                className="fill-blue-800 font-mono text-[11px] font-medium dark:fill-blue-300"
              >
                u{p.n}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span>{t(EXTRA_UI.lab.hoverTip, lang)}</span>
          {activePoint && (
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              n = {activePoint.n} · uₙ = {formatNumber(activePoint.y, lang, 4)}
            </span>
          )}
        </div>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
          role="img"
          aria-label={`Sequence plot ${expr}`}
        >
          {[-1, -0.5, 0, 0.5, 1]
            .filter((v) => v >= yMin && v <= yMax)
            .map((tick) => {
              const py = toY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    y1={py}
                    x2={width - pad.right}
                    y2={py}
                    className={
                      tick === limit
                        ? 'stroke-emerald-600 dark:stroke-emerald-400'
                        : 'stroke-slate-200 dark:stroke-slate-800'
                    }
                    strokeWidth={tick === limit ? 1.5 : 1}
                    strokeDasharray={tick === limit ? '6 4' : undefined}
                  />
                  <text
                    x={pad.left - 8}
                    y={py + 4}
                    textAnchor="end"
                    className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
                  >
                    {formatNumber(tick, lang, 1)}
                  </text>
                </g>
              );
            })}

          {[1, 5, 10, 15, 20, 25, 30]
            .filter((n) => n >= nMin && n <= nMax)
            .map((n) => (
              <text
                key={n}
                x={toX(n)}
                y={height - 10}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
              >
                {n}
              </text>
            ))}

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

          {points.map((p) => {
            const cx = toX(p.n);
            const cy = toY(p.y);
            const isActive = activePoint?.n === p.n;
            return (
              <g key={p.n}>
                <line
                  x1={cx}
                  y1={toY(limit)}
                  x2={cx}
                  y2={cy}
                  className="stroke-blue-300/70 dark:stroke-blue-700/60"
                  strokeWidth={1.2}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isActive ? 5.5 : 3.7}
                  className="cursor-pointer fill-blue-700 transition-transform dark:fill-blue-400"
                  onMouseEnter={() => setHoveredN(p.n)}
                  onClick={() => setHoveredN(p.n)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

interface NestedSquaresFigureProps {
  ratio: number;
  initialLevels: number;
  lang: Lang;
}

const NestedSquaresFigure: React.FC<NestedSquaresFigureProps> = ({
  ratio,
  initialLevels,
  lang,
}) => {
  const [levels, setLevels] = useState(initialLevels);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setLevels((prev) => {
        if (prev >= 10) {
          setPlaying(false);
          return 10;
        }
        return prev + 1;
      });
    }, 600);
    return () => window.clearInterval(id);
  }, [playing]);

  const squares = useMemo(() => {
    const items: { k: number; x: number; y: number; side: number }[] = [];
    let offsetX = 0;
    let offsetY = 0;
    let remaining = 1;
    for (let k = 1; k <= levels; k++) {
      const side = Math.pow(ratio, k);
      // In SVG coords (y downward), top-right remaining square spans [offsetX, offsetX + remaining] x [offsetY, offsetY + remaining].
      // The coloured square sits in its bottom-left corner:
      items.push({
        k,
        x: offsetX,
        y: offsetY + (remaining - side),
        side,
      });
      offsetX += side;
      remaining -= side;
    }
    return items;
  }, [levels, ratio]);

  const partialSum = (ratio * (1 - Math.pow(ratio, levels))) / (1 - ratio);
  const size = 280;
  const pad = 26;

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
      <svg
        viewBox={`0 0 ${size + pad * 2} ${size + pad * 2}`}
        className="mx-auto w-full max-w-[300px] shrink-0 rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        role="img"
        aria-label="Nested squares Figure 5.2"
      >
        <g transform={`translate(${pad}, ${pad})`}>
          <rect
            x={0}
            y={0}
            width={size}
            height={size}
            className="fill-slate-50 stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600"
            strokeWidth={1.5}
          />
          {squares.map((sq) => {
            const px = sq.x * size;
            const py = sq.y * size;
            const ps = sq.side * size;
            const parentX = (sq.x) * size;
            const parentY = (sq.y - sq.side) * size;
            const parentSize = ps * 2;
            const opacity = Math.max(0.28, 0.88 - (sq.k - 1) * 0.08);
            return (
              <g key={sq.k}>
                {/* Subtle quadrant subdivision guides */}
                <rect
                  x={parentX}
                  y={parentY}
                  width={parentSize}
                  height={parentSize}
                  fill="none"
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth={0.75}
                />
                <rect
                  x={px}
                  y={py}
                  width={ps}
                  height={ps}
                  className="fill-blue-600 stroke-blue-800 dark:fill-blue-500 dark:stroke-blue-300"
                  fillOpacity={opacity}
                  strokeWidth={1}
                />
                {ps >= 30 && (
                  <text
                    x={px + ps / 2}
                    y={py + ps / 2 + 4}
                    textAnchor="middle"
                    className="fill-white font-mono text-[11px] font-medium"
                  >
                    1/{Math.round(1 / sq.side)}
                  </text>
                )}
              </g>
            );
          })}
          {/* Highlight total bottom projection */}
          <line
            x1={0}
            y1={size + 10}
            x2={partialSum * size}
            y2={size + 10}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <text
            x={size / 2}
            y={size + 22}
            textAnchor="middle"
            className="fill-slate-600 font-mono text-[11px] dark:fill-slate-300"
          >
            S{levels} = {formatNumber(partialSum, lang, 5)}
          </text>
          <text
            x={-11}
            y={size / 2 + 4}
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
          >
            1
          </text>
        </g>
      </svg>

      <div className="flex-1 space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <label htmlFor="nested-squares-slider" className="font-medium text-slate-700 dark:text-slate-200">
              {t(EXTRA_UI.figures.levelsLabel, lang)}
            </label>
            <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
              {levels}
            </span>
          </div>
          <input
            id="nested-squares-slider"
            type="range"
            min={1}
            max={10}
            step={1}
            value={levels}
            onChange={(e) => {
              setPlaying(false);
              setLevels(Number(e.target.value));
            }}
            className="h-2 w-full"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              if (levels >= 10) setLevels(1);
              setPlaying((p) => !p);
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {t(playing ? EXTRA_UI.figures.pause : EXTRA_UI.figures.play, lang)}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setLevels(1);
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            {t(EXTRA_UI.figures.reset, lang)}
          </button>
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono tabular-nums text-slate-800 dark:text-slate-100">
            <MathFormula latex={`S_{${levels}} = 1 - \\dfrac{1}{2^{${levels}}}`} /> ={' '}
            <span className="font-semibold text-blue-700 dark:text-blue-400">
              {Math.pow(2, levels) - 1}/{Math.pow(2, levels)}
            </span>{' '}
            ≈ {formatNumber(partialSum, lang, 6)}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400">
            <MathFormula latex="\lim_{n\to+\infty} S_n = 1" /> ·{' '}
            {formatNumber(1 - partialSum, lang, 6)}
          </div>
        </div>
      </div>
    </div>
  );
};

export interface ZenoRaceVisualProps {
  achillesSpeed?: number;
  tortoiseSpeed?: number;
  gap?: number;
  lang: Lang;
}

export const ZenoRaceVisual: React.FC<ZenoRaceVisualProps> = ({
  achillesSpeed = 100,
  tortoiseSpeed = 1,
  gap = 100,
  lang,
}) => {
  const maxStages = 7;
  const [stage, setStage] = useState(1); // 1 shows initial A1 & R1
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStage((prev) => {
        if (prev >= maxStages) {
          setPlaying(false);
          return maxStages;
        }
        return prev + 1;
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [playing]);

  const ratio = tortoiseSpeed / achillesSpeed;
  const rows = useMemo(() => {
    const list: { k: number; posA: number; posR: number; dt: number; totalT: number }[] = [];
    let posA = 0;
    let posR = gap;
    let totalT = 0;
    for (let k = 1; k <= maxStages; k++) {
      const dist = posR - posA;
      const dt = dist / achillesSpeed;
      list.push({ k, posA, posR, dt, totalT: totalT + dt });
      posA = posR;
      posR = posR + tortoiseSpeed * dt;
      totalT += dt;
    }
    return list;
  }, [achillesSpeed, tortoiseSpeed, gap]);

  const current = rows[stage - 1];
  const catchUpTime = gap / (achillesSpeed - tortoiseSpeed);
  const catchUpPos = achillesSpeed * catchUpTime;

  const trackW = 600;
  const toRealX = (km: number) => 28 + Math.min(km / (catchUpPos * 1.03), 1) * (trackW - 56);
  // Geometric stage progress visually spaces A1 -> A2 -> A3 -> ... equally so students see each chase step
  const toZoomX = (idxZeroBased: number) => {
    const frac = 1 - Math.pow(0.54, idxZeroBased);
    return 32 + frac * (trackW - 88);
  };

  const achillesRealX = toRealX(current.posA);
  const tortoiseRealX = toRealX(current.posR);
  const catchRealX = toRealX(catchUpPos);

  const achillesZoomX = toZoomX(stage - 1);
  const tortoiseZoomX = toZoomX(stage);
  const catchZoomX = trackW - 56;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
          {t(EXTRA_UI.figures.zenoStage, lang)} {stage}/{maxStages} · A{stage} → A{stage + 1} = R{stage}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStage((s) => Math.max(1, s - 1));
            }}
            disabled={stage <= 1}
            aria-label={t(EXTRA_UI.figures.stepBack, lang)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (stage >= maxStages) setStage(1);
              setPlaying((p) => !p);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {t(playing ? EXTRA_UI.figures.pause : EXTRA_UI.figures.play, lang)}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStage((s) => Math.min(maxStages, s + 1));
            }}
            disabled={stage >= maxStages}
            aria-label={t(EXTRA_UI.figures.stepForward, lang)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <SkipForward className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStage(1);
            }}
            aria-label={t(EXTRA_UI.figures.reset, lang)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Stage-magnified track for clear reading of A_k and R_k */}
      <div className="space-y-1">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          {t(EXTRA_UI.figures.zenoZoomTrack, lang)}
        </div>
        <svg
          viewBox={`0 0 ${trackW} 88`}
          className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
          role="img"
          aria-label="Zeno paradox race visualization"
        >
          <line
            x1={24}
            y1={48}
            x2={trackW - 24}
            y2={48}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={3}
            strokeLinecap="round"
          />
          {Array.from({ length: maxStages }, (_, idx) => {
            const x = toZoomX(idx);
            const active = idx < stage;
            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={42}
                  x2={x}
                  y2={54}
                  className={active ? 'stroke-blue-600 dark:stroke-blue-400' : 'stroke-slate-300 dark:stroke-slate-700'}
                  strokeWidth={1.5}
                />
                {idx < 5 && (
                  <text
                    x={x}
                    y={72}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
                  >
                    A{idx + 1}
                    {idx > 0 ? `=R${idx}` : ''}
                  </text>
                )}
              </g>
            );
          })}
          {/* Catch-up finish flag */}
          <line
            x1={catchZoomX}
            y1={22}
            x2={catchZoomX}
            y2={58}
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth={2}
            strokeDasharray="3 3"
          />
          <text
            x={catchZoomX}
            y={15}
            textAnchor="middle"
            className="fill-rose-700 font-mono text-[10px] font-medium dark:fill-rose-300"
          >
            100/99 h
          </text>
          {/* Achilles runner marker */}
          <g
            style={{
              transform: `translateX(${achillesZoomX}px)`,
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cy={48} r={9} className="fill-blue-700 dark:fill-blue-500" />
            <text y={51.5} textAnchor="middle" className="fill-white text-[10px] font-bold">
              A
            </text>
            <text
              y={32}
              textAnchor="middle"
              className="fill-blue-800 text-[10px] font-semibold dark:fill-blue-300"
            >
              {t(EXTRA_UI.figures.zenoAchilles, lang)}
            </text>
          </g>
          {/* Tortoise marker */}
          <g
            style={{
              transform: `translateX(${tortoiseZoomX}px)`,
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cy={48} r={8} className="fill-emerald-600 dark:fill-emerald-500" />
            <text y={51.5} textAnchor="middle" className="fill-white text-[10px] font-bold">
              R
            </text>
            <text
              y={32}
              textAnchor="middle"
              className="fill-emerald-800 text-[10px] font-semibold dark:fill-emerald-300"
            >
              {t(EXTRA_UI.figures.zenoTortoise, lang)}
            </text>
          </g>
        </svg>
      </div>

      {/* Real-scale indicator strip */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{t(EXTRA_UI.figures.zenoRealTrack, lang)}</span>
          <span className="font-mono tabular-nums">
            {t(EXTRA_UI.figures.zenoCatchUp, lang)} ≈ {formatNumber(catchUpPos, lang, 4)} km
          </span>
        </div>
        <svg
          viewBox={`0 0 ${trackW} 34`}
          className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
          aria-hidden="true"
        >
          <line
            x1={28}
            y1={17}
            x2={trackW - 28}
            y2={17}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={28}
            y1={17}
            x2={achillesRealX}
            y2={17}
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <circle cx={catchRealX} cy={17} r={3} className="fill-rose-500" />
          <circle cx={tortoiseRealX} cy={17} r={4.5} className="fill-emerald-600 dark:fill-emerald-400" />
          <circle cx={achillesRealX} cy={17} r={4.5} className="fill-blue-700 dark:fill-blue-400" />
        </svg>
      </div>

      {/* Compact step times table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[360px] text-left text-xs">
          <thead className="bg-slate-100/80 text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
            <tr>
              <th className="px-3 py-2 font-medium">k</th>
              <th className="px-3 py-2 font-medium">{t(EXTRA_UI.figures.zenoPosACol, lang)}</th>
              <th className="px-3 py-2 font-medium">{t(EXTRA_UI.figures.zenoTimeCol, lang)}</th>
              <th className="px-3 py-2 font-medium">{t(EXTRA_UI.figures.zenoCumCol, lang)}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono tabular-nums dark:divide-slate-800">
            {rows.slice(0, 6).map((r) => (
              <tr
                key={r.k}
                onClick={() => {
                  setPlaying(false);
                  setStage(r.k);
                }}
                className={`cursor-pointer transition-colors ${
                  r.k === stage
                    ? 'bg-blue-50 text-blue-900 dark:bg-blue-950/50 dark:text-blue-200'
                    : 'bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900'
                }`}
              >
                <td className="px-3 py-1.5 font-semibold">{r.k}</td>
                <td className="px-3 py-1.5">{formatNumber(r.posA, lang, 6)}</td>
                <td className="px-3 py-1.5">
                  {ratio === 0.01 ? (r.k === 1 ? '1' : `1/100^${r.k - 1}`) : formatNumber(r.dt, lang, 6)}
                </td>
                <td className="px-3 py-1.5">{formatNumber(r.totalT, lang, 8)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-300">
        {t(EXTRA_UI.figures.zenoTotalNote, lang)}{' '}
        <span className="font-semibold text-blue-700 dark:text-blue-400">
          {achillesSpeed === 100 && tortoiseSpeed === 1 && gap === 100 ? (
            <MathFormula latex="\dfrac{100}{99}" />
          ) : (
            formatNumber(catchUpTime, lang, 5)
          )}
        </span>{' '}
        (≈ {formatNumber(catchUpTime, lang, 6)} {t(EXTRA_UI.lab.hoursSuffix, lang)})
      </div>
    </div>
  );
};

interface ZigzagTriangleFigureProps {
  h: number;
  alphaMinDeg: number;
  alphaMaxDeg: number;
  alphaDefaultDeg: number;
  maxTerms: number;
  lang: Lang;
}

const ZigzagTriangleFigure: React.FC<ZigzagTriangleFigureProps> = ({
  h,
  alphaMinDeg,
  alphaMaxDeg,
  alphaDefaultDeg,
  maxTerms,
  lang,
}) => {
  const [alphaDeg, setAlphaDeg] = useState(alphaDefaultDeg);
  const [terms, setTerms] = useState(maxTerms);

  const geometry = useMemo(() => {
    const rad = (alphaDeg * Math.PI) / 180;
    const sinA = Math.sin(rad);
    const cosA = Math.cos(rad);
    const tanA = Math.tan(rad);

    // Math coords: A=(0,0), B=(0,h), C=(h*tanA, 0)
    const acLen = h * tanA;
    const vertices: { x: number; y: number }[] = [{ x: 0, y: 0 }];
    let cur = { x: 0, y: 0 };
    let drawnSum = 0;

    for (let k = 1; k <= terms; k++) {
      const segLen = h * Math.pow(sinA, k);
      drawnSum += segLen;
      if (k % 2 === 1) {
        // Perpendicular from AC onto BC moves in unit normal direction (cosA, sinA)
        cur = { x: cur.x + segLen * cosA, y: cur.y + segLen * sinA };
      } else {
        // Perpendicular from BC straight down onto AC (y = 0)
        cur = { x: cur.x, y: 0 };
      }
      vertices.push(cur);
    }

    const totalInfinite = (h * sinA) / (1 - sinA);
    return { sinA, acLen, vertices, drawnSum, totalInfinite };
  }, [alphaDeg, h, terms]);

  const svgW = 540;
  const svgH = 260;
  const pad = { top: 28, right: 34, bottom: 34, left: 36 };
  const availW = svgW - pad.left - pad.right;
  const availH = svgH - pad.top - pad.bottom;

  const scale = Math.min(availW / Math.max(geometry.acLen, 0.25), availH / h);
  const offsetX = pad.left + (availW - geometry.acLen * scale) / 2;
  const baseY = svgH - pad.bottom;

  const toSvg = (pt: { x: number; y: number }) => ({
    x: offsetX + pt.x * scale,
    y: baseY - pt.y * scale,
  });

  const sA = toSvg({ x: 0, y: 0 });
  const sB = toSvg({ x: 0, y: h });
  const sC = toSvg({ x: geometry.acLen, y: 0 });
  const polyPts = geometry.vertices
    .map((v) => {
      const p = toSvg(v);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const sA1 = geometry.vertices[1] ? toSvg(geometry.vertices[1]) : null;
  const sA2 = geometry.vertices[2] ? toSvg(geometry.vertices[2]) : null;

  return (
    <div className="space-y-4">
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        role="img"
        aria-label="Zigzag perpendicular segments in right triangle Figure 5.3"
      >
        <polygon
          points={`${sA.x},${sA.y} ${sB.x},${sB.y} ${sC.x},${sC.y}`}
          className="fill-slate-50 stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        {/* Right-angle marker at A */}
        <polyline
          points={`${sA.x},${sA.y - 11} ${sA.x + 11},${sA.y - 11} ${sA.x + 11},${sA.y}`}
          fill="none"
          className="stroke-slate-500 dark:stroke-slate-400"
          strokeWidth={1.1}
        />
        {/* Broken line AA1A2... */}
        <polyline
          points={polyPts}
          fill="none"
          className="stroke-blue-700 dark:stroke-blue-400"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {geometry.vertices.slice(1, 7).map((v, idx) => {
          const p = toSvg(v);
          return (
            <circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r={3}
              className="fill-blue-700 dark:fill-blue-400"
            />
          );
        })}

        {/* Labels */}
        <text x={sA.x - 14} y={sA.y + 14} className="fill-slate-800 text-xs font-semibold dark:fill-slate-100">
          A
        </text>
        <text x={sB.x - 14} y={sB.y - 6} className="fill-slate-800 text-xs font-semibold dark:fill-slate-100">
          B ({alphaDeg}°)
        </text>
        <text x={sC.x + 8} y={sC.y + 14} className="fill-slate-800 text-xs font-semibold dark:fill-slate-100">
          C
        </text>
        <text
          x={sA.x - 16}
          y={(sA.y + sB.y) / 2 + 4}
          className="fill-slate-500 font-mono text-xs italic dark:fill-slate-400"
        >
          h
        </text>
        {sA1 && (
          <text x={sA1.x + 5} y={sA1.y - 7} className="fill-blue-700 font-mono text-[11px] font-medium dark:fill-blue-300">
            A₁
          </text>
        )}
        {sA2 && Math.abs(sA2.x - sA.x) > 16 && (
          <text x={sA2.x - 5} y={sA2.y + 15} className="fill-blue-700 font-mono text-[11px] font-medium dark:fill-blue-300">
            A₂
          </text>
        )}
      </svg>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
            <label htmlFor="zigzag-alpha">{t(EXTRA_UI.figures.angleAlpha, lang)}</label>
            <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400">
              {alphaDeg}° (sin α ≈ {formatNumber(geometry.sinA, lang, 3)})
            </span>
          </div>
          <input
            id="zigzag-alpha"
            type="range"
            min={alphaMinDeg}
            max={alphaMaxDeg}
            step={1}
            value={alphaDeg}
            onChange={(e) => setAlphaDeg(Number(e.target.value))}
            className="h-2 w-full"
          />
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
            <label htmlFor="zigzag-terms">{t(EXTRA_UI.figures.segmentsShown, lang)}</label>
            <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400">{terms}</span>
          </div>
          <input
            id="zigzag-terms"
            type="range"
            min={1}
            max={Math.max(maxTerms, 20)}
            step={1}
            value={terms}
            onChange={(e) => setTerms(Number(e.target.value))}
            className="h-2 w-full"
          />
        </div>
      </div>

      <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-slate-500 dark:text-slate-400">
            {t(EXTRA_UI.figures.drawnSum, lang)} ({terms}):{' '}
          </span>
          <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatNumber(geometry.drawnSum, lang, 4)} h
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">
            {t(EXTRA_UI.figures.infiniteSum, lang)}{' '}
            <MathFormula latex="\frac{h\sin\alpha}{1-\sin\alpha}" />:{' '}
          </span>
          <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {formatNumber(geometry.totalInfinite, lang, 4)} h
          </span>
        </div>
      </div>
    </div>
  );
};

interface TextbookFigureProps {
  figure: SgkFigure;
  lang: Lang;
}

export const TextbookFigure: React.FC<TextbookFigureProps> = ({ figure, lang }) => {
  return (
    <figure className="my-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
      {figure.kind === 'sequence-plot' && (
        <SequencePlotFigure
          expr={figure.expr}
          nMin={figure.nMin}
          nMax={figure.nMax}
          limit={figure.limit}
          lang={lang}
        />
      )}
      {figure.kind === 'nested-squares' && (
        <NestedSquaresFigure
          ratio={figure.ratio}
          initialLevels={figure.levels}
          lang={lang}
        />
      )}
      {figure.kind === 'zeno' && (
        <ZenoRaceVisual
          achillesSpeed={figure.achillesSpeed}
          tortoiseSpeed={figure.tortoiseSpeed}
          gap={figure.gap}
          lang={lang}
        />
      )}
      {figure.kind === 'zigzag-triangle' && (
        <ZigzagTriangleFigure
          h={figure.h}
          alphaMinDeg={figure.alphaMinDeg}
          alphaMaxDeg={figure.alphaMaxDeg}
          alphaDefaultDeg={figure.alphaDefaultDeg}
          maxTerms={figure.terms}
          lang={lang}
        />
      )}
      <figcaption className="mt-3 text-center text-xs text-slate-600 dark:text-slate-400">
        <MathText text={t(figure.caption, lang)} as="span" />
      </figcaption>
    </figure>
  );
};
