import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  ChevronDown,
  Ruler,
  Scale,
  Search,
  ShieldCheck,
  Users,
  WalletCards,
} from 'lucide-react';
import { AreaId, SearchFilterState } from '../types/realEstate';
import { BHAGALPUR_AREAS } from '../data/bhagalpurData';

interface SearchTrustBarProps {
  filters: SearchFilterState;
  onChange: (next: SearchFilterState) => void;
  onSearchSubmit: () => void;
}

type OpenDropdown = 'area' | 'budget' | 'size' | 'verified' | null;

const BUDGET_LABELS: Record<SearchFilterState['budget'], string> = {
  all: 'Koi bhi Budget',
  'under-25': 'Under ₹25 Lakh',
  '25-50': '₹25L – ₹50 Lakh',
  '50-100': '₹50L – ₹1 Crore',
  '100-plus': '₹1 Crore+',
};

const SIZE_LABELS: Record<SearchFilterState['size'], string> = {
  all: 'Size',
  'up-to-720': '720 sq. ft. tak (1 Katha)',
  '720-1080': '720 – 1,080 sq. ft. (1–1.5 Katha)',
  '1080-plus': '1,080+ sq. ft. (1.5+ Katha)',
};

export const SearchTrustBar: React.FC<SearchTrustBarProps> = ({
  filters,
  onChange,
  onSearchSubmit,
}) => {
  const [openMenu, setOpenMenu] = useState<OpenDropdown>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const selectedAreaLabel =
    filters.area === 'all'
      ? 'Area Chunein'
      : BHAGALPUR_AREAS.find((a) => a.id === filters.area)?.name ?? 'Area Chunein';

  return (
    <section className="relative z-[10] mx-auto -mt-[64px] md:-mt-[106px] max-w-[1280px] px-4 md:px-8">
      <div
        ref={wrapperRef}
        className="rounded-[22px] border border-white/85 bg-white/78 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 shadow-[0_24px_64px_rgba(13,51,30,0.11)]"
      >
        {/* Top Row: 4 Enlarged Filters + Larger Search CTA */}
        <div className="grid min-h-[96px] grid-cols-1 md:grid-cols-[1.05fr_1fr_1fr_1fr_230px] divide-y md:divide-y-0 md:divide-x divide-[#E6ECEF]">
          {/* Location Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'area' ? null : 'area')}
              className="flex h-full w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#FAFAF7] rounded-t-[20px] md:rounded-l-[20px] md:rounded-tr-none cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Search className="h-5 w-5 shrink-0 text-[#0D331E]" />
                <div className="min-w-0">
                  <div className="text-[11.5px] font-bold uppercase tracking-wide text-[#667586]">
                    Location
                  </div>
                  <div className="truncate text-[14.5px] font-bold text-[#0E1B2A]">
                    {selectedAreaLabel}
                  </div>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#667586]" />
            </button>

            {openMenu === 'area' && (
              <div className="absolute left-0 top-full z-30 mt-2 w-full sm:w-72 rounded-2xl border border-white/85 bg-white/88 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 p-2 shadow-2xl">
                <button
                  type="button"
                  onClick={() => {
                    onChange({ ...filters, area: 'all' });
                    setOpenMenu(null);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                    filters.area === 'all'
                      ? 'bg-[#0D331E] text-white'
                      : 'text-[#0E1B2A] hover:bg-[#FAFAF7]'
                  }`}
                >
                  Sabhi Bhagalpur Areas
                </button>
                <div className="my-1 h-px bg-[#EEF2F4]" />
                <div className="grid grid-cols-1 gap-0.5 max-h-64 overflow-y-auto">
                  {BHAGALPUR_AREAS.map((area) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => {
                        onChange({ ...filters, area: area.id as AreaId });
                        setOpenMenu(null);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                        filters.area === area.id
                          ? 'bg-[#0D331E] text-white'
                          : 'text-[#0E1B2A] hover:bg-[#FAFAF7]'
                      }`}
                    >
                      <span>{area.name}</span>
                      <span
                        className={`text-[10px] ${
                          filters.area === area.id ? 'text-[#D8B77B]' : 'text-[#667586]'
                        }`}
                      >
                        {area.priceRangeKatha}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Budget Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'budget' ? null : 'budget')}
              className="flex h-full w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#FAFAF7] cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <WalletCards className="h-5 w-5 shrink-0 text-[#0D331E]" />
                <div className="min-w-0">
                  <div className="text-[11.5px] font-bold uppercase tracking-wide text-[#667586]">
                    Budget
                  </div>
                  <div className="truncate text-[14.5px] font-bold text-[#0E1B2A]">
                    {BUDGET_LABELS[filters.budget]}
                  </div>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#667586]" />
            </button>

            {openMenu === 'budget' && (
              <div className="absolute left-0 top-full z-30 mt-2 w-full sm:w-60 rounded-2xl border border-white/85 bg-white/88 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 p-2 shadow-2xl">
                {(Object.keys(BUDGET_LABELS) as SearchFilterState['budget'][]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onChange({ ...filters, budget: key });
                      setOpenMenu(null);
                    }}
                    className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                      filters.budget === key
                        ? 'bg-[#0D331E] text-white'
                        : 'text-[#0E1B2A] hover:bg-[#FAFAF7]'
                    }`}
                  >
                    {BUDGET_LABELS[key]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Plot Size Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'size' ? null : 'size')}
              className="flex h-full w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#FAFAF7] cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Ruler className="h-5 w-5 shrink-0 text-[#0D331E]" />
                <div className="min-w-0">
                  <div className="text-[11.5px] font-bold uppercase tracking-wide text-[#667586]">
                    Plot Size
                  </div>
                  <div className="truncate text-[14.5px] font-bold text-[#0E1B2A]">
                    {SIZE_LABELS[filters.size]}
                  </div>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#667586]" />
            </button>

            {openMenu === 'size' && (
              <div className="absolute left-0 top-full z-30 mt-2 w-full sm:w-68 rounded-2xl border border-white/85 bg-white/88 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 p-2 shadow-2xl">
                {(Object.keys(SIZE_LABELS) as SearchFilterState['size'][]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onChange({ ...filters, size: key });
                      setOpenMenu(null);
                    }}
                    className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                      filters.size === key
                        ? 'bg-[#0D331E] text-white'
                        : 'text-[#0E1B2A] hover:bg-[#FAFAF7]'
                    }`}
                  >
                    {SIZE_LABELS[key]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Verified Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'verified' ? null : 'verified')}
              className="flex h-full w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#FAFAF7] cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#0D331E]" />
                <div className="min-w-0">
                  <div className="text-[11.5px] font-bold uppercase tracking-wide text-[#667586]">
                    Verification
                  </div>
                  <div className="truncate text-[14.5px] font-bold text-[#0E1B2A]">
                    {filters.verifiedOnly ? 'Verified Projects' : 'Sabhi Listings'}
                  </div>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#667586]" />
            </button>

            {openMenu === 'verified' && (
              <div className="absolute left-0 top-full z-30 mt-2 w-full sm:w-60 rounded-2xl border border-white/85 bg-white/88 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 p-2 shadow-2xl">
                <button
                  type="button"
                  onClick={() => {
                    onChange({ ...filters, verifiedOnly: true });
                    setOpenMenu(null);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                    filters.verifiedOnly
                      ? 'bg-[#0D331E] text-white'
                      : 'text-[#0E1B2A] hover:bg-[#FAFAF7]'
                  }`}
                >
                  Sirf Verified Projects
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChange({ ...filters, verifiedOnly: false });
                    setOpenMenu(null);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                    !filters.verifiedOnly
                      ? 'bg-[#0D331E] text-white'
                      : 'text-[#0E1B2A] hover:bg-[#FAFAF7]'
                  }`}
                >
                  Sabhi Plots Dikhao
                </button>
              </div>
            )}
          </div>

          {/* Search CTA */}
          <div className="p-3.5 flex items-center">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onSearchSubmit();
              }}
              className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-[12px] bg-[#0D331E] px-5 text-[15px] font-bold text-white shadow-[0_14px_34px_rgba(13,51,30,0.22)] transition-colors hover:bg-[#082314] cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
              <span>Plots Khojein</span>
            </button>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="grid min-h-[70px] grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-t border-[#E6ECEF] divide-y sm:divide-y-0 sm:divide-x divide-[#E6ECEF]">
          <div className="flex items-center gap-3.5 px-6 py-3.5">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#0D331E]" />
            <div>
              <div className="text-[13.5px] font-bold text-[#0E1B2A]">100% Verified Projects</div>
              <div className="text-[12px] text-[#667586]">Khatiyan &amp; Mutation pakka</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-6 py-3.5">
            <BarChart3 className="h-5 w-5 shrink-0 text-[#0D331E]" />
            <div>
              <div className="text-[13.5px] font-bold text-[#0E1B2A]">Growth-Focused Areas</div>
              <div className="text-[12px] text-[#667586]">8 prime Bhagalpur zones</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-6 py-3.5">
            <Users className="h-5 w-5 shrink-0 text-[#0D331E]" />
            <div>
              <div className="text-[13.5px] font-bold text-[#0E1B2A]">Expert Advisory</div>
              <div className="text-[12px] text-[#667586]">Shortlist se Registry tak</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-6 py-3.5">
            <Scale className="h-5 w-5 shrink-0 text-[#0D331E]" />
            <div>
              <div className="text-[13.5px] font-bold text-[#0E1B2A]">Saaf &amp; Transparent</div>
              <div className="text-[12px] text-[#667586]">Zero hidden cost deal</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
