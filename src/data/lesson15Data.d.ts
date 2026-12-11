export type Lang = 'vi' | 'en';
export type StudyMode = 'basic' | 'standard' | 'advanced';
export type TabId = 'theory' | 'lab' | 'sgk' | 'practice' | 'glossary' | 'tutor';
export type TheoryKind = 'def' | 'rule' | 'formula' | 'note';
export type SgkKind = 'activity' | 'example' | 'practice' | 'application' | 'exercise';
export type QuizLevel = 'recognition' | 'comprehension' | 'application';

export interface BiText {
  vi: string;
  en: string;
}

export interface TheoryBlock {
  kind: TheoryKind;
  title: BiText;
  body: BiText;
}

export interface LessonSection {
  id: string;
  title: BiText;
  pages: string;
  plain: BiText;
  theory: TheoryBlock[];
  method: BiText;
  pitfall: BiText;
  exampleIds: string[];
}

export interface LessonExtra {
  id: string;
  page: number;
  title: BiText;
  body: BiText;
}

export type SgkFigure =
  | {
      id: string;
      kind: 'sequence-plot';
      expr: string;
      nMin: number;
      nMax: number;
      limit: number;
      caption: BiText;
    }
  | {
      id: string;
      kind: 'nested-squares';
      ratio: number;
      levels: number;
      caption: BiText;
    }
  | {
      id: string;
      kind: 'zeno';
      achillesSpeed: number;
      tortoiseSpeed: number;
      gap: number;
      caption: BiText;
    }
  | {
      id: string;
      kind: 'zigzag-triangle';
      h: number;
      alphaMinDeg: number;
      alphaMaxDeg: number;
      alphaDefaultDeg: number;
      terms: number;
      caption: BiText;
    };

export interface SgkItem {
  id: string;
  name: BiText;
  page: number;
  kind: SgkKind;
  problem: BiText;
  hints: BiText[];
  solution: BiText;
  figure?: SgkFigure;
  authorNote?: BiText;
}

export interface McqQuestion {
  id: string;
  level: QuizLevel;
  skill: string;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface TrueFalseStatement {
  text: BiText;
  isTrue: boolean;
  explanation: BiText;
}

export interface TrueFalseQuestion {
  id: string;
  level: QuizLevel;
  skill: string;
  stem: BiText;
  statements: TrueFalseStatement[];
}

export interface ShortAnswerQuestion {
  id: string;
  level: QuizLevel;
  skill: string;
  question: BiText;
  answer: string;
  acceptedAnswers: string[];
  explanation: BiText;
}

export interface GlossaryTerm {
  id: string;
  en: string;
  vi: string;
  ipa: string;
  viSound: string;
  pos: string;
  example: BiText;
  group: string;
}

export interface MathReadingItem {
  latex: string;
  say: string;
  vi: string;
}

export interface PracticeSentence {
  id: string;
  en: string;
  vi: string;
}

export interface SeqLabItem {
  id: string;
  latex: string;
  expr: string;
  nMin: number;
  nMax: number;
  kind: 'finite' | 'infinite' | 'none';
  limit: string | null;
  limitValue: number | null;
  threshold?: number;
  note: BiText;
  sourceId: string;
  isExtension?: boolean;
  isCounterexample?: boolean;
}

export interface GeoLabItem {
  id: string;
  latex: string;
  u1: number;
  q: number;
  nTerms: number;
  sumLatex: string | null;
  sumValue: number | null;
  note: BiText;
  sourceId: string;
  isExtension?: boolean;
  isCounterexample?: boolean;
}

export interface Lesson15Data {
  meta: {
    title: BiText;
    book: BiText;
    objectives: BiText[];
    opening: {
      page: number;
      problem: BiText;
      answerRef: string;
    };
  };
  ui: {
    appTitle: BiText;
    langToggle: BiText;
    langToggleAria: BiText;
    tabs: Record<TabId, BiText>;
    studyModes: {
      label: BiText;
      basic: BiText;
      standard: BiText;
      advanced: BiText;
    };
    buttons: Record<
      | 'hint'
      | 'nextHint'
      | 'showSolution'
      | 'hideSolution'
      | 'check'
      | 'submit'
      | 'retry'
      | 'next'
      | 'prev'
      | 'listen'
      | 'slow'
      | 'record'
      | 'stop'
      | 'true'
      | 'false'
      | 'search'
      | 'markDone'
      | 'stuck',
      BiText
    >;
    labels: Record<
      | 'problem'
      | 'hint'
      | 'solution'
      | 'plain'
      | 'pitfall'
      | 'method'
      | 'page'
      | 'level'
      | 'score'
      | 'correct'
      | 'incorrect'
      | 'yourAnswer'
      | 'enterNumber'
      | 'partI'
      | 'partII'
      | 'partIII'
      | 'ipa'
      | 'viSound'
      | 'meaning'
      | 'example'
      | 'yourReading'
      | 'match'
      | 'mathReading'
      | 'sentences'
      | 'tryAgain'
      | 'greatJob',
      BiText
    >;
    messages: Record<
      'speechSynthesisMissing' | 'speechRecognitionMissing' | 'micDenied' | 'listening',
      BiText
    >;
  };
  sections: LessonSection[];
  extras: LessonExtra[];
  sgk: SgkItem[];
  quiz: {
    levels: Record<QuizLevel, BiText>;
    scoring: {
      multipleChoice: { perQuestion: number; note: BiText };
      trueFalse: { byCorrectCount: Record<string, number>; note: BiText };
      shortAnswer: { perQuestion: number; note: BiText };
    };
    multipleChoice: McqQuestion[];
    trueFalse: TrueFalseQuestion[];
    shortAnswer: ShortAnswerQuestion[];
  };
  glossary: {
    groups: Record<string, BiText>;
    terms: GlossaryTerm[];
    mathReading: MathReadingItem[];
    sentences: PracticeSentence[];
  };
  seqLab: SeqLabItem[];
  geoLab: GeoLabItem[];
  tutor: {
    starterQuestions: BiText[];
    systemPrompt: BiText;
  };
}

export declare const LESSON_15_DATA: Lesson15Data;
export default LESSON_15_DATA;
