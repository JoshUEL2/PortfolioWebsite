import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import { TactileTabPill, StaggerGroup, StaggerItem, OdometerNumber } from './MotionPrimitives';
import { EASE_OUT } from '../utils/motionConstants';

const CATEGORY_ACCENTS = {
  gameplay: '#22d3ee',
  'vr-physics': '#f43f5e',
  'shaders-art': '#38bdf8',
  'level-design': '#10b981',
  narrative: '#f59e0b'
};

export default function ProjectShowcase({ onSelectProject, onViewAllProjects }) {
  const [activeCategory, setActiveCategory] = useState('gameplay');
  const shouldReduceMotion = useReducedMotion();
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
          <span>Full archive (<OdometerNumber value={PROJECTS.length} />)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Discipline tabs with shared-layout spring pill */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#0e121a] border border-white/[0.08] mb-10">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const accent = CATEGORY_ACCENTS[cat.id] || '#38bdf8';
          const count = PROJECTS.filter((p) => p.category === cat.id).length;

          return (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.12, ease: EASE_OUT }}
              className={`relative px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive ? 'text-white' : 'text-[#848e9f] hover:text-slate-200'
              }`}
            >
              {isActive && <TactileTabPill layoutId="disciplineTabPill" accentColor={accent} />}
              <span className="relative z-10">{cat.label}</span>
              <span
                className="relative z-10 text-xs font-mono"
                style={{ color: isActive ? accent : '#848e9f' }}
              >
                {count}
              </span>
            </motion.button>
          );
        })}
      </div>

      <StaggerGroup groupKey={activeCategory} staggerDelay={0.06} className="space-y-8">
        {categoryProjects.map((project) => (
          <StaggerItem key={project.id}>
            <ProjectCard
              project={project}
              onSelectProject={onSelectProject}
            />
          </StaggerItem>
        ))}
      </StaggerGroup>

      <div className="mt-14 p-6 sm:p-8 rounded-xl bg-[#0f141e] border border-sky-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white font-['Space_Grotesk',sans-serif]">
            Explore all {PROJECTS.length} builds and design docs
          </h3>
          <p className="text-sm text-[#b4bcc8] mt-1">
            Filter playable prototypes, shader studies, level blockouts, and companion web portals in one searchable grid.
          </p>
        </div>

        <motion.button
          type="button"
          onClick={onViewAllProjects}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-colors cursor-pointer shrink-0 shadow-lg shadow-sky-950/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          <span>Browse full archive</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </section>
  );
}
