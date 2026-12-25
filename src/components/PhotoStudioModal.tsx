import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import type {
  FilterPresetId,
  FrameStyle,
  PhotoAdjustments,
  PhotoMemory,
  PhotoOverlayId,
} from '../types';
import {
  DEFAULT_ADJUSTMENTS,
  exportPhotoWithEffects,
  FILTER_PRESETS,
  formatVietnameseDate,
  getPresetById,
  PHOTO_OVERLAYS,
} from '../lib/photoEffects';
import { FilteredPhoto } from './FilteredPhoto';

interface PhotoStudioModalProps {
  photo: PhotoMemory;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSave: (updated: PhotoMemory) => void;
  onApplyToAll: (
    filter: FilterPresetId,
    adjustments: PhotoAdjustments,
    grain: boolean,
    frame: FrameStyle,
    overlay: PhotoOverlayId
  ) => void;
  onDelete: (id: string) => void;
}

interface SliderConfig {
  key: keyof PhotoAdjustments;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
}

const SLIDERS: SliderConfig[] = [
  { key: 'brightness', label: 'Độ sáng', min: 70, max: 135, step: 1, unit: '%' },
  { key: 'contrast', label: 'Tương phản', min: 70, max: 145, step: 1, unit: '%' },
  { key: 'saturate', label: 'Độ bão hòa màu', min: 0, max: 165, step: 1, unit: '%' },
  { key: 'sepia', label: 'Tông ấm phim cũ', min: 0, max: 80, step: 1, unit: '%' },
  { key: 'vignette', label: 'Viền tối nghệ thuật', min: 0, max: 85, step: 1, unit: '%' },
  { key: 'lightLeak', label: 'Ánh sáng rò rỉ', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'blur', label: 'Làm mờ mơ màng', min: 0, max: 2.5, step: 0.1, unit: 'px' },
];

