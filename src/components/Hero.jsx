import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Gamepad2, FileText } from 'lucide-react';
import { PERSONAL_INFO, HERO_REELS, PROJECTS } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assetUrl';
import { getProjectTheme } from '../utils/projectThemes';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';
import {
  EdgeGlowFrame,
  ArcSwap,
  MorphText,
  TactileTabPill,
  StaggerGroup,
  StaggerItem,
  OdometerNumber
} from './MotionPrimitives';
import { EASE_OUT } from '../utils/motionConstants';

export default function Hero({ onExploreClick, onSelectProject }) {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [reelDir, setReelDir] = useState(1);
  const [edgeActive, setEdgeActive] = useState(false);
  const edgeTimerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const activeReel = HERO_REELS[activeReelIdx] || HERO_REELS[0];
  const activeTheme = getProjectTheme(activeReel.projectId);
  const accentHex = activeTheme.accentHex || '#38bdf8';

  useEffect(() => {
    return () => {
      if (edgeTimerRef.current) window.clearTimeout(edgeTimerRef.current);
    };
  }, []);

  const handleSelectReel = (idx) => {
    if (idx === activeReelIdx) return;
    setReelDir(idx > activeReelIdx ? 1 : -1);
    setActiveReelIdx(idx);
    setEdgeActive(true);
    audioEngine.playTick(600 + idx * 80, 200);
    if (edgeTimerRef.current) window.clearTimeout(edgeTimerRef.current);
    edgeTimerRef.current = window.setTimeout(() => setEdgeActive(false), 900);
  };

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
      className="relative bg-studio-hero pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-white/[0.08] overflow-hidden"
    >
      {/* Dynamic ambient wash that crossfades to match the active showreel game */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(640px circle at 76% 44%, ${accentHex}24, transparent 62%), radial-gradient(480px circle at 18% 20%, rgba(56,189,248,0.08), transparent 60%)`
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Staggered intro, semantic CTAs, odometer stats */}
          <StaggerGroup className="lg:col-span-6 flex flex-col items-start text-left">
            <StaggerItem>
              <p className="text-xs font-mono tracking-wide mb-3.5" style={{ color: accentHex }}>
                Technical Game Designer · Unreal Engine 5 · London
              </p>
            </StaggerItem>

            <StaggerItem>
              <h1 className="text-3xl sm:text-4xl xl:text-[2.95rem] font-bold tracking-tight text-white mb-4 font-['Space_Grotesk',sans-serif] leading-[1.08]">
                I build gameplay physics, custom shaders, and engine tools.
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="text-sm sm:text-base text-[#b4bcc8] mb-7 leading-relaxed max-w-xl">
                I&apos;m <span className="text-white font-medium">Josh Johnson</span>, an elected School Representative at the University of East London. I override UE5 planar gravity for 360° pipe racing (92% First-Class), write custom HLSL shaders, and build OpenXR VR locomotion and Python pipeline tools.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <motion.button
                  type="button"
                  onClick={onExploreClick}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.12, ease: EASE_OUT }}
                  className="px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-sky-950/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>Explore work</span>
                  <ArrowDown className="w-4 h-4" />
                </motion.button>

                <motion.a
                  href={PERSONAL_INFO.itch}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.12, ease: EASE_OUT }}
                  className="px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition-colors flex items-center gap-2 shadow-lg shadow-rose-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Play on Itch.io</span>
                </motion.a>

                {PERSONAL_INFO.cv && (
                  <motion.a
                    href={getAssetUrl(PERSONAL_INFO.cv)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    transition={{ duration: 0.12, ease: EASE_OUT }}
                    className="px-4 py-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 border border-amber-400/35 text-sm font-medium transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>CV (PDF)</span>
                  </motion.a>
                )}
              </div>
            </StaggerItem>

            <StaggerItem className="w-full">
              <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-4 pt-5 border-t border-white/[0.1]">
                {PERSONAL_INFO.stats.map((stat) => {
                  const hasDigits = /\d/.test(stat.value);
                  return (
                    <div key={stat.label}>
                      <div className="text-xl font-bold text-white font-['Space_Grotesk',sans-serif] leading-tight whitespace-nowrap">
                        {hasDigits ? <OdometerNumber value={stat.value} /> : stat.value}
                      </div>
                      <div className="text-xs font-medium text-slate-200 mt-1 leading-snug">
                        {stat.label}
                      </div>
                      <div className="text-[11px] text-[#848e9f] mt-0.5 leading-snug">
                        {stat.sub}
                      </div>
                    </div>
                  );
                })}
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* RIGHT: Edge-glow showreel stage with ArcSwap + MorphText + TactileTabPill */}
          <div className="lg:col-span-6 space-y-3">
            <EdgeGlowFrame
              accentColor={accentHex}
              active={edgeActive}
              className="rounded-xl border border-white/[0.12] bg-[#0e121a] shadow-2xl"
            >
              <button
                type="button"
                onClick={handleOpenReelProject}
                aria-label={`Open ${activeReel.title} case study`}
                className="relative z-10 block w-full text-left rounded-xl overflow-hidden cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-black relative">
                  <img
                    src={getAssetUrl(activeReel.poster)}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none"
                  />
                  <ArcSwap itemKey={activeReel.id} direction={reelDir} className="relative z-10 w-full h-full">
                    <SafeVideoPlayer
                      src={activeReel.video}
                      poster={activeReel.poster}
                      title={activeReel.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </ArcSwap>
                </div>

                <div className="px-4 py-3.5 bg-[#10141d] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-mono" style={{ color: accentHex }}>
                      <MorphText textKey={`${activeReel.id}-code`}>{activeReel.code}</MorphText>
                    </div>
                    <h2 className="text-base font-bold text-white font-['Space_Grotesk',sans-serif] leading-snug mt-0.5">
                      <MorphText textKey={`${activeReel.id}-title`}>{activeReel.title}</MorphText>
                    </h2>
                    <p className="text-xs text-[#b4bcc8] mt-0.5 leading-snug">
                      <MorphText textKey={`${activeReel.id}-sub`}>{activeReel.subtitle}</MorphText>
                    </p>
                  </div>

                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold shrink-0 transition-transform group-hover:translate-x-0.5"
                    style={{ color: accentHex }}
                  >
                    <span>Case study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </EdgeGlowFrame>

            {/* 4-channel reel switcher with shared-layout spring pill */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {HERO_REELS.map((reel, idx) => {
                const isSelected = idx === activeReelIdx;
                const reelColor = getProjectTheme(reel.projectId).accentHex || '#38bdf8';
                return (
                  <motion.button
                    key={reel.id}
                    type="button"
                    onClick={() => handleSelectReel(idx)}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    className={`relative px-3 py-2.5 text-left rounded-lg transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? 'text-white border-transparent'
                        : 'border-white/[0.08] text-[#848e9f] hover:text-slate-200 hover:bg-white/[0.03]'
                    }`}
                  >
                    {isSelected && (
                      <TactileTabPill layoutId="heroReelPill" accentColor={reelColor} />
                    )}
                    <div className="relative z-10">
                      <div className="text-[10px] font-mono" style={{ color: isSelected ? reelColor : '#848e9f' }}>
                        0{idx + 1}
                      </div>
                      <div className="text-xs font-medium leading-snug mt-0.5">
                        {reel.title.replace(' Remastered', '')}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
