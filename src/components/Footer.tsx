import React from 'react';
import { Facebook, Instagram, Linkedin, PhoneCall, Youtube } from 'lucide-react';
import { NavTab } from '../types/realEstate';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/bhagalpurData';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const linkBtn = (label: string, tab: NavTab) => (
    <button
      type="button"
      onClick={() => onNavigate(tab)}
      className="text-left text-xs font-medium text-[#667586] transition-colors hover:text-[#0D331E] cursor-pointer"
    >
      {label}
    </button>
  );

  return (
    <footer className="border-t border-[#E6ECEF] bg-white">
      <div className="mx-auto max-w-[1180px] px-4 py-8 md:px-6">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-[1.45fr_repeat(5,1fr)]">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer focus:outline-none"
              aria-label="Zameenlona"
            >
              <img
                src="/images/zameenlona-logo.png"
                alt="Zameenlona"
                className="h-11 w-auto object-contain mix-blend-multiply"
              />
            </button>
            <p className="mt-2.5 text-xs font-semibold text-[#0D331E]">
              Zameenlona — Apni Zameen. Apna Future.
            </p>
            <p className="mt-1 text-[11px] text-[#667586]">
              Bhagalpur’s trusted plot &amp; land advisory — Tilkamanjhi, Adampur, Barari, Zero
              Mile, Jicho Bypass, Mundichak, Sabour &amp; Jagdishpur.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D331E] hover:text-[#BC831D]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <p className="mt-2.5 text-[11px] text-[#667586]">
              © 2026 Zameenlona. All rights reserved.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-black text-[#0D331E]">Explore</h3>
            <div className="mt-3 flex flex-col gap-2">
              {linkBtn('Plots', 'plots')}
              {linkBtn('Top Areas', 'top-areas')}
              {linkBtn('Developments', 'developments')}
              {linkBtn('Compare Areas', 'compare')}
            </div>
          </div>

          {/* Bhagalpur Areas */}
          <div>
            <h3 className="text-xs font-black text-[#0D331E]">Key Corridors</h3>
            <div className="mt-3 flex flex-col gap-2">
              {linkBtn('Tilkamanjhi & Adampur', 'top-areas')}
              {linkBtn('Zero Mile & Barari', 'top-areas')}
              {linkBtn('Jicho Bypass & Sabour', 'top-areas')}
              {linkBtn('Mundichak & Jagdishpur', 'top-areas')}
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-black text-[#0D331E]">Support</h3>
            <div className="mt-3 flex flex-col gap-2">
              {linkBtn('Contact', 'contact')}
              {linkBtn('Advisory', 'advisory')}
              {linkBtn('Buyer Guides & FAQs', 'guides')}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-black text-[#0D331E]">Terms</h3>
            <div className="mt-3 flex flex-col gap-2">
              {linkBtn('Verification Standards', 'guides')}
              {linkBtn('Disclaimer', 'contact')}
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-xs font-black text-[#0D331E]">Follow Us</h3>
            <div className="mt-3 flex items-center gap-2">
              {[
                { label: 'Facebook', Icon: Facebook },
                { label: 'Instagram', Icon: Instagram },
                { label: 'YouTube', Icon: Youtube },
                { label: 'LinkedIn', Icon: Linkedin },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  aria-label={label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E6ECEF] bg-[#FAFAF7] text-[#0D331E] transition-colors hover:border-[#0D331E] hover:bg-[#0D331E] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
