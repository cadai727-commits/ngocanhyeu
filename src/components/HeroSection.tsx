import type { SiteProfile } from '../types';
import { formatVietnameseDate, getPresetById } from '../lib/photoEffects';
import { FilteredPhoto } from './FilteredPhoto';

interface HeroSectionProps {
  profile: SiteProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const activePreset = getPresetById('sakura');

  return (
    <section id="top" className="border-b border-[#E7E4DE] bg-[#FAF9F7]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        {/* Balanced 2-column split hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-5 lg:py-4">
            <div>
              <p className="text-sm text-[#78716C]">
                <span>Dành cho {profile.recipientName}</span>
                <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                  ·
                </span>
                <span>{formatVietnameseDate(profile.birthdayDate)}</span>
              </p>

              <h1 className="mt-5 font-serif text-[clamp(2.5rem,4.4vw,3.9rem)] leading-[1.08] font-normal tracking-tight text-[#1C1917]">
                {profile.heroTitle}
              </h1>

              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#57534E]">
                {profile.heroLead}
              </p>
            </div>
          </div>

          {/* Right Visual Anchor */}
          <div className="flex flex-col lg:col-span-7">
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#ECE8E1] shadow-[0_12px_40px_-20px_rgba(28,25,23,0.22)]">
              <FilteredPhoto
                src={profile.heroImage}
                alt={`Khoảnh khắc kỷ niệm của ${profile.recipientName} và ${profile.senderName}`}
                adjustments={activePreset.adjustments}
                tintOverlay={activePreset.tintOverlay}
                overlay="sparkles"
                grain={activePreset.defaultGrain}
                kenBurns
                loading="eager"
                className="aspect-[4/3] h-full w-full"
                imgClassName="object-[50%_25%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
