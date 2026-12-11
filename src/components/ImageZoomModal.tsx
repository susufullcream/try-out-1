import { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface ImageZoomModalProps {
  imageUrl: string;
  caption?: string;
  onClose: () => void;
}

export function ImageZoomModal({ imageUrl, caption, onClose }: ImageZoomModalProps) {
  const [scale, setScale] = useState<number>(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleZoomIn = () => setScale((prev) => Math.min(2.5, Number((prev + 0.5).toFixed(1))));
  const handleZoomOut = () => setScale((prev) => Math.max(0.75, Number((prev - 0.5).toFixed(1))));
  const handleReset = () => setScale(1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau Gambar Penunjang Klinis"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              Gambar Penunjang Klinis
            </p>
            {caption && (
              <p className="truncate text-xs text-slate-400">{caption}</p>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleZoomOut}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap"
              title="Perkecil"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[3.25rem] text-center font-mono text-xs text-slate-300 tabular-nums">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap"
              title="Perbesar"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap"
              title="Reset Ukuran"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-800 px-3 text-xs font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap"
            >
              <X className="h-4 w-4" />
              <span>Tutup</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-950 p-4 sm:p-6">
          <div className="flex min-h-[320px] items-center justify-center">
            {imgError ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-8 text-center">
                <p className="text-sm font-medium text-slate-200">
                  Gambar penunjang tidak dapat dimuat
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Periksa kembali URL atau sumber berkas gambar pada soal.
                </p>
              </div>
            ) : (
              <img
                src={imageUrl}
                alt={caption || 'Gambar penunjang klinis UKMPPD'}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                style={{ transform: `scale(${scale})` }}
                className="max-h-[68vh] w-auto origin-center rounded-md object-contain transition-transform duration-150"
              />
            )}
          </div>
        </div>

        {caption && (
          <div className="border-t border-slate-800 bg-slate-900 px-5 py-3 text-xs leading-relaxed text-slate-300">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
}
