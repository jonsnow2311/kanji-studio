import React, { useState, useMemo } from 'react';
import {
  GenkiChapterId,
  GenkiDrillItem,
  JapaneseText,
} from '../types/genki';
import { GENKI_DAYS, GENKI_DRILLS, GENKI_CHAPTER_TESTS } from '../data/genkiCh1Ch2';

// Reusable Tap-to-Reveal Romaji Component
const KanaWithSpoilerRomaji: React.FC<{
  item: JapaneseText;
  large?: boolean;
}> = ({ item, large = false }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      onClick={() => setRevealed((prev) => !prev)}
      className="cursor-pointer select-none rounded-lg border border-slate-700 bg-slate-800/70 p-3 transition hover:border-indigo-400"
      title="Tap to toggle Romaji"
    >
      <div className={`font-medium text-white ${large ? 'text-2xl' : 'text-lg'}`}>
        {item.kana}
      </div>
      <div className="mt-1 flex items-center gap-2 text-xs">
        <span
          className={`rounded px-2 py-0.5 font-mono transition ${
            revealed
              ? 'bg-indigo-500/20 text-indigo-300'
              : 'bg-slate-700 text-transparent blur-[3px]'
          }`}
        >
          {item.romaji}
        </span>
        <span className="text-[11px] text-slate-400">
          {revealed ? '(tap to hide)' : '(tap for romaji)'}
        </span>
      </div>
      <div className="mt-1.5 text-sm text-slate-300">{item.english}</div>
      {item.note && (
        <div className="mt-1 text-xs text-amber-300/90">💡 {item.note}</div>
      )}
    </div>
  );
};

type ActiveView =
  | { type: 'path' }
  | { type: 'day_lesson'; day: number }
  | { type: 'drill_session'; title: string; items: GenkiDrillItem[]; isTest: boolean };

