import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Eye,
  EyeOff,
  FileText,
  Shuffle,
  Volume2,
} from 'lucide-react';
import {
  GenkiChapterId,
  GenkiDrillItem,
  JapaneseText,
} from '../types/genki';
import {
  GENKI_CHAPTER_TESTS,
  GENKI_DAYS,
  GENKI_DRILLS,
} from '../data/genkiCh1Ch2';
import { speakJapanese } from '../utils/srs';
import { DrawingCanvas } from './DrawingCanvas';

// Tap-to-Reveal Romaji + Audio Card
const KanaWithSpoilerRomaji: React.FC<{
  item: JapaneseText;
  large?: boolean;
}> = ({ item, large = false }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      onClick={() => setRevealed((prev) => !prev)}
      className="cursor-pointer select-none rounded-2xl border border-stone-200 bg-stone-50/80 p-3.5 transition hover:border-stone-400"
      title="Tap to toggle Romaji"
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className={`font-jp font-bold text-stone-900 ${
            large ? 'text-2xl' : 'text-lg'
          }`}
        >
          {item.kana}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            speakJapanese(item.kana);
          }}
          className="rounded-full border border-stone-200 bg-white p-1.5 text-stone-600 hover:bg-stone-100"
          title="Listen"
        >
          <Volume2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-1.5 flex items-center gap-2 text-xs">
        <span
          className={`rounded-md px-2 py-0.5 font-mono transition ${
            revealed
              ? 'bg-indigo-100 font-semibold text-indigo-800'
              : 'bg-stone-200/80 text-transparent blur-[3px]'
          }`}
        >
          {item.romaji}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
          {revealed ? (
            <>
              <EyeOff className="h-3 w-3" /> hide
            </>
          ) : (
            <>
              <Eye className="h-3 w-3" /> tap for romaji
            </>
          )}
        </span>
      </div>

      <div className="mt-1.5 text-sm font-medium text-stone-700">
        {item.english}
      </div>
      {item.note && (
        <div className="mt-1 text-xs font-medium text-amber-800">
          Note: {item.note}
        </div>
      )}
    </div>
  );
};

type ActiveView =
  | { type: 'path' }
  | { type: 'day_lesson'; day: number }
  | {
      type: 'drill_session';
      title: string;
      items: GenkiDrillItem[];
      isTest: boolean;
    };

