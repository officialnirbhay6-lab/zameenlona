import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CtaPlotCityIllustration } from './Illustrations';
import { buildWhatsAppLink } from '../data/bhagalpurData';

export const CtaBanner: React.FC = () => {
  return (
    <section className="mt-6 rounded-[20px] bg-[#F8EFE0]/82 backdrop-blur-xl shadow-[0_16px_42px_rgba(13,51,30,0.07)] border border-white/80 ring-1 ring-[#EBDCC4]">
      <div className="grid min-h-[98px] grid-cols-1 items-center gap-4 px-5 py-4 md:grid-cols-[250px_1fr_auto]">
        <div className="hidden md:flex items-center justify-center">
          <CtaPlotCityIllustration />
        </div>

        <div>
          <h2 className="text-[22px] md:text-[24px] font-extrabold tracking-tight text-[#0E1B2A]">
            Sahi Bhagalpur plot lene ke liye taiyaar hain?
          </h2>
          <p className="mt-1 text-[14px] md:text-[15px] text-[#445465]">
            WhatsApp par hamare local advisors se site visit aur verified layouts lein.
          </p>
        </div>

        <div>
          <a
            href={buildWhatsAppLink(
              'Namaste Zameenlona! I want to schedule a site visit and see verified plots in Bhagalpur.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full md:w-auto items-center justify-center gap-2 rounded-[10px] bg-[#0D331E] px-5 text-sm font-bold text-white shadow-[0_10px_26px_rgba(13,51,30,0.2)] transition-colors hover:bg-[#082314]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
