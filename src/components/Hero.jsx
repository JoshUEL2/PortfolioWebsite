import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, HERO_REELS, PROJECTS } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assetUrl';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';

export default function Hero({ onExploreClick, onSelectProject }) {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeReel = HERO_REELS[activeReelIdx] || HERO_REELS[0];

  const handleOpenReelProject = () => {
    audioEngine.playSweep();
    if (!onSelectProject) return;
    const found = PROJECTS.find((p) => p.id === activeReel.projectId);
    if (found) {
      onSelectProject({
        ...found,
        initialPhaseIndex: activeReel.phaseIndex ?? 0
      });
    }
  };

  return (
    <section
      id="home"
      className="pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Identity, pitch, and 2 actions */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            <p className="text-xs font-mono text-[#b4bcc8] tracking-wide mb-3.5">
              Technical Game Designer · Unreal Engine 5 · London
            </p>

            <h1 className="text-3xl sm:text-4xl xl:text-[2.95rem] font-bold tracking-tight text-white mb-4 font-['Space_Grotesk',sans-serif] leading-[1.08]">
              I build gameplay physics, custom shaders, and engine tools.
            </h1>

            <p className="text-sm sm:text-base text-[#b4bcc8] mb-7 leading-relaxed max-w-xl">
              I&apos;m <span className="text-white font-medium">Josh Johnson</span>, an elected School Representative at the University of East London. I override UE5 planar gravity for 360° pipe racing (92% First-Class), write custom HLSL shaders, and build OpenXR VR locomotion and Python pipeline tools.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <button
                type="button"
                onClick={onExploreClick}
                className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Explore work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href={PERSONAL_INFO.itch}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-slate-100 font-medium text-sm border border-white/15 hover:border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Play on Itch.io
              </a>

              {PERSONAL_INFO.cv && (
                <a
                  href={getAssetUrl(PERSONAL_INFO.cv)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-2 text-sm font-medium text-[#b4bcc8] hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors"
                >
                  CV (PDF)
                </a>
              )}
            </div>

            {/* Flat hairline-separated stats row (zero boxes, zero truncation) */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-4 pt-5 border-t border-white/[0.09]">
              {PERSONAL_INFO.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-white font-['Space_Grotesk',sans-serif] leading-tight whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-200 mt-1 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-[#7b8494] mt-0.5 leading-snug">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Clean 16:10 showreel player without fake OS window chrome */}
          <div className="lg:col-span-6 space-y-3">
            <button
              type="button"
              onClick={handleOpenReelProject}
              aria-label={`Open ${activeReel.title} case study`}
              className="block w-full text-left rounded-xl overflow-hidden bg-black border border-white/[0.1] hover:border-white/25 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                <SafeVideoPlayer
                  src={activeReel.video}
                  poster={activeReel.poster}
                  title={activeReel.title}
                  className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-500"
                />
              </div>

              <div className="px-4 py-3.5 bg-[#11141b] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-mono text-[#7b8494]">
                    {activeReel.code}
                  </div>
                  <h2 className="text-base font-bold text-white font-['Space_Grotesk',sans-serif] leading-snug mt-0.5">
                    {activeReel.title}
                  </h2>
                  <p className="text-xs text-[#b4bcc8] mt-0.5 leading-snug">
                    {activeReel.subtitle}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 group-hover:text-sky-300 shrink-0">
                  <span>Case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>

            {/* Simple 4-item reel switcher */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {HERO_REELS.map((reel, idx) => {
                const isSelected = idx === activeReelIdx;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playTick(600 + idx * 80, 200);
                      setActiveReelIdx(idx);
                    }}
                    className={`px-3 py-2.5 text-left transition-colors cursor-pointer border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? 'border-sky-400 text-white bg-white/[0.03]'
                        : 'border-white/[0.08] text-[#7b8494] hover:text-slate-200 hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-sky-400/90">
                      0{idx + 1}
                    </div>
                    <div className="text-xs font-medium leading-snug mt-0.5">
                      {reel.title.replace(' Remastered', '')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