export function PhotoStudioModal({
  photo,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext,
  onSave,
  onApplyToAll,
  onDelete,
}: PhotoStudioModalProps) {
  const [title, setTitle] = useState(photo.title);
  const [wish, setWish] = useState(photo.wish);
  const [date, setDate] = useState(photo.date);
  const [filter, setFilter] = useState<FilterPresetId>(photo.filter);
  const [adjustments, setAdjustments] = useState<PhotoAdjustments>(photo.adjustments);
  const [grain, setGrain] = useState(photo.effects.grain);
  const [kenBurns, setKenBurns] = useState(photo.effects.kenBurns);
  const [frame, setFrame] = useState<FrameStyle>(photo.effects.frame);
  const [overlay, setOverlay] = useState<PhotoOverlayId>(photo.effects.overlay ?? 'none');
  const [favorite, setFavorite] = useState(photo.favorite);
  const [activePanel, setActivePanel] = useState<'effects' | 'wish'>('effects');
  const [notice, setNotice] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Sync draft when navigating to prev/next photo
  useEffect(() => {
    setTitle(photo.title);
    setWish(photo.wish);
    setDate(photo.date);
    setFilter(photo.filter);
    setAdjustments(photo.adjustments);
    setGrain(photo.effects.grain);
    setKenBurns(photo.effects.kenBurns);
    setFrame(photo.effects.frame);
    setOverlay(photo.effects.overlay ?? 'none');
    setFavorite(photo.favorite);
    setConfirmDelete(false);
    setNotice('');
  }, [photo]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
      if (e.key === 'Escape') onClose();
      if (!isTyping && totalCount > 1) {
        if (e.key === 'ArrowLeft') onPrev();
        if (e.key === 'ArrowRight') onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onPrev, onNext, totalCount]);

  const activePreset = getPresetById(filter);

  const showTempNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 2600);
  };

  const handleSave = () => {
    onSave({
      ...photo,
      title: title.trim() || photo.title,
      wish: wish.trim(),
      date,
      filter,
      adjustments,
      effects: { grain, kenBurns, frame, overlay },
      favorite,
    });
    showTempNotice('Đã lưu hiệu ứng & lời chúc');
  };

  const handleDownload = async () => {
    try {
      await exportPhotoWithEffects({
        src: photo.src,
        title: title.trim() || photo.title,
        wish: wish.trim(),
        date,
        adjustments,
        frame,
        grain,
        tintOverlay: activePreset.tintOverlay,
        overlay,
      });
      showTempNotice('Đã tải ảnh PNG về máy');
    } catch {
      showTempNotice('Không thể xuất ảnh này');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0C0A09]/96 text-[#FAF9F7] lg:flex-row"
      role="dialog"
      aria-modal="true"
      aria-label={`Chỉnh hiệu ứng cho ảnh ${title}`}
    >
      {/* Left: Darkroom Stage */}
      <div className="relative flex min-h-[42vh] flex-1 flex-col items-center justify-center p-5 lg:p-10">
        {/* Top bar over stage */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4">
          <p className="text-xs text-[#A8A29E] tabular-nums">
            <span>
              {currentIndex + 1} / {totalCount}
            </span>
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            <span>{formatVietnameseDate(date)}</span>
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFavorite((v) => !v)}
              aria-label={favorite ? 'Bỏ yêu thích' : 'Yêu thích'}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                favorite
                  ? 'bg-[#9F1239] text-white'
                  : 'bg-white/10 text-[#FAF9F7] hover:bg-white/20'
              }`}
            >
              <Heart className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình xem ảnh"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FAF9F7] transition-colors hover:bg-white/20 lg:hidden"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        {totalCount > 1 && (
          <>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Ảnh trước"
              className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75 lg:left-5"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Ảnh tiếp theo"
              className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75 lg:right-5"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Framed Preview */}
        <div
          className={`w-full max-w-2xl transition-all duration-300 ${
            frame === 'polaroid'
              ? 'rounded-sm bg-white p-4 pb-6 text-[#1C1917] shadow-2xl'
              : frame === 'filmstrip'
              ? 'rounded-md bg-[#1C1917] p-3 ring-1 ring-white/15 shadow-2xl'
              : 'overflow-hidden rounded-xl shadow-2xl'
          }`}
        >
          {frame === 'filmstrip' && (
            <div aria-hidden="true" className="mb-2 flex justify-between px-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className="h-2 w-3 rounded-[2px] bg-[#FAF9F7]/65" />
              ))}
            </div>
          )}

          <FilteredPhoto
            src={photo.src}
            alt={title}
            adjustments={adjustments}
            tintOverlay={activePreset.tintOverlay}
            overlay={overlay}
            grain={grain}
            kenBurns={kenBurns}
            className="aspect-[4/3] max-h-[58vh] w-full rounded-[inherit]"
          />

          {frame === 'filmstrip' && (
            <div aria-hidden="true" className="mt-2 flex justify-between px-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className="h-2 w-3 rounded-[2px] bg-[#FAF9F7]/65" />
              ))}
            </div>
          )}

          {frame === 'polaroid' && (
            <div className="mt-4 text-center">
              <p className="font-serif text-xl italic text-[#1C1917]">{title}</p>
              {wish && (
                <p className="mx-auto mt-1 max-w-md text-xs text-[#57534E]">{wish}</p>
              )}
            </div>
          )}
        </div>

        {/* Subtitle below non-polaroid stage */}
        {frame !== 'polaroid' && wish && (
          <p className="mt-5 max-w-xl text-center font-serif text-lg italic text-[#E7E5E4]">
            “{wish}”
          </p>
        )}
      </div>

      {/* Right: Studio Inspector Sidebar */}
      <aside className="flex w-full shrink-0 flex-col border-t border-white/10 bg-[#171412] lg:h-full lg:w-[360px] lg:border-t-0 lg:border-l">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-1 rounded-lg bg-white/8 p-1">
            <button
              type="button"
              onClick={() => setActivePanel('effects')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activePanel === 'effects'
                  ? 'bg-[#FAF9F7] text-[#1C1917]'
                  : 'text-[#A8A29E] hover:text-white'
              }`}
            >
              Hiệu ứng ảnh
            </button>
            <button
              type="button"
              onClick={() => setActivePanel('wish')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activePanel === 'wish'
                  ? 'bg-[#FAF9F7] text-[#1C1917]'
                  : 'text-[#A8A29E] hover:text-white'
              }`}
            >
              Lời chúc & tên
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#A8A29E] transition-colors hover:bg-white/10 hover:text-white lg:flex"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Inspector Scroll Area */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {activePanel === 'effects' ? (
            <>
              {/* Presets */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#D6D3D1]">Bộ lọc màu nhanh</p>
                  <button
                    type="button"
                    onClick={() => {
                      setFilter('original');
                      setAdjustments({ ...DEFAULT_ADJUSTMENTS });
                      setGrain(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#A8A29E] hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Đặt lại</span>
                  </button>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {FILTER_PRESETS.map((preset) => {
                    const active = filter === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setFilter(preset.id);
                          setAdjustments({ ...preset.adjustments });
                          setGrain(Boolean(preset.defaultGrain));
                        }}
                        className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                          active
                            ? 'border-[#FDA4AF] bg-[#9F1239]/35 text-white'
                            : 'border-white/10 bg-white/5 text-[#D6D3D1] hover:bg-white/10'
                        }`}
                      >
                        <p className="text-xs font-medium">{preset.name}</p>
                        <p className="mt-0.5 text-[11px] text-[#A8A29E] truncate">
                          {preset.shortDesc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Manual Sliders */}
              <div className="space-y-4 border-t border-white/10 pt-5">
                <p className="text-xs font-medium text-[#D6D3D1]">Tùy chỉnh chi tiết</p>
                {SLIDERS.map((s) => {
                  const val = adjustments[s.key];
                  return (
                    <div key={s.key}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <label htmlFor={`slider-${s.key}`} className="text-[#A8A29E]">
                          {s.label}
                        </label>
                        <span className="font-mono text-[11px] text-[#FAF9F7] tabular-nums">
                          {s.step < 1 ? val.toFixed(1) : val}
                          {s.unit}
                        </span>
                      </div>
                      <input
                        id={`slider-${s.key}`}
                        type="range"
                        min={s.min}
                        max={s.max}
                        step={s.step}
                        value={val}
                        onChange={(e) =>
                          setAdjustments((prev) => ({
                            ...prev,
                            [s.key]: Number(e.target.value),
                          }))
                        }
                        className="studio-slider"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Overlay Atmosphere Effects */}
              <div className="space-y-2.5 border-t border-white/10 pt-5">
                <p className="text-xs font-medium text-[#D6D3D1]">Hiệu ứng phủ nghệ thuật</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {PHOTO_OVERLAYS.map((opt) => {
                    const active = overlay === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOverlay(opt.id)}
                        className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                          active
                            ? 'border-[#FDA4AF] bg-[#9F1239]/35 text-white'
                            : 'border-white/10 bg-white/5 text-[#D6D3D1] hover:bg-white/10'
                        }`}
                      >
                        <p className="text-xs font-medium">{opt.name}</p>
                        <p className="mt-0.5 truncate text-[11px] text-[#A8A29E]">
                          {opt.shortDesc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Frame & Atmosphere */}
              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="text-xs font-medium text-[#D6D3D1]">Khung ảnh & chuyển động</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'editorial', label: 'Tạp chí' },
                      { id: 'polaroid', label: 'Polaroid' },
                      { id: 'filmstrip', label: 'Khung phim' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFrame(opt.id)}
                      className={`min-h-[36px] rounded-md border text-xs font-medium transition-colors ${
                        frame === opt.id
                          ? 'border-white bg-white text-[#1C1917]'
                          : 'border-white/10 bg-white/5 text-[#D6D3D1] hover:bg-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <label className="flex cursor-pointer items-center justify-between pt-1 text-xs text-[#D6D3D1]">
                  <span>Hạt phim analog 35mm</span>
                  <input
                    type="checkbox"
                    checked={grain}
                    onChange={(e) => setGrain(e.target.checked)}
                    className="h-4 w-4 accent-[#E11D48]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between text-xs text-[#D6D3D1]">
                  <span>Chuyển động Ken Burns chậm</span>
                  <input
                    type="checkbox"
                    checked={kenBurns}
                    onChange={(e) => setKenBurns(e.target.checked)}
                    className="h-4 w-4 accent-[#E11D48]"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    onApplyToAll(filter, adjustments, grain, frame, overlay);
                    showTempNotice('Đã đồng bộ hiệu ứng cho cả album');
                  }}
                  className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#E7E5E4] transition-colors hover:bg-white/12"
                >
                  Áp dụng hiệu ứng này cho cả album
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div>
                <label htmlFor="studio-title" className="block text-xs text-[#A8A29E]">
                  Tiêu đề tấm ảnh
                </label>
                <input
                  id="studio-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/12 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-[#FDA4AF]"
                />
              </div>

              <div>
                <label htmlFor="studio-date" className="block text-xs text-[#A8A29E]">
                  Ngày chụp / kỷ niệm
                </label>
                <input
                  id="studio-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/12 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-[#FDA4AF]"
                />
              </div>

              <div>
                <label htmlFor="studio-wish" className="block text-xs text-[#A8A29E]">
                  Lời chúc gắn với ảnh
                </label>
                <textarea
                  id="studio-wish"
                  rows={6}
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  placeholder="Ghi lời chúc cho bức ảnh này..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-white/12 bg-white/5 px-3 py-2.5 text-sm leading-relaxed text-white outline-none focus:border-[#FDA4AF]"
                />
              </div>

              <div className="border-t border-white/10 pt-5">
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-2 text-xs text-[#FCA5A5] transition-colors hover:text-[#FECACA]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Xóa tấm ảnh này khỏi album</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onDelete(photo.id)}
                      className="rounded-md bg-[#9F1239] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#881337]"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-[#D6D3D1] hover:bg-white/10"
                    >
                      Giữ lại
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="border-t border-white/10 bg-[#12100E] px-5 py-4">
          {notice && (
            <p className="mb-2.5 text-center text-xs text-[#FDA4AF]">{notice}</p>
          )}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleDownload()}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-white/15"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tải PNG</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[42px] flex-1 rounded-lg bg-[#9F1239] px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#881337]"
            >
              Lưu thay đổi
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
