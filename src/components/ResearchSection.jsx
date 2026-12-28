import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  FileText,
  Presentation,
  FileSpreadsheet,
  FolderArchive,
  ChevronLeft,
  ChevronRight,
  Library,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  BarChart3,
  Clock,
  ZoomIn,
  X
} from 'lucide-react';
import { DISSERTATION_RESEARCH } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assetUrl';
import { audioEngine } from '../utils/audioEngine';

export default function ResearchSection() {
  const [deckMode, setDeckMode] = useState('framework'); // 'framework' | 'proposal'
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [backstoryGroup, setBackstoryGroup] = useState('groupA'); // 'groupA' | 'groupB'
  const [showRefs, setShowRefs] = useState(false);
  const [renderLightboxIdx, setRenderLightboxIdx] = useState(null);

  const slides =
    deckMode === 'framework'
      ? DISSERTATION_RESEARCH.frameworkSlides || []
      : DISSERTATION_RESEARCH.proposalSlides || [];
  const currentSlide = slides[activeSlideIdx] || slides[0];

  const renders = DISSERTATION_RESEARCH.protagonist?.renders || [];
  const benchmarks = DISSERTATION_RESEARCH.auditBenchmarks || [];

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
    setDeckMode(mode);
    setActiveSlideIdx(0);
  };

  const handlePrevSlide = () => {
    audioEngine.playTick(700, 300);
    setActiveSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    audioEngine.playTick(700, 300);
    setActiveSlideIdx((prev) => (prev + 1) % slides.length);
  };

  const downloads = DISSERTATION_RESEARCH.downloads || [];

  return (
    <section id="research" className="relative w-full overflow-hidden">
      {/* Smooth Top Atmospheric Blend into Obsidian Editorial Surface */}
      <div className="h-20 w-full bg-gradient-to-b from-transparent to-[#090b10] pointer-events-none" />

      {/* Editorial Monograph Section */}
      <div className="bg-editorial-paper border-t border-[#c89d66]/25 pt-20 pb-20 relative">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Formal Academic Journal Masthead Bar */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="border-t-2 border-b border-[#c89d66]/45 py-3.5 mb-12 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em] text-[#c89d66]"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-3.5 h-3.5 text-[#c89d66]" />
              <span>ACADEMIC RESEARCH &amp; BA (HONS) GAME DESIGN DISSERTATION</span>
            </div>
            <div className="text-[#a8a29e]">
              MS6033 • UNIVERSITY OF EAST LONDON • ROUTE B (PRACTICE-AS-RESEARCH)
            </div>
          </motion.div>

          {/* Editorial Title & Full Sanitised Download Dock */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-8 pb-12 mb-12 border-b border-[#e7e2d8]/15"
          >
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#c89d66] mb-3">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{DISSERTATION_RESEARCH.status}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-[#f5f2eb] tracking-tight font-['Newsreader',Georgia,serif] leading-[1.12]">
                {DISSERTATION_RESEARCH.title}
              </h2>
              <p className="text-lg sm:text-xl text-[#d6cec2] italic font-['Newsreader',Georgia,serif] mt-3 leading-relaxed">
                {DISSERTATION_RESEARCH.subtitle}
              </p>
            </div>

            {/* Sanitised Public Manuscript & Proof-of-Concept Downloads (Zero Private Links or IDs) */}
            <div className="flex flex-wrap items-center gap-2.5">
              {downloads.map((dl) => {
                const Icon =
                  dl.kind === 'slides'
                    ? Presentation
                    : dl.kind === 'xlsx'
                    ? FileSpreadsheet
                    : dl.kind === 'zip'
                    ? FolderArchive
                    : FileText;
                const isPrimary = dl.primary;
                return (
                  <a
                    key={dl.href}
                    href={getAssetUrl(dl.href)}
                    download
                    onClick={() => audioEngine.playPop()}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d66] ${
                      isPrimary
                        ? 'bg-[#c89d66] hover:bg-[#d6ad77] text-[#111110] font-bold shadow-md'
                        : 'bg-[#1c1b19] hover:bg-[#272522] text-[#f5f2eb] border border-[#c89d66]/35'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isPrimary ? 'text-[#111110]' : 'text-[#c89d66]'}`} />
                    <span>{dl.label}</span>
                  </a>
                );
              })}
            </div>
            <p className="text-[11px] font-mono text-[#a8a29e] -mt-4">
              Public research editions: all student IDs, private links, emails, and external share tokens have been stripped prior to publication.
            </p>
          </motion.div>

          {/* SECTION I: Abstract, Research Question & Dual Slide Deck Viewer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 mb-14 border-b border-[#e7e2d8]/15">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-5 space-y-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c89d66] font-bold">
                  Section I // Abstract &amp; Research Question
                </span>
                <div className="h-[1px] flex-1 bg-[#c89d66]/25" />
              </div>

              <p className="text-[#e7e2d8] text-sm sm:text-base leading-[1.8] font-normal">
                {DISSERTATION_RESEARCH.abstract}
              </p>

              <blockquote className="p-5 bg-[#181715] border-l-2 border-[#c89d66] text-[#d6cec2] font-['Newsreader',Georgia,serif] italic text-base leading-relaxed">
                &ldquo;When racial heritage is coded only through visual ambiguity without explicit narrative canon, players default to assuming whiteness or racial neutrality (Dietrich, 2013).&rdquo;
              </blockquote>

              <div className="p-5 rounded-xl bg-[#171614] border border-[#c89d66]/35 text-[#f5f2eb]">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#c89d66] mb-1.5 font-bold">
                  Central Research Question
                </div>
                <div className="text-sm sm:text-[15px] font-['Newsreader',Georgia,serif] italic text-[#e7e2d8] leading-relaxed">
                  &ldquo;{DISSERTATION_RESEARCH.researchQuestion}&rdquo;
                </div>
              </div>
            </motion.div>

            {/* Dual Presentation Deck Plate */}
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-7"
            >
              <div className="rounded-xl bg-[#161514] border border-[#c89d66]/35 overflow-hidden shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0d0c0b] border-b border-[#c89d66]/25">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#c89d66]">
                    FIG. 1.{activeSlideIdx + 1} // {deckMode === 'framework' ? 'TERM 1 FRAMEWORK DECK' : 'INITIAL PROPOSAL DECK'}
                  </span>
                  <div className="inline-flex items-center bg-[#181715] p-0.5 rounded-lg border border-[#c89d66]/25 gap-0.5">
                    <button
                      type="button"
                      onClick={() => handleSwitchDeck('framework')}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase cursor-pointer transition-colors ${
                        deckMode === 'framework'
                          ? 'bg-[#c89d66] text-[#111110]'
                          : 'text-[#a8a29e] hover:text-white'
                      }`}
                    >
                      Framework (7)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchDeck('proposal')}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase cursor-pointer transition-colors ${
                        deckMode === 'proposal'
                          ? 'bg-[#c89d66] text-[#111110]'
                          : 'text-[#a8a29e] hover:text-white'
                      }`}
                    >
                      Proposal (6)
                    </button>
                  </div>
                </div>

                <div className="relative aspect-[16/9] bg-[#0a0908] flex items-center justify-center">
                  {currentSlide && (
                    <img
                      src={getAssetUrl(currentSlide.src)}
                      alt={currentSlide.caption}
                      className="w-full h-full object-contain"
                    />
                  )}
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    className="absolute left-3 p-2.5 rounded-md bg-[#111110]/90 hover:bg-[#c89d66] text-[#f5f2eb] hover:text-[#111110] border border-[#c89d66]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d66]"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    className="absolute right-3 p-2.5 rounded-md bg-[#111110]/90 hover:bg-[#c89d66] text-[#f5f2eb] hover:text-[#111110] border border-[#c89d66]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d66]"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="px-4 py-3 bg-[#141312] border-t border-[#c89d66]/20 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-['Newsreader',Georgia,serif] italic text-[#d6cec2]">
                    {currentSlide?.caption}
                  </span>
                  <span className="font-mono text-[11px] text-[#a8a29e] shrink-0">
                    Slide {activeSlideIdx + 1} / {slides.length}
                  </span>
                </div>

                <div
                  className={`grid gap-2 p-3 bg-[#0d0c0b] border-t border-[#c89d66]/20 ${
                    slides.length === 7 ? 'grid-cols-7' : 'grid-cols-6'
                  }`}
                >
                  {slides.map((s, idx) => {
                    const isSelected = idx === activeSlideIdx;
                    return (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => {
                          audioEngine.playTick(600 + idx * 50, 180);
                          setActiveSlideIdx(idx);
                        }}
                        className={`rounded overflow-hidden aspect-[16/9] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d66] ${
                          isSelected
                            ? 'border-[#c89d66] ring-1 ring-[#c89d66]/60 opacity-100'
                            : 'border-white/10 opacity-50 hover:opacity-85'
                        }`}
                        title={s.caption}
                        aria-label={`View slide ${idx + 1}`}
                      >
                        <img
                          src={getAssetUrl(s.src)}
                          alt={`Slide ${idx + 1}`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* SECTION II: Four Hypotheses & Completed Phase 1 Empirical Audit Results */}
          <div className="pb-14 mb-14 border-b border-[#e7e2d8]/15">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c89d66] font-bold">
                Section II // Hypotheses (H1–H4) &amp; Phase 1 Empirical Audit Findings
              </span>
              <div className="h-[1px] flex-1 bg-[#c89d66]/25" />
            </div>

            {/* 4 Hypothesis Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
              {DISSERTATION_RESEARCH.hypotheses.map((hyp, idx) => (
                <motion.div
                  key={hyp.number}
                  initial={{ opacity: 1, y: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="p-5 rounded-xl bg-[#171614] border border-[#c89d66]/30 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#e7e2d8]/10">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#c89d66] font-bold">
                        {hyp.number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          hyp.status === 'Testing Term 2'
                            ? 'bg-sky-950/90 border border-sky-400/40 text-sky-200'
                            : 'bg-emerald-950/90 border border-emerald-500/40 text-emerald-300'
                        }`}
                      >
                        {hyp.status}
                      </span>
                    </div>
                    <div className="text-xs font-mono font-bold text-[#e5c18d] mb-2">
                      {hyp.stat}
                    </div>
                    <h3 className="text-lg font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif] mb-2">
                      {hyp.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#d6cec2] leading-relaxed">
                      {hyp.summary}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Phase 1 Completed Audit Data Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-6 sm:p-8 rounded-2xl bg-[#141311] border border-[#c89d66]/30">
              {/* Horizontal Benchmark Bar Chart */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#c89d66] font-bold">
                    <BarChart3 className="w-4 h-4" />
                    <span>Audit Rate vs. Official Census Benchmarks (% of n = 91 Humans)</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#a8a29e]">Scale: 0% – 18%</span>
                </div>

                <div className="space-y-3.5">
                  {benchmarks.map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-[#f5f2eb] font-medium">{row.label}</span>
                        <span className="font-mono font-bold text-[#e5c18d] shrink-0">
                          {row.value.toFixed(row.decimals ?? 1)}%{' '}
                          <span className="text-[#a8a29e] font-normal">{row.note}</span>
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-[#0a0908] border border-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.min(100, (row.value / 18) * 100)}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: row.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Key Audit Proof Metrics */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {DISSERTATION_RESEARCH.auditStats.map((st) => (
                  <div
                    key={st.label}
                    className="p-4 rounded-xl bg-[#0d0c0b] border border-[#c89d66]/25"
                  >
                    <div className="text-2xl font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                      {st.value}
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#c89d66] font-bold mt-1">
                      {st.label}
                    </div>
                    <div className="text-xs text-[#d6cec2] mt-1 leading-snug">
                      {st.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION III: Phase 2 Flagship Protagonist (Leo Bennett, UE5 MetaHuman) */}
          <div className="pb-14 mb-14 border-b border-[#e7e2d8]/15">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c89d66] font-bold">
                Section III // Phase 2 Flagship Protagonist: {DISSERTATION_RESEARCH.protagonist.name} (UE5 MetaHuman)
              </span>
              <div className="h-[1px] flex-1 bg-[#c89d66]/25" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* 3 Neutral 5600K Studio Renders */}
              <div className="lg:col-span-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {renders.map((r, idx) => (
                    <button
                      key={r.src}
                      type="button"
                      onClick={() => {
                        audioEngine.playTick();
                        setRenderLightboxIdx(idx);
                      }}
                      className="group relative rounded-xl overflow-hidden bg-[#505050] border border-[#c89d66]/35 hover:border-[#c89d66] transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d66]"
                    >
                      <div className="aspect-square w-full overflow-hidden">
                        <img
                          src={getAssetUrl(r.src)}
                          alt={r.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-2.5 bg-[#121110] border-t border-[#c89d66]/20 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-[#f5f2eb] truncate">{r.label}</div>
                          <div className="text-[10px] font-mono text-[#a8a29e] truncate">{r.spec}</div>
                        </div>
                        <ZoomIn className="w-3.5 h-3.5 text-[#c89d66] shrink-0" />
                      </div>
                    </button>
                  ))}
                </div>

                {/* 3 Visual Pipeline Rules */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DISSERTATION_RESEARCH.protagonist.rules.map((rule) => (
                    <div
                      key={rule.title}
                      className="p-4 rounded-xl bg-[#161513] border border-[#e7e2d8]/15"
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#c89d66] font-bold mb-1">
                        {rule.tag}
                      </div>
                      <div className="text-sm font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif] mb-1">
                        {rule.title}
                      </div>
                      <p className="text-xs text-[#d6cec2] leading-relaxed">{rule.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Group A vs Group B Matched Backstory Comparator */}
              <div className="lg:col-span-6 p-6 rounded-2xl bg-[#161513] border border-[#c89d66]/35 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#e7e2d8]/10">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#c89d66] font-bold mb-1">
                      Experimental Manipulation // Matched Narrative Pairs
                    </div>
                    <h3 className="text-xl font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                      {DISSERTATION_RESEARCH.protagonist.headline}
                    </h3>
                  </div>
                  <div className="inline-flex items-center p-1 rounded-lg bg-[#0d0c0b] border border-[#c89d66]/30 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playTick(680, 200);
                        setBackstoryGroup('groupA');
                      }}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                        backstoryGroup === 'groupA'
                          ? 'bg-[#c89d66] text-[#111110]'
                          : 'text-[#a8a29e] hover:text-white'
                      }`}
                    >
                      Group A: Dual-Heritage
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playTick(620, 200);
                        setBackstoryGroup('groupB');
                      }}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                        backstoryGroup === 'groupB'
                          ? 'bg-sky-600 text-white'
                          : 'text-[#a8a29e] hover:text-white'
                      }`}
                    >
                      Group B: Control
                    </button>
                  </div>
                </div>

                <div className="text-xs font-mono text-[#e5c18d] uppercase tracking-wider">
                  {backstoryGroup === 'groupA'
                    ? 'Shown to Odd Birth Months — Explicitly names Black-British (Jamaican) & White-British heritage'
                    : 'Shown to Even Birth Months — Identical stakes & length, zero racial or ethnic heritage cues'}
                </div>

                <p className="text-sm text-[#e7e2d8] leading-[1.8] font-['Newsreader',Georgia,serif]">
                  {backstoryGroup === 'groupA'
                    ? DISSERTATION_RESEARCH.protagonist.groupABackstory
                    : DISSERTATION_RESEARCH.protagonist.groupBBackstory}
                </p>

                <div className="pt-3 border-t border-[#e7e2d8]/10 text-xs text-[#a8a29e] leading-relaxed">
                  Grounded in <strong className="text-[#d6cec2]">Root (1996)</strong> (everyday bicultural warmth rather than tragedy) and <strong className="text-[#d6cec2]">Phillips (2022)</strong> (race-independent venue-saving stakes). Both conditions use the exact same 3 MetaHuman stills so visual differences never confound backstory scores.
                </div>
              </div>
            </div>
          </div>

          {/* SECTION IV: Phase 3 Experimental Survey, UK GDPR Art. 9 Safeguards & Term 2 Plan */}
          <div className="pb-14 mb-12 border-b border-[#e7e2d8]/15">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c89d66] font-bold">
                Section IV // Phase 3 Survey, Ethics Governance &amp; Term 2 Plan
              </span>
              <div className="h-[1px] flex-1 bg-[#c89d66]/25" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DISSERTATION_RESEARCH.phase3Cards.map((card, idx) => {
                const Icon = idx === 0 ? UserCheck : idx === 1 ? ShieldCheck : Clock;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 1, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="p-6 rounded-xl bg-[#151413] border border-[#e7e2d8]/15 hover:border-[#c89d66]/45 transition-colors flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#c89d66]">
                        {card.badge}
                      </span>
                      <Icon className="w-4 h-4 text-[#c89d66]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#f5f2eb] font-['Newsreader',Georgia,serif]">
                      {card.title}
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#d6cec2] leading-relaxed">
                      {card.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c89d66] mt-1.5 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* SECTION V: Complete Peer-Reviewed Literature & Census Bibliography (19 Sources) */}
          <div className="rounded-xl bg-[#111318] border border-[#c89d66]/30 p-4 sm:p-6">
            <button
              type="button"
              aria-expanded={showRefs}
              onClick={() => setShowRefs(!showRefs)}
              className="w-full min-h-[48px] py-2 flex items-center justify-between gap-4 text-left cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d66]"
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-[#c89d66] font-bold">
                <Library className="w-4 h-4 text-[#c89d66] shrink-0" />
                <span>
                  Section V // Peer-Reviewed Literature &amp; Census Sources ({DISSERTATION_RESEARCH.references.length} Harvard References)
                </span>
              </div>
              <span className="text-xs font-mono text-slate-300 hover:text-white shrink-0 px-2.5 py-1 rounded bg-white/5 border border-white/10">
                {showRefs ? 'Collapse [-]' : 'Expand [+]'}
              </span>
            </button>

            {showRefs && (
              <ul className="mt-5 pt-5 border-t border-[#e7e2d8]/15 space-y-2.5 text-xs sm:text-sm text-[#d6cec2] font-['Newsreader',Georgia,serif] leading-relaxed">
                {DISSERTATION_RESEARCH.references.map((ref, idx) => (
                  <li key={idx} className="pl-4 border-l border-[#c89d66]/40">
                    {ref}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Leo Bennett MetaHuman Renders */}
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
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl bg-[#111110] border border-[#c89d66]/45 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0908] border-b border-[#c89d66]/25">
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
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-black/80 hover:bg-[#c89d66] text-white hover:text-[#111110] cursor-pointer"
                  aria-label="Previous render"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setRenderLightboxIdx((renderLightboxIdx + 1) % renders.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-black/80 hover:bg-[#c89d66] text-white hover:text-[#111110] cursor-pointer"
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
