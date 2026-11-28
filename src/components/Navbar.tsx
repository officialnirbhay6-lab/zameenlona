import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { NavTab } from '../types/realEstate';
import { buildWhatsAppLink } from '../data/bhagalpurData';

interface NavbarProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'plots', label: 'Plots' },
  { id: 'top-areas', label: 'Top Areas' },
  { id: 'developments', label: 'Developments' },
  { id: 'compare', label: 'Compare' },
  { id: 'advisory', label: 'Advisory' },
  { id: 'guides', label: 'Guides' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (tab: NavTab) => {
    onNavigate(tab);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/80 bg-[#FAFAF7]/78 backdrop-blur-2xl ring-1 ring-[#E6ECEF]/70">
        <div className="mx-auto flex h-[70px] max-w-[1320px] items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 text-left focus:outline-none cursor-pointer"
            aria-label="Zameenlona Home"
          >
            <img
              src="/images/zameenlona-logo.png"
              alt="Zameenlona — Apni Zameen. Apna Future."
              className="h-11 md:h-12 w-auto object-contain mix-blend-multiply"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-[14px] font-extrabold tracking-tight transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#BC831D]'
                      : 'text-[#0E1B2A] hover:text-[#0D331E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop WhatsApp CTA */}
          <a
            href={buildWhatsAppLink(
              'Namaste Zameenlona! I am looking for verified plots in Bhagalpur.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#0D331E] px-5 text-sm font-black text-white shadow-[0_12px_30px_rgba(13,51,30,0.18)] transition-colors hover:bg-[#082314]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6ECEF] bg-white text-[#0D331E] shadow-xs cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer (mirrors Radix Sheet on zameenlo.in) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="fixed inset-0 bg-[#0E1B2A]/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div
            role="dialog"
            aria-label="Mobile Navigation"
            className="fixed right-0 top-0 bottom-0 w-[300px] max-w-[85vw] bg-[#FAFAF7] border-l border-[#E6ECEF] p-5 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E6ECEF]">
                <img
                  src="/images/zameenlona-logo.png"
                  alt="Zameenlona"
                  className="h-11 w-auto object-contain mix-blend-multiply"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6ECEF] bg-white text-[#0E1B2A] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left rounded-2xl border px-4 py-3 text-sm font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#BC831D] bg-[#F8EFE0] text-[#0D331E]'
                          : 'border-[#E6ECEF] bg-white text-[#0D331E] hover:border-[#0D331E]/40'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href={buildWhatsAppLink(
                'Namaste Zameenlona! I want to enquire about verified plots in Bhagalpur.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#0D331E] text-sm font-black text-white shadow-[0_12px_30px_rgba(13,51,30,0.18)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
