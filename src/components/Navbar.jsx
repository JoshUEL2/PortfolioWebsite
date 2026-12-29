import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ALL_PROJECTS } from '../data/allProjectsData';
import { getAssetUrl } from '../utils/assetUrl';
import { audioEngine } from '../utils/audioEngine';

export default function Navbar({ currentView = 'featured', onViewChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMuted, setIsMuted] = useState(() => audioEngine.isMuted());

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

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'bg-[#0a0c10]/95 backdrop-blur-md border-white/[0.1]'
            : 'bg-[#0a0c10]/85 border-white/[0.06]'
        }`}
      >
        <nav className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBrandClick}
            className="text-left text-sm sm:text-[15px] font-bold tracking-tight text-white hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 font-['Space_Grotesk',sans-serif] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
          >
            Josh Johnson
          </button>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = currentView === 'featured' && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xs ${
                    isActive
                      ? 'text-white border-sky-400'
                      : 'text-[#b4bcc8] hover:text-white border-transparent'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleOpenAllProjects}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xs ${
                currentView === 'all-projects'
                  ? 'text-white border-sky-400'
                  : 'text-[#b4bcc8] hover:text-white border-transparent'
              }`}
            >
              Archive ({ALL_PROJECTS.length})
            </button>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {PERSONAL_INFO.cv && (
              <a
                href={getAssetUrl(PERSONAL_INFO.cv)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:inline text-xs font-medium text-[#b4bcc8] hover:text-white transition-colors"
              >
                CV
              </a>
            )}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline text-xs font-medium text-[#b4bcc8] hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.itch}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline text-xs font-medium text-[#b4bcc8] hover:text-white transition-colors"
            >
              Itch.io
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline text-xs font-medium text-[#b4bcc8] hover:text-white transition-colors"
            >
              LinkedIn
            </a>

            <button
              type="button"
              onClick={handleToggleAudio}
              className="p-2 text-[#b4bcc8] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
              title={isMuted ? 'Enable interface audio' : 'Mute interface audio'}
              aria-label="Toggle interface audio"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#0a0c10] border-b border-white/[0.1] px-4 py-4 md:hidden"
          >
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
                className="w-full text-left py-2.5 px-2 text-sm font-semibold text-white border-b border-white/[0.06] cursor-pointer"
              >
                Archive ({ALL_PROJECTS.length})
              </button>

              <div className="pt-3 flex flex-wrap items-center gap-4 px-2 text-xs font-medium text-[#b4bcc8]">
                {PERSONAL_INFO.cv && (
                  <a href={getAssetUrl(PERSONAL_INFO.cv)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    CV (PDF)
                  </a>
                )}
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  GitHub
                </a>
                <a href={PERSONAL_INFO.itch} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Itch.io
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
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
