export type FilterPresetId =
  | 'original'
  | 'vintage'
  | 'bw'
  | 'dreamy'
  | 'golden'
  | 'blush'
  | 'cool'
  | 'kodak'
  | 'sakura'
  | 'midnight'
  | 'sepia'
  | 'pastel';

export type PhotoOverlayId =
  | 'none'
  | 'sparkles'
  | 'prism'
  | 'sunbeams'
  | 'heartGlow'
  | 'rain'
  | 'snow';

export type FrameStyle = 'editorial' | 'polaroid' | 'filmstrip';

export type AmbientParticleMode = 'petals' | 'bokeh' | 'off';

export interface PhotoAdjustments {
  brightness: number; // 70 - 135 (default 100)
  contrast: number; // 70 - 145 (default 100)
  saturate: number; // 0 - 165 (default 100)
  sepia: number; // 0 - 80 (default 0)
  blur: number; // 0 - 3 (px, default 0)
  vignette: number; // 0 - 85 (%, default 0)
  lightLeak: number; // 0 - 100 (%, default 0)
  hueRotate: number; // -25 - 25 (deg, default 0)
}

export interface PhotoEffects {
  grain: boolean;
  kenBurns: boolean;
  frame: FrameStyle;
  overlay?: PhotoOverlayId;
}

export interface PhotoMemory {
  id: string;
  src: string;
  title: string;
  wish: string;
  date: string; // YYYY-MM-DD
  filter: FilterPresetId;
  adjustments: PhotoAdjustments;
  effects: PhotoEffects;
  favorite: boolean;
  aspect?: 'landscape' | 'portrait';
  createdAt: number;
}

export interface BirthdayWish {
  id: string;
  author: string;
  label: string;
  message: string;
  date: string;
  pinned: boolean;
  createdAt: number;
}

export interface SiteProfile {
  brandTitle: string;
  recipientName: string;
  senderName: string;
  birthdayDate: string; // e.g. 2026-12-20
  anniversaryDate: string; // e.g. 2024-03-14
  heroTitle: string;
  heroLead: string;
  letterTitle: string;
  letterBody: string;
  letterClosing: string;
  heroImage: string;
}
