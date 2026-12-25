import { useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import type { SiteProfile } from '../types';
import { formatVietnameseDate } from '../lib/photoEffects';

interface LoveLetterSectionProps {
  profile: SiteProfile;
  onCelebrationBurst: () => void;
}

export function LoveLetterSection({
  profile,
  onCelebrationBurst,
}: LoveLetterSectionProps) {
  const [litCandles, setLitCandles] = useState<[boolean, boolean, boolean]>([true, true, true]);
  const [justWished, setJustWished] = useState(false);

  const allBlownOut = litCandles.every((c) => !c);

  const blowCandle = (idx: number) => {
    if (!litCandles[idx]) return;
    const next: [boolean, boolean, boolean] = [...litCandles] as [boolean, boolean, boolean];
    next[idx] = false;
    setLitCandles(next);
    if (next.every((c) => !c)) {
      setJustWished(true);
      onCelebrationBurst();
    }
  };

  const blowAllCandles = () => {
    setLitCandles([false, false, false]);
    setJustWished(true);
    onCelebrationBurst();
  };

  const relightCandles = () => {
    setLitCandles([true, true, true]);
    setJustWished(false);
  };

  const paragraphs = profile.letterBody
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section id="thu-tinh" className="border-b border-[#E7E4DE] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Read-only Editorial Love Letter */}
          <div className="lg:col-span-7">
            <div className="border-b border-[#E7E4DE] pb-4">
              <p className="text-xs text-[#78716C]">
                <span>01. Bức thư sinh nhật</span>
                <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                  ·
                </span>
                <span>{formatVietnameseDate(profile.birthdayDate)}</span>
              </p>
            </div>

            <h2 className="mt-8 font-serif text-3xl leading-snug font-normal text-[#1C1917] sm:text-4xl">
              {profile.letterTitle}
            </h2>

            <div className="mt-6 max-w-prose space-y-5 text-[15px] leading-[1.85] text-[#44403C]">
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#F0EDE8] pt-6">
              <p className="font-serif text-xl italic text-[#1C1917]">{profile.letterClosing}</p>
              <p className="mt-2 text-sm text-[#78716C]">— {profile.senderName}</p>
            </div>
          </div>

          {/* Interactive Minimalist Birthday Cake & Candle Wish */}
          <div id="banh-sinh-nhat" className="scroll-mt-24 lg:col-span-5">
            <div className="rounded-2xl bg-[#FAF9F7] p-8 text-center">
              <p className="text-xs text-[#78716C]">Nhắm mắt, ước một điều nhé</p>
              <h3 className="mt-2 font-serif text-2xl font-normal text-[#1C1917]">
                Thổi nến sinh nhật
              </h3>

              <div className="relative mx-auto mt-6 flex h-56 w-full max-w-[280px] items-end justify-center">
                <svg
                  viewBox="0 0 260 210"
                  className="h-full w-full overflow-visible"
                  role="img"
                  aria-label="Chiếc bánh sinh nhật với ba ngọn nến"
                >
                  <ellipse cx="130" cy="190" rx="108" ry="11" fill="#E7E2DA" />
                  <ellipse cx="130" cy="184" rx="100" ry="11" fill="#FFFFFF" stroke="#DDD8CF" strokeWidth="1.5" />

                  <rect x="48" y="128" width="164" height="54" rx="10" fill="#F5E9EA" stroke="#E4CFD2" strokeWidth="1" />
                  <path
                    d="M48 136 Q68 148 88 135 Q108 122 130 136 Q152 150 172 135 Q192 122 212 136 L212 128 Q212 118 202 118 L58 118 Q48 118 48 128 Z"
                    fill="#FFFFFF"
                  />

                  <rect x="74" y="88" width="112" height="42" rx="8" fill="#FAF7F2" stroke="#E5DFD5" strokeWidth="1" />
                  <path
                    d="M74 96 Q92 108 110 95 Q130 84 150 96 Q168 108 186 95 L186 88 Q186 80 178 80 L82 80 Q74 80 74 88 Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="90" cy="83" r="4" fill="#9F1239" />
                  <circle cx="130" cy="82" r="3.5" fill="#BE123C" />
                  <circle cx="170" cy="83" r="4" fill="#9F1239" />

                  {[102, 130, 158].map((cx, idx) => {
                    const isLit = litCandles[idx];
                    return (
                      <g
                        key={cx}
                        onClick={() => blowCandle(idx)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={isLit ? `Thổi nến số ${idx + 1}` : `Nến số ${idx + 1} đã tắt`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            blowCandle(idx);
                          }
                        }}
                      >
                        <rect x={cx - 14} y={14} width={28} height={68} fill="transparent" />
                        <rect
                          x={cx - 4.5}
                          y={46}
                          width={9}
                          height={36}
                          rx={2}
                          fill={idx === 1 ? '#D6B094' : '#E8C5B0'}
                        />
                        <line x1={cx} y1={46} x2={cx} y2={40} stroke="#44403C" strokeWidth={1.6} strokeLinecap="round" />

                        {isLit ? (
                          <g className="animate-flame" style={{ transformOrigin: `${cx}px 40px` }}>
                            <circle cx={cx} cy={30} r={14} fill="rgba(251, 191, 36, 0.25)" />
                            <path
                              d={`M${cx} 17 C${cx + 7} 26 ${cx + 6} 37 ${cx} 40 C${cx - 6} 37 ${cx - 7} 26 ${cx} 17 Z`}
                              fill="#F59E0B"
                            />
                            <path
                              d={`M${cx} 25 C${cx + 3} 30 ${cx + 2.5} 36 ${cx} 38 C${cx - 2.5} 36 ${cx - 3} 30 ${cx} 25 Z`}
                              fill="#FEF3C7"
                            />
                          </g>
                        ) : (
                          <circle
                            cx={cx}
                            cy={36}
                            r={4}
                            fill="#A8A29E"
                            className="animate-smoke"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              <p className="mt-4 min-h-[2.75rem] text-sm leading-relaxed text-[#57534E]">
                {justWished
                  ? `Điều ước của ${profile.recipientName} nhất định sẽ thành sự thật. Chúc mừng sinh nhật thật hạnh phúc!`
                  : 'Chạm vào từng ngọn nến trên bánh hoặc bấm nút bên dưới để thổi tắt.'}
              </p>

              <div className="mt-5 flex items-center justify-center gap-3">
                {!allBlownOut ? (
                  <button
                    type="button"
                    onClick={blowAllCandles}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#9F1239] px-5 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#881337]"
                  >
                    <Flame className="h-4 w-4" aria-hidden="true" />
                    <span>Thổi tắt tất cả nến</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={relightCandles}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E7E4DE] bg-white px-5 py-2 text-sm font-medium text-[#1C1917] whitespace-nowrap transition-colors hover:bg-[#F3F1ED]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Thắp lại nến</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
