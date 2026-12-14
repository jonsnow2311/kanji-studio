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
  tags: ('greeting' | 'number' | 'time' | 'age' | 'grammar' | 'vocab' | 'katakana' | 'hiragana' | 'reading' | 'writing')[];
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
