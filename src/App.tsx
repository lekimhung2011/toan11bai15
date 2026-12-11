import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CheckSquare,
  FlaskConical,
  Languages,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react';
import { LESSON_15_DATA, Lang, SgkKind, StudyMode, TabId } from './data/lesson15Data';
import { EXTRA_UI, t } from './utils/i18n';
import { formatNumber } from './utils/mathEval';
import { STORAGE_KEYS, readJsonStorage, readStorage, writeJsonStorage, writeStorage } from './utils/storage';
import { TheoryTab } from './components/TheoryTab';
import { LabSubMode, LabTab } from './components/LabTab';
import { TextbookTab } from './components/TextbookTab';
import {
  EMPTY_PRACTICE_STATE,
  PracticeState,
  PracticeTab,
  computePracticeScores,
} from './components/PracticeTab';
import { GlossaryTab } from './components/GlossaryTab';
import { ChatSession, TutorTab } from './components/TutorTab';

type ThemeMode = 'light' | 'dark';

const FONT_SIZE_CLASSES = [
  'text-[14.5px]',
  'text-[16px]',
  'text-[17.5px]',
  'text-[19px]',
  'text-[20.5px]',
] as const;

const TAB_ITEMS: { id: TabId; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'theory', Icon: BookOpen },
  { id: 'lab', Icon: FlaskConical },
  { id: 'sgk', Icon: BookMarked },
  { id: 'practice', Icon: CheckSquare },
  { id: 'glossary', Icon: Languages },
  { id: 'tutor', Icon: MessageCircle },
];

function getInitialLang(): Lang {
  const saved = readStorage(STORAGE_KEYS.lang);
  if (saved === 'vi' || saved === 'en') return saved;
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('vi')) {
    return 'vi';
  }
  return 'en';
}

function getInitialStudyMode(): StudyMode {
  const saved = readStorage(STORAGE_KEYS.studyMode);
  if (saved === 'basic' || saved === 'standard' || saved === 'advanced') return saved;
  return 'standard';
}

