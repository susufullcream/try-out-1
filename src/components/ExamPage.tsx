import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  LayoutGrid,
  Maximize2,
  Send,
  X,
} from 'lucide-react';
import { ExamResult, OPTION_KEYS, OptionKey, QuestionPack } from '../types/cbt';
import { ImageZoomModal } from './ImageZoomModal';

interface ExamPageProps {
  participantName: string;
  pack: QuestionPack;
  durationMinutes: number;
  onFinishExam: (result: ExamResult) => void;
}

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

export function ExamPage({
  participantName,
  pack,
  durationMinutes,
  onFinishExam,
}: ExamPageProps) {
  const totalDurationSeconds = durationMinutes * 60;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [doubtful, setDoubtful] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(totalDurationSeconds);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [zoomImage, setZoomImage] = useState<{ url: string; caption?: string } | null>(
    null
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const finishedRef = useRef(false);
  const answersRef = useRef(answers);
  const doubtfulRef = useRef(doubtful);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    doubtfulRef.current = doubtful;
  }, [doubtful]);

  const submitExam = useCallback(
    (reason: 'manual' | 'timeout', secondsLeft: number) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onFinishExam({
        participantName,
        pack,
        answers: answersRef.current,
        doubtful: doubtfulRef.current,
        timeUsedSeconds: Math.max(0, totalDurationSeconds - secondsLeft),
        totalDurationSeconds,
        finishedReason: reason,
        completedAt: new Date().toISOString(),
      });
    },
    [onFinishExam, pack, participantName, totalDurationSeconds]
  );

  // Countdown timer
  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          submitExam('timeout', 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [submitExam]);

  const questions = pack.soal;
  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentQuestion.id];
  const isCurrentDoubtful = Boolean(doubtful[currentQuestion.id]);

  // Summary counts
  let answeredCount = 0;
  let doubtfulCount = 0;
  for (const q of questions) {
    if (doubtful[q.id]) {
      doubtfulCount++;
    } else if (answers[q.id]) {
      answeredCount++;
    }
  }
  const unansweredCount = questions.length - answeredCount - doubtfulCount;

  const handleSelectOption = (key: OptionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: key,
    }));
  };

  const handleClearChoice = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const handleToggleDoubtful = () => {
    setDoubtful((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const isLowTime = remainingSeconds <= 120;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top CBT Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Left: Participant + Current Organ System */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span className="truncate max-w-[200px] sm:max-w-[280px] text-sm font-semibold text-slate-900">
                {participantName}
              </span>
              <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline truncate max-w-[300px] text-xs font-medium text-teal-700">
                {currentQuestion.sistemOrgan}
              </span>
            </div>
            <p className="sm:hidden truncate text-xs text-teal-700 font-medium">
              {currentQuestion.sistemOrgan}
            </p>
          </div>

          {/* Center/Right: Countdown Timer & Finish Button */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <div
              className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums ${
                isLowTime
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-slate-50 text-slate-900'
              }`}
              aria-label="Sisa waktu ujian"
            >
              <Clock
                className={`h-4 w-4 shrink-0 ${
                  isLowTime ? 'text-rose-600' : 'text-slate-500'
                }`}
              />
              <span>{formatTime(remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Selesai Ujian</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main 2-Column CBT Layout */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Mobile Navigation Toggle */}
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            Soal {currentIndex + 1} dari {questions.length} · Terjawab{' '}
            {Object.keys(answers).length}/{questions.length}
          </span>
          <button
            type="button"
            onClick={() => setShowMobileNav((v) => !v)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-teal-700" />
            <span>{showMobileNav ? 'Tutup Nomor Soal' : 'Daftar Nomor Soal'}</span>
          </button>
        </div>

        {/* Mobile Collapsible Navigation Matrix */}
        {showMobileNav && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 lg:hidden">
            <NavigationMatrix
              questions={questions}
              currentIndex={currentIndex}
              answers={answers}
              doubtful={doubtful}
              answeredCount={answeredCount}
              doubtfulCount={doubtfulCount}
              unansweredCount={unansweredCount}
              onJump={(idx) => {
                setCurrentIndex(idx);
                setShowMobileNav(false);
              }}
            />
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Question Area */}
          <section
            aria-label="Area Soal Ujian"
            className="lg:col-span-8 rounded-xl border border-slate-200 bg-white"
          >
            {/* Question Header Metadata (Zero-Pill clean typographic bar) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <h1 className="text-base font-bold text-slate-900 tabular-nums">
                  Soal {currentIndex + 1} dari {questions.length}
                </h1>
                {isCurrentDoubtful && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                    <Flag className="h-3.5 w-3.5 fill-amber-400 text-amber-600" />
                    <span>Ragu-ragu</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">
                  Kompetensi SKDI {currentQuestion.skdi}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-teal-700">
                  {currentQuestion.sistemOrgan}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.divisi}</span>
              </div>
            </div>

            {/* Clinical Vignette & Supporting Image */}
            <div className="p-5 sm:p-7 space-y-6">
              <div className="space-y-4">
                <p className="max-w-[74ch] text-[15.5px] sm:text-base leading-[1.75] text-slate-800">
                  {currentQuestion.vignette}
                </p>

                {currentQuestion.imageUrl && (
                  <div className="pt-1">
                    {brokenImages[currentQuestion.id] ? (
                      <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-6 py-8 text-center">
                        <p className="text-sm font-medium text-slate-700">
                          Gambar penunjang klinis tidak tersedia
                        </p>
                        {currentQuestion.imageCaption && (
                          <p className="mt-1 text-xs text-slate-500">
                            {currentQuestion.imageCaption}
                          </p>
                        )}
                      </div>
                    ) : (
                      <figure className="inline-block max-w-md overflow-hidden rounded-lg border border-slate-200 bg-slate-950">
                        <button
                          type="button"
                          onClick={() =>
                            setZoomImage({
                              url: currentQuestion.imageUrl!,
                              caption: currentQuestion.imageCaption,
                            })
                          }
                          className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                        >
                          <img
                            src={currentQuestion.imageUrl}
                            alt={
                              currentQuestion.imageCaption ||
                              'Gambar penunjang klinis soal'
                            }
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({
                                ...prev,
                                [currentQuestion.id]: true,
                              }))
                            }
                            className="h-56 w-full object-cover opacity-95 transition-opacity group-hover:opacity-100"
                          />
                          <div className="flex items-center justify-between gap-3 bg-slate-900 px-3.5 py-2 text-xs text-slate-200">
                            <span className="truncate">
                              {currentQuestion.imageCaption ||
                                'Klik untuk memperbesar gambar penunjang'}
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-sky-300 shrink-0 whitespace-nowrap">
                              <Maximize2 className="h-3.5 w-3.5" />
                              <span>Perbesar</span>
                            </span>
                          </div>
                        </button>
                      </figure>
                    )}
                  </div>
                )}

                <p className="text-[15.5px] sm:text-base font-semibold leading-relaxed text-slate-900 pt-1">
                  {currentQuestion.pertanyaan}
                </p>
              </div>

              {/* 5 Answer Options (A-E) */}
              <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan Jawaban">
                {OPTION_KEYS.map((key) => {
                  const selected = currentAnswer === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelectOption(key)}
                      className={`flex w-full items-start gap-3.5 rounded-lg border px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                        selected
                          ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold transition-colors ${
                          selected
                            ? 'border-sky-700 bg-sky-600 text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {key}
                      </span>
                      <span className="flex-1 text-sm sm:text-[15px] leading-relaxed">
                        {currentQuestion.pilihan[key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleClearChoice}
                  disabled={!currentAnswer}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
                >
                  <Eraser className="h-4 w-4 text-slate-500" />
                  <span>Hapus Pilihan</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleDoubtful}
                  aria-pressed={isCurrentDoubtful}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    isCurrentDoubtful
                      ? 'border-amber-500 bg-amber-400 text-slate-950 hover:bg-amber-300'
                      : 'border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  <Flag
                    className={`h-4 w-4 ${
                      isCurrentDoubtful ? 'fill-slate-950 text-slate-950' : 'text-amber-700'
                    }`}
                  />
                  <span>{isCurrentDoubtful ? 'Ditandai Ragu-ragu' : 'Ragu-ragu'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((idx) => Math.max(0, idx - 1))}
                  disabled={currentIndex === 0}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-300 bg-white px-4 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Sebelumnya</span>
                </button>

                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((idx) => Math.min(questions.length - 1, idx + 1))
                    }
                    className="inline-flex h-10 items-center gap-1 rounded-lg bg-teal-700 px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
                  >
                    <span>Selanjutnya</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowConfirmModal(true)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-rose-600 px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-rose-700 whitespace-nowrap"
                  >
                    <span>Selesai Ujian</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Right Column: Question Number Navigation Matrix (Desktop) */}
          <aside
            aria-label="Navigasi Nomor Soal"
            className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20 rounded-xl border border-slate-200 bg-white p-5"
          >
            <NavigationMatrix
              questions={questions}
              currentIndex={currentIndex}
              answers={answers}
              doubtful={doubtful}
              answeredCount={answeredCount}
              doubtfulCount={doubtfulCount}
              unansweredCount={unansweredCount}
              onJump={(idx) => setCurrentIndex(idx)}
            />
          </aside>
        </div>
      </main>

      {/* Finish Confirmation Modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Selesai Ujian"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Akhiri & Kumpulkan Ujian?
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pastikan seluruh jawaban Anda telah diperiksa.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Tutup konfirmasi"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 py-3 text-center">
              <div>
                <dt className="text-xs text-slate-500">Terjawab</dt>
                <dd className="mt-0.5 text-lg font-bold text-emerald-700 tabular-nums">
                  {answeredCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Ragu-ragu</dt>
                <dd className="mt-0.5 text-lg font-bold text-amber-600 tabular-nums">
                  {doubtfulCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Belum Dijawab</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-700 tabular-nums">
                  {unansweredCount}
                </dd>
              </div>
            </dl>

            {(doubtfulCount > 0 || unansweredCount > 0) && (
              <p className="mt-4 text-xs leading-relaxed text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
                Masih terdapat{' '}
                {unansweredCount > 0 ? `${unansweredCount} soal belum dijawab` : ''}
                {unansweredCount > 0 && doubtfulCount > 0 ? ' dan ' : ''}
                {doubtfulCount > 0 ? `${doubtfulCount} soal bertanda ragu-ragu` : ''}.
                Jawaban yang sudah dipilih tetap akan dihitung nilainya.
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Lanjutkan Ujian
              </button>
              <button
                type="button"
                onClick={() => submitExam('manual', remainingSeconds)}
                className="inline-flex h-10 items-center rounded-lg bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700 whitespace-nowrap"
              >
                Ya, Selesai Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Zoom Lightbox Modal */}
      {zoomImage && (
        <ImageZoomModal
          imageUrl={zoomImage.url}
          caption={zoomImage.caption}
          onClose={() => setZoomImage(null)}
        />
      )}
    </div>
  );
}

interface NavigationMatrixProps {
  questions: QuestionPack['soal'];
  currentIndex: number;
  answers: Record<string, OptionKey>;
  doubtful: Record<string, boolean>;
  answeredCount: number;
  doubtfulCount: number;
  unansweredCount: number;
  onJump: (index: number) => void;
}

function NavigationMatrix({
  questions,
  currentIndex,
  answers,
  doubtful,
  answeredCount,
  doubtfulCount,
  unansweredCount,
  onJump,
}: NavigationMatrixProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-sm font-semibold text-slate-900">Navigasi Nomor Soal</h2>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          Total {questions.length} Soal
        </span>
      </div>

      {/* Number Grid */}
      <div className="grid grid-cols-5 gap-2">
        {questions.map((q, idx) => {
          const isActive = idx === currentIndex;
          const isDoubt = Boolean(doubtful[q.id]);
          const answer = answers[q.id];

          let styleClasses =
            'border-slate-300 bg-white text-slate-700 hover:bg-slate-50';
          let statusLabel = 'Belum dijawab';

          if (isActive) {
            styleClasses =
              'border-sky-700 bg-sky-600 text-white ring-2 ring-sky-200';
            statusLabel = 'Sedang dibuka';
          } else if (isDoubt) {
            styleClasses =
              'border-amber-500 bg-amber-400 text-slate-950 hover:bg-amber-300';
            statusLabel = 'Ragu-ragu';
          } else if (answer) {
            styleClasses =
              'border-emerald-700 bg-emerald-600 text-white hover:bg-emerald-700';
            statusLabel = `Terjawab (${answer})`;
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJump(idx)}
              aria-label={`Soal nomor ${idx + 1}, ${statusLabel}`}
              aria-current={isActive ? 'step' : undefined}
              className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${styleClasses}`}
            >
              <span>{idx + 1}</span>
              {answer && !isActive && (
                <span className="sr-only"> ({answer})</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Summary Counts */}
      <dl className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-2">
          <dt className="text-[11px] font-medium text-slate-500">Terjawab</dt>
          <dd className="mt-0.5 text-base font-bold text-emerald-700 tabular-nums">
            {answeredCount}
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-2">
          <dt className="text-[11px] font-medium text-slate-500">Ragu-ragu</dt>
          <dd className="mt-0.5 text-base font-bold text-amber-600 tabular-nums">
            {doubtfulCount}
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-2">
          <dt className="text-[11px] font-medium text-slate-500">Kosong</dt>
          <dd className="mt-0.5 text-base font-bold text-slate-700 tabular-nums">
            {unansweredCount}
          </dd>
        </div>
      </dl>

      {/* Color Legend */}
      <div className="space-y-2 border-t border-slate-100 pt-4">
        <p className="text-xs font-medium text-slate-500">Keterangan Status</p>
        <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded border border-emerald-700 bg-emerald-600 shrink-0" />
            <span>Terjawab</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded border border-amber-500 bg-amber-400 shrink-0" />
            <span>Ragu-ragu</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded border border-slate-300 bg-white shrink-0" />
            <span>Belum Dijawab</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded border border-sky-700 bg-sky-600 shrink-0" />
            <span>Aktif</span>
          </div>
        </div>
      </div>
    </div>
  );
}
