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
  note?: string;
}

export interface ReferenceRow {
  label: string;
  kana: string;
  romaji: string;
  isIrregular?: boolean;
  note?: string;
}

export interface ReferenceTable {
  title: string;
  columns: [string, string, string];
  rows: ReferenceRow[];
}

export interface MiniDialogue {
  title: string;
  lines: {
    speaker: string;
    kana: string;
    romaji: string;
    english: string;
  }[];
}

export interface GenkiDrillItem {
  id: string;
  chapter: GenkiChapterId;
  topicId: string;
  mode: QuestionMode;
  prompt: string;
  promptSubtext?: string;
  targetKana: string;
  targetRomaji: string;
  acceptableAnswers: string[];
  choices?: string[];
  explanation: string;
  tags: string[];
}

export interface GenkiTopicModule {
  id: string;
  chapter: GenkiChapterId;
  order: number;
  title: string;
  subtitle: string;
  pattern: string;
  explanation: string;
  keyRules: string[];
  hindiParallel?: string;
  watchOut?: string;
  referenceTables?: ReferenceTable[];
  examples: JapaneseText[];
  vocabList: JapaneseText[];
  miniDialogue?: MiniDialogue;
  inlineDrills: GenkiDrillItem[]; // 10-12 immediate drills right after reading this topic
}