export const GenkiStudio: React.FC<{
  onBackToDashboard?: () => void;
}> = ({ onBackToDashboard }) => {
  const [view, setView] = useState<ActiveView>({ type: 'path' });
  const [queue, setQueue] = useState<GenkiDrillItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showRomajiHint, setShowRomajiHint] = useState(false);
  const [showCanvasGuide, setShowCanvasGuide] = useState(false);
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
    setShowCanvasGuide(false);
    setFeedback(null);
    setScore({ correct: 0, total: items.length });
    setView({ type: 'drill_session', title, items, isTest });
  };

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

    speakJapanese(currentDrill.targetKana);
    setShowCanvasGuide(true);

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
      // Re-queue missed items 2 slots later in practice mode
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
    setShowCanvasGuide(false);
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
    <div className="space-y-6">
      {/* Sub-Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {view.type !== 'path' ? (
            <button
              onClick={() => setView({ type: 'path' })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Genki Roadmap
            </button>
          ) : (
            onBackToDashboard && (
              <button
                onClick={onBackToDashboard}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Kana & Kanji Home
              </button>
            )
          )}
          <div>
            <h1 className="text-xl font-bold text-stone-900">
              Genki I Path: Chapters 1 & 2
            </h1>
            <p className="text-xs text-stone-500">
              Zero-Kanji Kana Mastery • Tap any Japanese card to reveal Romaji
            </p>
          </div>
        </div>

        {view.type === 'path' && (
          <button
            onClick={() => startChapterRandomizer('all', 'all')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Grand Mixed Randomizer (Ch 1 + 2)
          </button>
        )}
      </div>

      {/* VIEW 1: 7-DAY ROADMAP + QUICK RANDOMIZERS + CHAPTER EXAMS */}
      {view.type === 'path' && (
        <div className="space-y-6">
          {/* Chapter 1 & Chapter 2 Quick Practice / Exam Hubs */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* Chapter 1 Card */}
            <div className="space-y-3.5 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-stone-900">
                  Chapter 1: New Friends (Prelim + Ch 1)
                </h2>
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800">
                  Hiragana Only
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => startChapterRandomizer('ch1', 'all')}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  Random Mixed
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch1', 'reading')}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  Reading Only
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch1', 'writing')}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  Writing Only
                </button>
              </div>
              <button
                onClick={() => startExtensiveTest('ch1')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 py-3 text-xs font-bold text-white hover:bg-stone-800"
              >
                <FileText className="h-4 w-4" />
                Chapter 1 Extensive Test (25 Questions)
              </button>
            </div>

            {/* Chapter 2 Card */}
            <div className="space-y-3.5 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-stone-900">
                  Chapter 2: Shopping
                </h2>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800">
                  Hiragana + Katakana
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => startChapterRandomizer('ch2', 'all')}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  Random Mixed
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch2', 'reading')}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  Reading Only
                </button>
                <button
                  onClick={() => startChapterRandomizer('ch2', 'writing')}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  Writing Only
                </button>
              </div>
              <button
                onClick={() => startExtensiveTest('ch2')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 py-3 text-xs font-bold text-white hover:bg-stone-800"
              >
                <FileText className="h-4 w-4" />
                Chapter 2 Extensive Test (25 Questions)
              </button>
            </div>
          </div>

          {/* 7-Day Step-by-Step Cards */}
          <div className="space-y-3">
            {GENKI_DAYS.map((dayMod) => {
              const done = completedDays.includes(dayMod.day);
              return (
                <div
                  key={dayMod.day}
                  className="flex flex-col justify-between gap-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-stone-900 px-2.5 py-0.5 text-xs font-bold text-white">
                        DAY {dayMod.day}
                      </span>
                      <span className="text-xs font-semibold uppercase text-stone-500">
                        {dayMod.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2'}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" /> Completed
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-stone-900">
                      {dayMod.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-stone-500">
                      {dayMod.focusSummary}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() =>
                        setView({ type: 'day_lesson', day: dayMod.day })
                      }
                      className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-bold text-stone-800 hover:bg-stone-100"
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
                      className="rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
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
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <span className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-bold text-stone-700">
              DAY {selectedDayModule.day} •{' '}
              {selectedDayModule.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2'}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-stone-900">
              {selectedDayModule.title}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {selectedDayModule.focusSummary}
            </p>
          </div>

          {/* Grammar Explanations */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-base font-bold text-stone-900">
              <BookOpen className="h-4 w-4 text-rose-600" />
              Core Grammar & Rules
            </h3>
            {selectedDayModule.grammarPoints.map((gp) => (
              <div
                key={gp.id}
                className="space-y-3.5 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-stone-900">
                    {gp.title}
                  </h4>
                  <span className="rounded-lg bg-stone-100 px-3 py-1 font-mono text-xs font-bold text-stone-800">
                    {gp.pattern}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-stone-700">
                  {gp.explanation}
                </p>
                {gp.hindiParallel && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
                    <strong>Hindi Bridge:</strong> {gp.hindiParallel}
                  </div>
                )}
                {gp.watchOut && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-900">
                    <strong>Trap to Avoid:</strong> {gp.watchOut}
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  {gp.examples.map((ex, i) => (
                    <KanaWithSpoilerRomaji key={i} item={ex} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Vocabulary & Expressions */}
          <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-bold text-stone-900">
              Day {selectedDayModule.day} Vocabulary (Tap Card to Reveal Romaji)
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {selectedDayModule.vocabList.map((v, idx) => (
                <KanaWithSpoilerRomaji key={idx} item={v} />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-2">
            <button
              onClick={() => markDayComplete(selectedDayModule.day)}
              className="rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
            >
              Mark Day {selectedDayModule.day} Complete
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
              className="rounded-2xl bg-stone-900 px-6 py-3 text-xs font-bold text-white hover:bg-stone-800"
            >
              Start Day {selectedDayModule.day} Drills →
            </button>
          </div>
        </div>
      )}

      {/* VIEW 3: DRILL & EXTENSIVE EXAM RUNNER */}
      {view.type === 'drill_session' && currentDrill && (
        <div
          className={`mx-auto grid gap-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm ${
            currentDrill.mode === 'writing'
              ? 'max-w-5xl md:grid-cols-2'
              : 'max-w-3xl grid-cols-1'
          }`}
        >
          {/* Left Question & Answer Column */}
          <div className="flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-stone-100 px-3 py-1 font-bold text-stone-700">
                  {view.title}
                </span>
                <span className="font-semibold text-stone-500">
                  Q {currentIndex + 1} / {queue.length} • Score: {score.correct}
                </span>
              </div>

              <div>
                <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-800">
                  {currentDrill.mode === 'reading' && 'Reading Drill'}
                  {currentDrill.mode === 'writing' && 'Writing & Typing Drill'}
                  {currentDrill.mode === 'grammar_choice' && 'Grammar Pattern'}
                  {currentDrill.mode === 'translation' && 'Mixed Translation'}
                </span>
              </div>

              <div className="font-jp text-xl font-bold text-stone-900">
                {currentDrill.prompt}
              </div>

              {currentDrill.promptSubtext && (
                <div className="text-sm text-stone-500">
                  {currentDrill.promptSubtext}
                </div>
              )}

              {/* Tap-to-reveal Romaji Spoiler + Audio */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowRomajiHint((p) => !p)}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
                >
                  <span>Romaji Hint:</span>
                  <span
                    className={
                      showRomajiHint
                        ? 'font-mono font-bold text-indigo-700'
                        : 'font-mono text-transparent blur-[3px]'
                    }
                  >
                    {currentDrill.targetRomaji}
                  </span>
                </button>

                {currentDrill.mode === 'reading' && (
                  <button
                    type="button"
                    onClick={() => speakJapanese(currentDrill.targetKana)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Listen
                  </button>
                )}
              </div>
            </div>

            {/* Multiple Choice or Text Input */}
            <div className="space-y-4">
              {currentDrill.choices ? (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {currentDrill.choices.map((choice) => (
                    <button
                      key={choice}
                      disabled={!!feedback}
                      onClick={() => {
                        setUserAnswer(choice);
                        handleSubmitAnswer(choice);
                      }}
                      className="rounded-2xl border border-stone-200 bg-stone-50 p-3.5 text-left font-jp text-sm font-semibold text-stone-900 hover:border-stone-400 hover:bg-stone-100 disabled:opacity-60"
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
                        : 'Type Hiragana / Katakana...'
                    }
                    className="flex-1 rounded-2xl border border-stone-300 bg-white px-4 py-3 font-jp text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!!feedback || !userAnswer.trim()}
                    className="rounded-2xl bg-stone-900 px-5 py-3 text-xs font-bold text-white hover:bg-stone-800 disabled:opacity-40"
                  >
                    Check
                  </button>
                </form>
              )}

              {/* Feedback Banner */}
              {feedback && (
                <div
                  className={`rounded-2xl border p-4 text-sm ${
                    feedback.correct
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-rose-200 bg-rose-50 text-rose-950'
                  }`}
                >
                  <p className="font-medium">{feedback.message}</p>
                  <button
                    onClick={handleNext}
                    className="mt-3 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-800"
                  >
                    Next Question →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Handwriting Canvas on Writing Drills */}
          {currentDrill.mode === 'writing' && (
            <div>
              <DrawingCanvas
                ghostChar={currentDrill.targetKana}
                showGhost={showCanvasGuide}
                onToggleGhost={() => setShowCanvasGuide((v) => !v)}
                label="Practice writing on your iPad pad (guide hidden until checked or toggled)"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
