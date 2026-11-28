import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { AreaId } from '../types/realEstate';
import { HeroIsometricGraphic } from './HeroIsometricGraphic';

interface HeroSectionProps {
  onSelectAreaById?: (id: AreaId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectAreaById }) => {
  return (
    <section className="zl-hero">
      {/* Desktop & Tablet: Studio-Grade Static 3D Isometric Bhagalpur Land-Plot Map */}
      <div className="zl-hero-cover hidden lg:block">
        <HeroIsometricGraphic onSelectAreaById={onSelectAreaById} />
      </div>

      <div className="zl-hero-copy-wrap">
        <div className="zl-hero-copy">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6ECEF] bg-white px-[15px] py-[8px] text-[12px] font-bold text-[#0D331E] shadow-[0_8px_24px_rgba(6,31,51,0.04)]">
            <span>Sirf Plots</span>
            <span className="h-1 w-1 rounded-full bg-[#BC831D]" />
            <span>100% Verified</span>
            <span className="h-1 w-1 rounded-full bg-[#BC831D]" />
            <span>720 sq.ft / Katha</span>
          </div>

          {/* Headline — Hinglish Discover section */}
          <h1 className="zl-hero-h1 mt-4">
            Bhagalpur mein verified plots aur high-growth areas{' '}
            <span className="text-[#0D331E]">discover karein</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 max-w-[500px] text-[16px] lg:text-[16.5px] font-normal leading-[1.65] text-[#4E5C6A]">
            Tilkamanjhi, Adampur, Barari, Zero Mile, Jicho Bypass, Mundichak, Sabour aur
            Jagdishpur mein zameen lena ab hua aasaan — pakke kagaz aur local advisor support ek
            saath.
          </p>

          {/* Rotating Tagline */}
          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px] sm:text-[21px] font-bold tracking-tight text-[#0E1B2A]">
            <span className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D8B77B]/60 bg-white shadow-xs">
                <ShieldCheck className="h-4 w-4 text-[#BC831D]" />
              </span>
              <span>Zameen Lona —</span>
            </span>
            <span className="zl-tagline-rotator text-[#BC831D]">
              <span>jahan kal dikhe.</span>
              <span>growth samjh kar.</span>
              <span>growth dekh kar.</span>
              <span>verified dekh kar.</span>
            </span>
          </div>
        </div>
      </div>

      {/* Mobile: Clean Framed 3D Isometric Land-Plot Map */}
      <div className="lg:hidden relative z-[4] px-2 pb-16">
        <div className="h-[240px] w-full overflow-hidden rounded-2xl">
          <HeroIsometricGraphic onSelectAreaById={onSelectAreaById} mobileCrop />
        </div>
      </div>
    </section>
  );
};
