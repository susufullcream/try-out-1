import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flag,
  Home,
  Maximize2,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ExamResult, OPTION_KEYS } from '../types/cbt';
import { ImageZoomModal } from './ImageZoomModal';

interface ResultPageProps {
  result: ExamResult;
  onRetry: () => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'empty' | 'doubtful';

function formatDurationHuman(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs} detik`;
  return `${mins} menit ${secs} detik`;
}

export function ResultPage({ result, onRetry, onBackHome }: ResultPageProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [zoomImage, setZoomImage] = useState<{ url: string; caption?: string } | null>(
    null
  );

  const questions = result.pack.soal;

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let empty = 0;
    const systemMap = new Map<
      string,
      { sistemOrgan: string; total: number; correct: number; wrong: number; empty: number }
    >();

    for (const q of questions) {
      const userAns = result.answers[q.id];
      const existing = systemMap.get(q.sistemOrgan) || {
        sistemOrgan: q.sistemOrgan,
        total: 0,
        correct: 0,
        wrong: 0,
        empty: 0,
      };
      existing.total += 1;

      if (!userAns) {
        empty += 1;
        existing.empty += 1;
      } else if (userAns === q.kunci) {
        correct += 1;
        existing.correct += 1;
      } else {
        wrong += 1;
        existing.wrong += 1;
      }
      systemMap.set(q.sistemOrgan, existing);
    }

    const total = questions.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = percentage >= 70;

    return {
      total,
      correct,
      wrong,
      empty,
      percentage,
      passed,
      bySystem: Array.from(systemMap.values()),
    };
  }, [questions, result.answers]);

  const filteredQuestions = useMemo(() => {
    return questions
      .map((q, index) => ({ q, index }))
      .filter(({ q }) => {
        const userAns = result.answers[q.id];
        if (filter === 'correct') return userAns === q.kunci;
        if (filter === 'wrong') return Boolean(userAns) && userAns !== q.kunci;
        if (filter === 'empty') return !userAns;
        if (filter === 'doubtful') return Boolean(result.doubtful[q.id]);
        return true;
      });
  }, [filter, questions, result.answers, result.doubtful]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            UKMPPD CBT
          </span>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#ringkasan-skor"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Skor Akhir
            </a>
            <a
              href="#akurasi-sistem"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Akurasi Sistem Organ
            </a>
            <a
              href="#pembahasan-soal"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Pembahasan Lengkap
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Home className="h-4 w-4" />
              <span>Halaman Awal</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Result Summary Header */}
        <section
          id="ringkasan-skor"
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500">
                Hasil Evaluasi Tryout · {result.pack.nama}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {result.participantName}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  <span>Durasi pengerjaan: {formatDurationHuman(result.timeUsedSeconds)}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {result.finishedReason === 'timeout'
                    ? 'Otomatis selesai saat waktu habis (00:00)'
                    : 'Diselesaikan oleh peserta'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="text-left md:text-right">
                <p className="text-xs font-medium text-slate-500">Nilai Akhir</p>
                <p className="text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
                  {stats.percentage}%
                </p>
              </div>

              <div
                className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 ${
                  stats.passed
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                {stats.passed ? (
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="h-6 w-6 shrink-0 text-rose-600" />
                )}
                <div>
                  <p className="text-sm font-bold tracking-wide">
                    {stats.passed ? 'LULUS' : 'TIDAK LULUS'}
                  </p>
                  <p className="text-xs opacity-85 tabular-nums">
                    Batas kelulusan: 70%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column summary metrics */}
          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <dt className="text-xs font-medium text-slate-500">Total Soal</dt>
              <dd className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {stats.total}
              </dd>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
              <dt className="text-xs font-medium text-emerald-800">Jawaban Benar</dt>
              <dd className="mt-1 text-2xl font-bold text-emerald-700 tabular-nums">
                {stats.correct}
              </dd>
            </div>
            <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-4">
              <dt className="text-xs font-medium text-rose-800">Jawaban Salah</dt>
              <dd className="mt-1 text-2xl font-bold text-rose-700 tabular-nums">
                {stats.wrong}
              </dd>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <dt className="text-xs font-medium text-slate-600">Tidak Dijawab</dt>
              <dd className="mt-1 text-2xl font-bold text-slate-700 tabular-nums">
                {stats.empty}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Tryout Ini</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <Home className="h-4 w-4" />
              <span>Pilih Paket / Atur Ujian Lain</span>
            </button>
          </div>
        </section>

        {/* Per-Organ-System Accuracy Table & Bar Chart */}
        <section
          id="akurasi-sistem"
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Akurasi per Sistem Organ
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Pemetaan capaian kompetensi berdasarkan kategori sistem organ pada paket soal ini.
            </p>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3 pr-4">Sistem Organ</th>
                  <th className="py-3 px-3 text-right">Benar</th>
                  <th className="py-3 px-3 text-right">Salah</th>
                  <th className="py-3 px-3 text-right">Kosong</th>
                  <th className="py-3 px-3 text-right">Total</th>
                  <th className="py-3 pl-4 w-56">Akurasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {stats.bySystem.map((row) => {
                  const pct = Math.round((row.correct / row.total) * 100);
                  return (
                    <tr key={row.sistemOrgan} className="hover:bg-slate-50/70">
                      <td className="py-3.5 pr-4 font-medium text-slate-900">
                        {row.sistemOrgan}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono text-emerald-700 tabular-nums">
                        {row.correct}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono text-rose-700 tabular-nums">
                        {row.wrong}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono text-slate-500 tabular-nums">
                        {row.empty}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono text-slate-700 tabular-nums">
                        {row.total}
                      </td>
                      <td className="py-3.5 pl-4">
                        <div className="flex items-center gap-3">
                          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                pct >= 70 ? 'bg-emerald-600' : 'bg-amber-500'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="w-11 text-right font-mono text-xs font-semibold text-slate-800 tabular-nums">
                            {pct}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Question Explanations */}
        <section id="pembahasan-soal" className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Pembahasan Lengkap Setiap Soal
              </h2>
              <p className="text-xs text-slate-500">
                Menampilkan jawaban peserta, kunci jawaban benar, serta analisis klinis.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
              {(
                [
                  { id: 'all', label: `Semua (${stats.total})` },
                  { id: 'correct', label: `Benar (${stats.correct})` },
                  { id: 'wrong', label: `Salah (${stats.wrong})` },
                  { id: 'empty', label: `Kosong (${stats.empty})` },
                  {
                    id: 'doubtful',
                    label: `Ragu-ragu (${Object.values(result.doubtful).filter(Boolean).length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                Tidak ada soal pada kategori filter ini.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredQuestions.map(({ q, index }) => {
                const userAns = result.answers[q.id];
                const isCorrect = userAns === q.kunci;
                const isEmpty = !userAns;
                const wasDoubtful = Boolean(result.doubtful[q.id]);

                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5"
                  >
                    {/* Top row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500">
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          Soal #{index + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-700">
                          SKDI {q.skdi}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-teal-700">
                          {q.sistemOrgan}
                        </span>
                        {wasDoubtful && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                              <Flag className="h-3 w-3 fill-amber-400 text-amber-600" />
                              <span>Sempat ditandai ragu-ragu</span>
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-semibold shrink-0">
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Benar</span>
                          </span>
                        ) : isEmpty ? (
                          <span className="inline-flex items-center gap-1.5 text-slate-600">
                            <MinusCircle className="h-4 w-4" />
                            <span>Kosong (Tidak Dijawab)</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-rose-700">
                            <XCircle className="h-4 w-4" />
                            <span>Salah</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Vignette & Optional Image */}
                    <div className="space-y-3">
                      <p className="max-w-[76ch] text-sm sm:text-[15px] leading-[1.7] text-slate-700">
                        {q.vignette}
                      </p>

                      {q.imageUrl && (
                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              setZoomImage({
                                url: q.imageUrl!,
                                caption: q.imageCaption,
                              })
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                          >
                            <Maximize2 className="h-3.5 w-3.5 text-teal-700" />
                            <span>
                              Lihat Gambar Penunjang
                              {q.imageCaption ? `: ${q.imageCaption}` : ''}
                            </span>
                          </button>
                        </div>
                      )}

                      <p className="text-sm sm:text-[15px] font-semibold text-slate-900">
                        {q.pertanyaan}
                      </p>
                    </div>

                    {/* Options Comparison */}
                    <div className="space-y-2">
                      {OPTION_KEYS.map((key) => {
                        const isKeyOption = key === q.kunci;
                        const isUserChoice = key === userAns;

                        let rowClass = 'border-slate-200 bg-white text-slate-700';
                        let tagText: string | null = null;
                        let tagClass = '';

                        if (isKeyOption && isUserChoice) {
                          rowClass = 'border-emerald-300 bg-emerald-50/80 text-emerald-950';
                          tagText = 'Jawaban Anda · Kunci Benar';
                          tagClass = 'text-emerald-700';
                        } else if (isKeyOption) {
                          rowClass = 'border-emerald-300 bg-emerald-50/70 text-emerald-950';
                          tagText = 'Kunci Jawaban Benar';
                          tagClass = 'text-emerald-700';
                        } else if (isUserChoice) {
                          rowClass = 'border-rose-300 bg-rose-50/70 text-rose-950';
                          tagText = 'Jawaban Anda (Salah)';
                          tagClass = 'text-rose-700';
                        }

                        return (
                          <div
                            key={key}
                            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm ${rowClass}`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-xs font-bold ${
                                  isKeyOption
                                    ? 'bg-emerald-600 text-white'
                                    : isUserChoice
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {key}
                              </span>
                              <span className="leading-relaxed">{q.pilihan[key]}</span>
                            </div>
                            {tagText && (
                              <span
                                className={`text-xs font-semibold shrink-0 whitespace-nowrap ${tagClass}`}
                              >
                                {tagText}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Clinical Explanation */}
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
                      <p className="text-xs font-semibold text-teal-800 mb-1.5">
                        Pembahasan Klinis (Kunci: {q.kunci})
                      </p>
                      <p className="text-sm leading-[1.7] text-slate-700">
                        {q.pembahasan}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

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
