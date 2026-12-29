import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ExternalLink, FileCode } from 'lucide-react';
import { getAssetUrl, isSpecificRepo, isSpecificLinkedIn } from '../utils/assetUrl';
import EmbeddedBrowserViewport from './EmbeddedBrowserViewport';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';

export default function CaseStudyModal({ project, onClose }) {
  const versions = project?.versions || project?.splitPhases || null;
  const hasVersions = Boolean(versions && versions.length > 0);

  const [activeVersionIndex, setActiveVersionIndex] = useState(
    project?.initialVersionIndex ?? project?.initialPhaseIndex ?? 0
  );
  const [videoView, setVideoView] = useState('gameplay');
  const [rightTab, setRightTab] = useState('overview');
  const [lightboxIndex, setLightboxIndex] = useState(
    project?.initialLightboxIndex !== undefined ? project.initialLightboxIndex : null
  );
  const [marketingSubTab, setMarketingSubTab] = useState('live');
  const [activeRepoFileIdx, setActiveRepoFileIdx] = useState(0);
  const [marketingRepos, setMarketingRepos] = useState(null);
  const isLoadingRepo = rightTab === 'marketing' && marketingSubTab === 'source' && !marketingRepos;

  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  const currentVersion = hasVersions ? versions[activeVersionIndex] : null;
  const activeImage = currentVersion?.image || project?.image;
  const activeGallery =
    currentVersion?.gallery?.length > 0
      ? currentVersion.gallery
      : project?.gallery?.length > 0
      ? project.gallery
      : activeImage
      ? [activeImage]
      : [];

  useEffect(() => {
    if (rightTab !== 'marketing' || marketingSubTab !== 'source' || marketingRepos) return;
    let cancelled = false;
    import('../data/marketingReposData')
      .then((mod) => {
        if (!cancelled) setMarketingRepos(mod.MARKETING_REPOS || {});
      })
      .catch(() => {
        if (!cancelled) setMarketingRepos({});
      });
    return () => {
      cancelled = true;
    };
  }, [rightTab, marketingSubTab, marketingRepos]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    audioEngine.playSweep();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setLightboxIndex(null);
        } else if (e.key === 'ArrowRight' && activeGallery.length > 0) {
          setLightboxIndex((prev) => (prev + 1) % activeGallery.length);
        } else if (e.key === 'ArrowLeft' && activeGallery.length > 0) {
          setLightboxIndex((prev) => (prev - 1 + activeGallery.length) % activeGallery.length);
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        audioEngine.playDismiss();
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, lightboxIndex, activeGallery.length]);

  if (!project) return null;

  const activeTitle = project.title;
  const activeSubtitle =
    currentVersion?.label ||
    currentVersion?.phaseSubtitle ||
    project.tagline ||
    project.categoryLabel;
  const activeSummary = currentVersion?.summary || project.summary || project.shortDesc;
  const activeHighlights = currentVersion?.highlights || project.highlights || [];
  const activeDeepDive = currentVersion?.technicalDeepDive || project.technicalDeepDive;
  const activeVideo =
    currentVersion?.videoPreview !== undefined
      ? currentVersion.videoPreview
      : currentVersion?.video !== undefined
      ? currentVersion.video
      : project.videoPreview || project.video;
  const activeIntroVideo =
    currentVersion?.introVideo !== undefined
      ? currentVersion.introVideo
      : project.introVideo || null;
  const activeItch = currentVersion?.itch || project.links?.itch;
  const showingIntro = Boolean(activeIntroVideo && (videoView === 'intro' || !activeVideo));
  const stageVideoSrc = showingIntro ? activeIntroVideo : activeVideo;
  const activeEngine = currentVersion?.engine || project.engine;
  const activeDates = currentVersion?.dates || project.dates;
  const hasSystemsContent = Boolean(
    activeDeepDive || project.codeSnippet || (project.architectureNodes && project.architectureNodes.length > 0)
  );

  const repoData =
    project.marketingSite?.repoSlug && marketingRepos
      ? marketingRepos[project.marketingSite.repoSlug]
      : null;
  const repoFiles = repoData?.files || [];
  const currentRepoFile = repoFiles[activeRepoFileIdx] || repoFiles[0] || null;

  const isLiveDemo =
    Boolean(project.links?.demo) && project.links.demo.startsWith('/games/');

  const handleClose = () => {
    audioEngine.playDismiss();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={handleClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-sm"
      />

      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 10 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[1320px] max-h-[92vh] bg-[#11141b] border border-white/[0.12] rounded-xl overflow-hidden z-10 flex flex-col my-auto shadow-2xl"
      >
        {/* Clean single header band */}
        <div className="px-5 sm:px-7 py-5 border-b border-white/[0.09] bg-[#11141b] shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-mono text-[#7b8494] leading-relaxed">
                <span className="text-sky-400/90">{project.discipline || project.categoryLabel}</span>
                <span className="mx-1.5">·</span>
                <span>{activeDates}</span>
                <span className="mx-1.5">·</span>
                <span>{activeEngine}</span>
                {project.gradeBadge && (
                  <>
                    <span className="mx-1.5">·</span>
                    <span className="text-slate-200">{project.gradeBadge}</span>
                  </>
                )}
              </p>

              <h2
                id="case-study-modal-title"
                className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif] mt-1.5 leading-tight"
              >
                {activeTitle}
              </h2>

              <p className="text-xs sm:text-sm text-[#b4bcc8] mt-1">
                <span>{activeSubtitle}</span>
                {project.studio && (
                  <span className="text-[#7b8494]"> · {project.studio}</span>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {hasVersions && (
                <div
                  role="group"
                  aria-label="Select project iteration"
                  className="hidden sm:inline-flex items-center bg-[#0a0c10] p-1 rounded-lg border border-white/[0.1] gap-1"
                >
                  {versions.map((ver, idx) => {
                    const isSelected = activeVersionIndex === idx;
                    return (
                      <button
                        key={ver.id || idx}
                        type="button"
                        onClick={() => {
                          audioEngine.playTick(650 + idx * 80, 200);
                          setActiveVersionIndex(idx);
                          setVideoView('gameplay');
                          setLightboxIndex(null);
                        }}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          isSelected ? 'bg-slate-100 text-slate-950' : 'text-[#b4bcc8] hover:text-white'
                        }`}
                      >
                        {ver.badge || ver.label || `Phase ${idx + 1}`}
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                className="p-2 rounded-lg text-[#b4bcc8] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {hasVersions && (
            <div
              role="group"
              aria-label="Select project iteration"
              className="mt-3 sm:hidden flex items-center bg-[#0a0c10] p-1 rounded-lg border border-white/[0.1] gap-1 w-full"
            >
              {versions.map((ver, idx) => {
                const isSelected = activeVersionIndex === idx;
                return (
                  <button
                    key={ver.id || idx}
                    type="button"
                    onClick={() => {
                      audioEngine.playTick(650 + idx * 80, 200);
                      setActiveVersionIndex(idx);
                      setVideoView('gameplay');
                      setLightboxIndex(null);
                    }}
                    className={`flex-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isSelected ? 'bg-slate-100 text-slate-950' : 'text-[#b4bcc8] hover:text-white'
                    }`}
                  >
                    {ver.badge || ver.label || `Phase ${idx + 1}`}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 7/5 Split body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-[#0a0c10]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT: Media + action row */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {activeVideo && activeIntroVideo && (
                <div role="group" aria-label="Select video feed" className="inline-flex items-center gap-4 border-b border-white/[0.08] w-fit">
                  <button
                    type="button"
                    aria-pressed={!showingIntro}
                    onClick={() => {
                      audioEngine.playTick(680, 140);
                      setVideoView('gameplay');
                    }}
                    className={`pb-2 text-xs font-medium border-b-2 -mb-[1px] cursor-pointer ${
                      !showingIntro ? 'text-white border-sky-400' : 'text-[#7b8494] hover:text-slate-200 border-transparent'
                    }`}
                  >
                    Gameplay preview
                  </button>
                  <button
                    type="button"
                    aria-pressed={showingIntro}
                    onClick={() => {
                      audioEngine.playTick(760, 140);
                      setVideoView('intro');
                    }}
                    className={`pb-2 text-xs font-medium border-b-2 -mb-[1px] cursor-pointer ${
                      showingIntro ? 'text-white border-sky-400' : 'text-[#7b8494] hover:text-slate-200 border-transparent'
                    }`}
                  >
                    Intro cinematic
                  </button>
                </div>
              )}

              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black border border-white/[0.09] flex items-center justify-center">
                {stageVideoSrc ? (
                  <SafeVideoPlayer
                    key={stageVideoSrc}
                    src={stageVideoSrc}
                    poster={activeImage}
                    title={showingIntro ? `${activeTitle} Intro Cinematic` : activeTitle}
                    controls={true}
                    autoPlay={true}
                    loop={!showingIntro}
                    muted={!showingIntro}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    aria-label={`Inspect ${activeTitle} full-resolution artwork`}
                    className="relative w-full h-full group cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                  >
                    <img
                      src={getAssetUrl(activeImage)}
                      alt={activeTitle}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/80 text-xs text-white opacity-85 group-hover:opacity-100 inline-flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Expand
                    </span>
                  </button>
                )}
              </div>

              {activeGallery.length > 0 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {activeGallery.slice(0, 5).map((artSrc, aIdx) => (
                    <button
                      key={aIdx}
                      type="button"
                      onClick={() => {
                        audioEngine.playTick();
                        setLightboxIndex(aIdx);
                      }}
                      aria-label={`Expand ${activeTitle} image ${aIdx + 1} of ${activeGallery.length}`}
                      className="relative rounded-md overflow-hidden border border-white/[0.09] hover:border-white/30 bg-black aspect-[16/10] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <img
                        src={getAssetUrl(artSrc)}
                        alt={`${activeTitle} capture ${aIdx + 1}`}
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                        loading="lazy"
                      />
                      {aIdx === 4 && activeGallery.length > 5 && (
                        <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-[11px] font-mono text-white">
                          +{activeGallery.length - 5}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Unified monochrome button & link dock */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                {activeItch && (
                  <a
                    href={activeItch}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    Play on Itch.io
                  </a>
                )}

                {isLiveDemo && (
                  <a
                    href={getAssetUrl(project.links.demo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors ${
                      activeItch
                        ? 'bg-transparent hover:bg-white/[0.06] text-slate-100 border border-white/15 font-medium'
                        : 'bg-slate-100 hover:bg-white text-slate-950 font-semibold'
                    }`}
                  >
                    Play in browser
                  </a>
                )}

                {project.links?.gdd && (
                  <a
                    href={getAssetUrl(project.links.gdd)}
                    download
                    onClick={() => audioEngine.playPop()}
                    className="px-4 py-2.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-slate-200 border border-white/15 hover:border-white/30 text-xs sm:text-sm font-medium transition-colors"
                  >
                    Design doc
                  </a>
                )}

                {isSpecificRepo(project.links?.github) && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className="px-4 py-2.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-slate-200 border border-white/15 hover:border-white/30 text-xs sm:text-sm font-medium transition-colors"
                  >
                    Source code
                  </a>
                )}

                {project.marketingSite && (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playPop();
                      setRightTab('marketing');
                      setMarketingSubTab('live');
                    }}
                    className="px-2 py-2 text-xs sm:text-sm font-medium text-[#b4bcc8] hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white cursor-pointer"
                  >
                    Companion site
                  </button>
                )}

                {project.links?.video && (
                  <a
                    href={getAssetUrl(project.links.video)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className="px-2 py-2 text-xs sm:text-sm font-medium text-[#b4bcc8] hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white"
                  >
                    YouTube walkthrough
                  </a>
                )}

                {isSpecificLinkedIn(project.links?.linkedin) && (
                  <a
                    href={project.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className="px-2 py-2 text-xs sm:text-sm font-medium text-[#b4bcc8] hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>

            {/* RIGHT: Tabbed breakdown */}
            <div className="lg:col-span-5 flex flex-col min-w-0">
              <div className="flex flex-wrap items-center gap-5 border-b border-white/[0.09] mb-5">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTick();
                    setRightTab('overview');
                  }}
                  className={`pb-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-[1px] cursor-pointer transition-colors ${
                    rightTab === 'overview' ? 'text-white border-sky-400' : 'text-[#7b8494] hover:text-slate-200 border-transparent'
                  }`}
                >
                  Overview
                </button>

                {hasSystemsContent && (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playTick();
                      setRightTab('code');
                    }}
                    className={`pb-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-[1px] cursor-pointer transition-colors ${
                      rightTab === 'code' ? 'text-white border-sky-400' : 'text-[#7b8494] hover:text-slate-200 border-transparent'
                    }`}
                  >
                    Systems &amp; code
                  </button>
                )}

                {project.marketingSite && (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playTick();
                      setRightTab('marketing');
                    }}
                    className={`pb-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-[1px] cursor-pointer transition-colors ${
                      rightTab === 'marketing' ? 'text-white border-sky-400' : 'text-[#7b8494] hover:text-slate-200 border-transparent'
                    }`}
                  >
                    Companion &amp; repo
                  </button>
                )}
              </div>

              {rightTab === 'overview' && (
                <div className="divide-y divide-white/[0.08]">
                  <div className="pb-4">
                    <h3 className="text-xs font-mono text-[#7b8494] mb-2">Summary</h3>
                    <p className="text-sm text-[#d2d7e0] leading-relaxed whitespace-pre-line">
                      {activeSummary}
                    </p>
                  </div>

                  {activeHighlights.length > 0 && (
                    <div className="py-4">
                      <h3 className="text-xs font-mono text-[#7b8494] mb-2.5">What I built</h3>
                      <ul className="space-y-2.5">
                        {activeHighlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#b4bcc8] leading-relaxed">
                            <span className="w-1 h-1 rounded-full bg-sky-400 mt-2 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.funFact && (
                    <div className="py-4">
                      <p className="pl-3.5 border-l-2 border-sky-400/50 text-xs text-[#b4bcc8] leading-relaxed">
                        {project.funFact}
                      </p>
                    </div>
                  )}

                  {project.tools && project.tools.length > 0 && (
                    <div className="pt-4">
                      <h3 className="text-xs font-mono text-[#7b8494] mb-2">Stack</h3>
                      <p className="text-xs font-mono text-[#b4bcc8] leading-relaxed">
                        {project.tools.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {rightTab === 'code' && (
                <div className="space-y-5">
                  {project.architectureNodes && project.architectureNodes.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-white/[0.08]">
                      {project.architectureNodes.map((node, nIdx) => (
                        <div key={nIdx}>
                          <div className="text-xs font-semibold text-white">{node.label}</div>
                          <div className="text-[11px] font-mono text-[#7b8494] mt-0.5">{node.sub}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeDeepDive && (
                    <div>
                      <h3 className="text-xs font-mono text-[#7b8494] mb-2">Problem &amp; solution</h3>
                      <p className="text-xs sm:text-sm text-[#d2d7e0] leading-relaxed whitespace-pre-line">
                        {activeDeepDive}
                      </p>
                    </div>
                  )}

                  {project.codeSnippet && (
                    <div className="rounded-lg bg-[#11141b] border border-white/[0.08] overflow-hidden">
                      <div className="px-3.5 py-2 border-b border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#7b8494]">
                        <span>Code excerpt</span>
                        <span>{activeEngine}</span>
                      </div>
                      <pre className="p-3.5 text-xs font-mono text-slate-200 overflow-x-auto max-h-[340px] leading-relaxed">
                        <code>{project.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {rightTab === 'marketing' && project.marketingSite && (
                <div className="rounded-lg bg-[#11141b] border border-white/[0.09] overflow-hidden">
                  <div className="p-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-xs font-semibold text-white">
                        {project.marketingSite.title}
                      </h3>
                      <p className="text-[11px] text-[#b4bcc8] mt-0.5">
                        {project.marketingSite.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-medium shrink-0">
                      <button
                        type="button"
                        onClick={() => setMarketingSubTab('live')}
                        className={`cursor-pointer ${marketingSubTab === 'live' ? 'text-white underline underline-offset-4 decoration-sky-400' : 'text-[#7b8494] hover:text-slate-200'}`}
                      >
                        Live site
                      </button>
                      <button
                        type="button"
                        onClick={() => setMarketingSubTab('source')}
                        className={`cursor-pointer ${marketingSubTab === 'source' ? 'text-white underline underline-offset-4 decoration-sky-400' : 'text-[#7b8494] hover:text-slate-200'}`}
                      >
                        Repo code
                      </button>
                    </div>
                  </div>

                  {marketingSubTab === 'live' ? (
                    <div>
                      <EmbeddedBrowserViewport
                        src={getAssetUrl(project.marketingSite.path)}
                        title={project.marketingSite.title}
                      />
                      <div className="px-3.5 py-2.5 border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs">
                        <a href={project.marketingSite.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[#b4bcc8] hover:text-white">
                          GitHub repo
                        </a>
                        <a href={getAssetUrl(project.marketingSite.path)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium">
                          <span>Open fullscreen</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ) : isLoadingRepo ? (
                    <div className="p-8 text-center text-xs text-[#7b8494]">
                      Loading repository source files...
                    </div>
                  ) : (
                    <div>
                      <div className="px-3 py-2 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {repoFiles.map((file, fIdx) => (
                            <button
                              key={file.name}
                              type="button"
                              onClick={() => setActiveRepoFileIdx(fIdx)}
                              className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer flex items-center gap-1 ${
                                activeRepoFileIdx === fIdx ? 'bg-white/10 text-white' : 'text-[#7b8494] hover:text-slate-200'
                              }`}
                            >
                              <FileCode className="w-3 h-3" />
                              <span>{file.name}</span>
                            </button>
                          ))}
                        </div>
                        <a href={project.marketingSite.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] text-sky-400 hover:text-sky-300">
                          GitHub
                        </a>
                      </div>

                      {currentRepoFile && (
                        <pre className="p-3.5 text-[11px] font-mono text-slate-200 overflow-x-auto max-h-[380px] overflow-y-auto leading-relaxed">
                          <code>{currentRepoFile.code}</code>
                        </pre>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lightbox */}
      {lightboxIndex !== null && activeGallery[lightboxIndex] && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label="Close image preview"
          >
            <X className="w-5 h-5" />
          </button>

          {activeGallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev - 1 + activeGallery.length) % activeGallery.length);
                }}
                className="absolute left-4 sm:left-8 p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev + 1) % activeGallery.length);
                }}
                className="absolute right-4 sm:right-8 p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div onClick={(e) => e.stopPropagation()} className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-3">
            <img
              src={getAssetUrl(activeGallery[lightboxIndex])}
              alt={`${activeTitle} full resolution ${lightboxIndex + 1}`}
              className="max-w-full max-h-[78vh] object-contain rounded-lg border border-white/10"
            />
            <div className="flex items-center gap-4 text-xs font-mono text-[#b4bcc8]">
              <span>{lightboxIndex + 1} / {activeGallery.length}</span>
              <a href={getAssetUrl(activeGallery[lightboxIndex])} target="_blank" rel="noreferrer" className="text-sky-400 hover:text-sky-300 underline">
                Open raw file
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
