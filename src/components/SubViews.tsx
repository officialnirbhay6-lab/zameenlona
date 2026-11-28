import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Calculator,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  BHAGALPUR_AREAS,
  BUYER_GUIDES,
  DEVELOPMENT_CORRIDORS,
  PHONE_DISPLAY,
  PHONE_HREF,
  buildWhatsAppLink,
} from '../data/bhagalpurData';
import { AreaId, AreaInfo, PlotProject } from '../types/realEstate';
import { VerifiedProjectsSection } from './VerifiedProjectsSection';
import { TopAreasSection } from './TopAreasSection';
import { CompareAreasSection } from './CompareAreasSection';
import { AdvisorySection } from './AdvisorySection';
import { CorridorGraphic } from './Illustrations';

interface PlotsViewProps {
  projects: PlotProject[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectProject: (project: PlotProject) => void;
  selectedArea: AreaId | 'all';
  onAreaChange: (area: AreaId | 'all') => void;
}

export const PlotsExplorerView: React.FC<PlotsViewProps> = ({
  projects,
  savedIds,
  onToggleSave,
  onSelectProject,
  selectedArea,
  onAreaChange,
}) => {
  const [onlySaved, setOnlySaved] = useState(false);

  const visibleProjects = projects.filter((p) => {
    if (onlySaved && !savedIds.includes(p.id)) return false;
    if (selectedArea !== 'all' && p.areaId !== selectedArea) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 md:px-6">
      <div className="rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
              Bhagalpur Verified Inventory
            </span>
            <h1 className="mt-1 text-2xl md:text-3xl font-extrabold tracking-tight text-[#0E1B2A]">
              Explore Verified Plots in Bhagalpur
            </h1>
            <p className="mt-1 text-xs md:text-sm text-[#667586]">
              Filter across Tilkamanjhi, Adampur, Barari, Zero Mile, Jicho Bypass, Mundichak,
              Sabour &amp; Jagdishpur.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOnlySaved(!onlySaved)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
              onlySaved
                ? 'border-[#BC831D] bg-[#F8EFE0] text-[#0D331E]'
                : 'border-[#E6ECEF] bg-[#FAFAF7] text-[#0E1B2A] hover:border-[#0D331E]/40'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${onlySaved ? 'fill-[#BC831D] text-[#BC831D]' : ''}`} />
            <span>Saved ({savedIds.length})</span>
          </button>
        </div>

        {/* Area Filter Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onAreaChange('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              selectedArea === 'all'
                ? 'bg-[#0D331E] text-white'
                : 'border border-[#E6ECEF] bg-[#FAFAF7] text-[#4E5C6A] hover:text-[#0E1B2A]'
            }`}
          >
            All 8 Areas
          </button>
          {BHAGALPUR_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => onAreaChange(area.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                selectedArea === area.id
                  ? 'bg-[#0D331E] text-white'
                  : 'border border-[#E6ECEF] bg-[#FAFAF7] text-[#4E5C6A] hover:text-[#0E1B2A]'
              }`}
            >
              {area.name}
            </button>
          ))}
        </div>
      </div>

      <VerifiedProjectsSection
        projects={visibleProjects}
        savedIds={savedIds}
        onToggleSave={onToggleSave}
        onSelectProject={onSelectProject}
        title={`${visibleProjects.length} Verified Plot${visibleProjects.length === 1 ? '' : 's'} Found`}
        showViewAll={false}
      />
    </div>
  );
};

export const TopAreasView: React.FC<{
  onSelectArea: (area: AreaInfo) => void;
}> = ({ onSelectArea }) => (
  <div className="mx-auto max-w-[1180px] px-4 py-8 md:px-6">
    <div className="mb-6 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-6 items-center rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
          8 Core Micro-Markets
        </span>
        <h1 className="mt-1 text-2xl md:text-3xl font-extrabold tracking-tight text-[#0E1B2A]">
          Top Real Estate Areas in Bhagalpur
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4E5C6A]">
          From established civic hubs like <strong>Tilkamanjhi</strong>,{' '}
          <strong>Adampur</strong> &amp; <strong>Mundichak</strong> to fast-appreciating growth
          belts like <strong>Zero Mile</strong>, <strong>Jicho Bypass</strong>,{' '}
          <strong>Barari</strong>, <strong>Sabour</strong> &amp; <strong>Jagdishpur</strong>.
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[#E6ECEF]">
        <img
          src="/images/bhagalpur-hero-map.jpg"
          alt="Bhagalpur Isometric Corridor Map"
          className="h-52 w-full object-cover"
        />
      </div>
    </div>

    <TopAreasSection
      areas={BHAGALPUR_AREAS}
      onSelectArea={onSelectArea}
      onViewAllAreas={() => {}}
      title="All 8 Bhagalpur Corridors"
      showViewAll={false}
    />
  </div>
);

export const DevelopmentsView: React.FC = () => (
  <div className="mx-auto max-w-[1180px] px-4 py-8 md:px-6">
    <div className="rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
      <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
        Infrastructure Catalysts
      </span>
      <h1 className="mt-1 text-2xl md:text-3xl font-extrabold tracking-tight text-[#0E1B2A]">
        Bhagalpur Growth Corridors &amp; Infrastructure
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[#4E5C6A]">
        Major highway, bridge, and bypass upgrades directly driving residential plot appreciation
        across Bhagalpur.
      </p>
    </div>

    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {DEVELOPMENT_CORRIDORS.map((item) => (
        <article
          key={item.id}
          className="rounded-[16px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]"
        >
          <div className="mb-4">
            <CorridorGraphic id={item.id} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#F8EFE0] px-3 py-1 text-[11px] font-bold text-[#0D331E]">
              {item.corridor}
            </span>
            <span className="rounded-full border border-[#E6ECEF] bg-[#FAFAF7] px-2.5 py-0.5 text-[10px] font-bold text-[#BC831D]">
              {item.status}
            </span>
          </div>

          <h2 className="mt-3 text-lg font-extrabold text-[#0E1B2A]">{item.title}</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#4E5C6A]">{item.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#EEF2F4] pt-3">
            {item.impactAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1 rounded-md bg-[#E6F0EA] px-2.5 py-1 text-[11px] font-bold text-[#0D331E]"
              >
                <MapPin className="h-3 w-3" />
                {area}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </div>
);

export const CompareView: React.FC<{ onSelectArea: (area: AreaInfo) => void }> = ({
  onSelectArea,
}) => {
  const [sqFt, setSqFt] = useState(720);

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 md:px-6 space-y-6">
      <div className="rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
          Side-by-Side Micro-Market Analysis
        </span>
        <h1 className="mt-1 text-2xl md:text-3xl font-extrabold tracking-tight text-[#0E1B2A]">
          Bhagalpur ke Areas Compare Karein
        </h1>
        <p className="mt-1 text-sm text-[#667586]">
          Sabhi 8 areas ka Katha rate (720 sq. ft./Katha), per sq. ft. rate, infrastructure aur
          growth ek saath dekhein.
        </p>
      </div>

      <CompareAreasSection showFullTableByDefault onSelectArea={onSelectArea} />

      {/* Quick Bhagalpur Katha / Decimal / Sq. Ft. Converter */}
      <div className="rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
        <div className="flex items-center gap-2 text-[#0D331E]">
          <Calculator className="h-5 w-5" />
          <h2 className="text-lg font-extrabold text-[#0E1B2A]">
            Bhagalpur Plot Naap Converter (720 Sq. Ft. = 1 Katha)
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <label
              htmlFor="sqft-input"
              className="block text-xs font-bold text-[#4E5C6A] mb-1.5"
            >
              Plot Area (Sq. Ft. mein)
            </label>
            <input
              id="sqft-input"
              type="number"
              min={180}
              max={20000}
              value={sqFt}
              onChange={(e) => setSqFt(Math.max(0, Number(e.target.value)))}
              className="w-full rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-4 py-2.5 text-sm font-bold text-[#0E1B2A] focus:border-[#0D331E] focus:outline-none"
            />
          </div>
          <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-4">
            <div className="text-[11px] font-bold text-[#667586]">Bhagalpur Katha (720 sq.ft / Katha)</div>
            <div className="mt-1 text-xl font-extrabold text-[#0D331E]">
              {(sqFt / 720).toFixed(2)} Katha
            </div>
          </div>
          <div className="rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-4">
            <div className="text-[11px] font-bold text-[#667586]">Decimal (435.6 sq.ft / Decimal)</div>
            <div className="mt-1 text-xl font-extrabold text-[#BC831D]">
              {(sqFt / 435.6).toFixed(2)} Decimal
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const GuidesView: React.FC = () => (
  <div className="mx-auto max-w-[1180px] px-4 py-8 md:px-6">
    <div className="rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
      <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
        Zameenlona Knowledge Desk
      </span>
      <h1 className="mt-1 text-2xl md:text-3xl font-extrabold tracking-tight text-[#0E1B2A]">
        Bhagalpur Plot Buyer Guides &amp; Legal Checklists
      </h1>
      <p className="mt-1 text-sm text-[#667586]">
        Practical verification steps for Bihar Bhumi, Khatiyan, Jamabandi, and area selection.
      </p>
    </div>

    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {BUYER_GUIDES.map((guide) => (
        <article
          key={guide.id}
          className="flex flex-col justify-between rounded-[16px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]"
        >
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-[#BC831D] uppercase">{guide.category}</span>
              <span className="text-[#667586]">{guide.readTime}</span>
            </div>
            <h2 className="mt-2 text-lg font-extrabold text-[#0E1B2A]">{guide.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#4E5C6A]">{guide.summary}</p>

            <ul className="mt-4 space-y-2 border-t border-[#EEF2F4] pt-4">
              {guide.checklist.map((point) => (
                <li key={point} className="flex items-start gap-2 text-xs text-[#0E1B2A]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#0D331E]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={buildWhatsAppLink(`Namaste Zameenlona! I read "${guide.title}" and want advisor assistance for buying a plot in Bhagalpur.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D331E] hover:text-[#BC831D]"
          >
            <span>Ask an Advisor on WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </article>
      ))}
    </div>
  </div>
);

