import { CURRICULUM } from '../data/curriculum';

export type RandomizerGroupId =
  | 'h_basic'
  | 'h_dakuten'
  | 'h_handakuten'
  | 'h_small'
  | 'k_basic'
  | 'k_dakuten'
  | 'k_handakuten'
  | 'k_small'
  | 'kanji_n5'
  | 'kanji_n4';

export interface RandomizerGroupMeta {
  id: RandomizerGroupId;
  label: string;
  jpSample: string;
  section: 'Hiragana' | 'Katakana' | 'Kanji';
}

export interface PracticePromptItem {
  uid: string;
  groupId: RandomizerGroupId;
  groupLabel: string;
  char: string;
  romaji: string;
  meaning?: string;
  strokes: number;
  mnemonic?: string;
}

export const RANDOMIZER_GROUPS: RandomizerGroupMeta[] = [
  { id: 'h_basic', label: 'Hiragana Basic', jpSample: 'あいう', section: 'Hiragana' },
  { id: 'h_dakuten', label: 'Hiragana Dakuten (゛)', jpSample: 'がざだば', section: 'Hiragana' },
  { id: 'h_handakuten', label: 'Hiragana Handakuten (゜)', jpSample: 'ぱぴぷぺぽ', section: 'Hiragana' },
  { id: 'h_small', label: 'Hiragana Small / Yōon', jpSample: 'きゃしゃっ', section: 'Hiragana' },
  { id: 'k_basic', label: 'Katakana Basic', jpSample: 'アイウ', section: 'Katakana' },
  { id: 'k_dakuten', label: 'Katakana Dakuten (゛)', jpSample: 'ガザダバ', section: 'Katakana' },
  { id: 'k_handakuten', label: 'Katakana Handakuten (゜)', jpSample: 'パピプペポ', section: 'Katakana' },
  { id: 'k_small', label: 'Katakana Small / Yōon', jpSample: 'キャシャッ', section: 'Katakana' },
  { id: 'kanji_n5', label: 'Kanji JLPT N5', jpSample: '日月山川', section: 'Kanji' },
  { id: 'kanji_n4', label: 'Kanji JLPT N4', jpSample: '会社勉強', section: 'Kanji' }
];

// Full clean tables for Dakuten, Handakuten & Small/Yōon so every single variant is testable cleanly
const H_DAKUTEN: [string, string, number][] = [
  ['が', 'ga', 4], ['ぎ', 'gi', 6], ['ぐ', 'gu', 3], ['げ', 'ge', 5], ['ご', 'go', 4],
  ['ざ', 'za', 5], ['じ', 'ji', 3], ['ず', 'zu', 4], ['ぜ', 'ze', 5], ['ぞ', 'zo', 3],
  ['だ', 'da', 6], ['ぢ', 'ji (dji)', 4], ['づ', 'zu (dzu)', 3], ['で', 'de', 3], ['ど', 'do', 4],
  ['ば', 'ba', 5], ['び', 'bi', 3], ['ぶ', 'bu', 6], ['べ', 'be', 3], ['ぼ', 'bo', 6]
];

const H_HANDAKUTEN: [string, string, number][] = [
  ['ぱ', 'pa', 4], ['ぴ', 'pi', 2], ['ぷ', 'pu', 5], ['ぺ', 'pe', 2], ['ぽ', 'po', 5]
];

const H_SMALL: [string, string, number][] = [
  ['っ', 'small tsu (double consonant)', 1],
  ['ゃ', 'small ya', 3], ['ゅ', 'small yu', 2], ['ょ', 'small yo', 2],
  ['きゃ', 'kya', 7], ['きゅ', 'kyu', 6], ['きょ', 'kyo', 6],
  ['しゃ', 'sha', 4], ['しゅ', 'shu', 3], ['しょ', 'sho', 3],
  ['ちゃ', 'cha', 5], ['ちゅ', 'chu', 4], ['ちょ', 'cho', 4],
  ['にゃ', 'nya', 6], ['にゅ', 'nyu', 5], ['にょ', 'nyo', 5],
  ['ひゃ', 'hya', 4], ['ひゅ', 'hyu', 3], ['ひょ', 'hyo', 3],
  ['みゃ', 'mya', 5], ['みゅ', 'myu', 4], ['みょ', 'myo', 4],
  ['りゃ', 'rya', 5], ['りゅ', 'ryu', 4], ['りょ', 'ryo', 4],
  ['ぎゃ', 'gya', 9], ['ぎゅ', 'gyu', 8], ['ぎょ', 'gyo', 8],
  ['じゃ', 'ja', 6], ['じゅ', 'ju', 5], ['じょ', 'jo', 5],
  ['びゃ', 'bya', 6], ['びゅ', 'byu', 5], ['びょ', 'byo', 5],
  ['ぴゃ', 'pya', 5], ['ぴゅ', 'pyu', 4], ['ぴょ', 'pyo', 4]
];

