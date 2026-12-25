import type {
  FilterPresetId,
  FrameStyle,
  PhotoAdjustments,
  PhotoEffects,
  PhotoOverlayId,
} from '../types';

export interface FilterPreset {
  id: FilterPresetId;
  name: string;
  shortDesc: string;
  adjustments: PhotoAdjustments;
  defaultGrain?: boolean;
  tintOverlay?: string;
}

export interface PhotoOverlayOption {
  id: PhotoOverlayId;
  name: string;
  shortDesc: string;
}

export const PHOTO_OVERLAYS: PhotoOverlayOption[] = [
  { id: 'none', name: 'Không', shortDesc: 'Ảnh sạch nguyên bản' },
  { id: 'sparkles', name: 'Lấp lánh', shortDesc: 'Ánh sao nhỏ nhấp nháy' },
  { id: 'prism', name: 'Lăng kính', shortDesc: 'Cầu vồng ánh nắng nhẹ' },
  { id: 'sunbeams', name: 'Nắng xiên', shortDesc: 'Tia nắng ấm qua khung cửa' },
  { id: 'heartGlow', name: 'Vầng hồng', shortDesc: 'Hào quang hồng dịu bốn góc' },
  { id: 'rain', name: 'Mưa kính', shortDesc: 'Vệt mưa thơ mộng rơi nhẹ' },
  { id: 'snow', name: 'Tuyết rơi', shortDesc: 'Bụi tuyết trắng bay khẽ' },
];

export const DEFAULT_ADJUSTMENTS: PhotoAdjustments = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  sepia: 0,
  blur: 0,
  vignette: 0,
  lightLeak: 0,
  hueRotate: 0,
};

export const DEFAULT_EFFECTS: PhotoEffects = {
  grain: false,
  kenBurns: true,
  frame: 'editorial',
  overlay: 'none',
};

