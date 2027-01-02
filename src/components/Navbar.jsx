import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ALL_PROJECTS } from '../data/allProjectsData';
import { getAssetUrl } from '../utils/assetUrl';
import { audioEngine } from '../utils/audioEngine';
import {
  SquashToggle,
  MorphSearchBar,
  BlurIconSwap,
  TactileTabPill
} from './MotionPrimitives';
import { EASE_OUT } from '../utils/motionConstants';

export default function Navbar({
  currentView = 'featured',
  onViewChange,
  searchQuery = '',
  onSearchSubmit
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMuted, setIsMuted] = useState(() => audioEngine.isMuted());
  const [draftSearch, setDraftSearch] = useState('');

  const displayedSearch = currentView === 'all-projects' ? searchQuery : draftSearch;

  useEffect(() => {
    const handleMuteChange = (e) => {
      setIsMuted(e.detail.isMuted);
    };
    window.addEventListener('portfolio_audio_mute_toggle', handleMuteChange);
    return () => window.removeEventListener('portfolio_audio_mute_toggle', handleMuteChange);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleToggleAudio = () => {
    const next = audioEngine.toggleMute();
    setIsMuted(next);
  };

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 24);

          if (currentView === 'featured') {
            const sections = ['home', 'portfolio', 'research', 'toolkit', 'about', 'contact'];
            for (const section of sections) {
              const el = document.getElementById(section);
              if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= 220 && rect.bottom >= 220) {
                  setActiveSection(section);
                  break;
                }
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const navLinks = [
    { id: 'portfolio', label: 'Work' },
    { id: 'research', label: 'Research' },
    { id: 'toolkit', label: 'Hardware' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleBrandClick = () => {
    audioEngine.playTick(900, 300);
    setMobileMenuOpen(false);
    if (currentView !== 'featured' && onViewChange) {
      onViewChange('featured');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id) => {
    audioEngine.playTick();
    setMobileMenuOpen(false);
    if (currentView !== 'featured' && onViewChange) {
      onViewChange('featured');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleOpenAllProjects = () => {
    audioEngine.playSweep();
    setMobileMenuOpen(false);
    if (onViewChange) {
      onViewChange('all-projects');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchChange = (val) => {
    setDraftSearch(val);
    if (currentView === 'all-projects') {
      onSearchSubmit?.(val);
    }
  };

  const handleSearchFormSubmit = (val) => {
    audioEngine.playSweep();
    onSearchSubmit?.(val);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'bg-[#090b10]/92 backdrop-blur-md border-white/[0.12]'
            : 'bg-[#090b10]/80 backdrop-blur-sm border-white/[0.06]'
        }`}
      >
        <nav className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBrandClick}
            className="text-left text-sm sm:text-[15px] font-bold tracking-tight text-white hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 font-['Space_Grotesk',sans-serif] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
          >
            Josh Johnson
          </button>

          <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {navLinks.map((link) => {
              const isActive = currentView === 'featured' && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg ${
                    isActive ? 'text-white' : 'text-[#b4bcc8] hover:text-white'
                  }`}
                >
                  {isActive && <TactileTabPill layoutId="navActivePill" accentColor="#38bdf8" />}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleOpenAllProjects}
              className={`relative px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg ${
                currentView === 'all-projects' ? 'text-white' : 'text-[#b4bcc8] hover:text-white'
              }`}
            >
              {currentView === 'all-projects' && (
                <TactileTabPill layoutId="navActivePill" accentColor="#38bdf8" />
              )}
              <span className="relative z-10">Archive ({ALL_PROJECTS.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 lg:gap-3.5 shrink-0">
            <div className="hidden sm:block">
              <MorphSearchBar
                value={displayedSearch}
                onChange={handleSearchChange}
                onSubmit={handleSearchFormSubmit}
                placeholder="Search games..."
                expandedWidth="w-40 lg:w-52"
              />
            </div>

            {PERSONAL_INFO.cv && (
              <a
                href={getAssetUrl(PERSONAL_INFO.cv)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:inline text-xs font-medium text-amber-200/85 hover:text-amber-200 transition-colors"
              >
                CV
              </a>
            )}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline text-xs font-medium text-[#b4bcc8] hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.itch}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline text-xs font-medium text-rose-300 hover:text-rose-200 transition-colors"
            >
              Itch.io
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline text-xs font-medium text-sky-300 hover:text-sky-200 transition-colors"
            >
              LinkedIn
            </a>

            <SquashToggle
              checked={!isMuted}
              onChange={handleToggleAudio}
              ariaLabel="Toggle interface audio effects"
              title={isMuted ? 'Enable interface audio' : 'Mute interface audio'}
              accentColor="#10b981"
              checkedIcon={<Volume2 className="w-3 h-3" />}
              uncheckedIcon={<VolumeX className="w-3 h-3" />}
            />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <BlurIconSwap iconKey={mobileMenuOpen ? 'close' : 'menu'}>
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </BlurIconSwap>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="fixed inset-x-0 top-16 z-40 bg-[#090b10]/98 backdrop-blur-md border-b border-white/[0.12] px-4 py-4 md:hidden"
          >
            <div className="mb-3 sm:hidden">
              <MorphSearchBar
                value={displayedSearch}
                onChange={handleSearchChange}
                onSubmit={(val) => {
                  setMobileMenuOpen(false);
                  handleSearchFormSubmit(val);
                }}
                defaultExpanded={true}
                expandedWidth="w-full"
                placeholder="Search games, shaders, engines..."
              />
            </div>

            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="w-full text-left py-2.5 px-2 text-sm font-medium text-slate-200 hover:text-white border-b border-white/[0.06] cursor-pointer"
                >
                  {link.label}
                </button>
              ))}

              <button
                type="button"
                onClick={handleOpenAllProjects}
                className="w-full text-left py-2.5 px-2 text-sm font-semibold text-sky-300 border-b border-white/[0.06] cursor-pointer"
              >
                Archive ({ALL_PROJECTS.length})
              </button>

              <div className="pt-3 flex flex-wrap items-center gap-4 px-2 text-xs font-medium">
                {PERSONAL_INFO.cv && (
                  <a href={getAssetUrl(PERSONAL_INFO.cv)} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200">
                    CV (PDF)
                  </a>
                )}
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-[#b4bcc8] hover:text-white">
                  GitHub
                </a>
                <a href={PERSONAL_INFO.itch} target="_blank" rel="noopener noreferrer" className="text-rose-300 hover:text-rose-200">
                  Itch.io
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-sky-300 hover:text-sky-200">
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