const K_DAKUTEN: [string, string, number][] = [
  ['ガ', 'ga', 4], ['ギ', 'gi', 5], ['グ', 'gu', 4], ['ゲ', 'ge', 5], ['ゴ', 'go', 4],
  ['ザ', 'za', 5], ['ジ', 'ji', 5], ['ズ', 'zu', 4], ['ゼ', 'ze', 4], ['ゾ', 'zo', 4],
  ['ダ', 'da', 5], ['ヂ', 'ji (dji)', 5], ['ヅ', 'zu (dzu)', 5], ['デ', 'de', 5], ['ド', 'do', 4],
  ['バ', 'ba', 4], ['ビ', 'bi', 4], ['ブ', 'bu', 3], ['ベ', 'be', 3], ['ボ', 'bo', 6],
  ['ヴ', 'vu', 5]
];

const K_HANDAKUTEN: [string, string, number][] = [
  ['パ', 'pa', 3], ['ピ', 'pi', 3], ['プ', 'pu', 2], ['ペ', 'pe', 2], ['ポ', 'po', 5]
];

const K_SMALL: [string, string, number][] = [
  ['ッ', 'small tsu (double consonant)', 3],
  ['ャ', 'small ya', 2], ['ュ', 'small yu', 2], ['ョ', 'small yo', 3],
  ['キャ', 'kya', 5], ['キュ', 'kyu', 5], ['キョ', 'kyo', 6],
  ['シャ', 'sha', 5], ['シュ', 'shu', 5], ['ショ', 'sho', 6],
  ['チャ', 'cha', 5], ['チュ', 'chu', 5], ['チョ', 'cho', 6],
  ['ニャ', 'nya', 4], ['ニュ', 'nyu', 4], ['ニョ', 'nyo', 5],
  ['ヒャ', 'hya', 4], ['ヒュ', 'hyu', 4], ['ヒョ', 'hyo', 5],
  ['ミャ', 'mya', 5], ['ミュ', 'myu', 5], ['ミョ', 'myo', 6],
  ['リャ', 'rya', 4], ['リュ', 'ryu', 4], ['リョ', 'ryo', 5],
  ['ギャ', 'gya', 7], ['ギュ', 'gyu', 7], ['ギョ', 'gyo', 8],
  ['ジャ', 'ja', 7], ['ジュ', 'ju', 7], ['ジョ', 'jo', 8],
  ['ビャ', 'bya', 6], ['ビュ', 'byu', 6], ['ビョ', 'byo', 7],
  ['ピャ', 'pya', 5], ['ピュ', 'pyu', 5], ['ピョ', 'pyo', 6],
  ['ファ', 'fa', 3], ['フィ', 'fi', 3], ['フェ', 'fe', 4], ['フォ', 'fo', 4]
];

