import React from 'react';
import { Lang } from '../data/lesson15Data';
import { EXTRA_UI, t } from '../utils/i18n';
import { SequenceExplorer } from './visuals/SequenceExplorer';
import { GeometricSeriesExplorer } from './visuals/GeometricSeriesExplorer';

export type LabSubMode = 'sequence' | 'geometric';

interface LabTabProps {
  lang: Lang;
  subMode: LabSubMode;
  onChangeSubMode: (mode: LabSubMode) => void;
  selectedSeqId: string;
  onSelectSeqId: (id: string) => void;
  onJumpToSource: (sourceId: string) => void;
}

export const LabTab: React.FC<LabTabProps> = ({
  lang,
  subMode,
  onChangeSubMode,
  selectedSeqId,
  onSelectSeqId,
  onJumpToSource,
}) => {
  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label={t(EXTRA_UI.lab.modeSequence, lang)}
        className="inline-grid w-full grid-cols-2 gap-1 rounded-xl bg-slate-200/75 p-1 sm:w-auto dark:bg-slate-800"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subMode === 'sequence'}
          onClick={() => onChangeSubMode('sequence')}
          className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            subMode === 'sequence'
              ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-900 dark:text-blue-300'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          {t(EXTRA_UI.lab.modeSequence, lang)}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subMode === 'geometric'}
          onClick={() => onChangeSubMode('geometric')}
          className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            subMode === 'geometric'
              ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-900 dark:text-blue-300'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          {t(EXTRA_UI.lab.modeGeometric, lang)}
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        {subMode === 'sequence' ? (
          <SequenceExplorer
            lang={lang}
            presetFilter="all"
            selectedId={selectedSeqId}
            onSelectId={onSelectSeqId}
            allowCustom
            onJumpToSource={onJumpToSource}
          />
        ) : (
          <GeometricSeriesExplorer lang={lang} onJumpToSource={onJumpToSource} />
        )}
      </div>
    </div>
  );
};
