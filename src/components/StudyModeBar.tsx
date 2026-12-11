import React from 'react';
import { LESSON_15_DATA, Lang, StudyMode } from '../data/lesson15Data';
import { EXTRA_UI, t } from '../utils/i18n';

interface StudyModeBarProps {
  lang: Lang;
  mode: StudyMode;
  onChange: (mode: StudyMode) => void;
}

const MODES: StudyMode[] = ['basic', 'standard', 'advanced'];

export const StudyModeBar: React.FC<StudyModeBarProps> = ({ lang, mode, onChange }) => {
  const { studyModes } = LESSON_15_DATA.ui;

  return (
    <div className="mb-6 flex flex-col gap-2.5 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
      <div className="min-w-0">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {t(studyModes.label, lang)}
        </span>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t(EXTRA_UI.studyModeDesc[mode], lang)}
        </p>
      </div>
      <div
        role="group"
        aria-label={t(studyModes.label, lang)}
        className="inline-grid shrink-0 grid-cols-3 gap-1 rounded-lg bg-slate-200/75 p-1 dark:bg-slate-800"
      >
        {MODES.map((m) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(m)}
              className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                active
                  ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-900 dark:text-blue-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t(studyModes[m], lang)}
            </button>
          );
        })}
      </div>
    </div>
  );
};
