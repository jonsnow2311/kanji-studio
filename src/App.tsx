import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Flame,
  Lock,
  Play,
  Settings,
  Shuffle,
  Sparkles,
  Trash2,
  Upload,
  Volume2
} from 'lucide-react';
import { CURRICULUM } from './data/curriculum';
import { AppState, CharacterItem, SRSRating, ScriptTrack } from './types';
import {
  STORAGE_KEY,
  computeNextSRS,
  createInitialState,
  getDueCards,
  getNewCardsForToday,
  getTodayStr,
  loadAppState,
  saveAppState,
  speakJapanese
} from './utils/srs';
import { DrawingCanvas } from './components/DrawingCanvas';
import { RandomizerPractice } from './components/RandomizerPractice';
import { GenkiStudio } from './components/GenkiStudio';

type ViewScreen = 'home' | 'test' | 'learn' | 'randomizer' | 'genki' | 'settings';

const TRACK_META: Record<
  ScriptTrack,
  { title: string; jpLabel: string; subtitle: string; accent: string }
> = {
  hiragana: {
    title: 'Hiragana',
    jpLabel: 'ひらがな',
    subtitle: 'Basic + Dakuten (゛) + Handakuten (゜) + Small & Long Vowels',
    accent: 'rose'
  },
  katakana: {
    title: 'Katakana',
    jpLabel: 'カタカナ',
    subtitle: 'Loanword Script + Dakuten + Handakuten + Chōonpu (ー)',
    accent: 'indigo'
  },
  kanji: {
    title: 'Kanji (N5 & N4)',
    jpLabel: '漢字',
    subtitle: 'JLPT N5 & N4 Marked • On/Kun Readings + Dakuten/Rendaku + Compounds',
    accent: 'emerald'
  }
};

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [screen, setScreen] = useState<ViewScreen>('home');

  // Phase 1: SRS Review Queue
  const [reviewQueue, setReviewQueue] = useState<CharacterItem[]>([]);
  const [reviewRevealed, setReviewRevealed] = useState(false);

  // Phase 2: Daily New Learning Batch
  const [learnBatch, setLearnBatch] = useState<CharacterItem[]>([]);
  const [learnIdx, setLearnIdx] = useState(0);
  const [showGhost, setShowGhost] = useState(state.settings.showGhostTraceDefault);
  const [kanjiFilter, setKanjiFilter] = useState<'ALL' | 'N5' | 'N4'>('ALL');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const activeTrack = state.settings.activeTrack;
  const allDueCards = useMemo(() => getDueCards(state), [state]);
  const trackDueCards = useMemo(() => getDueCards(state, activeTrack), [state, activeTrack]);
  const newCardsToday = useMemo(
    () => getNewCardsForToday(state, activeTrack),
    [state, activeTrack]
  );

  const isPhase2Locked = state.settings.enforceTestFirst && allDueCards.length > 0;

  const trackStats = useMemo(() => {
    const map: Record<ScriptTrack, { total: number; learned: number; mastered: number; due: number }> = {
      hiragana: { total: 0, learned: 0, mastered: 0, due: 0 },
      katakana: { total: 0, learned: 0, mastered: 0, due: 0 },
      kanji: { total: 0, learned: 0, mastered: 0, due: 0 }
    };
    const today = getTodayStr();
    for (const item of CURRICULUM) {
      map[item.track].total += 1;
      const p = state.progress[item.id];
      if (p) {
        map[item.track].learned += 1;
        if (p.interval >= 6) map[item.track].mastered += 1;
        if (p.dueDate <= today) map[item.track].due += 1;
      }
    }
    return map;
  }, [state]);

  const startPhase1Test = (trackFilter?: ScriptTrack) => {
    const queue = trackFilter ? getDueCards(state, trackFilter) : getDueCards(state);
    if (queue.length === 0) return;
    setReviewQueue(queue);
    setReviewRevealed(false);
    setScreen('test');
  };

  const handleGradeCard = (rating: SRSRating) => {
    const current = reviewQueue[0];
    if (!current) return;

    const updatedProgress = computeNextSRS(
      state.progress[current.id],
      current.id,
      current.track,
      rating
    );
    const today = getTodayStr();

    setState((prev) => {
      const isNewDay = prev.lastActiveDate !== today;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [current.id]: updatedProgress
        },
        activity: {
          date: today,
          learnedIds: prev.activity.date === today ? prev.activity.learnedIds : [],
          reviewedIds: Array.from(
            new Set([...(prev.activity.date === today ? prev.activity.reviewedIds : []), current.id])
          )
        },
        streak: isNewDay ? prev.streak + 1 : Math.max(1, prev.streak),
        lastActiveDate: today
      };
    });

    // If rated "again", re-insert 2 cards later in the active session for immediate reinforcement
    const remaining = reviewQueue.slice(1);
    if (rating === 'again') {
      const insertAt = Math.min(2, remaining.length);
      remaining.splice(insertAt, 0, current);
    }

    setReviewRevealed(false);
    if (remaining.length === 0) {
      setReviewQueue([]);
      setScreen('home');
    } else {
      setReviewQueue(remaining);
    }
  };

  const startPhase2Learn = (track: ScriptTrack) => {
    if (state.settings.enforceTestFirst && allDueCards.length > 0) {
      startPhase1Test();
      return;
    }
    const batch = getNewCardsForToday(state, track);
    if (batch.length === 0) return;
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, activeTrack: track }
    }));
    setLearnBatch(batch);
    setLearnIdx(0);
    setShowGhost(state.settings.showGhostTraceDefault);
    setScreen('learn');
    if (state.settings.autoPlayAudio && batch[0]) {
      speakJapanese(batch[0].char);
    }
  };

  const completeCurrentLearnedCard = () => {
    const current = learnBatch[learnIdx];
    if (!current) return;
    const today = getTodayStr();

    // Schedule first Anki test for tomorrow (interval = 1)
    const initialCard = computeNextSRS(undefined, current.id, current.track, 'good');

    setState((prev) => {
      const isNewDay = prev.lastActiveDate !== today;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [current.id]: prev.progress[current.id] || initialCard
        },
        activity: {
          date: today,
          learnedIds: Array.from(
            new Set([...(prev.activity.date === today ? prev.activity.learnedIds : []), current.id])
          ),
          reviewedIds: prev.activity.date === today ? prev.activity.reviewedIds : []
        },
        streak: isNewDay ? prev.streak + 1 : Math.max(1, prev.streak),
        lastActiveDate: today
      };
    });

    if (learnIdx + 1 < learnBatch.length) {
      const nextCard = learnBatch[learnIdx + 1];
      setLearnIdx(learnIdx + 1);
      if (state.settings.autoPlayAudio && nextCard) {
        speakJapanese(nextCard.char);
      }
    } else {
      setLearnBatch([]);
      setScreen('home');
    }
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kana-kanji-studio-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result)) as AppState;
        if (imported && imported.progress && imported.settings) {
          setState(imported);
          alert('Progress restored successfully!');
        } else {
          alert('Invalid backup file format.');
        }
      } catch {
        alert('Could not parse backup JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all learned cards, SRS intervals, and streak?')) {
      localStorage.removeItem(STORAGE_KEY);
      setState(createInitialState());
      setScreen('home');
    }
  };

  const learnedTodayCount =
    state.activity.date === getTodayStr() ? state.activity.learnedIds.length : 0;

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1C1917] flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#F7F5F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            onClick={() => setScreen('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 font-jp text-xl font-bold text-[#F7F5F0] shadow-sm">
              書
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-stone-900">
                Kana & Kanji Studio
              </div>
              <div className="text-[11px] text-stone-500">
                Daily SRS Gate • {state.settings.dailyNewLimit} New / Day
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setScreen(screen === 'randomizer' ? 'home' : 'randomizer')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                screen === 'randomizer'
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Randomizer Drill</span>
            </button>
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-600" />
              <span>{state.streak}d streak</span>
            </div>
            <button
              onClick={() => setScreen(screen === 'settings' ? 'home' : 'settings')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                screen === 'settings'
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Rules & Backup</span>
            </button>
            <button
  onClick={() => setScreen(screen === 'genki' ? 'home' : 'genki')}
  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
    screen === 'genki'
      ? 'border-emerald-700 bg-emerald-700 text-white shadow-xs'
      : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
  }`}
>
  <BookOpen className="h-3.5 w-3.5" />
  <span>Genki Ch 1–2</span>
</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
        {/* ==================== 1. HOME DASHBOARD ==================== */}
        {screen === 'home' && (
          <div className="space-y-6">
            {/* Daily 2-Phase Gate Banner */}
            <section className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                    Today’s Sequence • {getTodayStr()}
                  </span>
                  <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900">
                    {allDueCards.length > 0
                      ? 'Phase 1 First: Clear Your Anki Writing Reviews'
                      : learnedTodayCount < state.settings.dailyNewLimit
                      ? 'Reviews Cleared! Ready for Phase 2 New Letters'
                      : 'All Daily Goals Completed!'}
                  </h1>
                  <p className="mt-1 text-sm text-stone-600">
                    Every learned character is scheduled for recall testing the next day before unlocking your next {state.settings.dailyNewLimit} new characters.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Phase 1 Button */}
                  <button
                    onClick={() => startPhase1Test()}
                    disabled={allDueCards.length === 0}
                    className={`flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-bold transition shadow-sm ${
                      allDueCards.length > 0
                        ? 'bg-rose-600 text-white hover:bg-rose-700 active:scale-95'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                    }`}
                  >
                    {allDueCards.length > 0 ? (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        Phase 1: Start SRS Test ({allDueCards.length} due)
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Phase 1: 0 Reviews Due
                      </>
                    )}
                  </button>

                  {/* Phase 2 Button */}
                  <button
                    onClick={() => startPhase2Learn(activeTrack)}
                    disabled={isPhase2Locked || newCardsToday.length === 0}
                    className={`flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition ${
                      isPhase2Locked
                        ? 'border border-stone-200 bg-stone-100 text-stone-400 cursor-not-allowed'
                        : newCardsToday.length === 0
                        ? 'border border-stone-200 bg-stone-100 text-stone-500 cursor-default'
                        : 'bg-stone-900 text-white hover:bg-stone-800 active:scale-95 shadow-sm'
                    }`}
                  >
                    {isPhase2Locked ? (
                      <>
                        <Lock className="h-4 w-4" />
                        Phase 2 Locked (Finish Test)
                      </>
                    ) : newCardsToday.length === 0 ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        {learnedTodayCount}/{state.settings.dailyNewLimit} Learned Today
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Phase 2: Learn {newCardsToday.length} New ({TRACK_META[activeTrack].title})
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* 3 Script Tracks Grid */}
            <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {(['hiragana', 'katakana', 'kanji'] as ScriptTrack[]).map((track) => {
                const meta = TRACK_META[track];
                const stats = trackStats[track];
                const pct = stats.total > 0 ? Math.round((stats.learned / stats.total) * 100) : 0;
                const isSelected = activeTrack === track;
                const trackNewQuota = getNewCardsForToday(state, track).length;

                return (
                  <div
                    key={track}
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, activeTrack: track }
                      }))
                    }
                    className={`cursor-pointer rounded-3xl border-2 bg-white p-5 transition shadow-sm ${
                      isSelected
                        ? 'border-stone-900 ring-2 ring-stone-900/10'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-jp text-3xl font-bold text-stone-900">
                          {meta.jpLabel}
                        </span>
                        <h2 className="mt-1 text-lg font-bold text-stone-900">{meta.title}</h2>
                      </div>
                      {stats.due > 0 && (
                        <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-700">
                          {stats.due} Due
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-stone-500">{meta.subtitle}</p>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex justify-between text-xs font-medium text-stone-600 mb-1.5">
                        <span>
                          Learned: {stats.learned} / {stats.total}
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                        <div
                          className="h-full rounded-full bg-stone-900 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      {stats.due > 0 ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            startPhase1Test(track);
                          }}
                          className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white hover:bg-rose-700 transition"
                        >
                          Test {stats.due} Due Cards
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={isPhase2Locked || trackNewQuota === 0}
                          onClick={(e) => {
                            e.stopPropagation();
                            startPhase2Learn(track);
                          }}
                          className={`w-full rounded-xl py-2.5 text-xs font-bold transition ${
                            isPhase2Locked || trackNewQuota === 0
                              ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                              : 'bg-stone-900 text-white hover:bg-stone-800'
                          }`}
                        >
                          {isPhase2Locked
                            ? 'Complete Due Reviews First'
                            : trackNewQuota === 0
                            ? 'Daily Quota Complete'
                            : `Learn ${trackNewQuota} New ${meta.title}`}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>

            {/* Learned & Scheduled SRS Deck Preview */}
            <section className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-bold text-stone-900">
                    Your Anki SRS Schedule ({TRACK_META[activeTrack].title})
                  </h3>
                  <p className="text-xs text-stone-500">
                    Tap any character to hear pronunciation. Newly learned cards appear here with their next test date.
                  </p>
                </div>

                {activeTrack === 'kanji' && (
                  <div className="flex items-center gap-1.5 rounded-xl bg-stone-100 p-1">
                    {(['ALL', 'N5', 'N4'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setKanjiFilter(lvl)}
                        className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                          kanjiFilter === lvl
                            ? 'bg-stone-900 text-white shadow-xs'
                            : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {lvl === 'ALL' ? 'All N5–N4' : `JLPT ${lvl}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
                {CURRICULUM.filter(
                  (c) =>
                    c.track === activeTrack &&
                    (activeTrack !== 'kanji' || kanjiFilter === 'ALL' || c.jlptLevel === kanjiFilter)
                ).map((item) => {
                  const prog = state.progress[item.id];
                  const today = getTodayStr();
                  const isDue = prog && prog.dueDate <= today;
                  return (
                    <button
                      key={item.id}
                      onClick={() => speakJapanese(item.char)}
                      className={`flex flex-col items-center justify-between rounded-2xl border p-2.5 text-center transition hover:scale-[1.02] ${
                        isDue
                          ? 'border-rose-300 bg-rose-50/70'
                          : prog
                          ? 'border-emerald-200 bg-emerald-50/40'
                          : 'border-stone-200 bg-stone-50/50 opacity-60'
                      }`}
                    >
                      {item.jlptLevel && (
                        <span
                          className={`mb-0.5 rounded px-1.5 py-0.2 text-[9px] font-extrabold ${
                            item.jlptLevel === 'N5'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-indigo-100 text-indigo-800'
                          }`}
                        >
                          {item.jlptLevel}
                        </span>
                      )}
                      <span className="font-jp text-2xl font-bold text-stone-900">{item.char}</span>
                      <span className="text-[11px] font-semibold text-stone-600 line-clamp-1">{item.meaning || item.romaji}</span>
                      <span className="mt-1 text-[10px] font-mono text-stone-500">
                        {isDue ? 'DUE NOW' : prog ? `${prog.interval}d` : 'New'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================== 2. PHASE 1: SRS TEST ==================== */}
        {screen === 'test' && reviewQueue.length > 0 && (
          <div className="mx-auto max-w-4xl space-y-5">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setScreen('home')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Dashboard
              </button>
              <div className="rounded-full bg-rose-100 px-3.5 py-1 text-xs font-bold text-rose-800">
                Phase 1: Anki Recall Test • {reviewQueue.length} remaining
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:grid-cols-2">
              {/* Left Prompt */}
              <div className="flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-stone-600">
                      {TRACK_META[reviewQueue[0].track].title}
                    </span>
                    {reviewQueue[0].jlptLevel && (
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-extrabold tracking-wide ${
                          reviewQueue[0].jlptLevel === 'N5'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        JLPT {reviewQueue[0].jlptLevel}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                    Write the character for:
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-4xl font-extrabold text-stone-900">
                      {reviewQueue[0].romaji}
                    </span>
                    <button
                      onClick={() => speakJapanese(reviewQueue[0].char)}
                      className="rounded-full border border-stone-200 bg-stone-50 p-2.5 text-stone-700 hover:bg-stone-100"
                      title="Listen to pronunciation"
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>
                  </div>
                  {reviewQueue[0].meaning && (
                    <div className="mt-2 text-base font-semibold text-emerald-700">
                      Meaning: {reviewQueue[0].meaning}
                    </div>
                  )}
                </div>

                {!reviewRevealed ? (
                  <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-5 text-center">
                    <p className="text-sm text-stone-600">
                      Draw the character from memory on the right pad, then reveal the answer to grade your recall.
                    </p>
                    <button
                      onClick={() => {
                        setReviewRevealed(true);
                        speakJapanese(reviewQueue[0].char);
                      }}
                      className="mt-4 w-full rounded-xl bg-stone-900 py-3.5 text-sm font-bold text-white hover:bg-stone-800 active:scale-95 transition"
                    >
                      Reveal Answer & Compare Strokes
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-stone-500">Target Character</div>
                        <div className="font-jp text-6xl font-bold text-stone-900 mt-1">
                          {reviewQueue[0].char}
                        </div>
                      </div>
                      <div className="text-right text-xs text-stone-500">
                        <div>{reviewQueue[0].strokes} strokes</div>
                        <div className="mt-1 max-w-[180px] text-stone-600">
                          {reviewQueue[0].mnemonic}
                        </div>
                      </div>
                    </div>

                    {/* Anki 4-button rating */}
                    <div>
                      <div className="mb-2 text-xs font-semibold text-stone-500">
                        How well did you recall & write it?
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <button
                          onClick={() => handleGradeCard('again')}
                          className="rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-center hover:bg-rose-100 transition"
                        >
                          <div className="text-xs font-bold text-rose-700">Again</div>
                          <div className="text-[10px] text-rose-600">Today + 1d</div>
                        </button>
                        <button
                          onClick={() => handleGradeCard('hard')}
                          className="rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-center hover:bg-amber-100 transition"
                        >
                          <div className="text-xs font-bold text-amber-800">Hard</div>
                          <div className="text-[10px] text-amber-700">1–2d</div>
                        </button>
                        <button
                          onClick={() => handleGradeCard('good')}
                          className="rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-center hover:bg-emerald-100 transition"
                        >
                          <div className="text-xs font-bold text-emerald-800">Good</div>
                          <div className="text-[10px] text-emerald-700">Next Step</div>
                        </button>
                        <button
                          onClick={() => handleGradeCard('easy')}
                          className="rounded-xl border border-sky-200 bg-sky-50 py-2.5 text-center hover:bg-sky-100 transition"
                        >
                          <div className="text-xs font-bold text-sky-800">Easy</div>
                          <div className="text-[10px] text-sky-700">4d+</div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Writing Canvas (Ghost hidden until revealed!) */}
              <div>
                <DrawingCanvas
                  ghostChar={reviewQueue[0].char}
                  showGhost={reviewRevealed}
                  allowGhostToggle={false}
                  label={
                    reviewRevealed
                      ? 'Compare your strokes against the faint guide'
                      : 'Write from memory (guide hidden during test)'
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. PHASE 2: LEARN 4 NEW LETTERS ==================== */}
        {screen === 'learn' && learnBatch.length > 0 && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setScreen('home')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Dashboard
              </button>

              <div className="flex items-center gap-2">
                {learnBatch.map((card, i) => (
                  <button
                    key={card.id}
                    onClick={() => setLearnIdx(i)}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl font-jp text-base font-bold transition ${
                      i === learnIdx
                        ? 'bg-stone-900 text-white shadow-sm'
                        : 'border border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    {card.char}
                  </button>
                ))}
              </div>

              <div className="rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
                Phase 2: New Letter {learnIdx + 1} of {learnBatch.length}
              </div>
            </div>

            {(() => {
              const current = learnBatch[learnIdx];
              return (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Left: Character Info + Practice Canvas */}
                  <div className="space-y-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-7">
                    <div className="flex items-start justify-between border-b border-stone-100 pb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-stone-900 font-jp text-5xl font-bold text-[#F7F5F0]">
                          {current.char}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-3xl font-extrabold text-stone-900">
                              {current.romaji}
                            </span>
                            <button
                              onClick={() => speakJapanese(current.char)}
                              className="rounded-full border border-stone-200 bg-stone-50 p-2 text-stone-700 hover:bg-stone-100"
                              title="Pronounce"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                          {current.meaning && (
                            <div className="text-sm font-bold text-emerald-700">
                              Meaning: {current.meaning}
                            </div>
                          )}
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                            <span>{TRACK_META[current.track].title} • {current.strokes} strokes</span>
                            {current.jlptLevel && (
                              <span
                                className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                                  current.jlptLevel === 'N5'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-indigo-100 text-indigo-800'
                                }`}
                              >
                                JLPT {current.jlptLevel}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3.5 text-xs text-amber-950">
                      <span className="font-bold">Memory Hook: </span>
                      {current.mnemonic}
                    </div>

                    <DrawingCanvas
                      ghostChar={current.char}
                      showGhost={showGhost}
                      onToggleGhost={() => setShowGhost((v) => !v)}
                      label="Trace 2–3 times, then hide trace to test yourself"
                    />

                    <div className="pt-2">
                      <button
                        onClick={completeCurrentLearnedCard}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 py-4 text-sm font-bold text-white hover:bg-stone-800 active:scale-[0.99] transition shadow-sm"
                      >
                        {learnIdx + 1 < learnBatch.length ? (
                          <>
                            Save & Next Letter ({learnBatch[learnIdx + 1].char})
                            <ChevronRight className="h-4 w-4" />
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            Finish Today’s {learnBatch.length} Letters (Test Tomorrow)
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right: Extras (Dakuten, Handakuten, Small, Long & Related Words) */}
                  <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-5">
                    <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                      <BookOpen className="h-4 w-4 text-rose-600" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-stone-800">
                        Extras: Variations & Related Words
                      </h3>
                    </div>

                    {/* Dakuten / Handakuten / Small / Long Cards */}
                    <div className="space-y-3">
                      {current.extras.map((ext, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-stone-200/90 bg-stone-50/70 p-3.5"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-stone-800">{ext.label}</span>
                            <span className="rounded-md bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                              {ext.badge}
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            {ext.items.map((v, vIdx) => (
                              <div
                                key={vIdx}
                                className="flex items-center justify-between rounded-xl bg-white px-3 py-2 border border-stone-100"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="font-jp text-xl font-bold text-stone-900">
                                    {v.char}
                                  </span>
                                  <span className="text-xs font-semibold text-stone-600">
                                    {v.romaji}
                                  </span>
                                </div>
                                {v.note && (
                                  <span className="text-[11px] text-stone-500 text-right max-w-[160px]">
                                    {v.note}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Related Words */}
                    <div className="pt-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5">
                        Related Vocabulary (Tap to Hear)
                      </div>
                      <div className="space-y-2">
                        {current.relatedWords.map((w, wIdx) => (
                          <button
                            key={wIdx}
                            onClick={() => speakJapanese(w.jp)}
                            className="flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-white p-3 text-left hover:border-stone-300 hover:bg-stone-50 transition"
                          >
                            <div>
                              <div className="font-jp text-lg font-bold text-stone-900">
                                {w.jp}
                              </div>
                              <div className="text-xs text-stone-500">{w.reading}</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-stone-700">
                                {w.meaning}
                              </span>
                              <Volume2 className="h-4 w-4 text-stone-400" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ==================== 3.5 UNLIMITED RANDOMIZER PRACTICE ==================== */}
        {screen === 'randomizer' && (
          <RandomizerPractice onBack={() => setScreen('home')} />
        )}

        {screen === 'genki' && (
  <GenkiStudio onBackToDashboard={() => setScreen('home')} />
)}

        {/* ==================== 4. RULES & BACKUP SETTINGS ==================== */}
        {screen === 'settings' && (
          <div className="mx-auto max-w-2xl space-y-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-stone-900">Study Rules & Data Backup</h2>
                <p className="text-xs text-stone-500">
                  Progress saves automatically on your iPad after every card.
                </p>
              </div>
              <button
                onClick={() => setScreen('home')}
                className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white"
              >
                Done
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-stone-900">New Letters Per Day</div>
                  <div className="text-xs text-stone-500">Default: 4 characters per day</div>
                </div>
                <select
                  value={state.settings.dailyNewLimit}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, dailyNewLimit: Number(e.target.value) }
                    }))
                  }
                  className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm font-bold"
                >
                  {[2, 3, 4, 5, 6, 8, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} / day
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-stone-900">Daily Anki Review Cap</div>
                  <div className="text-xs text-stone-500">Maximum due cards per session</div>
                </div>
                <select
                  value={state.settings.dailyReviewCap}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, dailyReviewCap: Number(e.target.value) }
                    }))
                  }
                  className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm font-bold"
                >
                  {[20, 30, 40, 60, 100].map((n) => (
                    <option key={n} value={n}>
                      {n} cards
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center justify-between cursor-pointer pt-2">
                <div>
                  <div className="text-sm font-bold text-stone-900">
                    Strict Test-First Gate
                  </div>
                  <div className="text-xs text-stone-500">
                    Require clearing due tests before unlocking today’s new letters
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={state.settings.enforceTestFirst}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, enforceTestFirst: e.target.checked }
                    }))
                  }
                  className="h-5 w-5 accent-stone-900"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer pt-2">
                <div>
                  <div className="text-sm font-bold text-stone-900">
                    Auto-Play Japanese Audio
                  </div>
                  <div className="text-xs text-stone-500">
                    Speak pronunciation automatically when a new card opens
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={state.settings.autoPlayAudio}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, autoPlayAudio: e.target.checked }
                    }))
                  }
                  className="h-5 w-5 accent-stone-900"
                />
              </label>
            </div>

            {/* Backup & Restore */}
            <div className="border-t border-stone-100 pt-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                iPad Local Storage Backup
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleExportBackup}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-800 hover:bg-stone-50"
                >
                  <Download className="h-4 w-4" />
                  Export Progress JSON
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-800 hover:bg-stone-50"
                >
                  <Upload className="h-4 w-4" />
                  Restore from JSON
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportBackup}
                  className="hidden"
                />
                <button
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 ml-auto"
                >
                  <Trash2 className="h-4 w-4" />
                  Reset All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