export const GenkiStudio: React.FC<{
  // Optional callback if you want to launch your existing iPad Procreate-style Canvas for writing items
  onOpenCanvas?: (targetKana: string, hintRomaji: string) => void;
}> = ({ onOpenCanvas }) => {
  const [view, setView] = useState<ActiveView>({ type: 'path' });
  const [queue, setQueue] = useState<GenkiDrillItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showRomajiHint, setShowRomajiHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    const saved = localStorage.getItem('genki_completed_days');
    return saved ? JSON.parse(saved) : [];
  });

  const startSession = (
    title: string,
    rawItems: GenkiDrillItem[],
    isTest: boolean,
    shuffle = true
  ) => {
    const items = shuffle
      ? [...rawItems].sort(() => Math.random() - 0.5)
      : [...rawItems];
    setQueue(items);
    setCurrentIndex(0);
    setUserAnswer('');
    setShowRomajiHint(false);
    setFeedback(null);
    setScore({ correct: 0, total: items.length });
    setView({ type: 'drill_session', title, items, isTest });
  };

  // Start Randomizer for Ch 1, Ch 2, or Both
  const startChapterRandomizer = (
    chapter: GenkiChapterId | 'all',
    modeFilter?: 'reading' | 'writing' | 'all'
  ) => {
    let pool = GENKI_DRILLS.filter((d) =>
      chapter === 'all' ? true : d.chapter === chapter
    );
    if (modeFilter && modeFilter !== 'all') {
      pool = pool.filter((d) => d.mode === modeFilter);
    }
    const sample = [...pool].sort(() => Math.random() - 0.5).slice(0, 15);
    startSession(
      `Random Revision: ${chapter === 'all' ? 'Ch 1 + 2' : chapter.toUpperCase()}`,
      sample,
      false,
      true
    );
  };

  // Start End-of-Chapter Extensive Test
  const startExtensiveTest = (chapter: GenkiChapterId) => {
    const testItems = GENKI_CHAPTER_TESTS[chapter];
    startSession(
      `Extensive Exam: Genki Chapter ${chapter === 'ch1' ? '1' : '2'}`,
      testItems,
      true,
      false
    );
  };

  const currentDrill = queue[currentIndex];

  const handleSubmitAnswer = (submitted?: string) => {
    if (!currentDrill || feedback) return;
    const answerToCheck = (submitted ?? userAnswer).trim().toLowerCase();
    const normalizedAccepted = currentDrill.acceptableAnswers.map((a) =>
      a.trim().toLowerCase()
    );
    const isCorrect = normalizedAccepted.includes(answerToCheck);

    if (isCorrect) {
      setScore((s) => ({ ...s, correct: s.correct + 1 }));
      setFeedback({
        correct: true,
        message: `Correct! ${currentDrill.explanation}`,
      });
    } else {
      setFeedback({
        correct: false,
        message: `Expected: ${currentDrill.targetKana} (${currentDrill.acceptableAnswers[0]}). ${currentDrill.explanation}`,
      });
      // If NOT in Exam mode, re-insert missed question 2 steps ahead for spaced repetition
      if (view.type === 'drill_session' && !view.isTest) {
        setQueue((prev) => {
          const next = [...prev];
          const insertPos = Math.min(currentIndex + 3, next.length);
          next.splice(insertPos, 0, currentDrill);
          return next;
        });
      }
    }
  };

  const handleNext = () => {
    setFeedback(null);
    setUserAnswer('');
    setShowRomajiHint(false);
    if (currentIndex + 1 < queue.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      alert(
        `Session Complete! Score: ${score.correct} / ${
          view.type === 'drill_session' && view.isTest ? score.total : queue.length
        }`
      );
      setView({ type: 'path' });
    }
  };

  const markDayComplete = (day: number) => {
    const updated = Array.from(new Set([...completedDays, day]));
    setCompletedDays(updated);
    localStorage.setItem('genki_completed_days', JSON.stringify(updated));
  };

  const selectedDayModule = useMemo(
    () =>
      view.type === 'day_lesson'
        ? GENKI_DAYS.find((d) => d.day === view.day)
        : undefined,
    [view]
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 text-slate-100">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Genki I Path: Chapters 1 & 2
          </h1>
          <p className="text-xs text-slate-400">
            Zero-Kanji Kana Mastery • Tap any Japanese card to reveal Romaji
          </p>
        </div>
        {view.type !== 'path' && (
          <button
            onClick={() => setView({ type: 'path' })}
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-700"
          >
            ← Back to 7-Day Roadmap
          </button>
        )}
      </div>

      {/* VIEW 1: 7-DAY ROADMAP + QUICK RANDOMIZERS + CHAPTER EXAMS */}
      {view.type === 'path' && (
        <div className="space-y-8">
          {/* Quick Revision & Chapter Exams Panel */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Chapter 1 Hub */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-indigo-300">
                  Chapter 1: New Friends (Prelim + Ch 1)
                </h2>
                <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-xs text-indigo-300">
                  Hiragana Only
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => startChapterRandomizer('ch1', 'all')}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium hover:bg-indigo-600"
                >
                  🎲 Random Mixed Drills
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch1', 'reading')}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium hover:bg-indigo-600"
                >
                  📖 Reading Only
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch1', 'writing')}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium hover:bg-indigo-600"
                >
                  ✍️ Writing Only
                </button>
              </div>
              <button
                onClick={() => startExtensiveTest('ch1')}
                className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                📝 Take Chapter 1 Extensive Test (25 Qs)
              </button>
            </div>

            {/* Chapter 2 Hub */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-emerald-300">
                  Chapter 2: Shopping
                </h2>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">
                  Hiragana + Katakana
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => startChapterRandomizer('ch2', 'all')}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium hover:bg-emerald-600"
                >
                  🎲 Random Mixed Drills
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch2', 'reading')}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium hover:bg-emerald-600"
                >
                  📖 Reading Only
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch2', 'writing')}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium hover:bg-emerald-600"
                >
                  ✍️ Writing Only
                </button>
              </div>
              <button
                onClick={() => startExtensiveTest('ch2')}
                className="w-full rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                📝 Take Chapter 2 Extensive Test (25 Qs)
              </button>
            </div>
          </div>

          {/* 7-Day Step-by-Step Cards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                7-Day Structured Curriculum
              </h2>
              <button
                onClick={() => startChapterRandomizer('all', 'all')}
                className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 hover:bg-amber-500/20"
              >
                ⚡ Grand Mixed Randomizer (Ch 1 + Ch 2)
              </button>
            </div>

            {GENKI_DAYS.map((dayMod) => {
              const done = completedDays.includes(dayMod.day);
              return (
                <div
                  key={dayMod.day}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-bold text-indigo-300">
                        DAY {dayMod.day}
                      </span>
                      <span className="text-xs uppercase text-slate-400">
                        {dayMod.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2'}
                      </span>
                      {done && (
                        <span className="text-xs text-emerald-400">✓ Done</span>
                      )}
                    </div>
                    <h3 className="mt-1 font-semibold text-white">
                      {dayMod.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {dayMod.focusSummary}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setView({ type: 'day_lesson', day: dayMod.day })
                      }
                      className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-white hover:bg-slate-700"
                    >
                      1. Learn Rules
                    </button>
                    <button
                      onClick={() => {
                        const dayDrills = GENKI_DRILLS.filter((d) =>
                          dayMod.drillIds.includes(d.id)
                        );
                        startSession(
                          `Day ${dayMod.day} Mixed & Repeated Drills`,
                          dayDrills,
                          false,
                          true
                        );
                      }}
                      className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                    >
                      2. Practice ({dayMod.drillIds.length} Qs)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: DAY LESSON (GRAMMAR + HINDI PARALLELS + VOCAB CARDS) */}
      {view.type === 'day_lesson' && selectedDayModule && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-xl font-bold text-white">
              Day {selectedDayModule.day}: {selectedDayModule.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {selectedDayModule.focusSummary}
            </p>
          </div>

          {/* Grammar Explanations */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-indigo-300">
              Core Grammar & Rules
            </h3>
            {selectedDayModule.grammarPoints.map((gp) => (
              <div
                key={gp.id}
                className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-white">{gp.title}</h4>
                  <span className="rounded bg-indigo-500/20 px-2.5 py-1 font-mono text-xs text-indigo-300">
                    {gp.pattern}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {gp.explanation}
                </p>
                {gp.hindiParallel && (
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-2.5 text-xs text-amber-200">
                    <strong>Hindi Bridge:</strong> {gp.hindiParallel}
                  </div>
                )}
                {gp.watchOut && (
                  <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-2.5 text-xs text-rose-200">
                    <strong>Trap to Avoid:</strong> {gp.watchOut}
                  </div>
                )}
                <div className="grid gap-2 sm:grid-cols-2">
                  {gp.examples.map((ex, i) => (
                    <KanaWithSpoilerRomaji key={i} item={ex} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Vocabulary & Expressions */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-emerald-300">
              Day {selectedDayModule.day} Essential Vocabulary (Tap to Reveal Romaji)
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
              {selectedDayModule.vocabList.map((v, idx) => (
                <KanaWithSpoilerRomaji key={idx} item={v} />
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => markDayComplete(selectedDayModule.day)}
              className="rounded-lg border border-emerald-500/40 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-500/10"
            >
              ✓ Mark Day {selectedDayModule.day} Complete
            </button>
            <button
              onClick={() => {
                const dayDrills = GENKI_DRILLS.filter((d) =>
                  selectedDayModule.drillIds.includes(d.id)
                );
                startSession(
                  `Day ${selectedDayModule.day} Drills`,
                  dayDrills,
                  false,
                  true
                );
              }}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Start Day {selectedDayModule.day} Drills →
            </button>
          </div>
        </div>
      )}

      {/* VIEW 3: DRILL & EXTENSIVE EXAM RUNNER */}
      {view.type === 'drill_session' && currentDrill && (
        <div className="space-y-5 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-indigo-300">{view.title}</span>
            <span>
              Question {currentIndex + 1} of {queue.length} • Score: {score.correct}
            </span>
          </div>

          {/* Mode Badge */}
          <div>
            <span className="rounded bg-slate-800 px-2.5 py-1 text-xs uppercase tracking-wide text-slate-300">
              {currentDrill.mode === 'reading' && '📖 Reading Drill'}
              {currentDrill.mode === 'writing' && '✍️ Writing Drill'}
              {currentDrill.mode === 'grammar_choice' && '🧩 Grammar Pattern'}
              {currentDrill.mode === 'translation' && '🔄 Mixed Translation'}
            </span>
          </div>

          {/* Prompt */}
          <div className="space-y-2">
            <div className="text-xl font-semibold text-white">
              {currentDrill.prompt}
            </div>
            {currentDrill.promptSubtext && (
              <div className="text-sm text-slate-400">
                {currentDrill.promptSubtext}
              </div>
            )}

            {/* Tap-to-reveal Romaji Spoiler during drills */}
            <button
              type="button"
              onClick={() => setShowRomajiHint((p) => !p)}
              className="mt-1 inline-flex items-center gap-2 rounded bg-slate-800 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-700"
            >
              <span>Romaji Hint:</span>
              <span
                className={
                  showRomajiHint
                    ? 'font-mono text-indigo-300'
                    : 'font-mono text-transparent blur-[3px]'
                }
              >
                {currentDrill.targetRomaji}
              </span>
            </button>
          </div>

          {/* Optional Canvas Launch for Writing Drills */}
          {currentDrill.mode === 'writing' && onOpenCanvas && (
            <button
              type="button"
              onClick={() =>
                onOpenCanvas(currentDrill.targetKana, currentDrill.targetRomaji)
              }
              className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-300 hover:bg-indigo-500/20"
            >
              🖌️ Open Handwriting Canvas to Practice Stroke Order
            </button>
          )}

          {/* Answer Input or Multiple Choice */}
          {currentDrill.choices ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {currentDrill.choices.map((choice) => (
                <button
                  key={choice}
                  disabled={!!feedback}
                  onClick={() => {
                    setUserAnswer(choice);
                    handleSubmitAnswer(choice);
                  }}
                  className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-left text-sm text-white hover:border-indigo-400 disabled:opacity-60"
                >
                  {choice}
                </button>
              ))}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmitAnswer();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={userAnswer}
                disabled={!!feedback}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder={
                  currentDrill.mode === 'reading'
                    ? 'Type English meaning...'
                    : 'Type in Hiragana / Katakana...'
                }
                className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!!feedback || !userAnswer.trim()}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                Check
              </button>
            </form>
          )}

          {/* Feedback Banner */}
          {feedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                feedback.correct
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
              }`}
            >
              <p>{feedback.message}</p>
              <button
                onClick={handleNext}
                className="mt-3 rounded-lg bg-white/10 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                Next Question →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
