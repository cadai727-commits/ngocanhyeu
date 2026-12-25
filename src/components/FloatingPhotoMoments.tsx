import { useEffect, useState } from 'react';
import type { PhotoMemory, PhotoOverlayId } from '../types';
import { getPresetById } from '../lib/photoEffects';
import { FilteredPhoto } from './FilteredPhoto';

interface FloatingPhotoMomentsProps {
  photos: PhotoMemory[];
  onSelectPhoto: (photo: PhotoMemory) => void;
}

type MotionVariant =
  | 'animate-memory-float'
  | 'animate-memory-zoom'
  | 'animate-memory-drift'
  | 'animate-memory-develop';

interface ActiveMoment {
  uid: number;
  photo: PhotoMemory;
  motion: MotionVariant;
  overlay: PhotoOverlayId;
  frameMode: 'polaroid' | 'filmstrip' | 'clean';
  style: React.CSSProperties;
}

const SLOTS: Array<{
  top: string;
  left?: string;
  right?: string;
  tilt: string;
  driftX: string;
}> = [
  { top: '16%', left: '2.5%', tilt: '-5deg', driftX: '-30px' },
  { top: '20%', right: '2.5%', tilt: '4.5deg', driftX: '30px' },
  { top: '52%', left: '3%', tilt: '3.5deg', driftX: '-26px' },
  { top: '54%', right: '3%', tilt: '-4deg', driftX: '26px' },
  { top: '34%', left: '1.8%', tilt: '-3deg', driftX: '-28px' },
  { top: '36%', right: '1.8%', tilt: '5deg', driftX: '28px' },
];

const MOTIONS: MotionVariant[] = [
  'animate-memory-float',
  'animate-memory-zoom',
  'animate-memory-drift',
  'animate-memory-develop',
];

const FALLBACK_OVERLAYS: PhotoOverlayId[] = [
  'sparkles',
  'prism',
  'heartGlow',
  'sunbeams',
  'snow',
  'rain',
];

export function FloatingPhotoMoments({ photos, onSelectPhoto }: FloatingPhotoMomentsProps) {
  const [moments, setMoments] = useState<ActiveMoment[]>([]);

  useEffect(() => {
    if (photos.length === 0) {
      setMoments([]);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let photoIdx = 0;
    let slotIdx = 0;
    let motionIdx = 0;
    let uid = 1;
    const timeouts: number[] = [];

    const spawnNext = () => {
      const photo = photos[photoIdx % photos.length];
      const slot = SLOTS[slotIdx % SLOTS.length];
      const motion = MOTIONS[motionIdx % MOTIONS.length];
      const overlay: PhotoOverlayId =
        photo.effects.overlay && photo.effects.overlay !== 'none'
          ? photo.effects.overlay
          : FALLBACK_OVERLAYS[photoIdx % FALLBACK_OVERLAYS.length];
      const frameMode: 'polaroid' | 'filmstrip' | 'clean' =
        photo.effects.frame === 'filmstrip'
          ? 'filmstrip'
          : photo.effects.frame === 'editorial' && photoIdx % 3 === 1
          ? 'clean'
          : 'polaroid';
      const currentUid = uid++;
      photoIdx += 1;
      slotIdx += 1;
      motionIdx += 1;

      const style = {
        top: slot.top,
        left: slot.left,
        right: slot.right,
        '--tilt': slot.tilt,
        '--drift-x': slot.driftX,
      } as React.CSSProperties;

      setMoments((prev) => [
        ...prev.slice(-1),
        { uid: currentUid, photo, motion, overlay, frameMode, style },
      ]);

      const removeTimer = window.setTimeout(() => {
        setMoments((prev) => prev.filter((m) => m.uid !== currentUid));
      }, 5900);
      timeouts.push(removeTimer);
    };

    const firstTimer = window.setTimeout(spawnNext, 900);
    timeouts.push(firstTimer);

    const interval = window.setInterval(spawnNext, 3400);

    return () => {
      window.clearInterval(interval);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [photos]);

  if (moments.length === 0) return null;

  return (
    <div
      aria-label="Khoảnh khắc ảnh xuất hiện thoáng qua"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {moments.map((moment) => {
        const preset = getPresetById(moment.photo.filter);
        const isPortrait = moment.photo.aspect === 'portrait';
        const isFilm = moment.frameMode === 'filmstrip';
        const isClean = moment.frameMode === 'clean';

        return (
          <button
            key={moment.uid}
            type="button"
            onClick={() => onSelectPhoto(moment.photo)}
            style={moment.style}
            aria-label={`Xem lớn ảnh: ${moment.photo.title}`}
            className={`${moment.motion} pointer-events-auto absolute block w-[128px] text-left transition-shadow sm:w-[180px] lg:w-[208px] ${
              isFilm
                ? 'rounded-md bg-[#1C1917] p-2 text-[#FAF9F7] shadow-[0_18px_42px_-14px_rgba(28,25,23,0.48)] sm:p-2.5'
                : isClean
                ? 'overflow-hidden rounded-xl bg-white/95 shadow-[0_20px_48px_-14px_rgba(28,25,23,0.34)] ring-1 ring-white/80'
                : 'rounded-sm bg-white p-1.5 pb-3 shadow-[0_18px_42px_-16px_rgba(28,25,23,0.34)] hover:shadow-[0_22px_48px_-14px_rgba(159,18,57,0.32)] sm:p-2 sm:pb-4'
            }`}
          >
            {isFilm && (
              <div aria-hidden="true" className="mb-1.5 flex items-center justify-between px-0.5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-2 rounded-[1px] bg-[#FAF9F7]/75" />
                ))}
              </div>
            )}

            <FilteredPhoto
              src={moment.photo.src}
              alt={moment.photo.title}
              adjustments={moment.photo.adjustments}
              tintOverlay={preset.tintOverlay}
              overlay={moment.overlay}
              grain={moment.photo.effects.grain}
              className={`aspect-[4/5] w-full overflow-hidden ${
                isClean ? 'rounded-none' : 'rounded-[2px]'
              }`}
              imgClassName={isPortrait ? 'object-[50%_22%]' : 'object-center'}
              loading="eager"
            />

            {isFilm && (
              <div aria-hidden="true" className="mt-1.5 flex items-center justify-between px-0.5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-2 rounded-[1px] bg-[#FAF9F7]/75" />
                ))}
              </div>
            )}

            {!isClean && (
              <p
                className={`mt-1.5 truncate text-center font-serif text-xs italic sm:mt-2 sm:text-sm ${
                  isFilm ? 'text-[#FAF9F7]' : 'text-[#1C1917]'
                }`}
              >
                {moment.photo.title}
              </p>
            )}
          </button>
        );
      })}
    </div>
  );
}
