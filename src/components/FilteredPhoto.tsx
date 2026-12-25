import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { PhotoAdjustments, PhotoOverlayId } from '../types';
import { buildCssFilter, buildVignetteStyle } from '../lib/photoEffects';

interface FilteredPhotoProps {
  src: string;
  alt: string;
  adjustments: PhotoAdjustments;
  tintOverlay?: string;
  overlay?: PhotoOverlayId;
  grain?: boolean;
  kenBurns?: boolean;
  kenBurnsAlt?: boolean;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

const SPARKLE_POINTS = [
  { top: '16%', left: '18%', size: 15, dur: '2.6s', delay: '0s' },
  { top: '26%', left: '78%', size: 12, dur: '3.1s', delay: '0.6s' },
  { top: '46%', left: '14%', size: 10, dur: '2.9s', delay: '1.1s' },
  { top: '62%', left: '84%', size: 16, dur: '2.5s', delay: '0.3s' },
  { top: '76%', left: '28%', size: 11, dur: '3.3s', delay: '0.9s' },
  { top: '20%', left: '52%', size: 9, dur: '2.8s', delay: '1.4s' },
  { top: '68%', left: '62%', size: 13, dur: '3.0s', delay: '0.5s' },
];

export function FilteredPhoto({
  src,
  alt,
  adjustments,
  tintOverlay,
  overlay = 'none',
  grain = false,
  kenBurns = false,
  kenBurnsAlt = false,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: FilteredPhotoProps) {
  const [failed, setFailed] = useState(false);

  const filterCss = buildCssFilter(adjustments);
  const vignetteCss = buildVignetteStyle(adjustments.vignette);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3F1ED] via-[#EAE5DD] to-[#F5E6E8] p-6 text-center text-[#78716C] ${className}`}
      >
        <ImageOff className="mb-2 h-6 w-6 opacity-60" aria-hidden="true" />
        <p className="font-serif text-base italic text-[#57534E]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECE8E1] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ filter: filterCss }}
        className={`h-full w-full object-cover transition-[filter,transform] duration-500 ease-out ${
          kenBurns ? (kenBurnsAlt ? 'animate-ken-burns-alt' : 'animate-ken-burns') : ''
        } ${imgClassName}`}
      />

      {tintOverlay && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-colors duration-500"
          style={{ backgroundColor: tintOverlay }}
        />
      )}

      {adjustments.lightLeak > 0 && (
        <div
          aria-hidden="true"
          className="light-leak-overlay pointer-events-none absolute inset-0"
          style={{ opacity: adjustments.lightLeak / 100 }}
        />
      )}

      {/* Atmospheric Effects */}
      {overlay === 'prism' && (
        <div
          aria-hidden="true"
          className="photo-prism-overlay pointer-events-none absolute inset-0"
        />
      )}

      {overlay === 'sunbeams' && (
        <div
          aria-hidden="true"
          className="photo-sunbeams-overlay pointer-events-none absolute inset-0"
        />
      )}

      {overlay === 'heartGlow' && (
        <div
          aria-hidden="true"
          className="photo-heartglow-overlay pointer-events-none absolute inset-0"
        />
      )}

      {overlay === 'rain' && (
        <div
          aria-hidden="true"
          className="photo-rain-overlay pointer-events-none absolute -inset-6"
        />
      )}

      {overlay === 'snow' && (
        <div
          aria-hidden="true"
          className="photo-snow-overlay pointer-events-none absolute inset-0"
        />
      )}

      {overlay === 'sparkles' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {SPARKLE_POINTS.map((sp, i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              fill="none"
              style={
                {
                  top: sp.top,
                  left: sp.left,
                  width: sp.size,
                  height: sp.size,
                  '--dur': sp.dur,
                  '--delay': sp.delay,
                } as React.CSSProperties
              }
              className="animate-sparkle-twinkle absolute drop-shadow-[0_0_6px_rgba(255,248,220,0.9)]"
            >
              <path
                d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"
                fill="#FFFBEB"
              />
            </svg>
          ))}
        </div>
      )}

      {vignetteCss && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: vignetteCss }}
        />
      )}

      {grain && (
        <div
          aria-hidden="true"
          className="film-grain-overlay pointer-events-none absolute inset-0"
        />
      )}
    </div>
  );
}
