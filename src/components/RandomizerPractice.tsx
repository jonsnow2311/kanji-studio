import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  XCircle
} from 'lucide-react';
import {
  JudgeResult,
  PracticePromptItem,
  RANDOMIZER_GROUPS,
  RandomizerGroupId,
  buildRandomizerPool,
  judgeDrawnCharacter
} from '../utils/randomizer';
import { speakJapanese } from '../utils/srs';
import { DrawingCanvas, DrawingCanvasHandle } from './DrawingCanvas';

interface RandomizerPracticeProps {
  onBack: () => void;
}

const STORAGE_GROUPS_KEY = 'kana_kanji_randomizer_groups_v1';

export const RandomizerPractice: React.FC<RandomizerPracticeProps> = ({ onBack }) => {
  const [selectedGroups, setSelectedGroups] = useState<RandomizerGroupId[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_GROUPS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RandomizerGroupId[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return ['h_basic', 'h_dakuten', 'h_handakuten'];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GROUPS_KEY, JSON.stringify(selectedGroups));
    } catch {}
  }, [selectedGroups]);

  const pool = useMemo(() => buildRandomizerPool(selectedGroups), [selectedGroups]);

  const [currentItem, setCurrentItem] = useState<PracticePromptItem | null>(null);
  const [judgeResult, setJudgeResult] = useState<JudgeResult | null>(null);
  const [stats, setStats] = useState({ correct: 0, wrong: 0 });
  const canvasRef = useRef<DrawingCanvasHandle | null>(null);

  const pickNextRandom = (avoidUid?: string) => {
    if (pool.length === 0) {
      setCurrentItem(null);
      setJudgeResult(null);
      return;
    }
    let candidates = pool;
    if (pool.length > 1 && avoidUid) {
      candidates = pool.filter((p) => p.uid !== avoidUid);
    }
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    setCurrentItem(next);
    setJudgeResult(null);
    canvasRef.current?.clear();
  };

  useEffect(() => {
    if (!currentItem || !pool.some((p) => p.uid === currentItem.uid)) {
      pickNextRandom();
    }
  }, [pool]);

  const toggleGroup = (id: RandomizerGroupId) => {
    setSelectedGroups((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const selectAllGroups = () => setSelectedGroups(RANDOMIZER_GROUPS.map((g) => g.id));
  const clearAllGroups = () => setSelectedGroups([]);

  const handleCheckAnswer = () => {
    if (!currentItem || !canvasRef.current) return;
    const canvas = canvasRef.current.getCanvas();
    if (!canvas) return;
    const drawnStrokes = canvasRef.current.getStrokeCount();
    const res = judgeDrawnCharacter(canvas, currentItem.char, currentItem.strokes, drawnStrokes);
    setJudgeResult(res);
    if (res.score > 0) {
      setStats((s) => ({
        correct: s.correct + (res.isCorrect ? 1 : 0),
        wrong: s.wrong + (res.isCorrect ? 0 : 1)
      }));
      speakJapanese(currentItem.char);
    }
  };

  const handleRetrySame = () => {
    setJudgeResult(null);
    canvasRef.current?.clear();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Anki Course
        </button>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-bold text-indigo-800">
            Free Randomizer Drill (Unlimited • Separate from Anki SRS)
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-emerald-700">
            ✓ {stats.correct}
          </span>
          <span className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-1.5 text-rose-700">
            ✕ {stats.wrong}
          </span>
        </div>
      </div>

      {/* Group Selector Pills Above Page */}
      <section className="rounded-3xl border border-stone-200 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-sm font-bold text-stone-900">
              Select Letter Groups to Include ({pool.length} characters in active pool)
            </h2>
            <p className="text-xs text-stone-500">
              Tap groups to toggle them on or off anytime. Does not affect your daily Anki SRS schedule.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={selectAllGroups}
              className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={clearAllGroups}
              className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100"
            >
              Clear All
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {RANDOMIZER_GROUPS.map((grp) => {
            const active = selectedGroups.includes(grp.id);
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => toggleGroup(grp.id)}
                className={`inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
                  active
                    ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:bg-white'
                }`}
              >
                <span>{grp.label}</span>
                <span
                  className={`font-jp text-xs px-1.5 py-0.5 rounded-md ${
                    active ? 'bg-white/15 text-amber-200' : 'bg-stone-200/70 text-stone-500'
                  }`}
                >
                  {grp.jpSample}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Randomizer Stage */}
      {!currentItem ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-stone-600">
            Select at least one letter group above to start drawing random characters!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:grid-cols-2">
          {/* Left: Prompt & Auto-Judge Result */}
          <div className="flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-indigo-50 border border-indigo-200 px-2.5 py-1 text-xs font-bold text-indigo-800">
                  {currentItem.groupLabel}
                </span>
                <span className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600">
                  {currentItem.strokes} {currentItem.strokes === 1 ? 'stroke' : 'strokes'}
                </span>
              </div>

              <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                Draw the Japanese character for:
              </div>

              <div className="mt-1 flex items-center gap-3">
                <span className="text-4xl font-extrabold text-stone-900">
                  {currentItem.romaji}
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese(currentItem.char)}
                  className="rounded-full border border-stone-200 bg-stone-50 p-2.5 text-stone-700 hover:bg-stone-100"
                  title="Hear pronunciation"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>

              {currentItem.meaning && (
                <div className="mt-2 text-base font-bold text-emerald-700">
                  Meaning: {currentItem.meaning}
                </div>
              )}
            </div>

            {/* Action / Result Box */}
            {!judgeResult ? (
              <div className="space-y-3 rounded-2xl border border-stone-200 bg-stone-50 p-5">
                <p className="text-xs text-stone-600">
                  Draw the character on the pad using your Apple Pencil or finger, then tap{' '}
                  <span className="font-bold text-stone-900">Check My Drawing</span> to verify.
                </p>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={handleCheckAnswer}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 py-3.5 text-sm font-bold text-white hover:bg-stone-800 active:scale-95 transition"
                  >
                    <Sparkles className="h-4 w-4" />
                    Check My Drawing
                  </button>
                  <button
                    type="button"
                    onClick={() => pickNextRandom(currentItem.uid)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-3.5 text-xs font-bold text-stone-700 hover:bg-stone-100 transition"
                    title="Skip to another random character"
                  >
                    <Shuffle className="h-4 w-4" />
                    Skip
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`space-y-4 rounded-2xl border p-5 ${
                  judgeResult.isCorrect
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-rose-300 bg-rose-50/70'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {judgeResult.isCorrect ? (
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600 mt-0.5" />
                    ) : (
                      <XCircle className="h-6 w-6 shrink-0 text-rose-600 mt-0.5" />
                    )}
                    <div>
                      <div
                        className={`text-base font-extrabold ${
                          judgeResult.isCorrect ? 'text-emerald-900' : 'text-rose-900'
                        }`}
                      >
                        {judgeResult.isCorrect ? 'Correct!' : 'Wrong — Try Again or Compare'}
                      </div>
                      <p className="mt-0.5 text-xs text-stone-700">{judgeResult.feedback}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[10px] font-bold uppercase text-stone-500">Answer</div>
                    <div className="font-jp text-4xl font-bold text-stone-900">
                      {currentItem.char}
                    </div>
                  </div>
                </div>

                {currentItem.mnemonic && (
                  <div className="rounded-xl bg-white/80 px-3 py-2 text-xs text-stone-700 border border-stone-200/70">
                    <span className="font-bold">Tip: </span>
                    {currentItem.mnemonic}
                  </div>
                )}

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleRetrySame}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-3 text-xs font-bold text-stone-800 hover:bg-stone-50 transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Redraw Same
                  </button>
                  <button
                    type="button"
                    onClick={() => pickNextRandom(currentItem.uid)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-sm font-bold text-white hover:bg-stone-800 active:scale-95 transition"
                  >
                    <Shuffle className="h-4 w-4" />
                    Next Random Letter
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Drawing Pad */}
          <div>
            <DrawingCanvas
              ref={canvasRef}
              ghostChar={currentItem.char}
              showGhost={Boolean(judgeResult)}
              allowGhostToggle={false}
              borderStatus={
                !judgeResult ? 'neutral' : judgeResult.isCorrect ? 'correct' : 'wrong'
              }
              label={
                judgeResult
                  ? 'Overlay comparison against target character'
                  : 'Draw from memory (guide appears after checking)'
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};