export const FILTER_PRESETS: FilterPreset[] = [
  {
    id: 'original',
    name: 'Ảnh gốc',
    shortDesc: 'Tự nhiên nguyên bản',
    adjustments: { ...DEFAULT_ADJUSTMENTS },
    defaultGrain: false,
  },
  {
    id: 'dreamy',
    name: 'Mơ màng',
    shortDesc: 'Ánh sáng dịu êm thơ mộng',
    adjustments: {
      brightness: 109,
      contrast: 92,
      saturate: 94,
      sepia: 10,
      blur: 0.4,
      vignette: 12,
      lightLeak: 45,
      hueRotate: 3,
    },
    defaultGrain: false,
    tintOverlay: 'rgba(255, 224, 214, 0.14)',
  },
  {
    id: 'sakura',
    name: 'Hoa anh đào',
    shortDesc: 'Sắc hồng phấn trong trẻo',
    adjustments: {
      brightness: 108,
      contrast: 96,
      saturate: 112,
      sepia: 6,
      blur: 0.2,
      vignette: 10,
      lightLeak: 38,
      hueRotate: -12,
    },
    defaultGrain: false,
    tintOverlay: 'rgba(244, 114, 182, 0.12)',
  },
  {
    id: 'kodak',
    name: 'Kodak Portra',
    shortDesc: 'Màu da ấm, bóng dịu kiểu phim',
    adjustments: {
      brightness: 104,
      contrast: 105,
      saturate: 108,
      sepia: 16,
      blur: 0,
      vignette: 22,
      lightLeak: 22,
      hueRotate: -3,
    },
    defaultGrain: true,
    tintOverlay: 'rgba(217, 169, 120, 0.08)',
  },
  {
    id: 'vintage',
    name: 'Phim cũ',
    shortDesc: 'Ấm áp hoài niệm 35mm',
    adjustments: {
      brightness: 102,
      contrast: 108,
      saturate: 84,
      sepia: 28,
      blur: 0,
      vignette: 32,
      lightLeak: 28,
      hueRotate: -4,
    },
    defaultGrain: true,
    tintOverlay: 'rgba(180, 130, 80, 0.08)',
  },
  {
    id: 'golden',
    name: 'Hoàng hôn',
    shortDesc: 'Nắng chiều rực ấm',
    adjustments: {
      brightness: 105,
      contrast: 110,
      saturate: 118,
      sepia: 20,
      blur: 0,
      vignette: 20,
      lightLeak: 55,
      hueRotate: -6,
    },
    defaultGrain: false,
    tintOverlay: 'rgba(245, 158, 11, 0.1)',
  },
  {
    id: 'blush',
    name: 'Hồng phấn',
    shortDesc: 'Sắc hồng lãng mạn nhẹ',
    adjustments: {
      brightness: 106,
      contrast: 98,
      saturate: 104,
      sepia: 8,
      blur: 0,
      vignette: 16,
      lightLeak: 32,
      hueRotate: -10,
    },
    defaultGrain: false,
    tintOverlay: 'rgba(190, 18, 60, 0.09)',
  },
  {
    id: 'pastel',
    name: 'Ngọt ngào',
    shortDesc: 'Sáng nhẹ mờ ảo kiểu Nhật',
    adjustments: {
      brightness: 112,
      contrast: 88,
      saturate: 86,
      sepia: 5,
      blur: 0.3,
      vignette: 6,
      lightLeak: 24,
      hueRotate: 4,
    },
    defaultGrain: false,
    tintOverlay: 'rgba(255, 241, 242, 0.16)',
  },
  {
    id: 'midnight',
    name: 'Đêm trăng',
    shortDesc: 'Xanh thẫm điện ảnh lắng đọng',
    adjustments: {
      brightness: 95,
      contrast: 116,
      saturate: 88,
      sepia: 6,
      blur: 0,
      vignette: 42,
      lightLeak: 14,
      hueRotate: 14,
    },
    defaultGrain: true,
    tintOverlay: 'rgba(30, 58, 138, 0.14)',
  },
  {
    id: 'sepia',
    name: 'Ký ức xưa',
    shortDesc: 'Nâu trầm cổ điển như bưu thiếp',
    adjustments: {
      brightness: 101,
      contrast: 106,
      saturate: 65,
      sepia: 62,
      blur: 0,
      vignette: 38,
      lightLeak: 18,
      hueRotate: -2,
    },
    defaultGrain: true,
    tintOverlay: 'rgba(120, 72, 36, 0.1)',
  },
  {
    id: 'cool',
    name: 'Sương sớm',
    shortDesc: 'Xanh dịu trong trẻo',
    adjustments: {
      brightness: 104,
      contrast: 105,
      saturate: 88,
      sepia: 4,
      blur: 0,
      vignette: 18,
      lightLeak: 0,
      hueRotate: 12,
    },
    defaultGrain: false,
    tintOverlay: 'rgba(148, 183, 214, 0.12)',
  },
  {
    id: 'bw',
    name: 'Đen trắng',
    shortDesc: 'Tương phản cổ điển',
    adjustments: {
      brightness: 103,
      contrast: 122,
      saturate: 0,
      sepia: 0,
      blur: 0,
      vignette: 36,
      lightLeak: 0,
      hueRotate: 0,
    },
    defaultGrain: true,
  },
];

export function getPresetById(id: FilterPresetId): FilterPreset {
  return FILTER_PRESETS.find((preset) => preset.id === id) ?? FILTER_PRESETS[0];
}

export function getOverlayById(id?: PhotoOverlayId): PhotoOverlayOption {
  return PHOTO_OVERLAYS.find((o) => o.id === id) ?? PHOTO_OVERLAYS[0];
}

export function buildCssFilter(adj: PhotoAdjustments): string {
  const parts: string[] = [
    `brightness(${adj.brightness}%)`,
    `contrast(${adj.contrast}%)`,
    `saturate(${adj.saturate}%)`,
  ];
  if (adj.sepia > 0) parts.push(`sepia(${adj.sepia}%)`);
  if (adj.hueRotate !== 0) parts.push(`hue-rotate(${adj.hueRotate}deg)`);
  if (adj.blur > 0) parts.push(`blur(${adj.blur}px)`);
  return parts.join(' ');
}

