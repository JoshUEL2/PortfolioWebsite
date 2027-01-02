import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, Plus, Minus } from 'lucide-react';
import { DISSERTATION_RESEARCH } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assetUrl';
import { audioEngine } from '../utils/audioEngine';
import {
  ArcSwap,
  MorphText,
  TactileTabPill,
  OdometerNumber,
  BlurIconSwap
} from './MotionPrimitives';

export default function ResearchSection() {
  const [deckMode, setDeckMode] = useState('framework');
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [backstoryGroup, setBackstoryGroup] = useState('groupA');
  const [showRefs, setShowRefs] = useState(false);
  const [renderLightboxIdx, setRenderLightboxIdx] = useState(null);

  const slides =
    deckMode === 'framework'
      ? DISSERTATION_RESEARCH.frameworkSlides || []
      : DISSERTATION_RESEARCH.proposalSlides || [];
  const currentSlide = slides[activeSlideIdx] || slides[0];

  const renders = DISSERTATION_RESEARCH.protagonist?.renders || [];
  const benchmarks = DISSERTATION_RESEARCH.auditBenchmarks || [];
  const downloads = DISSERTATION_RESEARCH.downloads || [];

  useEffect(() => {
    if (renderLightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setRenderLightboxIdx(null);
      else if (e.key === 'ArrowRight') {
        setRenderLightboxIdx((prev) => (prev + 1) % renders.length);
      } else if (e.key === 'ArrowLeft') {
        setRenderLightboxIdx((prev) => (prev - 1 + renders.length) % renders.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [renderLightboxIdx, renders.length]);

  const handleSwitchDeck = (mode) => {
    audioEngine.playTick(680, 220);
    setSlideDir(mode === 'proposal' ? 1 : -1);
    setDeckMode(mode);
    setActiveSlideIdx(0);
  };

  const handlePrevSlide = () => {
    audioEngine.playTick(700, 300);
    setSlideDir(-1);
    setActiveSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    audioEngine.playTick(700, 300);
    setSlideDir(1);
    setActiveSlideIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="research"
      className="bg-editorial-paper border-t border-[#c89d66]/30 py-20 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="border-t border-b border-[#c89d66]/35 py-3 mb-10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-wider text-[#c89d66]">
          <span>BA (Hons) Game Design Dissertation</span>
          <span className="text-[#a8a29e]">MS6033 · University of East London · Route B</span>
        </div>

        <div className="pb-12 mb-12 border-b border-white/[0.1] space-y-6">
          <div className="max-w-4xl">
            <p className="text-xs font-mono text-[#c89d66] mb-3">
              {DISSERTATION_RESEARCH.status}
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#f5f2eb] tracking-tight font-['Newsreader',Georgia,serif] leading-[1.12]">
              {DISSERTATION_RESEARCH.title}
            </h2>
            <p className="text-lg sm:text-xl text-[#d6cec2] italic font-['Newsreader',Georgia,serif] mt-3 leading-relaxed">
              {DISSERTATION_RESEARCH.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {downloads.map((dl) => (
              <a
                key={dl.href}
                href={getAssetUrl(dl.href)}
                download
                onClick={() => audioEngine.playPop()}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d66] ${
                  dl.primary
                    ? 'bg-[#c89d66] hover:bg-[#d6ad77] text-[#111110] shadow-md shadow-amber-950/30'
                    : 'bg-[#1a1815] hover:bg-[#24211c] text-[#e7e2d8] border border-[#c89d66]/30 hover:border-[#c89d66]/60'
                }`}
              >
                {dl.label}
              </a>
            ))}
          </div>

          <p className="text-xs text-[#a8a29e]">
            Public editions with student IDs, private emails, and share tokens removed.
          </p>
        </div>

        {/* Section I: Abstract & slide deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 mb-14 border-b border-white/[0.1]">
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#c89d66]">
              Abstract &amp; research question
            </h3>
            <p className="text-[#e7e2d8] text-sm sm:text-[15px] leading-[1.75]">
              {DISSERTATION_RESEARCH.abstract}
            </p>

            <blockquote className="pl-4 border-l-2 border-[#c89d66] text-[#d6cec2] font-['Newsreader',Georgia,serif] italic text-base leading-relaxed">
              &ldquo;When racial heritage is coded only through visual ambiguity without explicit narrative canon, players default to assuming whiteness or racial neutrality (Dietrich, 2013).&rdquo;
            </blockquote>

            <div className="pt-3 border-t border-white/[0.08]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#c89d66] mb-1.5">
                Research question
              </div>
              <p className="text-sm sm:text-[15px] font-['Newsreader',Georgia,serif] italic text-[#e7e2d8] leading-relaxed">
                &ldquo;{DISSERTATION_RESEARCH.researchQuestion}&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#141311] border border-[#c89d66]/35 overflow-hidden shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08]">
                <span className="text-xs font-mono text-[#c89d66] flex items-center gap-1.5">
                  <MorphText textKey={deckMode}>
                    {deckMode === 'framework' ? 'Term 1 Framework deck' : 'Initial Proposal deck'}
                  </MorphText>
                  <span>·</span>
                  <OdometerNumber value={activeSlideIdx + 1} className="text-[#f5f2eb]" />
                  <span>/ {slides.length}</span>
                </span>

                <div className="inline-flex items-center p-0.5 rounded-lg bg-black/40 border border-white/10 gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => handleSwitchDeck('framework')}
                    className={`relative px-2.5 py-1 rounded-md cursor-pointer ${
                      deckMode === 'framework' ? 'text-[#f5f2eb]' : 'text-[#a8a29e] hover:text-white'
                    }`}
                  >
                    {deckMode === 'framework' && <TactileTabPill layoutId="researchDeckPill" accentColor="#c89d66" />}
                    <span className="relative z-10">Framework (7)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchDeck('proposal')}
                    className={`relative px-2.5 py-1 rounded-md cursor-pointer ${
                      deckMode === 'proposal' ? 'text-[#f5f2eb]' : 'text-[#a8a29e] hover:text-white'
                    }`}
                  >
                    {deckMode === 'proposal' && <TactileTabPill layoutId="researchDeckPill" accentColor="#c89d66" />}
                    <span className="relative z-10">Proposal (6)</span>
                  </button>
                </div>
              </div>

              <div className="relative aspect-[16/9] bg-black flex items-center justify-center overflow-hidden">
                {currentSlide && (
                  <ArcSwap itemKey={currentSlide.src} direction={slideDir} className="w-full h-full">
                    <img
                      src={getAssetUrl(currentSlide.src)}
                      alt={currentSlide.caption}
                      className="w-full h-full object-contain"
                    />
                  </ArcSwap>
                )}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="absolute left-3 p-2 rounded-md bg-black/80 hover:bg-[#c89d66] text-[#f5f2eb] hover:text-[#111110] transition-colors cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="absolute right-3 p-2 rounded-md bg-black/80 hover:bg-[#c89d66] text-[#f5f2eb] hover:text-[#111110] transition-colors cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="px-4 py-3 border-t border-white/[0.08] text-xs font-['Newsreader',Georgia,serif] italic text-[#d6cec2]">
                <MorphText textKey={currentSlide?.src || 'none'}>{currentSlide?.caption}</MorphText>
              </div>

              <div className={`grid gap-2 p-3 border-t border-white/[0.08] ${slides.length === 7 ? 'grid-cols-7' : 'grid-cols-6'}`}>
                {slides.map((s, idx) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => {
                      audioEngine.playTick(600 + idx * 50, 180);
                      setSlideDir(idx > activeSlideIdx ? 1 : -1);
                      setActiveSlideIdx(idx);
                    }}
                    className={`rounded overflow-hidden aspect-[16/9] border cursor-pointer transition-opacity ${
                      idx === activeSlideIdx ? 'border-[#c89d66] opacity-100' : 'border-white/10 opacity-45 hover:opacity-85'
                    }`}
                    aria-label={`View slide ${idx + 1}`}
                  >
                    <img src={getAssetUrl(s.src)} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section II: Hypotheses & audit benchmarks */}
        <div className="pb-14 mb-14 border-b border-white/[0.1]">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#c89d66] mb-6">
            Hypotheses (H1–H4) &amp; Phase 1 audit findings
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
            {DISSERTATION_RESEARCH.hypotheses.map((hyp) => (
              <div key={hyp.number} className="p-5 rounded-xl bg-[#141311] border border-[#c89d66]/25 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#c89d66] font-bold">{hyp.number}</span>
                  <span className={hyp.status === 'Testing Term 2' ? 'text-sky-300' : 'text-emerald-300'}>
                    {hyp.status}
                  </span>
                </div>
                <div className="text-xs font-mono text-[#e5c18d]">{hyp.stat}</div>
                <h4 className="text-lg font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                  {hyp.title}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#d6cec2] leading-relaxed">
                  {hyp.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-6 sm:p-8 rounded-xl bg-[#141311] border border-[#c89d66]/25">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#c89d66]">
                <span>Audit rate vs. census benchmarks (% of n = 91 humans)</span>
                <span className="text-[#a8a29e]">0% – 18%</span>
              </div>

              <div className="space-y-3.5">
                {benchmarks.map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="text-[#f5f2eb]">{row.label}</span>
                      <span className="font-mono text-[#e5c18d] shrink-0">
                        {row.value.toFixed(row.decimals ?? 1)}%{' '}
                        <span className="text-[#a8a29e]">{row.note}</span>
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-black/60 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min(100, (row.value / 18) * 100)}%`,
                          backgroundColor: row.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 divide-y divide-white/[0.08]">
              {DISSERTATION_RESEARCH.auditStats.map((st) => (
                <div key={st.label} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="text-2xl font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                    {st.value}
                  </div>
                  <div className="text-xs font-mono text-[#c89d66] mt-0.5">{st.label}</div>
                  <p className="text-xs text-[#d6cec2] mt-1 leading-relaxed">{st.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section III: Phase 2 MetaHuman protagonist */}
        <div className="pb-14 mb-14 border-b border-white/[0.1]">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#c89d66] mb-6">
            Phase 2 protagonist: {DISSERTATION_RESEARCH.protagonist.name} (UE5 MetaHuman)
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {renders.map((r, idx) => (
                  <button
                    key={r.src}
                    type="button"
                    onClick={() => {
                      audioEngine.playTick();
                      setRenderLightboxIdx(idx);
                    }}
                    className="group rounded-lg overflow-hidden bg-[#505050] border border-white/[0.1] hover:border-[#c89d66] transition-colors text-left cursor-pointer"
                  >
                    <div className="aspect-square w-full overflow-hidden">
                      <img
                        src={getAssetUrl(r.src)}
                        alt={r.label}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-2.5 bg-[#141311] border-t border-white/[0.08] flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-medium text-[#f5f2eb] leading-snug">{r.label}</div>
                        <div className="text-[10px] font-mono text-[#a8a29e] leading-snug">{r.spec}</div>
                      </div>
                      <ZoomIn className="w-3.5 h-3.5 text-[#c89d66] shrink-0" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/[0.08]">
                {DISSERTATION_RESEARCH.protagonist.rules.map((rule) => (
                  <div key={rule.title}>
                    <div className="text-[11px] font-mono text-[#c89d66]">{rule.tag}</div>
                    <div className="text-sm font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif] mt-0.5">
                      {rule.title}
                    </div>
                    <p className="text-xs text-[#d6cec2] leading-relaxed mt-1">{rule.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-xl bg-[#141311] border border-[#c89d66]/30 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <div>
                  <div className="text-[11px] font-mono text-[#c89d66] mb-1">
                    Matched backstory pairs
                  </div>
                  <h4 className="text-xl font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                    {DISSERTATION_RESEARCH.protagonist.headline}
                  </h4>
                </div>
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-black/45 border border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playTick(680, 200);
                      setBackstoryGroup('groupA');
                    }}
                    className={`relative px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                      backstoryGroup === 'groupA' ? 'text-[#f5f2eb]' : 'text-[#a8a29e] hover:text-white'
                    }`}
                  >
                    {backstoryGroup === 'groupA' && <TactileTabPill layoutId="researchGroupPill" accentColor="#c89d66" />}
                    <span className="relative z-10">Group A: Dual-heritage</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playTick(620, 200);
                      setBackstoryGroup('groupB');
                    }}
                    className={`relative px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                      backstoryGroup === 'groupB' ? 'text-[#f5f2eb]' : 'text-[#a8a29e] hover:text-white'
                    }`}
                  >
                    {backstoryGroup === 'groupB' && <TactileTabPill layoutId="researchGroupPill" accentColor="#38bdf8" />}
                    <span className="relative z-10">Group B: Control</span>
                  </button>
                </div>
              </div>

              <p className="text-xs font-mono text-[#e5c18d]">
                <MorphText textKey={`cond-${backstoryGroup}`}>
                  {backstoryGroup === 'groupA'
                    ? 'Odd birth months: explicitly names Black-British (Jamaican) and White-British heritage.'
                    : 'Even birth months: same stakes and length, no racial or ethnic heritage cues.'}
                </MorphText>
              </p>

              <p className="text-sm text-[#e7e2d8] leading-[1.8] font-['Newsreader',Georgia,serif]">
                <MorphText textKey={`story-${backstoryGroup}`}>
                  {backstoryGroup === 'groupA'
                    ? DISSERTATION_RESEARCH.protagonist.groupABackstory
                    : DISSERTATION_RESEARCH.protagonist.groupBBackstory}
                </MorphText>
              </p>

              <p className="pt-3 border-t border-white/[0.08] text-xs text-[#a8a29e] leading-relaxed">
                Grounded in Root (1996) and Phillips (2022). Both groups rate the same three MetaHuman stills so visual differences never confound backstory scores.
              </p>
            </div>
          </div>
        </div>

        {/* Section IV: Phase 3 survey & timeline */}
        <div className="pb-14 mb-10 border-b border-white/[0.1]">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#c89d66] mb-6">
            Phase 3 survey, ethics &amp; Term 2 plan
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DISSERTATION_RESEARCH.phase3Cards.map((card) => (
              <div key={card.title} className="p-6 rounded-xl bg-[#141311] border border-[#c89d66]/25 space-y-3">
                <div className="text-[11px] font-mono text-[#c89d66]">{card.badge}</div>
                <h4 className="text-xl font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                  {card.title}
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#d6cec2] leading-relaxed">
                  {card.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#c89d66] mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Section V: Collapsible bibliography with BlurIconSwap */}
        <div className="border-t border-b border-white/[0.1] py-4">
          <button
            type="button"
            aria-expanded={showRefs}
            onClick={() => setShowRefs(!showRefs)}
            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
          >
            <span className="text-sm font-mono text-[#c89d66]">
              References ({DISSERTATION_RESEARCH.references.length} Harvard sources)
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a8a29e]">
              <BlurIconSwap iconKey={showRefs ? 'minus' : 'plus'}>
                {showRefs ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </BlurIconSwap>
              <span>{showRefs ? 'Hide' : 'Show'}</span>
            </span>
          </button>

          <AnimatePresence>
            {showRefs && (
              <motion.ul
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 pt-4 border-t border-white/[0.08] space-y-2 text-xs sm:text-sm text-[#d6cec2] font-['Newsreader',Georgia,serif] leading-relaxed"
              >
                {DISSERTATION_RESEARCH.references.map((ref, idx) => (
                  <li key={idx} className="pl-4 border-l border-[#c89d66]/35">
                    {ref}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Render lightbox */}
      <AnimatePresence>
        {renderLightboxIdx !== null && renders[renderLightboxIdx] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={renders[renderLightboxIdx].label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRenderLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 sm:p-8"
          >
            <div onClick={(e) => e.stopPropagation()} className="relative max-w-2xl w-full rounded-xl bg-[#141311] border border-[#c89d66]/40 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
                <div>
                  <div className="text-sm font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                    {renders[renderLightboxIdx].label}
                  </div>
                  <div className="text-[11px] font-mono text-[#a8a29e]">
                    {renders[renderLightboxIdx].spec}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRenderLightboxIdx(null)}
                  className="p-2 rounded-lg text-white hover:bg-white/10 cursor-pointer"
                  aria-label="Close render preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative bg-[#505050]">
                <img
                  src={getAssetUrl(renders[renderLightboxIdx].src)}
                  alt={renders[renderLightboxIdx].label}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
                <button
                  type="button"
                  onClick={() => setRenderLightboxIdx((renderLightboxIdx - 1 + renders.length) % renders.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-md bg-black/80 hover:bg-[#c89d66] text-white hover:text-[#111110] cursor-pointer"
                  aria-label="Previous render"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setRenderLightboxIdx((renderLightboxIdx + 1) % renders.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-md bg-black/80 hover:bg-[#c89d66] text-white hover:text-[#111110] cursor-pointer"
                  aria-label="Next render"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
