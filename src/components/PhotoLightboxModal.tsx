import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import type { PhotoMemory } from '../types';
import {
  exportPhotoWithEffects,
  formatVietnameseDate,
  getPresetById,
} from '../lib/photoEffects';
import { FilteredPhoto } from './FilteredPhoto';

interface PhotoLightboxModalProps {
  photo: PhotoMemory;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function PhotoLightboxModal({
  photo,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxModalProps) {
  const [downloaded, setDownloaded] = useState(false);
  const preset = getPresetById(photo.filter);

  useEffect(() => {
    setDownloaded(false);
  }, [photo.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (totalCount > 1) {
        if (e.key === 'ArrowLeft') onPrev();
        if (e.key === 'ArrowRight') onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onPrev, onNext, totalCount]);

  const handleDownload = async () => {
    try {
      await exportPhotoWithEffects({
        src: photo.src,
        title: photo.title,
        wish: photo.wish,
        date: photo.date,
        adjustments: photo.adjustments,
        frame: photo.effects.frame,
        grain: photo.effects.grain,
        tintOverlay: preset.tintOverlay,
        overlay: photo.effects.overlay,
      });
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2400);
    } catch {
      // ignore export error
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0A09]/96 p-5 text-[#FAF9F7] lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`Xem ảnh ${photo.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-4">
        <p className="text-xs text-[#A8A29E] tabular-nums">
          <span>
            {currentIndex + 1} / {totalCount}
          </span>
          <span aria-hidden="true" className="mx-2 opacity-50">
            ·
          </span>
          <span>{formatVietnameseDate(photo.date)}</span>
          <span aria-hidden="true" className="mx-2 opacity-50">
            ·
          </span>
          <span>{preset.name}</span>
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void handleDownload()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/22"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{downloaded ? 'Đã tải ảnh' : 'Lưu ảnh'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm transition-colors hover:bg-white/22"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {totalCount > 1 && (
        <>
          <button
            type="button"
            onClick={onPrev}
            aria-label="Ảnh trước"
            className="absolute top-1/2 left-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Ảnh kế tiếp"
            className="absolute top-1/2 right-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </>
      )}

      <div
        className={`w-full max-w-xl transition-all duration-300 ${
          photo.effects.frame === 'polaroid'
            ? 'rounded-sm bg-white p-4 pb-6 text-[#1C1917] shadow-2xl'
            : photo.effects.frame === 'filmstrip'
            ? 'rounded-md bg-[#1C1917] p-3 ring-1 ring-white/15 shadow-2xl'
            : 'overflow-hidden rounded-xl shadow-2xl'
        }`}
      >
        <FilteredPhoto
          src={photo.src}
          alt={photo.title}
          adjustments={photo.adjustments}
          tintOverlay={preset.tintOverlay}
          overlay={photo.effects.overlay}
          grain={photo.effects.grain}
          kenBurns={photo.effects.kenBurns}
          className="aspect-[4/5] max-h-[62vh] w-full rounded-[inherit]"
          imgClassName="object-contain bg-[#141210]"
          loading="eager"
        />

        {photo.effects.frame === 'polaroid' && (
          <div className="mt-4 text-center">
            <h3 className="font-serif text-2xl italic text-[#1C1917]">{photo.title}</h3>
            {photo.wish && (
              <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-[#57534E]">
                {photo.wish}
              </p>
            )}
          </div>
        )}
      </div>

      {photo.effects.frame !== 'polaroid' && (
        <div className="mt-5 max-w-xl text-center">
          <h3 className="font-serif text-2xl font-normal text-white sm:text-3xl">
            {photo.title}
          </h3>
          {photo.wish && (
            <p className="mt-2 text-sm leading-relaxed text-[#D6D3D1] sm:text-base">
              “{photo.wish}”
            </p>
          )}
        </div>
      )}
    </div>
  );
}
