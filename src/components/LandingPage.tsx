import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  FileJson,
  FileText,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { QuestionPack } from '../types/cbt';

interface LandingPageProps {
  packs: QuestionPack[];
  selectedPackId: string;
  onSelectPackId: (id: string) => void;
  participantName: string;
  onChangeParticipantName: (name: string) => void;
  durationMinutes: number;
  onChangeDurationMinutes: (minutes: number) => void;
  onStartExam: () => void;
  onOpenJsonManager: () => void;
}

const DURATION_PRESETS = [
  { minutes: 10, label: '10 Menit', sub: 'Simulasi Cepat' },
  { minutes: 30, label: '30 Menit', sub: 'Latihan Fokus' },
  { minutes: 60, label: '60 Menit', sub: 'Blok Sistem' },
  { minutes: 120, label: '120 Menit', sub: 'Tryout Penuh' },
];

export function LandingPage({
  packs,
  selectedPackId,
  onSelectPackId,
  participantName,
  onChangeParticipantName,
  durationMinutes,
  onChangeDurationMinutes,
  onStartExam,
  onOpenJsonManager,
}: LandingPageProps) {
  const [nameError, setNameError] = useState<string | null>(null);
  const selectedPack = packs.find((p) => p.id === selectedPackId) || packs[0];

  const uniqueSystems = Array.from(
    new Set(selectedPack?.soal.map((q) => q.sistemOrgan) ?? [])
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!participantName.trim()) {
      setNameError('Masukkan nama lengkap peserta sebelum memulai ujian.');
      return;
    }
    setNameError(null);
    onStartExam();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#beranda"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            UKMPPD CBT
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#persiapan"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Persiapan Ujian
            </a>
            <a
              href="#struktur-paket"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Struktur Paket
            </a>
            <a
              href="#ketentuan"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ketentuan Lulus
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenJsonManager}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap shrink-0"
            >
              <FileJson className="h-4 w-4 text-teal-700" />
              <span>Kelola / Import Soal (JSON)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="persiapan" className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Clinical Editorial Context & Selected Pack Specs */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-medium text-teal-700">
                  Simulasi Computer-Based Test · Standar Nasional Pendidikan Profesi Dokter
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                  Tryout CBT UKMPPD Vignette Klinis & Evaluasi Kompetensi
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                  Berlatih menghadapi soal kasus klinis terintegrasi dengan pengatur waktu otomatis,
                  penanda soal ragu-ragu, navigasi matriks nomor, serta rekap akurasi per sistem
                  organ dan pembahasan berbasis panduan klinis nasional.
                </p>
              </div>

              {/* Clean divider-separated pack specification summary */}
              <div
                id="struktur-paket"
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Ringkasan Paket Terpilih
                    </p>
                    <h2 className="mt-0.5 text-base font-semibold text-slate-900">
                      {selectedPack?.nama}
                    </h2>
                  </div>
                  <span className="text-sm font-semibold text-teal-700 tabular-nums shrink-0">
                    {selectedPack?.soal.length ?? 0} Soal
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {selectedPack?.deskripsi}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-slate-500">Divisi / Bidang</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-900">
                      {selectedPack?.divisiUtama}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Ambang Batas Lulus</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                      70% Nilai Benar
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Sistem Organ Tercakup</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                      {uniqueSystems.length} Sistem Organ
                    </dd>
                  </div>
                </dl>

                {uniqueSystems.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-500">
                      Cakupan topik:{' '}
                      <span className="text-slate-700 font-medium">
                        {uniqueSystems.join(' · ')}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              {/* Ketentuan ringkas tanpa card bersarang */}
              <div
                id="ketentuan"
                className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Clock className="h-4 w-4 text-teal-700 shrink-0" />
                    <span>Timer Otomatis</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Ujian otomatis tersubmit dan dinilai saat hitungan waktu mencapai 00:00.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <FileText className="h-4 w-4 text-teal-700 shrink-0" />
                    <span>Navigasi Fleksibel</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Tandai soal ragu-ragu, hapus pilihan, dan lompat antar nomor secara langsung.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" />
                    <span>Bank Soal Lokal</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Import soal format JSON kapan saja dan tersimpan aman di browser Anda.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Exam Launch Configuration Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700 shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Mulai Sesi Tryout
                    </h2>
                    <p className="text-xs text-slate-500">
                      Lengkapi identitas peserta dan pengaturan sesi ujian.
                    </p>
                  </div>
                </div>

                {/* Participant Name */}
                <div>
                  <label
                    htmlFor="participant-name"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Nama Peserta
                  </label>
                  <input
                    id="participant-name"
                    type="text"
                    value={participantName}
                    onChange={(e) => {
                      onChangeParticipantName(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder="Contoh: dr. Siti Rahmawati, S.Ked"
                    className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                  {nameError && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                      {nameError}
                    </p>
                  )}
                </div>

                {/* Question Pack Selector */}
                <div>
                  <label
                    htmlFor="pack-select"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Paket Soal
                  </label>
                  <select
                    id="pack-select"
                    value={selectedPack?.id || ''}
                    onChange={(e) => onSelectPackId(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  >
                    {packs.map((pack) => (
                      <option key={pack.id} value={pack.id}>
                        {pack.nama} ({pack.soal.length} soal)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duration Selection */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-slate-800">
                      Durasi Ujian
                    </span>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      Terpilih: {durationMinutes} menit
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {DURATION_PRESETS.map((preset) => {
                      const active = durationMinutes === preset.minutes;
                      return (
                        <button
                          key={preset.minutes}
                          type="button"
                          onClick={() => onChangeDurationMinutes(preset.minutes)}
                          className={`flex flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                            active
                              ? 'border-teal-700 bg-teal-50/80 text-teal-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-sm font-semibold tabular-nums whitespace-nowrap">
                            {preset.label}
                          </span>
                          <span className="text-xs text-slate-500 whitespace-nowrap">
                            {preset.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
                  >
                    <span>Mulai Ujian</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenJsonManager}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
                  >
                    <FileJson className="h-4 w-4 text-teal-700" />
                    <span>Kelola / Import Soal (JSON)</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
