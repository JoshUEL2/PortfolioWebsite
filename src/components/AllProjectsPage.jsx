import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ALL_PROJECTS, GAME_FILTER_DISCIPLINES } from '../data/allProjectsData';
import { getAssetUrl, isSpecificRepo } from '../utils/assetUrl';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';

export default function AllProjectsPage({ onBackToHome, onSelectProject }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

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

        <span className="text-xs font-mono text-[#7b8494]">
          Showing {filteredProjects.length} of {ALL_PROJECTS.length} projects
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

        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="w-4 h-4 text-[#7b8494] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Search projects by title, engine, shader, or mechanic"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#11141b] border border-white/[0.12] focus:border-sky-400 text-sm text-white placeholder:text-[#7b8494] focus:outline-none focus:ring-2 focus:ring-sky-400/30 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search query"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7b8494] hover:text-white cursor-pointer p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-white/[0.08]">
        {GAME_FILTER_DISCIPLINES.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                audioEngine.playTick(600, 250);
                setActiveFilter(filter.id);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? 'bg-slate-100 text-slate-950 font-semibold'
                  : 'bg-[#11141b] text-[#b4bcc8] hover:text-white border border-white/[0.09] hover:border-white/25'
              }`}
            >
              <span>{filter.label}</span>
              <span className={`font-mono text-[11px] ${isActive ? 'text-slate-600' : 'text-[#7b8494]'}`}>
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-[#11141b] border border-white/[0.08] rounded-xl p-8">
          <p className="text-[#b4bcc8] text-sm mb-4">No projects matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-white text-slate-950 text-xs font-semibold cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const videoSrc = project.videoPreview || project.video;
            const isLiveDemo =
              Boolean(project.links?.demo) && project.links.demo.startsWith('/games/');

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0.9, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(index * 0.015, 0.1) }}
                className="group rounded-xl bg-[#11141b] border border-white/[0.09] hover:border-white/[0.22] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  {/* Unobstructed 16:10 thumbnail — zero overlay badges */}
                  <button
                    type="button"
                    onClick={() =>
                      onSelectProject({
                        ...project,
                        initialLightboxIndex: videoSrc ? null : 0
                      })
                    }
                    aria-label={`Inspect ${project.title}`}
                    className="w-full block aspect-[16/10] bg-black overflow-hidden cursor-pointer border-b border-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                  >
                    {videoSrc ? (
                      <SafeVideoPlayer
                        src={videoSrc}
                        poster={project.image}
                        title={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    ) : (
                      <img
                        src={getAssetUrl(project.image)}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        loading="lazy"
                      />
                    )}
                  </button>

                  <div className="p-5">
                    <p className="text-[11px] font-mono text-[#7b8494] mb-1.5 leading-snug">
                      <span className="text-sky-400/90">{project.categoryLabel}</span>
                      <span className="mx-1.5">·</span>
                      <span>{project.dates}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                    >
                      <h2 className="text-lg font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors font-['Space_Grotesk',sans-serif] leading-snug">
                        {project.title}
                      </h2>
                    </button>

                    <p className="text-xs font-mono text-[#7b8494] mt-1 mb-2.5 leading-snug">
                      {project.engine}
                    </p>

                    <p className="text-xs sm:text-sm text-[#b4bcc8] leading-relaxed">
                      {project.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-white/[0.07] flex items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-3 text-[#b4bcc8]">
                    {project.links?.itch && (
                      <a href={project.links.itch} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        Itch.io
                      </a>
                    )}
                    {isLiveDemo && (
                      <a href={getAssetUrl(project.links.demo)} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        Play
                      </a>
                    )}
                    {isSpecificRepo(project.links?.github) && (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        Source
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 font-medium text-sky-400 hover:text-sky-300 cursor-pointer shrink-0"
                  >
                    <span>Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
