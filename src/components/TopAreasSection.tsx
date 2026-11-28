import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AreaInfo } from '../types/realEstate';
import { AreaCardIllustration } from './Illustrations';

interface TopAreasSectionProps {
  areas: AreaInfo[];
  onSelectArea: (area: AreaInfo) => void;
  onViewAllAreas: () => void;
  title?: string;
  showViewAll?: boolean;
}

export const TopAreasSection: React.FC<TopAreasSectionProps> = ({
  areas,
  onSelectArea,
  onViewAllAreas,
  title = 'Bhagalpur ke Top Areas',
  showViewAll = true,
}) => {
  return (
    <section className="mt-3">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl md:text-[28px] font-extrabold tracking-tight text-[#0E1B2A]">
          {title}
        </h2>
        {showViewAll && (
          <button
            type="button"
            onClick={onViewAllAreas}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-1.5 text-[13px] font-bold text-[#0D331E] shadow-xs hover:text-[#BC831D] transition-colors cursor-pointer"
          >
            <span>Sabhi 8 areas dekhein</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {areas.map((area) => (
          <button
            key={area.id}
            type="button"
            onClick={() => onSelectArea(area)}
            className="group relative flex flex-col overflow-hidden rounded-[20px] border border-white/85 bg-white/68 backdrop-blur-xl text-left ring-1 ring-[#E6ECEF]/80 shadow-[0_14px_38px_rgba(13,51,30,0.06)] transition-all duration-200 hover:-translate-y-1 hover:ring-[#0D331E]/35 hover:shadow-[0_20px_48px_rgba(13,51,30,0.11)] cursor-pointer"
          >
            {/* 3D Isometric Area Visual */}
            <div className="relative h-[136px] w-full overflow-hidden bg-[#E6F0EA]">
              <AreaCardIllustration
                variant={area.illustrationVariant}
                className="transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/75 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-bold text-[#0D331E] shadow-xs">
                {area.growthLabel}
              </span>
            </div>

            {/* Frosted Glass Overlapping Content Panel */}
            <div className="relative z-10 -mt-5 flex flex-1 flex-col justify-between rounded-t-[18px] border-t border-white/90 bg-white/78 backdrop-blur-xl p-4">
              <div>
                <h3 className="text-[17px] font-extrabold tracking-tight text-[#0E1B2A] group-hover:text-[#0D331E]">
                  {area.name}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.45] text-[#4E5C6A] line-clamp-2">
                  {area.tagline}
                </p>
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-[#E6ECEF]/80 pt-2.5">
                <div>
                  <span className="text-[13.5px] font-extrabold text-[#0D331E]">
                    {area.priceRangeKatha}
                  </span>
                  <span className="block text-[11.5px] font-medium text-[#667586]">
                    {area.priceRangeSqFt}
                  </span>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/80 backdrop-blur-md text-[#0D331E] shadow-xs transition-colors group-hover:bg-[#0D331E] group-hover:text-white group-hover:border-[#0D331E]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
