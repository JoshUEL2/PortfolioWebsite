import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import ResearchSection from './components/ResearchSection';
import Competencies from './components/Competencies';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { PROJECTS } from './data/portfolioData';

const AllProjectsPage = lazy(() => import('./components/AllProjectsPage'));
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal'));

const SECTION_HASHES = {
  '#projects': 'portfolio',
  '#portfolio': 'portfolio',
  '#research': 'research',
  '#toolkit': 'toolkit',
  '#about': 'about',
  '#contact': 'contact',
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentView, setCurrentView] = useState('featured');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  const findProjectByKey = useCallback((key) => {
    if (!key) return null;
    const clean = key.toLowerCase().trim();
    return (
      PROJECTS.find(
        (p) => p.id.toLowerCase() === clean || p.slug?.toLowerCase() === clean
      ) || null
    );
  }, []);

  useEffect(() => {
    let scrollTimer;

    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#all-projects') {
        setCurrentView('all-projects');
        setSelectedProject(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (SECTION_HASHES[hash]) {
        const targetId = SECTION_HASHES[hash];
        setCurrentView('featured');
        setSelectedProject(null);
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else if (hash.startsWith('#project=')) {
        const key = decodeURIComponent(hash.replace('#project=', ''));
        const found = findProjectByKey(key);
        if (found) setSelectedProject(found);
      } else if (hash === '') {
        setSelectedProject(null);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => {
      clearTimeout(scrollTimer);
      window.removeEventListener('hashchange', handleHash);
    };
  }, [findProjectByKey]);

  const handleSelectProject = (proj) => {
    if (!proj) {
      setSelectedProject(null);
      if (window.location.hash.startsWith('#project=')) {
        history.pushState('', document.title, window.location.pathname + window.location.search);
      }
      return;
    }
    const slug = proj.slug || proj.id;
    const enriched = findProjectByKey(slug) || proj;
    const initialPhaseIndex = proj.initialPhaseIndex ?? proj.initialVersionIndex ?? 0;

    setSelectedProject({
      ...enriched,
      initialPhaseIndex,
      initialVersionIndex: initialPhaseIndex,
      initialLightboxIndex: proj.initialLightboxIndex ?? null,
    });
    history.pushState(
      '',
      document.title,
      `${window.location.pathname}${window.location.search}#project=${slug}`
    );
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setSelectedProject(null);
    if (view === 'all-projects') {
      history.pushState('', document.title, `${window.location.pathname}${window.location.search}#all-projects`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      history.pushState('', document.title, window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGlobalSearch = (query) => {
    setGlobalSearchQuery(query);
    if (currentView !== 'all-projects') {
      handleViewChange('all-projects');
    }
  };

  const handleExploreClick = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090b10] text-[#f4f5f7] overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="relative flex flex-col min-h-screen">
          <Navbar
            currentView={currentView}
            onViewChange={handleViewChange}
            searchQuery={globalSearchQuery}
            onSearchSubmit={handleGlobalSearch}
          />

          {currentView === 'all-projects' ? (
            <main className="flex-1 bg-studio-hero">
              <Suspense
                fallback={
                  <div className="min-h-screen pt-32 text-center text-slate-400 text-sm">
                    Loading projects...
                  </div>
                }
              >
                <AllProjectsPage
                  searchQuery={globalSearchQuery}
                  onSearchChange={setGlobalSearchQuery}
                  onSelectProject={handleSelectProject}
                  onBackToHome={() => {
                    setGlobalSearchQuery('');
                    handleViewChange('featured');
                  }}
                />
              </Suspense>
            </main>
          ) : (
            <main className="flex-1">
              <Hero
                onExploreClick={handleExploreClick}
                onSelectProject={handleSelectProject}
              />

              <ProjectShowcase
                onSelectProject={handleSelectProject}
                onViewAllProjects={() => handleViewChange('all-projects')}
              />

              <ResearchSection />

              <Competencies />

              <AboutSection />

              <ContactSection />
            </main>
          )}

          <Footer />
        </div>

        <AnimatePresence>
          {selectedProject && (
            <Suspense fallback={null}>
              <CaseStudyModal
                key={`${selectedProject.id}-${selectedProject.initialPhaseIndex ?? 0}`}
                project={selectedProject}
                onClose={() => handleSelectProject(null)}
              />
            </Suspense>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