export function buildVignetteStyle(vignette: number): string | undefined {
  if (vignette <= 0) return undefined;
  const strength = Math.min(0.85, (vignette / 100) * 0.85);
  return `radial-gradient(ellipse at center, transparent 42%, rgba(18, 12, 10, ${strength.toFixed(2)}) 100%)`;
}

export function formatVietnameseDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const [y, m, d] = parts;
  return `${String(d).padStart(2, '0')} tháng ${m}, ${y}`;
}

export function getDaysBetween(dateStr: string): number {
  const parsed = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(parsed.getTime())) return 0;
  const now = new Date();
  const diff = now.getTime() - parsed.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

/**
 * Compress and resize uploaded images so they render fast and store reliably in IndexedDB.
 */
export async function compressImageFile(file: File, maxDimension = 1600): Promise<{
  dataUrl: string;
  aspect: 'landscape' | 'portrait';
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Định dạng ảnh không hợp lệ.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Không thể tải ảnh đã chọn.'));
      img.onload = () => {
        let { width, height } = img;
        const aspect: 'landscape' | 'portrait' = height > width * 1.05 ? 'portrait' : 'landscape';

        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: result, aspect });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.86);
        resolve({ dataUrl: compressed, aspect });
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Render photo with all effects (and optional Polaroid frame + wish caption) to PNG for download.
 */
