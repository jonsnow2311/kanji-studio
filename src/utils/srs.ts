import { AppSettings, AppState, CardProgress, SRSRating, ScriptTrack } from '../types';
import { CURRICULUM } from '../data/curriculum';

export const STORAGE_KEY = 'kana_kanji_studio_state_v1';

export function getTodayStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

export const DEFAULT_SETTINGS: AppSettings = {
  dailyNewLimit: 4,
  dailyReviewCap: 40,
  enforceTestFirst: true,
  showGhostTraceDefault: true,
  autoPlayAudio: false,
  activeTrack: 'hiragana'
};

export function createInitialState(): AppState {
  const today = getTodayStr();
  return {
    progress: {},
    settings: DEFAULT_SETTINGS,
    activity: {
      date: today,
      learnedIds: [],
      reviewedIds: []
    },
    streak: 0,
    lastActiveDate: null
  };
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as AppState;
    const today = getTodayStr();
    if (!parsed.activity || parsed.activity.date !== today) {
      parsed.activity = {
        date: today,
        learnedIds: [],
        reviewedIds: []
      };
    }
    parsed.settings = { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) };
    return parsed;
  } catch {
    return createInitialState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to persist state to localStorage', e);
  }
}

export function computeNextSRS(
  existing: CardProgress | undefined,
  id: string,
  track: ScriptTrack,
  rating: SRSRating
): CardProgress {
  const today = getTodayStr();
  const prev: CardProgress = existing || {
    id,
    track,
    interval: 0,
    ease: 2.5,
    reps: 0,
    lapses: 0,
    dueDate: today,
    learnedDate: today
  };

  let interval = prev.interval;
  let ease = prev.ease;
  let reps = prev.reps;
  let lapses = prev.lapses;

  if (rating === 'again') {
    reps = 0;
    lapses += 1;
    interval = 1; // re-test tomorrow (and re-queue in current session)
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === 'hard') {
    reps += 1;
    interval = reps === 1 ? 1 : Math.max(2, Math.round(interval * 1.2));
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === 'good') {
    reps += 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 3;
    else interval = Math.round(interval * ease);
  } else if (rating === 'easy') {
    reps += 1;
    if (reps === 1) interval = 4;
    else interval = Math.round(interval * ease * 1.3);
    ease += 0.15;
  }

  return {
    ...prev,
    interval,
    ease: Number(ease.toFixed(2)),
    reps,
    lapses,
    dueDate: addDays(today, interval),
    lastReviewed: today
  };
}

export function getDueCards(state: AppState, track?: ScriptTrack) {
  const today = getTodayStr();
  const trackItems = track ? CURRICULUM.filter((c) => c.track === track) : CURRICULUM;
  return trackItems
    .filter((item) => {
      const prog = state.progress[item.id];
      if (!prog) return false;
      return prog.dueDate <= today;
    })
    .slice(0, state.settings.dailyReviewCap);
}

export function getNewCardsForToday(state: AppState, track: ScriptTrack) {
  const today = getTodayStr();
  const learnedTodayCount = state.activity.date === today ? state.activity.learnedIds.length : 0;
  const remainingQuota = Math.max(0, state.settings.dailyNewLimit - learnedTodayCount);
  if (remainingQuota === 0) return [];

  return CURRICULUM.filter((item) => item.track === track && !state.progress[item.id]).slice(
    0,
    remainingQuota
  );
}

export function speakJapanese(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}