function getInitialTheme(): ThemeMode {
  const saved = readStorage(STORAGE_KEYS.theme);
  if (saved === 'light' || saved === 'dark') return saved;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function getInitialFontStep(): number {
  const saved = Number(readStorage(STORAGE_KEYS.fontScale));
  if (Number.isInteger(saved) && saved >= 0 && saved < FONT_SIZE_CLASSES.length) {
    return saved;
  }
  return 1;
}

export function App() {
  const { meta, ui, sgk } = LESSON_15_DATA;

  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [studyMode, setStudyMode] = useState<StudyMode>(getInitialStudyMode);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [fontStep, setFontStep] = useState<number>(getInitialFontStep);
  const [activeTab, setActiveTab] = useState<TabId>('theory');

  // Theory tab preserved state
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [theoryHighlightId, setTheoryHighlightId] = useState<string | null>(null);

  // Limit Lab tab preserved state
  const [labSubMode, setLabSubMode] = useState<LabSubMode>('sequence');
  const [labSeqId, setLabSeqId] = useState<string>('sl-1');

  // SGK interactive tab preserved state
  const [doneSgkIds, setDoneSgkIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.doneSgk, [])
  );
  const [hintCounts, setHintCounts] = useState<Record<string, number>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [sgkKindFilter, setSgkKindFilter] = useState<SgkKind | 'all'>('all');
  const [sgkSearch, setSgkSearch] = useState<string>('');
  const [sgkHighlightId, setSgkHighlightId] = useState<string | null>(null);
  const [sgkRelatedGroup, setSgkRelatedGroup] = useState<{
    sectionTitle: string;
    ids: string[];
  } | null>(null);

  // Practice quiz persisted state
  const [practiceState, setPracticeState] = useState<PracticeState>(() =>
    readJsonStorage<PracticeState>(STORAGE_KEYS.practice, EMPTY_PRACTICE_STATE)
  );

  // AI Tutor persisted chat state
  const [tutorSessions, setTutorSessions] = useState<ChatSession[]>(() =>
    readJsonStorage<ChatSession[]>(STORAGE_KEYS.tutorChats, [])
  );
  const [activeTutorId, setActiveTutorId] = useState<string>(
    () => readStorage(STORAGE_KEYS.tutorActiveChat) ?? ''
  );
  const [tutorDraft, setTutorDraft] = useState<string>('');
  const [tutorPrefillNotice, setTutorPrefillNotice] = useState<boolean>(false);
  const [tutorFocusNonce, setTutorFocusNonce] = useState<number>(0);

  // Sync side effects with DOM and safe storage
  useEffect(() => {
    writeStorage(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
    document.title = t(meta.title, lang);
  }, [lang, meta.title]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.studyMode, studyMode);
  }, [studyMode]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.theme, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.fontScale, String(fontStep));
  }, [fontStep]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.doneSgk, doneSgkIds);
  }, [doneSgkIds]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.practice, practiceState);
  }, [practiceState]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.tutorChats, tutorSessions);
  }, [tutorSessions]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.tutorActiveChat, activeTutorId);
  }, [activeTutorId]);

  const practiceScores = useMemo(() => computePracticeScores(practiceState), [practiceState]);

  const scrollToElement = useCallback((elementId: string) => {
    window.setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleJumpToSgk = useCallback(
    (itemId: string, relatedGroup?: { sectionTitle: string; ids: string[] }) => {
      setSgkKindFilter('all');
      setSgkSearch('');
      setSgkRelatedGroup(relatedGroup ?? null);
      setSgkHighlightId(itemId);
      setActiveTab('sgk');
      scrollToElement(`sgk-${itemId}`);
      window.setTimeout(() => {
        setSgkHighlightId((cur) => (cur === itemId ? null : cur));
      }, 3200);
    },
    [scrollToElement]
  );

  const handleGoToTheoryElement = useCallback(
    (elementId: string) => {
      setCollapsedSections((prev) => ({ ...prev, [elementId]: false }));
      setTheoryHighlightId(elementId);
      setActiveTab('theory');
      scrollToElement(elementId);
      window.setTimeout(() => {
        setTheoryHighlightId((cur) => (cur === elementId ? null : cur));
      }, 3200);
    },
    [scrollToElement]
  );

  const handleJumpToSource = useCallback(
    (sourceId: string) => {
      if (sourceId.startsWith('extra-') || sourceId.startsWith('sec-')) {
        handleGoToTheoryElement(sourceId);
      } else {
        handleJumpToSgk(sourceId);
      }
    },
    [handleGoToTheoryElement, handleJumpToSgk]
  );

  const handleOpenSeqInLab = useCallback((seqId: string) => {
    setLabSeqId(seqId);
    setLabSubMode('sequence');
    setActiveTab('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAskTutor = useCallback((promptText: string) => {
    setTutorDraft(promptText);
    setTutorPrefillNotice(true);
    setActiveTab('tutor');
    setTutorFocusNonce((n) => n + 1);
  }, []);

  const handleToggleDone = useCallback((id: string) => {
    setDoneSgkIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const handleRevealNextHint = useCallback((id: string, maxHints: number) => {
    setHintCounts((prev) => {
      const current = prev[id] ?? 0;
      if (current >= maxHints) return prev;
      return { ...prev, [id]: current + 1 };
    });
  }, []);

  const handleResetHints = useCallback((id: string) => {
    setHintCounts((prev) => ({ ...prev, [id]: 0 }));
  }, []);

  const handleToggleSolution = useCallback((id: string) => {
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleCreateTutorSession = useCallback(() => {
    const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const next: ChatSession = {
      id,
      title: '',
      updatedAt: Date.now(),
      messages: [],
    };
    setTutorSessions((prev) => [next, ...prev]);
    setActiveTutorId(id);
  }, []);

  const handleDeleteTutorSession = useCallback(
    (id: string) => {
      setTutorSessions((prev) => {
        const remaining = prev.filter((s) => s.id !== id);
        if (activeTutorId === id) {
          setActiveTutorId(remaining[0]?.id ?? '');
        }
        return remaining;
      });
    },
    [activeTutorId]
  );

  const toggleLanguage = () => {
    const y = window.scrollY;
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Slim sticky header with top tab nav on desktop and fixed EN/VI switch at top-right */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-14 md:gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('theory')}
            className="min-w-0 truncate font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base md:shrink-0 dark:text-slate-50"
          >
            {t(meta.title, lang)}
          </button>

          {/* Desktop single-row text navigation */}
          <nav
            aria-label={t(EXTRA_UI.header.primaryNavAria, lang)}
            className="hidden h-full items-center gap-5 overflow-x-auto no-scrollbar md:flex lg:gap-6"
          >
            {TAB_ITEMS.map(({ id }) => {
              const active = activeTab === id;
              const isEnglishGlossaryHighlight = lang === 'en' && id === 'glossary' && !active;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`relative flex h-full shrink-0 items-center whitespace-nowrap text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-600 ${
                    active
                      ? 'font-semibold text-blue-700 dark:text-blue-400'
                      : isEnglishGlossaryHighlight
                      ? 'font-semibold text-indigo-700 hover:text-blue-700 dark:text-indigo-300 dark:hover:text-blue-300'
                      : 'font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {t(ui.tabs[id], lang)}
                  {active && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-blue-700 dark:bg-blue-400" />
                  )}
                  {isEnglishGlossaryHighlight && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-indigo-300 dark:bg-indigo-700" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Fixed language switch at top-right */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t(ui.langToggleAria, lang)}
            className="inline-flex min-h-[38px] min-w-[52px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {t(ui.langToggle, lang)}
          </button>
        </div>
      </header>

      {/* Main page container with bottom clearance for fixed mobile tab bar */}
      <main
        className={`mx-auto max-w-6xl px-4 pt-5 pb-24 sm:px-6 md:pt-7 md:pb-14 ${FONT_SIZE_CLASSES[fontStep]}`}
      >
        {/* Lesson banner with title, book reference, compact overall progress, A-/A+, and light/dark toggle */}
        <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              {t(meta.title, lang)}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              {t(meta.book, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            {/* Compact live overall progress */}
            <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
              <div>
                <span>{t(EXTRA_UI.header.sgkProgress, lang)}: </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {doneSgkIds.length}/{sgk.length}
                </span>
              </div>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <div>
                <span>{t(EXTRA_UI.header.practiceProgress, lang)}: </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {formatNumber(practiceScores.total, lang, 2)}/{practiceScores.maxTotal}
                </span>
              </div>
            </div>

            {/* Reading comfort controls: A- / A+ and theme */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={fontStep === 0}
                onClick={() => setFontStep((s) => Math.max(0, s - 1))}
                aria-label={t(EXTRA_UI.header.decreaseFont, lang)}
                className="inline-flex min-h-[40px] min-w-[42px] items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                A−
              </button>
              <button
                type="button"
                disabled={fontStep === FONT_SIZE_CLASSES.length - 1}
                onClick={() => setFontStep((s) => Math.min(FONT_SIZE_CLASSES.length - 1, s + 1))}
                aria-label={t(EXTRA_UI.header.increaseFont, lang)}
                className="inline-flex min-h-[40px] min-w-[42px] items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                A+
              </button>
              <button
                type="button"
                onClick={() => setTheme((cur) => (cur === 'dark' ? 'light' : 'dark'))}
                aria-label={t(
                  theme === 'dark' ? EXTRA_UI.header.switchToLight : EXTRA_UI.header.switchToDark,
                  lang
                )}
                className="inline-flex min-h-[40px] min-w-[42px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Active tab view */}
        {activeTab === 'theory' && (
          <TheoryTab
            lang={lang}
            studyMode={studyMode}
            onChangeStudyMode={setStudyMode}
            collapsedSections={collapsedSections}
            onToggleSection={(id) =>
              setCollapsedSections((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onJumpToSgk={handleJumpToSgk}
            onOpenSeqInLab={handleOpenSeqInLab}
            onJumpToSource={handleJumpToSource}
            highlightedId={theoryHighlightId}
          />
        )}

        {activeTab === 'lab' && (
          <LabTab
            lang={lang}
            subMode={labSubMode}
            onChangeSubMode={setLabSubMode}
            selectedSeqId={labSeqId}
            onSelectSeqId={setLabSeqId}
            onJumpToSource={handleJumpToSource}
          />
        )}

        {activeTab === 'sgk' && (
          <TextbookTab
            lang={lang}
            studyMode={studyMode}
            onChangeStudyMode={setStudyMode}
            doneIds={doneSgkIds}
            onToggleDone={handleToggleDone}
            hintCounts={hintCounts}
            onRevealNextHint={handleRevealNextHint}
            onResetHints={handleResetHints}
            openSolutions={openSolutions}
            onToggleSolution={handleToggleSolution}
            kindFilter={sgkKindFilter}
            onChangeKindFilter={setSgkKindFilter}
            searchQuery={sgkSearch}
            onChangeSearchQuery={setSgkSearch}
            highlightedId={sgkHighlightId}
            relatedGroup={sgkRelatedGroup}
            onClearRelatedGroup={() => setSgkRelatedGroup(null)}
            onAskTutor={handleAskTutor}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeTab
            lang={lang}
            studyMode={studyMode}
            onChangeStudyMode={setStudyMode}
            state={practiceState}
            onChangeState={setPracticeState}
            onGoToTheorySection={handleGoToTheoryElement}
            onAskTutor={handleAskTutor}
          />
        )}

        {activeTab === 'glossary' && <GlossaryTab lang={lang} />}

        {activeTab === 'tutor' && (
          <TutorTab
            lang={lang}
            sessions={tutorSessions}
            activeSessionId={activeTutorId}
            onChangeSessions={setTutorSessions}
            onSelectSession={setActiveTutorId}
            onCreateSession={handleCreateTutorSession}
            onDeleteSession={handleDeleteTutorSession}
            draft={tutorDraft}
            onChangeDraft={setTutorDraft}
            prefillNoticeVisible={tutorPrefillNotice}
            onDismissPrefillNotice={() => setTutorPrefillNotice(false)}
            focusNonce={tutorFocusNonce}
          />
        )}
      </main>

      {/* Mobile bottom tab bar (slim height with >= 44px touch targets for 360px phones) */}
      <nav
        aria-label={t(EXTRA_UI.header.primaryNavAria, lang)}
        className="fixed right-0 bottom-0 left-0 z-30 grid h-14 grid-cols-6 border-t border-slate-200 bg-white/95 backdrop-blur-sm md:hidden dark:border-slate-800 dark:bg-slate-950/95"
      >
        {TAB_ITEMS.map(({ id, Icon }) => {
          const active = activeTab === id;
          const isEnglishGlossaryHighlight = lang === 'en' && id === 'glossary' && !active;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={t(ui.tabs[id], lang)}
              onClick={() => setActiveTab(id)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-0.5 text-[10px] leading-tight transition-colors ${
                active
                  ? 'font-semibold text-blue-700 dark:text-blue-400'
                  : isEnglishGlossaryHighlight
                  ? 'font-semibold text-indigo-700 dark:text-indigo-300'
                  : 'font-medium text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="max-w-full truncate">{t(EXTRA_UI.shortTabs[id], lang)}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
