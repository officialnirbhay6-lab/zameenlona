import React from 'react';
import { ArrowRight, Bookmark, CheckCircle2, Ruler } from 'lucide-react';
import { PlotProject } from '../types/realEstate';
import { ProjectCardIllustration } from './Illustrations';

interface VerifiedProjectsSectionProps {
  projects: PlotProject[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectProject: (project: PlotProject) => void;
  onViewAllProjects?: () => void;
  title?: string;
  showViewAll?: boolean;
}

export const VerifiedProjectsSection: React.FC<VerifiedProjectsSectionProps> = ({
  projects,
  savedIds,
  onToggleSave,
  onSelectProject,
  onViewAllProjects,
  title = 'Verified Projects',
  showViewAll = true,
}) => {
  return (
    <section className="mt-8" id="verified-projects">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl md:text-[26px] font-extrabold tracking-tight text-[#0E1B2A]">
          {title}
        </h2>
        {showViewAll && onViewAllProjects && (
          <button
            type="button"
            onClick={onViewAllProjects}
            className="inline-flex items-center gap-1.5 text-xs md:text-[13px] font-bold text-[#0D331E] hover:text-[#BC831D] transition-colors cursor-pointer"
          >
            <span>Sabhi plots dekhein</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="mt-4 rounded-[16px] border border-[#E6ECEF] bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[#0E1B2A]">
            Is filter ke hisaab se koi plot nahi mila.
          </p>
          <p className="mt-1 text-xs text-[#667586]">
            “Sabhi Bhagalpur Areas” ya thoda bada budget range select karke dekhein.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => {
            const isSaved = savedIds.includes(project.id);
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[#E6ECEF] bg-white shadow-[0_10px_32px_rgba(6,31,51,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D331E]/30 hover:shadow-[0_16px_40px_rgba(13,51,30,0.09)] cursor-pointer"
              >
                {/* Top Card Artwork + Badges */}
                <div className="relative h-[100px] w-full overflow-hidden bg-[#E6F0EA]">
                  <ProjectCardIllustration
                    variant={project.illustrationVariant}
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  {project.verified && (
                    <span className="absolute left-3 top-3 rounded-[5px] bg-[#0D331E] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-xs">
                      VERIFIED
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(project.id);
                    }}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark project'}
                    className={`absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-xs transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-[#BC831D] text-white'
                        : 'bg-white/90 text-[#0D331E] hover:bg-white'
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-[15px] font-bold text-[#0E1B2A] group-hover:text-[#0D331E]">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-[#667586]">
                      {project.areaName} · {project.locationDetail}
                    </p>
                  </div>

                  {/* 2x2 Specs Grid matching zameenlo.in */}
                  <div className="mt-3.5 grid grid-cols-2 gap-y-2 gap-x-2 border-t border-[#EEF2F4] pt-3 text-[11px]">
                    <div className="flex items-center gap-1.5 text-[#4E5C6A]">
                      <Ruler className="h-3.5 w-3.5 shrink-0 text-[#0D331E]" />
                      <span className="font-semibold">
                        {project.sizeLabel} ({project.kathaLabel})
                      </span>
                    </div>

                    <div className="text-right font-extrabold text-[#0E1B2A]">
                      {project.priceLabel}
                    </div>

                    <div className="col-span-2 flex items-center justify-between pt-0.5">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0D331E]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#BC831D]" />
                        {project.statusLabel}
                      </span>
                      <span className="text-[10px] font-bold text-[#BC831D] group-hover:underline">
                        View Plot →
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
