import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronRight, X } from 'lucide-react';
import {
  PERSONAL_INFO,
  ACADEMIC_MODULES,
  DOSSIER_CREDENTIALS,
  SHOWCASE_EXHIBITIONS
} from '../data/portfolioData';
import { getAssetUrl } from '../utils/assetUrl';
import { EdgeGlowFrame, GenieModalShell } from './MotionPrimitives';

const CRED_ACCENTS = {
  theatre: '#f43f5e',
  governance: '#f59e0b',
  studio: '#22d3ee',
  editorial: '#eab308',
  cyber: '#10b981',
  robotics: '#38bdf8'
};

export default function AboutSection() {
  const [activeCredential, setActiveCredential] = useState(null);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [activeShowcaseSlide, setActiveShowcaseSlide] = useState(null);

  useEffect(() => {
    if (!activeCredential && !activeShowcaseSlide) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveCredential(null);
        setActiveShowcaseSlide(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCredential, activeShowcaseSlide]);

  const handleOpenCredential = (cred) => {
    setSelectedPhotoIdx(0);
    setActiveCredential(cred);
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-about-surface border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono text-sky-400 mb-2">About</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif]">
              Josh Johnson
            </h2>
            <p className="text-sm sm:text-base text-[#b4bcc8] mt-2 max-w-2xl leading-relaxed">
              London-based Technical Game Designer on a First-Class Honours track at the University of East London.
            </p>
          </div>

          <div className="text-xs font-mono text-emerald-300">
            London, UK · First-Class Honours track
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <blockquote className="pl-5 border-l-2 border-sky-400 text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk',sans-serif] leading-snug">
              &ldquo;If I don&apos;t know it, I learn it; if I need it, I make it.&rdquo;
            </blockquote>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#d6dbe3] leading-relaxed max-w-2xl">
              <p>
                When I needed upper-body motion capture in Unreal Engine 5 without a commercial studio rig, I fused an Xbox Kinect v2 with PSVR Move gyros over Python OSC into LiveLink. When I needed full-scale campus architecture, I learned RenderDoc extraction and baked 2,377 textures in Blender with a 23.999203° transform matrix. When UE5&apos;s default CharacterMovementComponent assumed flat planar gravity, I derived cylindrical surface normals and quaternion slerp for 360° pipe racing in <span className="text-white font-medium">Rastacats (92%, First-Class)</span>.
              </p>
              <p>
                As a mixed-race developer, I use games to build systems with authentic rulesets and widen who appears as playable leads. My final-year dissertation, <span className="text-white font-medium">&ldquo;Representing the Spectrum&rdquo;</span>, audits 100 commercial game characters and delivers an open-source MetaHuman protagonist pipeline with 3C/4A curl profiles and dual-heritage topology.
              </p>
              <p>
                Elected <span className="text-white font-medium">School Representative for Architecture, Computing &amp; Engineering</span> at UEL, I represent students across computing and games cohorts, sit on the Curriculum Review Board, and mentor peers weekly in Unreal Engine fundamentals.
              </p>
            </div>

            <div className="pt-6 border-t border-white/[0.09]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="text-sm font-semibold text-white">
                  First-Class Honours modules (UEL BA Game Design)
                </h3>
                <span className="text-xs font-mono text-emerald-300">
                  {ACADEMIC_MODULES.length} modules
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                {ACADEMIC_MODULES.map((mod) => (
                  <div
                    key={mod.name}
                    className="flex items-start justify-between gap-4 py-2 border-b border-white/[0.06] text-xs"
                  >
                    <span className="text-[#d6dbe3] leading-snug">{mod.name}</span>
                    <span className="font-mono font-semibold text-sky-400 shrink-0">{mod.mark}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {PERSONAL_INFO.cv && (
                <a
                  href={getAssetUrl(PERSONAL_INFO.cv)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-sky-950/50"
                >
                  Download CV (PDF)
                </a>
              )}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-sky-300 hover:text-sky-200 underline underline-offset-4 decoration-sky-400/35"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[#b4bcc8] hover:text-white underline underline-offset-4 decoration-white/25"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-white">Experience &amp; credentials</h3>
              <span className="text-xs font-mono text-[#848e9f]">Select to inspect</span>
            </div>

            {DOSSIER_CREDENTIALS.map((cred) => {
              const previewThumb = cred.images?.[0]?.src;
              const accent = CRED_ACCENTS[cred.theme] || '#38bdf8';
              return (
                <EdgeGlowFrame
                  key={cred.id}
                  accentColor={accent}
                  className="rounded-xl bg-[#0e121b] border border-white/[0.09] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenCredential(cred)}
                    className="relative z-10 w-full text-left p-4 flex items-start gap-3.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl"
                  >
                    {previewThumb && (
                      <img
                        src={getAssetUrl(previewThumb)}
                        alt={cred.title}
                        className="w-14 h-14 rounded-lg object-cover border shrink-0"
                        style={{ borderColor: `${accent}66` }}
                        loading="lazy"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-mono leading-snug" style={{ color: accent }}>
                        {cred.category}
                      </div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-sky-200 transition-colors mt-0.5 leading-snug">
                        {cred.title}
                      </h4>
                      <p className="text-xs text-[#b4bcc8] mt-1 leading-relaxed">
                        {cred.shortSummary}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#848e9f] group-hover:text-white shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </EdgeGlowFrame>
              );
            })}
          </div>
        </div>

        {/* Responsive exhibition gallery */}
        <div className="mt-16 pt-12 border-t border-white/[0.09]">
          <div className="max-w-3xl mb-8">
            <h3 className="text-2xl font-bold text-white font-['Space_Grotesk',sans-serif]">
              Exhibitions &amp; live showcases
            </h3>
            <p className="text-sm text-[#b4bcc8] mt-1.5 leading-relaxed">
              Includes the UEL Annual ACE Showcase 2026 (where Rastacats was the sole Level 5 project exhibited downstairs with Level 6 honours work, and Delirium VR ran in the VR suite) and the Summer VR Demonstration Series with Patrick Quinnell.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SHOWCASE_EXHIBITIONS.map((item) => (
              <EdgeGlowFrame
                key={item.id}
                accentColor="#f59e0b"
                className="rounded-xl overflow-hidden bg-[#10141d] border border-white/[0.09] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setActiveShowcaseSlide(item)}
                  className="relative z-10 w-full h-full text-left cursor-pointer group flex flex-col"
                >
                  <div className="aspect-video w-full overflow-hidden bg-black">
                    <img
                      src={getAssetUrl(item.src)}
                      alt={item.caption}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="text-[11px] font-mono text-amber-300/85 leading-snug">
                      {item.event}
                    </div>
                    <div className="text-xs font-semibold text-white group-hover:text-amber-200 transition-colors mt-1 leading-snug">
                      {item.highlight}
                    </div>
                  </div>
                </button>
              </EdgeGlowFrame>
            ))}
          </div>
        </div>
      </div>

      {/* Showcase photo lightbox with GenieModalShell */}
      <AnimatePresence>
        {activeShowcaseSlide && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeShowcaseSlide.highlight}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveShowcaseSlide(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <GenieModalShell
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-xl bg-[#10141d] border border-amber-400/35 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
                <div>
                  <div className="text-[11px] font-mono text-amber-300">
                    {activeShowcaseSlide.event} · {activeShowcaseSlide.location}
                  </div>
                  <h4 className="text-base font-bold text-white">{activeShowcaseSlide.highlight}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveShowcaseSlide(null)}
                  className="p-2 rounded-lg text-white hover:bg-white/10 cursor-pointer"
                  aria-label="Close showcase photo"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black flex items-center justify-center">
                <img
                  src={getAssetUrl(activeShowcaseSlide.src)}
                  alt={activeShowcaseSlide.caption}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="px-5 py-3.5 text-xs sm:text-sm text-[#d6dbe3] border-t border-white/[0.08]">
                {activeShowcaseSlide.caption}
              </div>
            </GenieModalShell>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Credential detail modal with GenieModalShell */}
      <AnimatePresence>
        {activeCredential && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-modal-title"
            key={activeCredential.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setActiveCredential(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            {(() => {
              const photos = activeCredential.images || [];
              const currentPhoto = photos.length > 0 ? photos[selectedPhotoIdx] || photos[0] : null;
              const isGovernance = activeCredential.theme === 'governance';
              const accent = CRED_ACCENTS[activeCredential.theme] || '#38bdf8';

              return (
                <GenieModalShell
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-5xl rounded-xl bg-[#10141d] border overflow-hidden my-auto shadow-2xl"
                >
                  <div
                    className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 border-b border-white/[0.08]"
                    style={{ borderTop: `2px solid ${accent}` }}
                  >
                    <div>
                      <div className="text-xs font-mono" style={{ color: accent }}>
                        {activeCredential.category}
                      </div>
                      <h3
                        id="credential-modal-title"
                        className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk',sans-serif] mt-1"
                      >
                        {activeCredential.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#b4bcc8] mt-0.5">
                        {activeCredential.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveCredential(null)}
                      className="p-2 rounded-lg text-[#b4bcc8] hover:text-white hover:bg-white/10 cursor-pointer"
                      aria-label="Close credential dossier"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto bg-[#090b10]">
                    {isGovernance ? (
                      <div className="space-y-6">
                        <p className="text-sm sm:text-[15px] text-[#d6dbe3] leading-relaxed max-w-3xl">
                          {activeCredential.story}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-white/[0.08]">
                          {activeCredential.governancePillars?.map((pillar) => (
                            <div key={pillar.title} className="p-4 rounded-lg bg-[#10141d] border border-amber-500/25">
                              <h4 className="text-sm font-semibold text-white mb-1.5 leading-snug">
                                {pillar.title}
                              </h4>
                              <p className="text-xs text-[#b4bcc8] leading-relaxed">
                                {pillar.detail}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/[0.08]">
                          <div>
                            <h4 className="text-xs font-mono text-amber-300 mb-1.5">Relevance to game dev</h4>
                            <p className="text-sm text-[#d6dbe3] leading-relaxed">
                              {activeCredential.whyItMattersForGames}
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-mono text-[#848e9f] mb-2">Highlights</h4>
                            <ul className="space-y-1.5 text-xs sm:text-sm text-[#b4bcc8]">
                              {activeCredential.highlights.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7 space-y-3">
                          {currentPhoto && (
                            <div className="rounded-lg overflow-hidden bg-black border border-white/[0.09]">
                              <div className="aspect-video w-full flex items-center justify-center bg-black">
                                <img
                                  src={getAssetUrl(currentPhoto.src)}
                                  alt={currentPhoto.caption}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div className="px-4 py-2.5 bg-[#10141d] border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs text-[#d6dbe3]">
                                <span>{currentPhoto.caption}</span>
                                <span className="font-mono text-[#848e9f] shrink-0">
                                  {selectedPhotoIdx + 1} / {photos.length}
                                </span>
                              </div>
                            </div>
                          )}

                          {photos.length > 1 && (
                            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                              {photos.map((img, i) => (
                                <button
                                  key={img.src}
                                  type="button"
                                  onClick={() => setSelectedPhotoIdx(i)}
                                  className={`rounded-md overflow-hidden aspect-video border cursor-pointer ${
                                    i === selectedPhotoIdx ? 'opacity-100' : 'border-white/10 opacity-55 hover:opacity-90'
                                  }`}
                                  style={i === selectedPhotoIdx ? { borderColor: accent } : undefined}
                                >
                                  <img src={getAssetUrl(img.src)} alt={img.caption} className="w-full h-full object-cover" />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="lg:col-span-5 space-y-5">
                          <div>
                            <h4 className="text-xs font-mono text-[#848e9f] mb-2">Context</h4>
                            <p className="text-sm text-[#d6dbe3] leading-relaxed">
                              {activeCredential.story}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-white/[0.08]">
                            <h4 className="text-xs font-mono mb-1.5" style={{ color: accent }}>
                              Relevance to game dev
                            </h4>
                            <p className="text-sm text-[#d6dbe3] leading-relaxed">
                              {activeCredential.whyItMattersForGames}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-white/[0.08]">
                            <h4 className="text-xs font-mono text-[#848e9f] mb-2">Highlights</h4>
                            <ul className="space-y-1.5 text-xs sm:text-sm text-[#b4bcc8]">
                              {activeCredential.highlights.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: accent }} />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </GenieModalShell>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