export function buildRandomizerPool(selectedGroups: RandomizerGroupId[]): PracticePromptItem[] {
  const set = new Set(selectedGroups);
  const pool: PracticePromptItem[] = [];

  if (set.has('h_basic')) {
    for (const item of CURRICULUM.filter((c) => c.track === 'hiragana')) {
      pool.push({
        uid: `rnd-${item.id}`,
        groupId: 'h_basic',
        groupLabel: 'Hiragana Basic',
        char: item.char,
        romaji: item.romaji,
        strokes: item.strokes,
        mnemonic: item.mnemonic
      });
    }
  }
  if (set.has('h_dakuten')) {
    H_DAKUTEN.forEach(([char, romaji, strokes], idx) =>
      pool.push({ uid: `rnd-hd-${idx}`, groupId: 'h_dakuten', groupLabel: 'Hiragana Dakuten (゛)', char, romaji, strokes })
    );
  }
  if (set.has('h_handakuten')) {
    H_HANDAKUTEN.forEach(([char, romaji, strokes], idx) =>
      pool.push({ uid: `rnd-hh-${idx}`, groupId: 'h_handakuten', groupLabel: 'Hiragana Handakuten (゜)', char, romaji, strokes })
    );
  }
  if (set.has('h_small')) {
    H_SMALL.forEach(([char, romaji, strokes], idx) =>
      pool.push({ uid: `rnd-hs-${idx}`, groupId: 'h_small', groupLabel: 'Hiragana Small / Yōon', char, romaji, strokes })
    );
  }

  if (set.has('k_basic')) {
    for (const item of CURRICULUM.filter((c) => c.track === 'katakana')) {
      pool.push({
        uid: `rnd-${item.id}`,
        groupId: 'k_basic',
        groupLabel: 'Katakana Basic',
        char: item.char,
        romaji: item.romaji,
        strokes: item.strokes,
        mnemonic: item.mnemonic
      });
    }
  }
  if (set.has('k_dakuten')) {
    K_DAKUTEN.forEach(([char, romaji, strokes], idx) =>
      pool.push({ uid: `rnd-kd-${idx}`, groupId: 'k_dakuten', groupLabel: 'Katakana Dakuten (゛)', char, romaji, strokes })
    );
  }
  if (set.has('k_handakuten')) {
    K_HANDAKUTEN.forEach(([char, romaji, strokes], idx) =>
      pool.push({ uid: `rnd-kh-${idx}`, groupId: 'k_handakuten', groupLabel: 'Katakana Handakuten (゜)', char, romaji, strokes })
    );
  }
  if (set.has('k_small')) {
    K_SMALL.forEach(([char, romaji, strokes], idx) =>
      pool.push({ uid: `rnd-ks-${idx}`, groupId: 'k_small', groupLabel: 'Katakana Small / Yōon', char, romaji, strokes })
    );
  }

  if (set.has('kanji_n5')) {
    for (const item of CURRICULUM.filter((c) => c.track === 'kanji' && c.jlptLevel === 'N5')) {
      pool.push({
        uid: `rnd-${item.id}`,
        groupId: 'kanji_n5',
        groupLabel: 'Kanji JLPT N5',
        char: item.char,
        romaji: item.romaji,
        meaning: item.meaning,
        strokes: item.strokes,
        mnemonic: item.mnemonic
      });
    }
  }
  if (set.has('kanji_n4')) {
    for (const item of CURRICULUM.filter((c) => c.track === 'kanji' && c.jlptLevel === 'N4')) {
      pool.push({
        uid: `rnd-${item.id}`,
        groupId: 'kanji_n4',
        groupLabel: 'Kanji JLPT N4',
        char: item.char,
        romaji: item.romaji,
        meaning: item.meaning,
        strokes: item.strokes,
        mnemonic: item.mnemonic
      });
    }
  }

  return pool;
}

export interface JudgeResult {
  isCorrect: boolean;
  score: number; // 0 - 100
  feedback: string;
}

/**
 * Evaluates user's drawn canvas against the target Japanese character using bounding-box
 * normalized raster overlap (recall + precision F1 similarity) so slight position/size offsets
 * are forgiven while wrong characters or missing strokes are caught accurately.
 */