export const AdvisoryContactView: React.FC<{ mode: 'advisory' | 'contact' }> = ({ mode }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredArea, setPreferredArea] = useState<string>('Zero Mile');
  const [budget, setBudget] = useState('₹25L – ₹50 Lakh');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 md:px-6 space-y-6">
      {mode === 'advisory' && <AdvisorySection />}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6">
        {/* Left Office Info */}
        <div className="rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)] flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#BC831D]">
              Bhagalpur Local Desk
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-[#0E1B2A]">
              {mode === 'advisory'
                ? 'Request Personalized Plot Advisory'
                : 'Contact Zameenlona Bhagalpur'}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#4E5C6A]">
              Schedule a site visit or legal paper inspection across Tilkamanjhi, Adampur, Barari,
              Zero Mile, Jicho Bypass, Mundichak, Sabour, and Jagdishpur.
            </p>

            <div className="mt-5 space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3.5">
                <MapPin className="h-5 w-5 shrink-0 text-[#0D331E]" />
                <div>
                  <div className="text-xs font-bold text-[#0E1B2A]">Bhagalpur Office</div>
                  <div className="text-xs text-[#667586]">
                    Near Tilka Manjhi Chowk &amp; Zero Mile Advisory Point, Bhagalpur, Bihar 812001
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3.5">
                <PhoneCall className="h-5 w-5 shrink-0 text-[#0D331E]" />
                <div>
                  <div className="text-xs font-bold text-[#0E1B2A]">Direct Phone &amp; WhatsApp</div>
                  <a
                    href={PHONE_HREF}
                    className="text-xs font-bold text-[#0D331E] hover:text-[#BC831D]"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] p-3.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#BC831D]" />
                <div>
                  <div className="text-xs font-bold text-[#0E1B2A]">Zero Hidden Brokerage</div>
                  <div className="text-xs text-[#667586]">
                    Transparent pricing, Khatiyan verification, and guided Registry support.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink(
                `Namaste Zameenlona! I am looking for a plot near ${preferredArea} in Bhagalpur (${budget}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#0D331E] px-5 text-sm font-bold text-white hover:bg-[#082314]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-[#E6ECEF] bg-[#FAFAF7] px-5 text-sm font-bold text-[#0E1B2A] hover:border-[#0D331E]"
            >
              <PhoneCall className="h-4 w-4 text-[#0D331E]" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        {/* Right Lead Form */}
        <div className="rounded-[18px] border border-[#E6ECEF] bg-white p-6 shadow-[0_10px_32px_rgba(6,31,51,0.04)]">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F0EA] text-[#0D331E]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#0E1B2A]">
                Advisory Request Received!
              </h2>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#4E5C6A]">
                Thank you, <strong>{name}</strong>. Our Bhagalpur advisor will reach out on{' '}
                <strong>{phone}</strong> with verified plot options in{' '}
                <strong>{preferredArea}</strong> ({budget}).
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                }}
                className="mt-5 rounded-lg border border-[#E6ECEF] px-4 py-2 text-xs font-bold text-[#0D331E] hover:bg-[#FAFAF7] cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-extrabold text-[#0E1B2A]">
                Book a Free Site Visit &amp; Shortlist
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4E5C6A] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amit Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-3.5 py-2.5 text-sm text-[#0E1B2A] focus:border-[#0D331E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4E5C6A] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-3.5 py-2.5 text-sm text-[#0E1B2A] focus:border-[#0D331E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4E5C6A] mb-1">
                    Preferred Bhagalpur Area
                  </label>
                  <select
                    value={preferredArea}
                    onChange={(e) => setPreferredArea(e.target.value)}
                    className="w-full rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-3.5 py-2.5 text-sm font-medium text-[#0E1B2A] focus:border-[#0D331E] focus:outline-none"
                  >
                    {BHAGALPUR_AREAS.map((area) => (
                      <option key={area.id} value={area.name}>
                        {area.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4E5C6A] mb-1">
                    Budget Range
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-xl border border-[#E6ECEF] bg-[#FAFAF7] px-3.5 py-2.5 text-sm font-medium text-[#0E1B2A] focus:border-[#0D331E] focus:outline-none"
                  >
                    <option value="Under ₹25 Lakh">Under ₹25 Lakh</option>
                    <option value="₹25L – ₹50 Lakh">₹25L – ₹50 Lakh</option>
                    <option value="₹50L – ₹1 Crore">₹50L – ₹1 Crore</option>
                    <option value="₹1 Crore+">₹1 Crore+</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#0D331E] text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#082314] cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Get Verified Plot Options</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
