import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  FileJson,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { QuestionPack } from '../types/cbt';
import {
  DEFAULT_PACK,
  SAMPLE_IMPORT_JSON,
  parseImportedQuestionsJson,
} from '../data/defaultQuestions';

interface JsonManagerModalProps {
  packs: QuestionPack[];
  selectedPackId: string;
  onSavePacks: (updatedPacks: QuestionPack[], nextSelectedId?: string) => void;
  onClose: () => void;
}

export function JsonManagerModal({
  packs,
  selectedPackId,
  onSavePacks,
  onClose,
}: JsonManagerModalProps) {
  const [mode, setMode] = useState<'add' | 'replace'>('add');
  const [targetReplaceId, setTargetReplaceId] = useState<string>(selectedPackId);
  const [packName, setPackName] = useState<string>('');
  const [jsonText, setJsonText] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleLoadSample = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setJsonText(SAMPLE_IMPORT_JSON);
    if (!packName.trim()) {
      setPackName('Tryout Mini UKMPPD — Pediatri Tambahan');
    }
  };

  const handleCopyActivePack = () => {
    const activePack = packs.find((p) => p.id === selectedPackId) || packs[0];
    if (!activePack) return;
    const formatted = JSON.stringify(
      {
        nama: activePack.nama,
        deskripsi: activePack.deskripsi,
        divisiUtama: activePack.divisiUtama,
        defaultDurationMinutes: activePack.defaultDurationMinutes,
        soal: activePack.soal,
      },
      null,
      2
    );
    navigator.clipboard?.writeText(formatted).catch(() => {});
    setJsonText(formatted);
    setPackName(activePack.nama);
    setSuccessMsg('JSON paket terpilih disalin ke editor dan papan klip.');
    setErrorMsg(null);
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!jsonText.trim()) {
      setErrorMsg('Silakan tempel (paste) teks JSON soal terlebih dahulu.');
      return;
    }

    const { pack, error } = parseImportedQuestionsJson(jsonText, packName);
    if (error || !pack) {
      setErrorMsg(error || 'Gagal memproses data JSON.');
      return;
    }

    if (mode === 'add') {
      const updated = [...packs, pack];
      onSavePacks(updated, pack.id);
      setSuccessMsg(
        `Berhasil menambahkan paket "${pack.nama}" (${pack.soal.length} soal) ke localStorage.`
      );
      setJsonText('');
      setPackName('');
    } else {
      const target = packs.find((p) => p.id === targetReplaceId);
      const replacedPack: QuestionPack = {
        ...pack,
        id: target ? target.id : pack.id,
        isDefault: target?.isDefault ?? false,
      };
      const updated = packs.map((p) => (p.id === targetReplaceId ? replacedPack : p));
      onSavePacks(updated, replacedPack.id);
      setSuccessMsg(
        `Paket "${replacedPack.nama}" berhasil diperbarui (${replacedPack.soal.length} soal).`
      );
    }
  };

  const handleDeletePack = (packId: string) => {
    if (packs.length <= 1) {
      setErrorMsg('Minimal harus tersisa satu paket soal aktif.');
      return;
    }
    const updated = packs.filter((p) => p.id !== packId);
    const nextId = selectedPackId === packId ? updated[0].id : selectedPackId;
    onSavePacks(updated, nextId);
    setSuccessMsg('Paket soal berhasil dihapus dari penyimpanan lokal.');
    setErrorMsg(null);
  };

  const handleResetDefault = () => {
    const customPacks = packs.filter((p) => p.id !== DEFAULT_PACK.id);
    const restored = [DEFAULT_PACK, ...customPacks];
    onSavePacks(restored, DEFAULT_PACK.id);
    setSuccessMsg('Bank soal standar UKMPPD Pediatrik (5 soal) berhasil dipulihkan.');
    setErrorMsg(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Kelola dan Import Bank Soal JSON"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <FileJson className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-slate-900">
                Kelola & Import Bank Soal (JSON)
              </h2>
              <p className="truncate text-xs text-slate-500">
                Semua perubahan paket soal disimpan otomatis di localStorage browser Anda.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 whitespace-nowrap shrink-0"
          >
            <X className="h-4 w-4" />
            <span>Tutup</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Saved packs list */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Daftar Paket Tersimpan ({packs.length})
              </h3>
              <button
                type="button"
                onClick={handleResetDefault}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Pulihkan Paket Bawaan</span>
              </button>
            </div>

            <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50/50">
              {packs.map((pack) => (
                <div
                  key={pack.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {pack.nama}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {pack.divisiUtama} ·{' '}
                      <span className="tabular-nums font-medium text-slate-700">
                        {pack.soal.length} soal
                      </span>{' '}
                      · Durasi standar {pack.defaultDurationMinutes} menit
                      {pack.id === selectedPackId ? ' · Sedang dipilih' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('replace');
                        setTargetReplaceId(pack.id);
                        setPackName(pack.nama);
                        setJsonText(
                          JSON.stringify(
                            {
                              nama: pack.nama,
                              deskripsi: pack.deskripsi,
                              divisiUtama: pack.divisiUtama,
                              defaultDurationMinutes: pack.defaultDurationMinutes,
                              soal: pack.soal,
                            },
                            null,
                            2
                          )
                        );
                        setErrorMsg(null);
                        setSuccessMsg(
                          `Memuat JSON "${pack.nama}" ke editor untuk diperbarui.`
                        );
                      }}
                      className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                    >
                      Edit / Ganti
                    </button>
                    {packs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeletePack(pack.id)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-50 whitespace-nowrap"
                        title="Hapus paket ini"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Import / Replace Form */}
          <form onSubmit={handleImportSubmit} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode('add');
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    mode === 'add'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tambah Paket Baru
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('replace');
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    mode === 'replace'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Ganti Paket yang Ada
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                >
                  <FileJson className="h-3.5 w-3.5 text-teal-700" />
                  <span>Muat Contoh JSON</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyActivePack}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                >
                  <Copy className="h-3.5 w-3.5 text-slate-500" />
                  <span>Salin JSON Paket Aktif</span>
                </button>
              </div>
            </div>

            {mode === 'replace' && (
              <div>
                <label
                  htmlFor="replace-pack-select"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Pilih Paket yang Akan Diganti
                </label>
                <select
                  id="replace-pack-select"
                  value={targetReplaceId}
                  onChange={(e) => setTargetReplaceId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                >
                  {packs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nama} ({p.soal.length} soal)
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="import-pack-name"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Nama Paket Soal (opsional jika sudah tercantum di properti{' '}
                <code className="font-mono text-slate-800">"nama"</code> dalam JSON)
              </label>
              <input
                id="import-pack-name"
                type="text"
                value={packName}
                onChange={(e) => setPackName(e.target.value)}
                placeholder="Contoh: Tryout UKMPPD Internal — Bedah & Obgyn"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
            </div>

            <div>
              <label
                htmlFor="json-textarea"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Tempel Teks JSON Bank Soal
              </label>
              <textarea
                id="json-textarea"
                rows={10}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                spellCheck={false}
                placeholder='{"nama": "Paket Soal Saya", "soal": [{"skdi": "4A", "sistemOrgan": "Sistem Respirasi", "vignette": "...", "pertanyaan": "...", "pilihan": {"A": "...", "B": "...", "C": "...", "D": "...", "E": "..."}, "kunci": "A", "pembahasan": "..."}]}'
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
              <p className="mt-1.5 text-xs text-slate-500">
                Wajib menyertakan <code className="font-mono">vignette</code>,{' '}
                <code className="font-mono">pertanyaan</code>,{' '}
                <code className="font-mono">pilihan</code> (A–E),{' '}
                <code className="font-mono">kunci</code>, dan{' '}
                <code className="font-mono">pembahasan</code>. Properti opsional:{' '}
                <code className="font-mono">skdi</code>,{' '}
                <code className="font-mono">sistemOrgan</code>,{' '}
                <code className="font-mono">divisi</code>,{' '}
                <code className="font-mono">imageUrl</code>,{' '}
                <code className="font-mono">imageCaption</code>.
              </p>
            </div>

            {errorMsg && (
              <div
                className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div
                className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                Kembali
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-teal-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
              >
                <Upload className="h-4 w-4" />
                <span>
                  {mode === 'add' ? 'Simpan Paket Baru' : 'Perbarui Paket Soal'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
