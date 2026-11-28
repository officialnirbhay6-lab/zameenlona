import React from 'react';
import { ArrowRight, ClipboardList, MapPin, ShieldCheck, Users } from 'lucide-react';

const STEPS = [
  {
    icon: ClipboardList,
    title: '1. Zaroorat Batayein',
    copy: 'Budget, area aur size share karein.',
  },
  {
    icon: MapPin,
    title: '2. Verified Options',
    copy: 'Khatiyan checked plots shortlist paayein.',
  },
  {
    icon: Users,
    title: '3. Site Visit & Naapi',
    copy: 'Advisor ke saath plot aur boundary dekhein.',
  },
  {
    icon: ShieldCheck,
    title: '4. Registry & Kabza',
    copy: 'Registry se Dakhil-Kharij tak support.',
  },
];

export const AdvisorySection: React.FC = () => {
  return (
    <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr] items-stretch">
      {/* Left Card */}
      <div className="flex flex-col justify-center rounded-[20px] border border-white/85 bg-white/75 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 p-5 shadow-[0_14px_40px_rgba(13,51,30,0.06)]">
        <h2 className="text-[23px] font-extrabold leading-snug tracking-tight text-[#0E1B2A]">
          4 Aasaan Steps mein Advisory
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[#667586]">
          Shortlist se Registry tak poora saath.
        </p>
      </div>

      {/* Right 4-Step Flow */}
      <div className="rounded-[20px] border border-white/85 bg-white/75 backdrop-blur-xl ring-1 ring-[#E6ECEF]/80 shadow-[0_14px_40px_rgba(13,51,30,0.06)]">
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#EEF2F4]">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <article
                key={step.title}
                className="relative flex min-h-[118px] flex-col justify-start p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[13px] border border-[#E6ECEF] bg-[#FAFAF7] text-[#0D331E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  {idx < STEPS.length - 1 && (
                    <ArrowRight className="hidden md:block h-4 w-4 text-[#BC831D]" />
                  )}
                </div>

                <h3 className="mt-3 text-[13.5px] font-bold text-[#0E1B2A]">{step.title}</h3>
                <p className="mt-1 text-[12.5px] leading-[1.4] text-[#667586]">{step.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
