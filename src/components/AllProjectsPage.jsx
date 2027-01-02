import { useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ALL_PROJECTS, GAME_FILTER_DISCIPLINES } from '../data/allProjectsData';
import { getAssetUrl, isSpecificRepo } from '../utils/assetUrl';
import { getProjectTheme } from '../utils/projectThemes';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';
import {
  EdgeGlowFrame,
  MorphSearchBar,
  OdometerNumber,
  TactileTabPill,
  StaggerGroup,
  StaggerItem
} from './MotionPrimitives';
import { EASE_OUT } from '../utils/motionConstants';

const FILTER_ACCENTS = {
  all: '#38bdf8',
  gameplay: '#22d3ee',
  'vr-physics': '#f43f5e',
  'shaders-art': '#38bdf8',
  'level-design': '#10b981',
  narrative: '#f59e0b',
  marketing: '#10b981',
  playable: '#e11d48'
};

export default function AllProjectsPage({
  searchQuery = '',
  onSearchChange,
  onBackToHome,
  onSelectProject
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return ALL_PROJECTS.filter((proj) => {
      let matchesFilter = true;
      if (activeFilter === 'playable') {
        matchesFilter = Boolean(proj.links?.itch || proj.links?.demo);
      } else if (activeFilter === 'marketing') {
        matchesFilter = Boolean(proj.marketingSite);
      } else if (activeFilter !== 'all') {
        matchesFilter = proj.category === activeFilter;
      }

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        proj.title.toLowerCase().includes(q) ||
        proj.shortDesc.toLowerCase().includes(q) ||
        proj.engine.toLowerCase().includes(q) ||
        (proj.role && proj.role.toLowerCase().includes(q)) ||
        (proj.categoryLabel && proj.categoryLabel.toLowerCase().includes(q)) ||
        (proj.tools && proj.tools.some((t) => t.toLowerCase().includes(q))) ||
        (proj.highlights && proj.highlights.some((h) => h.toLowerCase().includes(q)))
      );
    });
  }, [searchQuery, activeFilter]);

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/[0.08]">
        <button
          type="button"
          onClick={() => {
            audioEngine.playTick();
            onBackToHome();
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#b4bcc8] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to portfolio</span>
        </button>

        <span className="text-xs font-mono text-[#848e9f] flex items-center gap-1.5">
          Showing <OdometerNumber value={filteredProjects.length} className="text-white font-semibold" /> of {ALL_PROJECTS.length} projects
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif]">
            Project Archive
          </h1>
          <p className="text-[#b4bcc8] text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Every playable build, shader study, level blockout, companion site, and design document in one searchable list.
          </p>
        </div>

        <MorphSearchBar
          value={searchQuery}
          onChange={(val) => onSearchChange?.(val)}
          defaultExpanded={true}
          expandedWidth="w-full lg:w-80"
          placeholder="Search title, engine, shader..."
        />
      </div>

      {/* Filter tabs with shared-layout spring pill */}
      <div className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-white/[0.08]">
        {GAME_FILTER_DISCIPLINES.map((filter) => {
          const isActive = activeFilter === filter.id;
          const accent = FILTER_ACCENTS[filter.id] || '#38bdf8';
          return (
            <motion.button
              key={filter.id}
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={{ duration: 0.12, ease: EASE_OUT }}
              onClick={() => {
                audioEngine.playTick(600, 250);
                setActiveFilter(filter.id);
              }}
              className={`relative px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-2 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? 'text-white border-transparent'
                  : 'bg-[#10141d] text-[#b4bcc8] hover:text-white border-white/[0.09] hover:border-white/25'
              }`}
            >
              {isActive && <TactileTabPill layoutId="archiveFilterPill" accentColor={accent} />}
              <span className="relative z-10">{filter.label}</span>
              <span
                className="relative z-10 font-mono text-[11px]"
                style={{ color: isActive ? accent : '#848e9f' }}
              >
                {filter.count}
              </span>
            </motion.button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-[#10141d] border border-white/[0.08] rounded-xl p-8">
          <p className="text-[#b4bcc8] text-sm mb-4">No projects matched your search.</p>
          <button
            type="button"
            onClick={() => {
              onSearchChange?.('');
              setActiveFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <StaggerGroup
          groupKey={`${activeFilter}-${searchQuery}`}
          staggerDelay={0.03}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => {
            const videoSrc = project.videoPreview || project.video;
            const isLiveDemo =
              Boolean(project.links?.demo) && project.links.demo.startsWith('/games/');
            const theme = getProjectTheme(project.id);
            const accentHex = theme.accentHex || '#38bdf8';

            return (
              <StaggerItem key={project.id} className="h-full">
                <EdgeGlowFrame
                  accentColor={accentHex}
                  className={`group h-full rounded-xl border overflow-hidden transition-all hover:-translate-y-0.5 ${theme.compactContainerClass}`}
                >
                  <article className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProject({
                            ...project,
                            initialLightboxIndex: videoSrc ? null : 0
                          })
                        }
                        aria-label={`Inspect ${project.title}`}
                        className="w-full block aspect-[16/10] bg-black overflow-hidden cursor-pointer border-b border-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                      >
                        {videoSrc ? (
                          <SafeVideoPlayer
                            src={videoSrc}
                            poster={project.image}
                            title={project.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        ) : (
                          <img
                            src={getAssetUrl(project.image)}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                            loading="lazy"
                          />
                        )}
                      </button>

                      <div className="p-5">
                        <p className="text-[11px] font-mono text-[#848e9f] mb-1.5 leading-snug">
                          <span style={{ color: accentHex }}>{project.categoryLabel}</span>
                          <span className="mx-1.5">·</span>
                          <span>{project.dates}</span>
                        </p>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                        >
                          <h2 className="text-lg font-bold text-white tracking-tight group-hover:text-sky-200 transition-colors font-['Space_Grotesk',sans-serif] leading-snug">
                            {project.title}
                          </h2>
                        </button>

                        <p className="text-xs font-mono text-[#848e9f] mt-1 mb-2.5 leading-snug">
                          {project.engine}
                        </p>

                        <p className="text-xs sm:text-sm text-[#b4bcc8] leading-relaxed">
                          {project.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs">
                      <div className="flex flex-wrap items-center gap-3">
                        {project.links?.itch && (
                          <a href={project.links.itch} target="_blank" rel="noopener noreferrer" className="text-rose-300 hover:text-rose-200 font-medium transition-colors">
                            Itch.io
                          </a>
                        )}
                        {isLiveDemo && (
                          <a href={getAssetUrl(project.links.demo)} target="_blank" rel="noopener noreferrer" className="text-sky-300 hover:text-sky-200 font-medium transition-colors">
                            Play
                          </a>
                        )}
                        {isSpecificRepo(project.links?.github) && (
                          <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-[#b4bcc8] hover:text-white transition-colors">
                            Source
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 font-semibold cursor-pointer shrink-0 transition-transform group-hover:translate-x-0.5"
                        style={{ color: accentHex }}
                      >
                        <span>Breakdown</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                </EdgeGlowFrame>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      )}
    </div>
  );
}
