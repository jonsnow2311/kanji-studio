export type ScriptTrack = 'hiragana' | 'katakana' | 'kanji';

export type SubCategory = 'basic' | 'dakuten' | 'handakuten' | 'small' | 'long' | 'kanji_n5' | 'kanji_n4';

export type JLPTLevel = 'N5' | 'N4';

export interface RelatedWord {
  jp: string;
  reading: string;
  meaning: string;
  highlight?: string;
}

export interface ExtraVariant {
  label: string;
  badge: string;
  items: {
    char: string;
    romaji: string;
    note?: string;
  }[];
}

export interface CharacterItem {
  id: string;
  track: ScriptTrack;
  category: SubCategory;
  jlptLevel?: JLPTLevel;
  char: string;
  romaji: string;
  meaning?: string; // primarily for Kanji
  onyomi?: string;
  kunyomi?: string;
  strokes: number;
  mnemonic: string;
  extras: ExtraVariant[];
  relatedWords: RelatedWord[];
}

export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface CardProgress {
  id: string;
  track: ScriptTrack;
  interval: number; // in days
  ease: number;
  reps: number;
  lapses: number;
  dueDate: string; // YYYY-MM-DD
  learnedDate: string; // YYYY-MM-DD
  lastReviewed?: string;
}

export interface AppSettings {
  dailyNewLimit: number;
  dailyReviewCap: number;
  enforceTestFirst: boolean;
  showGhostTraceDefault: boolean;
  autoPlayAudio: boolean;
  activeTrack: ScriptTrack;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  learnedIds: string[];
  reviewedIds: string[];
}

export interface AppState {
  progress: Record<string, CardProgress>;
  settings: AppSettings;
  activity: DailyActivity;
  streak: number;
  lastActiveDate: string | null;
}

export type GenkiChapterId = 'ch1' | 'ch2';

export type QuestionMode =
  | 'reading'        // Kana -> Meaning / Pronunciation
  | 'writing'        // English -> Kana (Canvas drawing or Kana typing)
  | 'grammar_choice' // Fill-in-the-blank particle / demonstrative / conjugation
  | 'translation';   // Full sentence English <-> Japanese

export interface JapaneseText {
  kana: string;       // Pure Hiragana / Katakana (no Kanji in Ch 1-2)
  romaji: string;     // Hidden until tapped
  english: string;
  note?: string;      // e.g., "Particle は is read 'wa'", "Irregular: yoji, not yonji"
}

export interface GrammarPoint {
  id: string;
  chapter: GenkiChapterId;
  day: number;
  title: string;
  pattern: string;
  explanation: string;
  hindiParallel?: string;
  examples: JapaneseText[];
  watchOut?: string;
}

export interface GenkiDrillItem {
  id: string;
  chapter: GenkiChapterId;
  day: number;
  mode: QuestionMode;
  prompt: string;
  promptSubtext?: string;
  targetKana: string;
  targetRomaji: string;
  acceptableAnswers: string[]; // Kana or English equivalents for auto-grading
  choices?: string[];          // For grammar_choice / multiple choice
  explanation: string;
  tags: ('greeting' | 'number' | 'time' | 'age' | 'grammar' | 'vocab' | 'katakana' | 'hiragana')[];
}

export interface GenkiDayModule {
  day: number;
  chapter: GenkiChapterId;
  title: string;
  focusSummary: string;
  grammarPoints: GrammarPoint[];
  vocabList: JapaneseText[];
  drillIds: string[];
}
