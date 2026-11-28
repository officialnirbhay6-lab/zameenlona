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
        <h2 className="text-2xl md:text-[26px] font-extrabold tracking-tight text-[#0E1B2A]">
          {title}
        </h2>
        {showViewAll && (
          <button
            type="button"
            onClick={onViewAllAreas}
            className="inline-flex items-center gap-1.5 text-xs md:text-[13px] font-bold text-[#0D331E] hover:text-[#BC831D] transition-colors cursor-pointer"
          >
            <span>Sabhi 8 areas dekhein</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
        {areas.map((area) => (
          <button
            key={area.id}
            type="button"
            onClick={() => onSelectArea(area)}
            className="group flex flex-col overflow-hidden rounded-[16px] border border-[#E6ECEF] bg-white text-left shadow-[0_10px_32px_rgba(6,31,51,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D331E]/30 hover:shadow-[0_16px_40px_rgba(13,51,30,0.09)] cursor-pointer"
          >
            <div className="h-[100px] w-full overflow-hidden bg-[#E6F0EA]">
              <AreaCardIllustration
                variant={area.illustrationVariant}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-[15px] font-bold text-[#0E1B2A] group-hover:text-[#0D331E]">
                  {area.name}
                </h3>
                <p className="mt-1.5 text-[12px] leading-[1.45] text-[#667586] line-clamp-2">
                  {area.tagline}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-2 border-t border-[#EEF2F4]">
                <div>
                  <span className="text-[11px] font-bold text-[#0D331E]">
                    {area.priceRangeKatha}
                  </span>
                  <span className="block text-[10px] font-medium text-[#667586]">
                    {area.growthLabel} · {area.priceRangeSqFt}
                  </span>
                </div>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E6ECEF] bg-[#FAFAF7] text-[#0D331E] transition-colors group-hover:bg-[#0D331E] group-hover:text-white group-hover:border-[#0D331E]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
