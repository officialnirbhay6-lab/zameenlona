import React, { useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { BHAGALPUR_AREAS } from '../data/bhagalpurData';
import { AreaInfo } from '../types/realEstate';

interface CompareAreasSectionProps {
  onFullCompareClick?: () => void;
  showFullTableByDefault?: boolean;
  onSelectArea?: (area: AreaInfo) => void;
}

const StarRating: React.FC<{ count: number }> = ({ count }) => (
  <span className="inline-flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((idx) => (
      <Star
        key={idx}
        className={`h-3 w-3 ${
          idx <= count
            ? 'fill-[#0D331E] text-[#0D331E]'
            : 'fill-[#D4DCD7] text-[#D4DCD7]'
        }`}
      />
    ))}
  </span>
);

export const CompareAreasSection: React.FC<CompareAreasSectionProps> = ({
  onFullCompareClick,
  showFullTableByDefault = false,
  onSelectArea,
}) => {
  const [group, setGroup] = useState<'growth' | 'core' | 'all'>(
    showFullTableByDefault ? 'all' : 'growth'
  );

  const displayedAreas =
    group === 'all'
      ? BHAGALPUR_AREAS
      : group === 'growth'
        ? BHAGALPUR_AREAS.filter((a) =>
            ['tilkamanjhi', 'zero-mile', 'jicho-bypass', 'sabour'].includes(a.id)
          )
        : BHAGALPUR_AREAS.filter((a) =>
            ['adampur', 'barari', 'mundichak', 'jagdishpur'].includes(a.id)
          );

  return (
    <section
      id="compare"
      className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr] items-start"
    >
      {/* Left Intro */}
      <div className="pt-1">
        <h2 className="text-[25px] font-extrabold tracking-tight text-[#0E1B2A]">
          Areas Compare Karein
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[#667586]">
          Rate (720 sq.ft/Katha), growth aur connectivity side-by-side dekhein.
        </p>

        {/* Corridor Toggle Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setGroup('growth')}
            className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors cursor-pointer ${
              group === 'growth'
                ? 'bg-[#0D331E] text-white'
                : 'border border-[#E6ECEF] bg-white text-[#4E5C6A] hover:text-[#0E1B2A]'
            }`}
          >
            Top Corridors
          </button>
          <button
            type="button"
            onClick={() => setGroup('core')}
            className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors cursor-pointer ${
              group === 'core'
                ? 'bg-[#0D331E] text-white'
                : 'border border-[#E6ECEF] bg-white text-[#4E5C6A] hover:text-[#0E1B2A]'
            }`}
          >
            Baaki Areas
          </button>
          <button
            type="button"
            onClick={() => setGroup('all')}
            className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors cursor-pointer ${
              group === 'all'
                ? 'bg-[#BC831D] text-white'
                : 'border border-[#E6ECEF] bg-white text-[#4E5C6A] hover:text-[#0E1B2A]'
            }`}
          >
            Sabhi 8
          </button>
        </div>

        {onFullCompareClick && (
          <button
            type="button"
            onClick={onFullCompareClick}
            className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[#0D331E] px-4 text-[13px] font-bold text-white shadow-xs transition-colors hover:bg-[#082314] cursor-pointer"
          >
            <span>Sabhi 8 Areas Compare Karein</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Right Comparison Table Card */}
      <div className="overflow-hidden rounded-[20px] border border-white/85 bg-white/75 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 shadow-[0_14px_40px_rgba(13,51,30,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E6ECEF] bg-[#FAFAF7]/70 text-[#0E1B2A]">
                <th className="w-[180px] px-4 py-3 font-extrabold">Factor</th>
                {displayedAreas.map((area) => (
                  <th key={area.id} className="px-3.5 py-3 font-extrabold">
                    {onSelectArea ? (
                      <button
                        type="button"
                        onClick={() => onSelectArea(area)}
                        className="text-left text-[#0D331E] hover:text-[#BC831D] hover:underline cursor-pointer"
                      >
                        {area.name}
                      </button>
                    ) : (
                      area.name
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EEF2F4]">
              <tr>
                <td className="px-4 py-3 font-bold text-[#4E5C6A]">Rate per Katha (720 sq. ft.)</td>
                {displayedAreas.map((area) => (
                  <td key={area.id} className="px-3.5 py-3 font-bold text-[#0E1B2A]">
                    {area.priceRangeKatha}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="px-4 py-3 font-bold text-[#4E5C6A]">Rate per Sq. Ft. (approx.)</td>
                {displayedAreas.map((area) => (
                  <td key={area.id} className="px-3.5 py-3 font-medium text-[#4E5C6A]">
                    {area.priceRangeSqFt}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="px-4 py-3 font-bold text-[#4E5C6A]">Growth Potential</td>
                {displayedAreas.map((area) => (
                  <td key={area.id} className="px-3.5 py-3">
                    <StarRating count={area.growthStars} />
                  </td>
                ))}
              </tr>

              <tr>
                <td className="px-4 py-3 font-bold text-[#4E5C6A]">Infrastructure</td>
                {displayedAreas.map((area) => (
                  <td key={area.id} className="px-3.5 py-3">
                    <StarRating count={area.infraStars} />
                  </td>
                ))}
              </tr>

              <tr>
                <td className="px-4 py-3 font-bold text-[#4E5C6A]">Connectivity</td>
                {displayedAreas.map((area) => (
                  <td key={area.id} className="px-3.5 py-3">
                    <StarRating count={area.connectivityStars} />
                  </td>
                ))}
              </tr>

              <tr>
                <td className="px-4 py-3 font-bold text-[#4E5C6A]">Best For</td>
                {displayedAreas.map((area) => (
                  <td key={area.id} className="px-3.5 py-3 font-semibold text-[#0D331E]">
                    {area.bestFor}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
