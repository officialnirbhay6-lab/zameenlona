import React from 'react';
import { ArrowRight, ClipboardList, MapPin, ShieldCheck, Users } from 'lucide-react';

const STEPS = [
  {
    icon: ClipboardList,
    title: '1. Zaroorat Batayein',
    copy: 'Apna budget, pasand ka Bhagalpur area aur plot size batayein.',
  },
  {
    icon: MapPin,
    title: '2. Verified Options Paayein',
    copy: 'Hum Khatiyan & Jamabandi checked best plots shortlist karke bhejte hain.',
  },
  {
    icon: Users,
    title: '3. Site Visit & Naapi',
    copy: 'Hamare local advisor ke saath site dekhein aur boundary check karein.',
  },
  {
    icon: ShieldCheck,
    title: '4. Pakki Registry & Kabza',
    copy: 'Registry se lekar Dakhil-Kharij tak poora transparent support.',
  },
];

export const AdvisorySection: React.FC = () => {
  return (
    <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr] items-stretch">
      {/* Left Card */}
      <div className="flex flex-col justify-center rounded-[16px] border border-[#E6ECEF] bg-white p-4 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
        <h2 className="text-[22px] font-extrabold leading-snug tracking-tight text-[#0E1B2A]">
          4 Aasaan Steps mein Advisory
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#667586]">
          Plot pasand karne se lekar Registry aur Dakhil-Kharij tak, hum aapke saath hain.
        </p>
      </div>

      {/* Right 4-Step Flow */}
      <div className="rounded-[16px] border border-[#E6ECEF] bg-white shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#EEF2F4]">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <article
                key={step.title}
                className="relative flex min-h-[112px] flex-col justify-start p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[13px] border border-[#E6ECEF] bg-[#FAFAF7] text-[#0D331E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  {idx < STEPS.length - 1 && (
                    <ArrowRight className="hidden md:block h-4 w-4 text-[#BC831D]" />
                  )}
                </div>

                <h3 className="mt-3 text-[12px] font-bold text-[#0E1B2A]">{step.title}</h3>
                <p className="mt-1 text-[11px] leading-[1.4] text-[#667586]">{step.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
