import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ProjectShowcase({ onSelectProject, onViewAllProjects }) {
  const [activeCategory, setActiveCategory] = useState('gameplay');
  const categoryProjects = PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto w-full"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif]">
            Selected Work
          </h2>
          <p className="text-[#b4bcc8] text-sm sm:text-base mt-2 leading-relaxed">
            Pick a discipline to inspect playable builds, phase comparisons, companion web portals, and shipped code.
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAllProjects}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer shrink-0 self-start md:self-auto"
        >
          <span>Full archive ({PROJECTS.length})</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Clean underline discipline tabs */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/[0.09] mb-10">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const count = PROJECTS.filter((p) => p.category === cat.id).length;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`pb-3 text-sm font-medium transition-colors cursor-pointer border-b-2 -mb-[1px] flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? 'text-white border-sky-400'
                  : 'text-[#7b8494] hover:text-slate-200 border-transparent'
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-xs font-mono text-[#7b8494]">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeCategory}
        initial={{ opacity: 0.85, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="space-y-8"
      >
        {categoryProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelectProject={onSelectProject}
          />
        ))}
      </motion.div>

      <div className="mt-14 pt-8 border-t border-white/[0.09] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#b4bcc8]">
          Want to search all {PROJECTS.length} builds, shader experiments, level blockouts, and design docs in one place?
        </p>

        <button
          type="button"
          onClick={onViewAllProjects}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span>Browse full archive</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