export async function exportPhotoWithEffects(options: {
  src: string;
  title: string;
  wish: string;
  date: string;
  adjustments: PhotoAdjustments;
  frame: FrameStyle;
  grain: boolean;
  tintOverlay?: string;
  overlay?: PhotoOverlayId;
}): Promise<void> {
  const { src, title, wish, date, adjustments, frame, tintOverlay, overlay } = options;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Không thể xuất ảnh.'));
    img.src = src;
  });

  const maxW = 1400;
  const scale = Math.min(1, maxW / img.naturalWidth);
  const drawW = Math.round(img.naturalWidth * scale);
  const drawH = Math.round(img.naturalHeight * scale);

  const isPolaroid = frame === 'polaroid';
  const isFilm = frame === 'filmstrip';

  const padSide = isPolaroid ? Math.round(drawW * 0.055) : isFilm ? Math.round(drawW * 0.04) : 0;
  const padTop = isPolaroid ? Math.round(drawW * 0.055) : isFilm ? Math.round(drawW * 0.08) : 0;
  const padBottom = isPolaroid
    ? Math.max(150, Math.round(drawW * 0.16))
    : isFilm
    ? Math.round(drawW * 0.08)
    : 0;

  const canvas = document.createElement('canvas');
  canvas.width = drawW + padSide * 2;
  canvas.height = drawH + padTop + padBottom;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (isPolaroid) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (isFilm) {
    ctx.fillStyle = '#171412';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FAF9F7';
    const holeW = Math.max(14, Math.round(drawW * 0.024));
    const holeH = Math.max(18, Math.round(padTop * 0.42));
    const step = holeW * 2.1;
    for (let x = padSide; x < canvas.width - padSide; x += step) {
      ctx.globalAlpha = 0.82;
      ctx.fillRect(x, Math.round((padTop - holeH) / 2), holeW, holeH);
      ctx.fillRect(x, canvas.height - padBottom + Math.round((padBottom - holeH) / 2), holeW, holeH);
    }
    ctx.globalAlpha = 1;
  }

  ctx.save();
  ctx.filter = buildCssFilter(adjustments);
  ctx.drawImage(img, padSide, padTop, drawW, drawH);
  ctx.restore();

  if (tintOverlay) {
    ctx.save();
    ctx.fillStyle = tintOverlay;
    ctx.fillRect(padSide, padTop, drawW, drawH);
    ctx.restore();
  }

  if (adjustments.lightLeak > 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const alpha = adjustments.lightLeak / 100;
    const grad1 = ctx.createRadialGradient(
      padSide + drawW * 0.08,
      padTop + drawH * 0.15,
      10,
      padSide + drawW * 0.08,
      padTop + drawH * 0.15,
      drawW * 0.65
    );
    grad1.addColorStop(0, `rgba(251, 146, 60, ${(0.42 * alpha).toFixed(2)})`);
    grad1.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = grad1;
    ctx.fillRect(padSide, padTop, drawW, drawH);
    ctx.restore();
  }

  // Atmospheric overlay approximation for exported PNG
  if (overlay === 'prism') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const pGrad = ctx.createLinearGradient(padSide, padTop, padSide + drawW, padTop + drawH);
    pGrad.addColorStop(0, 'rgba(255, 118, 165, 0.25)');
    pGrad.addColorStop(0.3, 'rgba(255, 210, 125, 0.22)');
    pGrad.addColorStop(0.6, 'rgba(147, 197, 253, 0.2)');
    pGrad.addColorStop(1, 'rgba(232, 168, 255, 0.14)');
    ctx.fillStyle = pGrad;
    ctx.fillRect(padSide, padTop, drawW, drawH);
    ctx.restore();
  } else if (overlay === 'heartGlow') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g1 = ctx.createRadialGradient(padSide + drawW * 0.15, padTop + drawH * 0.18, 10, padSide + drawW * 0.15, padTop + drawH * 0.18, drawW * 0.38);
    g1.addColorStop(0, 'rgba(251, 113, 133, 0.32)');
    g1.addColorStop(1, 'rgba(251, 113, 133, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(padSide, padTop, drawW, drawH);
    ctx.restore();
  } else if (overlay === 'sunbeams') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const sGrad = ctx.createLinearGradient(padSide, padTop, padSide + drawW * 0.85, padTop + drawH);
    sGrad.addColorStop(0, 'rgba(254, 240, 138, 0.32)');
    sGrad.addColorStop(0.45, 'rgba(253, 186, 116, 0.14)');
    sGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
    ctx.fillStyle = sGrad;
    ctx.fillRect(padSide, padTop, drawW, drawH);
    ctx.restore();
  }

  if (adjustments.vignette > 0) {
    ctx.save();
    const strength = Math.min(0.85, (adjustments.vignette / 100) * 0.85);
    const vGrad = ctx.createRadialGradient(
      padSide + drawW / 2,
      padTop + drawH / 2,
      Math.min(drawW, drawH) * 0.25,
      padSide + drawW / 2,
      padTop + drawH / 2,
      Math.max(drawW, drawH) * 0.72
    );
    vGrad.addColorStop(0, 'rgba(18, 12, 10, 0)');
    vGrad.addColorStop(1, `rgba(18, 12, 10, ${strength.toFixed(2)})`);
    ctx.fillStyle = vGrad;
    ctx.fillRect(padSide, padTop, drawW, drawH);
    ctx.restore();
  }

  if (isPolaroid) {
    ctx.fillStyle = '#1C1917';
    ctx.textAlign = 'center';
    const titleSize = Math.max(24, Math.round(drawW * 0.032));
    ctx.font = `italic 600 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(title, canvas.width / 2, padTop + drawH + titleSize * 1.9);

    if (wish) {
      ctx.fillStyle = '#57534E';
      const wishSize = Math.max(15, Math.round(drawW * 0.017));
      ctx.font = `400 ${wishSize}px "Plus Jakarta Sans", sans-serif`;
      const trimmed = wish.length > 74 ? `${wish.slice(0, 72)}…` : wish;
      ctx.fillText(trimmed, canvas.width / 2, padTop + drawH + titleSize * 3.1);
    }

    ctx.fillStyle = '#78716C';
    ctx.font = `400 ${Math.max(12, Math.round(drawW * 0.013))}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(formatVietnameseDate(date), canvas.width / 2, canvas.height - 22);
  }

  const link = document.createElement('a');
  const safeName = title
    .toLowerCase()
    .replace(/[^a-z0-9\u00C0-\u024F\u1E00-\u1EFF]+/g, '-')
    .replace(/^-|-$/g, '');
  link.download = `${safeName || 'ky-niem-sinh-nhat'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