export function judgeDrawnCharacter(
  userCanvas: HTMLCanvasElement,
  targetChar: string,
  expectedStrokes: number,
  drawnStrokes: number
): JudgeResult {
  const SIZE = 96;

  // 1. Extract user ink mask & bounding box
  const uCtx = userCanvas.getContext('2d');
  if (!uCtx) {
    return { isCorrect: false, score: 0, feedback: 'Canvas unavailable.' };
  }
  const uRaw = uCtx.getImageData(0, 0, userCanvas.width, userCanvas.height);
  let uMinX = userCanvas.width,
    uMinY = userCanvas.height,
    uMaxX = 0,
    uMaxY = 0,
    uPixels = 0;

  for (let y = 0; y < userCanvas.height; y += 2) {
    for (let x = 0; x < userCanvas.width; x += 2) {
      const alpha = uRaw.data[(y * userCanvas.width + x) * 4 + 3];
      if (alpha > 40) {
        uPixels++;
        if (x < uMinX) uMinX = x;
        if (x > uMaxX) uMaxX = x;
        if (y < uMinY) uMinY = y;
        if (y > uMaxY) uMaxY = y;
      }
    }
  }

  if (uPixels < 15 || drawnStrokes === 0) {
    return {
      isCorrect: false,
      score: 0,
      feedback: 'Canvas is empty — draw the character first before checking!'
    };
  }

  // 2. Render reference target character onto an offscreen canvas
  const refCanvas = document.createElement('canvas');
  refCanvas.width = 240;
  refCanvas.height = 240;
  const rCtx = refCanvas.getContext('2d')!;
  rCtx.fillStyle = '#000000';
  rCtx.textAlign = 'center';
  rCtx.textBaseline = 'middle';
  const fontSize = targetChar.length > 1 ? 115 : 165;
  rCtx.font = `600 ${fontSize}px "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif`;
  rCtx.fillText(targetChar, 120, 124);

  const rRaw = rCtx.getImageData(0, 0, 240, 240);
  let rMinX = 240,
    rMinY = 240,
    rMaxX = 0,
    rMaxY = 0;
  for (let y = 0; y < 240; y++) {
    for (let x = 0; x < 240; x++) {
      if (rRaw.data[(y * 240 + x) * 4 + 3] > 40) {
        if (x < rMinX) rMinX = x;
        if (x > rMaxX) rMaxX = x;
        if (y < rMinY) rMinY = y;
        if (y > rMaxY) rMaxY = y;
      }
    }
  }

  // 3. Normalize both into a 96x96 padded grid (preserving aspect ratio) with thick tolerance dilation
  const normalizeToGrid = (
    src: HTMLCanvasElement,
    minX: number,
    minY: number,
    maxX: number,
    maxY: number,
    blurPx: number
  ) => {
    const g = document.createElement('canvas');
    g.width = SIZE;
    g.height = SIZE;
    const ctx = g.getContext('2d')!;
    const bw = Math.max(12, maxX - minX);
    const bh = Math.max(12, maxY - minY);
    const scale = Math.min((SIZE - 16) / bw, (SIZE - 16) / bh);
    const dw = bw * scale;
    const dh = bh * scale;
    const dx = (SIZE - dw) / 2;
    const dy = (SIZE - dh) / 2;
    ctx.filter = `blur(${blurPx}px)`;
    ctx.drawImage(src, minX, minY, bw, bh, dx, dy, dw, dh);
    return ctx.getImageData(0, 0, SIZE, SIZE).data;
  };

  // Dilated tolerance masks so hand-drawn proportions align fairly
  const userNorm = normalizeToGrid(userCanvas, uMinX, uMinY, uMaxX, uMaxY, 3.2);
  const refNorm = normalizeToGrid(refCanvas, rMinX, rMinY, rMaxX, rMaxY, 3.5);
  const userStrict = normalizeToGrid(userCanvas, uMinX, uMinY, uMaxX, uMaxY, 1.2);
  const refStrict = normalizeToGrid(refCanvas, rMinX, rMinY, rMaxX, rMaxY, 1.2);

  let matchedRef = 0,
    totalRef = 0,
    matchedUser = 0,
    totalUser = 0;

  for (let i = 3; i < SIZE * SIZE * 4; i += 4) {
    const rS = refStrict[i] > 28;
    const uS = userStrict[i] > 28;
    const rT = refNorm[i] > 22;
    const uT = userNorm[i] > 22;

    if (rS) {
      totalRef++;
      if (uT) matchedRef++;
    }
    if (uS) {
      totalUser++;
      if (rT) matchedUser++;
    }
  }

  const recall = totalRef > 0 ? matchedRef / totalRef : 0; // did user cover the target strokes?
  const precision = totalUser > 0 ? matchedUser / totalUser : 0; // did user avoid stray strokes?
  const f1 = recall + precision > 0 ? (2 * recall * precision) / (recall + precision) : 0;

  // Light stroke-count sanity check (penalize only extreme mismatch like 1 stroke for an 8-stroke kanji)
  const strokeDiff = Math.abs(drawnStrokes - expectedStrokes);
  const strokePenalty = strokeDiff >= 4 ? Math.min(0.18, (strokeDiff - 3) * 0.04) : 0;

  const rawScore = Math.max(0, Math.min(100, Math.round((f1 - strokePenalty) * 100)));
  const isCorrect = rawScore >= 56 && recall >= 0.5 && precision >= 0.48;

  let feedback = '';
  if (isCorrect) {
    feedback =
      rawScore >= 78
        ? `Spot on! (${rawScore}% shape match)`
        : `Correct! (${rawScore}% match — check guide overlay for fine proportions)`;
  } else if (recall < 0.5) {
    feedback = `Incorrect — missing key strokes or wrong shape (${rawScore}% match). Compare with the guide!`;
  } else {
    feedback = `Incorrect — extra strokes or shape mismatch (${rawScore}% match). Try tracing once and retry!`;
  }

  return { isCorrect, score: rawScore, feedback };
}
