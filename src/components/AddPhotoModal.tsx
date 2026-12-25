import { useRef, useState } from 'react';
import { ImagePlus, Upload, X } from 'lucide-react';
import type {
  FilterPresetId,
  FrameStyle,
  PhotoMemory,
  PhotoOverlayId,
} from '../types';
import {
  compressImageFile,
  FILTER_PRESETS,
  getPresetById,
  PHOTO_OVERLAYS,
} from '../lib/photoEffects';
import { FilteredPhoto } from './FilteredPhoto';

interface AddPhotoModalProps {
  onClose: () => void;
  onSave: (photo: PhotoMemory) => void;
}

export function AddPhotoModal({ onClose, onSave }: AddPhotoModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imageSrc, setImageSrc] = useState<string>('');
  const [aspect, setAspect] = useState<'landscape' | 'portrait'>('landscape');
  const [title, setTitle] = useState('');
  const [wish, setWish] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [filter, setFilter] = useState<FilterPresetId>('vintage');
  const [frame, setFrame] = useState<FrameStyle>('editorial');
  const [overlay, setOverlay] = useState<PhotoOverlayId>('sparkles');
  const [grain, setGrain] = useState(true);
  const [kenBurns, setKenBurns] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const activePreset = getPresetById(filter);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Vui lòng chọn đúng tệp hình ảnh (JPG, PNG, WebP...).');
      return;
    }
    setError('');
    setProcessing(true);
    try {
      const compressed = await compressImageFile(file);
      setImageSrc(compressed.dataUrl);
      setAspect(compressed.aspect);
      if (!title.trim()) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
        if (cleanName) setTitle(cleanName);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xử lý ảnh.');
    } finally {
      setProcessing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageSrc) {
      setError('Vui lòng chọn một tấm ảnh từ thiết bị của bạn.');
      return;
    }
    const newPhoto: PhotoMemory = {
      id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      src: imageSrc,
      title: title.trim() || 'Kỷ niệm đẹp cùng nhau',
      wish: wish.trim(),
      date,
      filter,
      adjustments: { ...activePreset.adjustments },
      effects: { grain, kenBurns, frame, overlay },
      favorite: false,
      aspect,
      createdAt: Date.now(),
    };
    onSave(newPhoto);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-photo-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#FAF9F7] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7E4DE] bg-white px-6 py-4">
          <div>
            <h2 id="add-photo-title" className="font-serif text-2xl font-normal text-[#1C1917]">
              Thêm ảnh & ghi lời chúc
            </h2>
            <p className="text-xs text-[#78716C]">
              Ảnh được lưu trực tiếp trên trình duyệt của bạn, an toàn và riêng tư.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-[#F3F1ED] hover:text-[#1C1917]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit}
          className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12"
        >
          {/* Left: Dropzone / Live Preview */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => void handleFile(e.target.files?.[0])}
            />

            {!imageSrc ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  void handleFile(e.dataTransfer.files?.[0]);
                }}
                className={`flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
                  dragging
                    ? 'border-[#9F1239] bg-[#FFF1F2]'
                    : 'border-[#D6D3CD] bg-white hover:border-[#9F1239]/60'
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F1ED] text-[#9F1239]">
                  <ImagePlus className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 font-serif text-xl text-[#1C1917]">
                  {processing ? 'Đang xử lý ảnh...' : 'Chọn ảnh hoặc kéo thả vào đây'}
                </p>
                <p className="mt-1 text-xs text-[#78716C]">
                  Hỗ trợ JPG, PNG, WebP — tự động tối ưu độ nét
                </p>
              </button>
            ) : (
              <div className="space-y-3">
                <div
                  className={
                    frame === 'polaroid'
                      ? 'rounded-sm bg-white p-4 pb-6 shadow-md'
                      : frame === 'filmstrip'
                      ? 'rounded-md bg-[#1C1917] p-3 shadow-md'
                      : 'overflow-hidden rounded-xl shadow-md'
                  }
                >
                  <FilteredPhoto
                    src={imageSrc}
                    alt={title || 'Ảnh xem trước'}
                    adjustments={activePreset.adjustments}
                    tintOverlay={activePreset.tintOverlay}
                    overlay={overlay}
                    grain={grain}
                    kenBurns={kenBurns}
                    className="aspect-[4/3] w-full rounded-[inherit]"
                  />
                  {frame === 'polaroid' && (
                    <p className="mt-3 text-center font-serif text-lg italic text-[#1C1917]">
                      {title || 'Kỷ niệm đẹp cùng nhau'}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#9F1239]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Chọn ảnh khác</span>
                  </button>
                  <span className="text-xs text-[#78716C]">
                    Đang xem hiệu ứng: {activePreset.name}
                  </span>
                </div>
              </div>
            )}

            {/* Quick filter preset row */}
            <div>
              <p className="text-xs font-medium text-[#57534E]">Bộ lọc màu ảnh</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {FILTER_PRESETS.map((preset) => {
                  const active = filter === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setFilter(preset.id);
                        setGrain(Boolean(preset.defaultGrain));
                      }}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#1C1917] text-white'
                          : 'border border-[#E7E4DE] bg-white text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {preset.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Overlay Atmosphere Picker */}
            <div>
              <p className="text-xs font-medium text-[#57534E]">Hiệu ứng phủ lên ảnh</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PHOTO_OVERLAYS.map((opt) => {
                  const active = overlay === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setOverlay(opt.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#9F1239] text-white'
                          : 'border border-[#E7E4DE] bg-white text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Metadata & Wish Inputs */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="photo-title"
                  className="block text-xs font-medium text-[#57534E]"
                >
                  Tiêu đề kỷ niệm
                </label>
                <input
                  id="photo-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Chuyến đi Đà Lạt mùa thu"
                  className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#9F1239]"
                />
              </div>

              <div>
                <label
                  htmlFor="photo-date"
                  className="block text-xs font-medium text-[#57534E]"
                >
                  Ngày kỷ niệm
                </label>
                <input
                  id="photo-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#9F1239]"
                />
              </div>

              <div>
                <label
                  htmlFor="photo-wish"
                  className="block text-xs font-medium text-[#57534E]"
                >
                  Lời chúc / câu chuyện của tấm ảnh
                </label>
                <textarea
                  id="photo-wish"
                  rows={4}
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  placeholder="Ghi vài dòng yêu thương cho khoảnh khắc này..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1C1917] outline-none focus:border-[#9F1239]"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-[#57534E]">Kiểu khung ảnh</p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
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
                      className={`min-h-[38px] rounded-md border text-xs font-medium transition-colors ${
                        frame === opt.id
                          ? 'border-[#1C1917] bg-[#1C1917] text-white'
                          : 'border-[#E7E4DE] bg-white text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-[#44403C]">
                  <input
                    type="checkbox"
                    checked={grain}
                    onChange={(e) => setGrain(e.target.checked)}
                    className="h-4 w-4 accent-[#9F1239]"
                  />
                  <span>Hạt phim 35mm</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-xs text-[#44403C]">
                  <input
                    type="checkbox"
                    checked={kenBurns}
                    onChange={(e) => setKenBurns(e.target.checked)}
                    className="h-4 w-4 accent-[#9F1239]"
                  />
                  <span>Chuyển động Ken Burns</span>
                </label>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#9F1239]">
                  {error}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#E7E4DE] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-lg border border-[#E7E4DE] bg-white px-4 py-2 text-sm font-medium text-[#57534E] hover:bg-[#F3F1ED]"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={processing}
                className="min-h-[42px] rounded-lg bg-[#9F1239] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#881337] disabled:opacity-50"
              >
                Lưu vào album
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
