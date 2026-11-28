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
    <section className="mt-9" id="verified-projects">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl md:text-[28px] font-extrabold tracking-tight text-[#0E1B2A]">
          {title}
        </h2>
        {showViewAll && onViewAllProjects && (
          <button
            type="button"
            onClick={onViewAllProjects}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-1.5 text-[13px] font-bold text-[#0D331E] shadow-xs hover:text-[#BC831D] transition-colors cursor-pointer"
          >
            <span>Sabhi plots dekhein</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="mt-4 rounded-[20px] border border-white/85 bg-white/72 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 p-8 text-center">
          <p className="text-base font-semibold text-[#0E1B2A]">
            Is filter ke hisaab se koi plot nahi mila.
          </p>
          <p className="mt-1 text-sm text-[#667586]">
            “Sabhi Bhagalpur Areas” ya thoda bada budget range select karke dekhein.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => {
            const isSaved = savedIds.includes(project.id);
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group relative flex flex-col overflow-hidden rounded-[20px] border border-white/85 bg-white/68 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 shadow-[0_14px_38px_rgba(13,51,30,0.06)] transition-all duration-200 hover:-translate-y-1 hover:ring-[#0D331E]/35 hover:shadow-[0_20px_48px_rgba(13,51,30,0.11)] cursor-pointer"
              >
                {/* Top 3D Artwork + Frosted Badges */}
                <div className="relative h-[132px] w-full overflow-hidden bg-[#E6F0EA]">
                  <ProjectCardIllustration
                    variant={project.illustrationVariant}
                    className="transition-transform duration-500 group-hover:scale-[1.1]"
                  />

                  {project.verified && (
                    <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-[#0D331E]/88 backdrop-blur-md px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white shadow-xs">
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
                    className={`absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/70 backdrop-blur-md transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-[#BC831D] text-white'
                        : 'bg-white/80 text-[#0D331E] hover:bg-white'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Frosted Glass Overlapping Body */}
                <div className="relative z-10 -mt-4 flex flex-1 flex-col justify-between rounded-t-[18px] border-t border-white/90 bg-white/78 backdrop-blur-xl p-4">
                  <div>
                    <h3 className="text-[16px] font-extrabold tracking-tight text-[#0E1B2A] group-hover:text-[#0D331E]">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] font-medium text-[#667586]">
                      {project.locationDetail}
                    </p>
                  </div>

                  {/* Specs Grid */}
                  <div className="mt-3.5 grid grid-cols-2 gap-y-2 gap-x-2 border-t border-[#E6ECEF]/80 pt-3 text-[12.5px]">
                    <div className="flex items-center gap-1.5 text-[#4E5C6A]">
                      <Ruler className="h-3.5 w-3.5 shrink-0 text-[#0D331E]" />
                      <span className="font-semibold">
                        {project.sizeLabel} ({project.kathaLabel})
                      </span>
                    </div>

                    <div className="text-right text-[14px] font-extrabold text-[#0E1B2A]">
                      {project.priceLabel}
                    </div>

                    <div className="col-span-2 flex items-center justify-between pt-0.5">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0D331E]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#BC831D]" />
                        {project.statusLabel}
                      </span>
                      <span className="text-[12px] font-bold text-[#BC831D] group-hover:underline">
                        View →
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
