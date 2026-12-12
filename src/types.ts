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
