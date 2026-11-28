import React from 'react';
import { BarChart3, Landmark, Scale, ShieldCheck, Users } from 'lucide-react';
import { WhyZameenlonaShield } from './Illustrations';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: '100% Verified',
    subtitle: 'Khatiyan, Jamabandi & kagaz pakka check',
  },
  {
    icon: Scale,
    title: 'Safe Deal',
    subtitle: 'Saaf rate, bina kisi hidden charge ke',
  },
  {
    icon: BarChart3,
    title: 'Growth Insights',
    subtitle: 'Har area ka sahi rate aur future scope',
  },
  {
    icon: Users,
    title: 'Local Advisors',
    subtitle: 'Bhagalpur ke experts har kadam par saath',
  },
  {
    icon: Landmark,
    title: 'Bhagalpur Focus',
    subtitle: '8 prime corridors mein trusted coverage',
  },
];

export const WhyZameenlonaSection: React.FC = () => {
  return (
    <section className="mt-8">
      <div className="overflow-hidden rounded-[18px] border border-[#E6ECEF] bg-white shadow-[0_12px_38px_rgba(6,31,51,0.04)]">
        <div className="grid grid-cols-1 lg:grid-cols-[235px_repeat(5,1fr)] divide-y lg:divide-y-0 lg:divide-x divide-[#E6ECEF]">
          {/* Left Intro Cell */}
          <div className="flex flex-row lg:flex-col items-center justify-between lg:justify-center gap-2 px-5 py-4 lg:min-h-[124px] bg-[#FAFAF7]/50">
            <h2 className="text-[22px] lg:text-[24px] font-extrabold tracking-tight text-[#0E1B2A]">
              Zameenlona hi kyun?
            </h2>
            <WhyZameenlonaShield />
          </div>

          {/* 5 Feature Columns */}
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col items-center justify-center px-4 py-4 text-center lg:min-h-[124px]"
              >
                <Icon className="h-6 w-6 text-[#0D331E]" />
                <h3 className="mt-2 text-[12px] font-bold text-[#0E1B2A]">{pillar.title}</h3>
                <p className="mt-1 text-[11px] leading-[1.35] text-[#667586]">
                  {pillar.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
