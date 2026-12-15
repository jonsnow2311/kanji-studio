import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Layers,
  ListChecks,
  Shuffle,
  Volume2,
} from 'lucide-react';
import {
  GenkiChapterId,
  GenkiDrillItem,
  GenkiTopicModule,
  JapaneseText,
  ReferenceTable,
} from '../types/genki';
import {
  GENKI_ALL_DRILLS,
  GENKI_CHAPTER_TESTS,
  GENKI_TOPICS,
} from '../data/genkiCh1Ch2';
import { speakJapanese } from '../utils/srs';
import { DrawingCanvas } from './DrawingCanvas';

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

const SpoilerReferenceTable: React.FC<{ table: ReferenceTable }> = ({
  table,
}) => {
  const [revealedRows, setRevealedRows] = useState<Record<number, boolean>>({});

  const toggleRow = (idx: number) => {
    setRevealedRows((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <div className="border-b border-stone-200 bg-stone-100/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-700">
        {table.title} (Tap any row for Romaji)
      </div>
      <div className="divide-y divide-stone-100">
        {table.rows.map((row, idx) => {
          const isOpen = !!revealedRows[idx];
          return (
            <div
              key={idx}
              onClick={() => toggleRow(idx)}
              className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm transition hover:bg-stone-50 ${
                row.isIrregular ? 'bg-amber-50/40' : ''
              }`}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="min-w-[85px] font-bold text-stone-800">
                  {row.label}
                </span>
                <span className="font-jp text-base font-bold text-stone-900">
                  {row.kana}
                </span>
                {row.isIrregular && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                    Irregular
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 font-mono text-xs ${
                    isOpen
                      ? 'bg-indigo-100 font-semibold text-indigo-800'
                      : 'bg-stone-200 text-transparent blur-[3px]'
                  }`}
                >
                  {row.romaji}
                </span>
                {row.note && (
                  <span className="hidden text-xs text-stone-500 sm:inline">
                    {row.note}
                  </span>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakJapanese(row.kana);
                  }}
                  className="rounded-full border border-stone-200 bg-white p-1 text-stone-600 hover:bg-stone-100"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

type ActiveView =
  | { type: 'hub' }
  | { type: 'handbook' }
  | { type: 'topic_study'; topicId: string }
  | {
      type: 'drill_session';
      title: string;
      items: GenkiDrillItem[];
      isTest: boolean;
      nextTopicId?: string;
      completedTopicId?: string;
    };

export const GenkiStudio: React.FC<{
  onBackToDashboard?: () => void;
}> = ({ onBackToDashboard }) => {
  const [view, setView] = useState<ActiveView>({ type: 'hub' });
  const [chapterFilter, setChapterFilter] = useState<'all' | GenkiChapterId>('all');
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

  const [completedTopics, setCompletedTopics] = useState<string[]>(() => {
    const saved = localStorage.getItem('genki_completed_topics');
    return saved ? JSON.parse(saved) : [];
  });

  const startSession = (
    title: string,
    rawItems: GenkiDrillItem[],
    isTest: boolean,
    shuffle = true,
    nextTopicId?: string,
    completedTopicId?: string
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
    setView({
      type: 'drill_session',
      title,
      items,
      isTest,
      nextTopicId,
      completedTopicId,
    });
  };

  const startChapterRandomizer = (
    chapter: GenkiChapterId | 'all',
    modeFilter?: 'reading' | 'writing' | 'all'
  ) => {
    let pool = GENKI_ALL_DRILLS.filter((d) =>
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
      if (view.type === 'drill_session' && view.completedTopicId) {
        const updated = Array.from(
          new Set([...completedTopics, view.completedTopicId])
        );
        setCompletedTopics(updated);
        localStorage.setItem('genki_completed_topics', JSON.stringify(updated));
      }

      if (view.type === 'drill_session' && view.nextTopicId) {
        setView({ type: 'topic_study', topicId: view.nextTopicId });
      } else {
        alert(
          `Session Complete! Score: ${score.correct} / ${
            view.type === 'drill_session' && view.isTest
              ? score.total
              : queue.length
          }`
        );
        setView({ type: 'hub' });
      }
    }
  };

  const activeTopic: GenkiTopicModule | undefined = useMemo(
    () =>
      view.type === 'topic_study'
        ? GENKI_TOPICS.find((t) => t.id === view.topicId)
        : undefined,
    [view]
  );

  const visibleTopics = useMemo(
    () =>
      GENKI_TOPICS.filter((t) =>
        chapterFilter === 'all' ? true : t.chapter === chapterFilter
      ),
    [chapterFilter]
  );

  return (
    <div className="space-y-6">
      {/* Sub-Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {view.type !== 'hub' ? (
            <button
              onClick={() => setView({ type: 'hub' })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              <ChevronLeft className="h-4 w-4" />
              All Topics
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
              Genki I Studio: Chapters 1 & 2 (Self-Paced, No Locks)
            </h1>
            <p className="text-xs text-stone-500">
              Pick any topic → Read complete rule & tables → Immediately drill 10+ questions
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              setView(
                view.type === 'handbook' ? { type: 'hub' } : { type: 'handbook' }
              )
            }
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              view.type === 'handbook'
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-100'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            All-in-One Reference Handbook
          </button>

          <button
            onClick={() => startChapterRandomizer('all', 'all')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Grand Mixed Randomizer
          </button>
        </div>
      </div>

      {/* VIEW 0: ALL-IN-ONE REFERENCE HANDBOOK */}
      {view.type === 'handbook' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-stone-900">
              Complete Genki I (Chapters 1 & 2) Reference Handbook
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Every rule, counting table, time/age exception, Katakana convention, and dialogue in one place for fast revision.
            </p>
          </div>

          {GENKI_TOPICS.map((topic) => (
            <div
              key={topic.id}
              className="space-y-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div>
                  <span className="text-xs font-bold uppercase text-stone-500">
                    {topic.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2'}
                  </span>
                  <h3 className="text-lg font-bold text-stone-900">
                    {topic.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-stone-100 px-3 py-1 font-mono text-xs font-bold text-stone-800">
                    {topic.pattern}
                  </span>
                  <button
                    onClick={() =>
                      startSession(
                        `Drill: ${topic.title}`,
                        topic.inlineDrills,
                        false,
                        true
                      )
                    }
                    className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    Drill ({topic.inlineDrills.length} Qs)
                  </button>
                </div>
              </div>

              <p className="text-sm text-stone-700">{topic.explanation}</p>

              <ul className="list-disc space-y-1 pl-5 text-sm text-stone-800">
                {topic.keyRules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>

              {topic.hindiParallel && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
                  <strong>Hindi Bridge:</strong> {topic.hindiParallel}
                </div>
              )}

              {topic.watchOut && (
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-900">
                  <strong>Trap to Avoid:</strong> {topic.watchOut}
                </div>
              )}

              {topic.referenceTables?.map((tbl, idx) => (
                <SpoilerReferenceTable key={idx} table={tbl} />
              ))}

              <div className="grid gap-3 sm:grid-cols-2">
                {topic.examples.map((ex, idx) => (
                  <KanaWithSpoilerRomaji key={idx} item={ex} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 1: UNLOCKED TOPIC HUB + CHAPTER RANDOMIZERS & EXAMS */}
      {view.type === 'hub' && (
        <div className="space-y-6">
          {/* Chapter 1 & Chapter 2 Revision & Extensive Exam Cards */}
          <div className="grid gap-5 md:grid-cols-2">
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
                Chapter 1 Extensive Test (20 Questions)
              </button>
            </div>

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
                Chapter 2 Extensive Test (20 Questions)
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {(['all', 'ch1', 'ch2'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setChapterFilter(f)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                    chapterFilter === f
                      ? 'bg-stone-900 text-white'
                      : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {f === 'all'
                    ? 'All 9 Topics (Ch 1 & 2)'
                    : f === 'ch1'
                    ? 'Chapter 1 Topics'
                    : 'Chapter 2 Topics'}
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-stone-500">
              {completedTopics.length} / {GENKI_TOPICS.length} Topics Drilled
            </span>
          </div>

          {/* Open Topic List (Zero Locks — Jump to Any Topic Anytime) */}
          <div className="space-y-3">
            {visibleTopics.map((topic) => {
              const isDone = completedTopics.includes(topic.id);
              return (
                <div
                  key={topic.id}
                  className="flex flex-col justify-between gap-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-lg px-2.5 py-0.5 text-xs font-bold ${
                          topic.chapter === 'ch1'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        {topic.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2'}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" /> Drilled
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-stone-900">
                      {topic.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-stone-500">
                      {topic.subtitle}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() =>
                        setView({ type: 'topic_study', topicId: topic.id })
                      }
                      className="rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
                    >
                      Read & Drill ({topic.inlineDrills.length} Qs) →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: SINGLE TOPIC COMPLETE GUIDE + IMMEDIATE 10-12 DRILLS */}
      {view.type === 'topic_study' && activeTopic && (
        <div className="space-y-6">
          {(() => {
            const topicIndex = GENKI_TOPICS.findIndex(
              (t) => t.id === activeTopic.id
            );
            const nextTopic =
              topicIndex >= 0 && topicIndex + 1 < GENKI_TOPICS.length
                ? GENKI_TOPICS[topicIndex + 1]
                : undefined;

            return (
              <div className="space-y-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                      {activeTopic.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2'}
                    </span>
                    <h2 className="mt-0.5 text-2xl font-bold text-stone-900">
                      {activeTopic.title}
                    </h2>
                  </div>
                  <span className="rounded-xl bg-stone-100 px-3.5 py-1.5 font-mono text-xs font-bold text-stone-800">
                    {activeTopic.pattern}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-stone-700">
                  {activeTopic.explanation}
                </p>

                {/* Complete Rules */}
                <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-600">
                    Complete Textbook Rules:
                  </div>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm text-stone-800">
                    {activeTopic.keyRules.map((rule, rIdx) => (
                      <li key={rIdx}>{rule}</li>
                    ))}
                  </ul>
                </div>

                {activeTopic.hindiParallel && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-950">
                    <strong>Hindi Syntax Bridge:</strong>{' '}
                    {activeTopic.hindiParallel}
                  </div>
                )}

                {activeTopic.watchOut && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs text-rose-900">
                    <strong>Trap to Avoid:</strong> {activeTopic.watchOut}
                  </div>
                )}

                {/* Reference Tables */}
                {activeTopic.referenceTables?.map((tbl, tIdx) => (
                  <SpoilerReferenceTable key={tIdx} table={tbl} />
                ))}

                {/* Examples */}
                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                    Examples (Tap to Reveal Romaji)
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeTopic.examples.map((ex, i) => (
                      <KanaWithSpoilerRomaji key={i} item={ex} />
                    ))}
                  </div>
                </div>

                {/* Mini-Dialogue */}
                {activeTopic.miniDialogue && (
                  <div className="space-y-2.5 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-600">
                      Mini-Dialogue: {activeTopic.miniDialogue.title}
                    </div>
                    <div className="space-y-2">
                      {activeTopic.miniDialogue.lines.map((line, lIdx) => (
                        <div
                          key={lIdx}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-100 bg-white p-2.5"
                        >
                          <div>
                            <span className="mr-2 text-xs font-bold text-indigo-700">
                              {line.speaker}:
                            </span>
                            <span className="font-jp text-sm font-bold text-stone-900">
                              {line.kana}
                            </span>
                            <div className="text-xs text-stone-500">
                              {line.english}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakJapanese(line.kana)}
                            className="rounded-full border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* IMMEDIATE DRILL BUTTON */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
                  <button
                    onClick={() =>
                      startSession(
                        `Drill: ${activeTopic.title}`,
                        activeTopic.inlineDrills,
                        false,
                        true,
                        nextTopic?.id,
                        activeTopic.id
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-rose-700 active:scale-95"
                  >
                    <ListChecks className="h-4 w-4" />
                    Practice These {activeTopic.inlineDrills.length} Questions Now →
                  </button>

                  {nextTopic && (
                    <button
                      onClick={() =>
                        setView({ type: 'topic_study', topicId: nextTopic.id })
                      }
                      className="inline-flex items-center gap-1.5 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-xs font-bold text-stone-800 hover:bg-stone-50"
                    >
                      Jump to Next Topic
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Vocabulary for this topic */}
                {activeTopic.vocabList.length > 0 && (
                  <div className="space-y-3 border-t border-stone-100 pt-4">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-stone-900">
                      <BookOpen className="h-4 w-4 text-emerald-700" />
                      Topic Vocabulary (Tap Card to Reveal Romaji)
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                      {activeTopic.vocabList.map((v, idx) => (
                        <KanaWithSpoilerRomaji key={idx} item={v} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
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
                  {currentDrill.mode === 'translation' && 'Translation Drill'}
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
                    {currentIndex + 1 < queue.length
                      ? 'Next Question →'
                      : view.nextTopicId
                      ? 'Finish & Go to Next Topic →'
                      : 'Finish Session →'}
                  </button>
                </div>
              )}
            </div>
          </div>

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
