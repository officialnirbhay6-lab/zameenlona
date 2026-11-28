import { useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SearchTrustBar } from './components/SearchTrustBar';
import { TopAreasSection } from './components/TopAreasSection';
import { VerifiedProjectsSection } from './components/VerifiedProjectsSection';
import { WhyZameenlonaSection } from './components/WhyZameenlonaSection';
import { CompareAreasSection } from './components/CompareAreasSection';
import { AdvisorySection } from './components/AdvisorySection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import {
  AdvisoryContactView,
  CompareView,
  DevelopmentsView,
  GuidesView,
  PlotsExplorerView,
  TopAreasView,
} from './components/SubViews';
import { BHAGALPUR_AREAS, VERIFIED_PROJECTS } from './data/bhagalpurData';
import { AreaInfo, NavTab, PlotProject, SearchFilterState } from './types/realEstate';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [filters, setFilters] = useState<SearchFilterState>({
    area: 'all',
    budget: 'all',
    size: 'all',
    verifiedOnly: true,
  });
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedAreaModal, setSelectedAreaModal] = useState<AreaInfo | null>(null);
  const [selectedProjectModal, setSelectedProjectModal] = useState<PlotProject | null>(null);

  const navigateTo = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredProjects = useMemo(() => {
    return VERIFIED_PROJECTS.filter((project) => {
      if (filters.verifiedOnly && !project.verified) return false;
      if (filters.area !== 'all' && project.areaId !== filters.area) return false;
      if (filters.budget === 'under-25' && project.priceNumericLakhs >= 25) return false;
      if (
        filters.budget === '25-50' &&
        (project.priceNumericLakhs < 25 || project.priceNumericLakhs >= 50)
      ) {
        return false;
      }
      if (
        filters.budget === '50-100' &&
        (project.priceNumericLakhs < 50 || project.priceNumericLakhs >= 100)
      ) {
        return false;
      }
      if (filters.budget === '100-plus' && project.priceNumericLakhs < 100) return false;

      if (filters.size === 'up-to-720' && project.sizeNumericSqFt > 720) return false;
      if (
        filters.size === '720-1080' &&
        (project.sizeNumericSqFt < 720 || project.sizeNumericSqFt > 1080)
      ) {
        return false;
      }
      if (filters.size === '1080-plus' && project.sizeNumericSqFt < 1080) return false;

      return true;
    });
  }, [filters]);

  const handleSearchSubmit = () => {
    if (activeTab !== 'home') {
      setActiveTab('home');
    }
    setTimeout(() => {
      const target = document.getElementById('verified-projects');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const hasActiveFilter =
    filters.area !== 'all' || filters.budget !== 'all' || filters.size !== 'all';

  // On the default homepage, display top 4 curated projects (or all filtered matches when filtering)
  const homeProjects = hasActiveFilter ? filteredProjects : filteredProjects.slice(0, 4);

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-[#FAFAF7] text-[#0E1B2A]">
      {/* Subtle Ambient Soft-Blur Orbs for Frosted Glassmorphism Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute top-[38%] -left-24 h-96 w-96 rounded-full bg-[#CFE4D5]/45 blur-3xl" />
        <div className="absolute top-[55%] right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#F5E4C6]/45 blur-3xl" />
        <div className="absolute bottom-[8%] left-[25%] h-80 w-80 rounded-full bg-[#DCECE1]/40 blur-3xl" />
      </div>

      <Navbar activeTab={activeTab} onNavigate={navigateTo} />

      <main className="relative z-[1] flex-1">
        {activeTab === 'home' && (
          <>
            <HeroSection
              onSelectAreaById={(id) => {
                const area = BHAGALPUR_AREAS.find((a) => a.id === id);
                if (area) setSelectedAreaModal(area);
              }}
            />

            <SearchTrustBar
              filters={filters}
              onChange={setFilters}
              onSearchSubmit={handleSearchSubmit}
            />

            <div className="mx-auto max-w-[1180px] px-4 pb-10 pt-7 md:px-6">
              {/* All 8 Requested Bhagalpur Areas */}
              <TopAreasSection
                areas={BHAGALPUR_AREAS}
                onSelectArea={(area) => setSelectedAreaModal(area)}
                onViewAllAreas={() => navigateTo('top-areas')}
              />

              {/* Verified Projects */}
              <VerifiedProjectsSection
                projects={homeProjects}
                savedIds={savedIds}
                onToggleSave={toggleSave}
                onSelectProject={(project) => setSelectedProjectModal(project)}
                onViewAllProjects={() => navigateTo('plots')}
                title={
                  hasActiveFilter
                    ? `Matching Verified Projects (${homeProjects.length})`
                    : 'Verified Projects'
                }
              />

              {/* Why Zameenlona? */}
              <WhyZameenlonaSection />

              {/* Compare Areas */}
              <CompareAreasSection
                onFullCompareClick={() => navigateTo('compare')}
                onSelectArea={(area) => setSelectedAreaModal(area)}
              />

              {/* Advisory in 4 Simple Steps */}
              <AdvisorySection />

              {/* Bottom CTA Banner */}
              <CtaBanner />
            </div>
          </>
        )}

        {activeTab === 'plots' && (
          <PlotsExplorerView
            projects={VERIFIED_PROJECTS}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelectProject={(project) => setSelectedProjectModal(project)}
            selectedArea={filters.area}
            onAreaChange={(area) => setFilters((prev) => ({ ...prev, area }))}
          />
        )}

        {activeTab === 'top-areas' && (
          <TopAreasView onSelectArea={(area) => setSelectedAreaModal(area)} />
        )}

        {activeTab === 'developments' && <DevelopmentsView />}

        {activeTab === 'compare' && (
          <CompareView onSelectArea={(area) => setSelectedAreaModal(area)} />
        )}

        {activeTab === 'advisory' && <AdvisoryContactView mode="advisory" />}

        {activeTab === 'guides' && <GuidesView />}

        {activeTab === 'contact' && <AdvisoryContactView mode="contact" />}
      </main>

      <Footer onNavigate={navigateTo} />

      <DetailModal
        area={selectedAreaModal}
        project={selectedProjectModal}
        areaProjects={
          selectedAreaModal
            ? VERIFIED_PROJECTS.filter((p) => p.areaId === selectedAreaModal.id)
            : []
        }
        onClose={() => {
          setSelectedAreaModal(null);
          setSelectedProjectModal(null);
        }}
        onSelectProject={(p) => {
          setSelectedAreaModal(null);
          setSelectedProjectModal(p);
        }}
      />
    </div>
  );
}

export default App;
