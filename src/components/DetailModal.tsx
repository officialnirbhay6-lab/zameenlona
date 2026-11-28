import React from 'react';
import {
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Route,
  Ruler,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { AreaInfo, PlotProject } from '../types/realEstate';
import { AreaCardIllustration, ProjectCardIllustration } from './Illustrations';
import { buildWhatsAppLink } from '../data/bhagalpurData';

interface DetailModalProps {
  area: AreaInfo | null;
  project: PlotProject | null;
  areaProjects: PlotProject[];
  onClose: () => void;
  onSelectProject: (project: PlotProject) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  area,
  project,
  areaProjects,
  onClose,
  onSelectProject,
}) => {
  if (!area && !project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-[#0E1B2A]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[22px] border border-white/85 bg-white/88 backdrop-blur-2xl ring-1 ring-[#E6ECEF] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E6ECEF] bg-white/95 text-[#0E1B2A] shadow-xs hover:bg-[#FAFAF7] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {project && (
          <div>
            <div className="relative h-40 w-full overflow-hidden bg-[#E6F0EA]">
              <ProjectCardIllustration variant={project.illustrationVariant} />
              {project.verified && (
                <span className="absolute left-4 top-4 rounded-[5px] bg-[#0D331E] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                  VERIFIED BY ZAMEENLONA
                </span>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
                    {project.areaName} · Bhagalpur
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#0E1B2A]">
                    {project.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#667586]">
                    <MapPin className="h-3.5 w-3.5 text-[#0D331E]" />
                    {project.locationDetail}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-4 py-2.5 text-right">
                  <div className="text-[10px] font-bold uppercase text-[#667586]">
                    Starting Price
                  </div>
                  <div className="text-xl font-extrabold text-[#0D331E]">
                    {project.priceLabel}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4E5C6A]">
                {project.description}
              </p>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#667586]">
                    <Ruler className="h-3.5 w-3.5 text-[#0D331E]" />
                    Plot Size
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0E1B2A]">
                    {project.sizeLabel}
                  </div>
                  <div className="text-[10px] text-[#667586]">{project.kathaLabel}</div>
                </div>

                <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#667586]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0D331E]" />
                    Legal Status
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0D331E]">
                    {project.statusLabel}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#667586]">
                    <Compass className="h-3.5 w-3.5 text-[#0D331E]" />
                    Facing
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0E1B2A]">
                    {project.facing}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#667586]">
                    <Route className="h-3.5 w-3.5 text-[#0D331E]" />
                    Approach Road
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0E1B2A]">
                    {project.roadWidth}
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#E6ECEF] bg-white p-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#0E1B2A]">
                  Verification &amp; Site Highlights
                </h4>
                <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-1.5 text-xs font-medium text-[#4E5C6A]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#BC831D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EEF2F4]">
                <span className="text-xs text-[#667586]">
                  Includes free Khatiyan check &amp; guided Bhagalpur site visit
                </span>
                <a
                  href={buildWhatsAppLink(
                    `Namaste Zameenlona! Please share layout map, exact Khesra details, and site visit slot for "${project.name}" (${project.areaName}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#0D331E] px-5 text-sm font-bold text-white shadow-sm hover:bg-[#082314]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book Site Visit on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {!project && area && (
          <div>
            <div className="relative h-40 w-full overflow-hidden bg-[#E6F0EA]">
              <AreaCardIllustration variant={area.illustrationVariant} />
              <span className="absolute left-4 top-4 rounded-[5px] bg-[#0D331E] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                {area.growthLabel}
              </span>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
                    Bhagalpur Real Estate Corridor
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#0E1B2A]">
                    {area.name}
                  </h3>
                </div>
                <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-4 py-2 text-right">
                  <div className="text-[10px] font-bold uppercase text-[#667586]">
                    Typical Rate (720 sq. ft. / Katha)
                  </div>
                  <div className="text-sm font-extrabold text-[#0D331E]">
                    {area.priceRangeKatha}
                  </div>
                  <div className="text-[11px] text-[#667586]">{area.priceRangeSqFt}</div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#4E5C6A]">
                {area.corridorNote}
              </p>

              {/* Ratings */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: 'Growth', stars: area.growthStars },
                  { label: 'Infrastructure', stars: area.infraStars },
                  { label: 'Connectivity', stars: area.connectivityStars },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3"
                  >
                    <div className="text-[10px] font-bold text-[#667586]">
                      {metric.label}
                    </div>
                    <div className="mt-1 flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i <= metric.stars
                              ? 'fill-[#0D331E] text-[#0D331E]'
                              : 'fill-[#D4DCD7] text-[#D4DCD7]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Landmarks */}
              <div className="mt-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#0E1B2A]">
                  Key Landmarks
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {area.landmarks.map((lm) => (
                    <span
                      key={lm}
                      className="rounded-full border border-[#E6ECEF] bg-[#FAFAF7] px-3 py-1 text-xs font-semibold text-[#0D331E]"
                    >
                      {lm}
                    </span>
                  ))}
                </div>
              </div>

              {/* Matching Projects */}
              {areaProjects.length > 0 && (
                <div className="mt-5 border-t border-[#EEF2F4] pt-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#0E1B2A]">
                    Verified Plots in {area.name}
                  </h4>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5">
                    {areaProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onSelectProject(p)}
                        className="flex items-center justify-between rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-4 py-3 text-left transition-colors hover:border-[#0D331E]/40 hover:bg-white cursor-pointer"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#0E1B2A]">{p.name}</div>
                          <div className="text-xs text-[#667586]">
                            {p.sizeLabel} ({p.kathaLabel}) · {p.statusLabel}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-extrabold text-[#0D331E]">
                            {p.priceLabel}
                          </div>
                          <div className="text-[10px] font-bold text-[#BC831D]">
                            View Details →
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
