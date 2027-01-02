import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ExternalLink,
  FileCode,
  Gamepad2,
  Clapperboard,
  BookOpen,
  Globe
} from 'lucide-react';
import { getAssetUrl, isSpecificRepo, isSpecificLinkedIn } from '../utils/assetUrl';
import { getProjectTheme } from '../utils/projectThemes';
import { ProjectAtmosphere } from './gameAtmospheres';
import EmbeddedBrowserViewport from './EmbeddedBrowserViewport';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';
import {
  GenieModalShell,
  TactileTabPill,
  ArcSwap,
  BlurIconSwap,
  RingToCheckButton
} from './MotionPrimitives';

export default function CaseStudyModal({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const theme = getProjectTheme(project?.id);
  const accentHex = theme.accentHex || '#38bdf8';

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
  const [lightboxDir, setLightboxDir] = useState(1);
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
          setLightboxDir(1);
          setLightboxIndex((prev) => (prev + 1) % activeGallery.length);
        } else if (e.key === 'ArrowLeft' && activeGallery.length > 0) {
          setLightboxDir(-1);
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

  const handleDownloadGdd = () => {
    audioEngine.playPop();
    const link = document.createElement('a');
    link.href = getAssetUrl(project.links.gdd);
    link.setAttribute('download', '');
    document.body.appendChild(link);
    link.click();
    link.remove();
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
        transition={{ duration: 0.16 }}
        onClick={handleClose}
        className="fixed inset-0 bg-black/82 backdrop-blur-sm"
      />

      {/* Genie Effect Modal Shell with game-themed rim & subtle atmosphere */}
      <GenieModalShell
        innerRef={modalRef}
        className={`relative w-full max-w-[1320px] max-h-[92vh] border rounded-2xl overflow-hidden z-10 flex flex-col my-auto ${theme.modalClass}`}
      >
        <div className="pointer-events-none opacity-45">
          <ProjectAtmosphere projectId={project?.id} isModal={true} />
        </div>

        {/* Header */}
        <div className="relative z-20 px-5 sm:px-7 pt-6 pb-4 border-b border-white/10 bg-[#0b0e14]/92 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-mono text-[#848e9f] leading-relaxed">
                <span style={{ color: accentHex }}>{project.discipline || project.categoryLabel}</span>
                <span className="mx-1.5">·</span>
                <span className="whitespace-nowrap">{activeDates}</span>
                <span className="mx-1.5">·</span>
                <span>{activeEngine}</span>
                {project.gradeBadge && (
                  <>
                    <span className="mx-1.5">·</span>
                    <span className="text-emerald-300 font-semibold">{project.gradeBadge}</span>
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
                {project.studio && <span className="text-[#848e9f]"> · {project.studio}</span>}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {hasVersions && (
                <div
                  role="group"
                  aria-label="Select project iteration"
                  className="hidden sm:inline-flex items-center bg-black/50 p-1 rounded-xl border border-white/15 gap-1"
                >
                  {versions.map((ver, idx) => {
                    const isSelected = activeVersionIndex === idx;
                    return (
                      <motion.button
                        key={ver.id || idx}
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                        onClick={() => {
                          audioEngine.playTick(650 + idx * 80, 200);
                          setActiveVersionIndex(idx);
                          setVideoView('gameplay');
                          setLightboxIndex(null);
                        }}
                        className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          isSelected ? 'text-white' : 'text-[#848e9f] hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <TactileTabPill layoutId="modalPhasePill" accentColor={accentHex} />
                        )}
                        <span className="relative z-10">{ver.badge || ver.label || `Phase ${idx + 1}`}</span>
                      </motion.button>
                    );
                  })}
                </div>
              )}

              <motion.button
                ref={closeButtonRef}
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
                onClick={handleClose}
                className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] text-[#b4bcc8] hover:text-white border border-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {hasVersions && (
            <div
              role="group"
              aria-label="Select project iteration"
              className="mt-3 sm:hidden flex items-center bg-black/50 p-1 rounded-xl border border-white/15 gap-1 w-full"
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
                    className={`flex-1 relative px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      isSelected ? 'text-white bg-white/15' : 'text-[#848e9f]'
                    }`}
                  >
                    {ver.badge || ver.label || `Phase ${idx + 1}`}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 7/5 Split Body */}
        <div className="relative z-10 flex-1 overflow-y-auto p-5 sm:p-7 bg-[#090b10]/82">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {activeVideo && activeIntroVideo && (
                <div
                  role="group"
                  aria-label="Select video feed"
                  className="inline-flex items-center self-start bg-black/50 p-1 rounded-xl border border-white/10 gap-1"
                >
                  <button
                    type="button"
                    aria-pressed={!showingIntro}
                    onClick={() => {
                      audioEngine.playTick(680, 140);
                      setVideoView('gameplay');
                    }}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      !showingIntro ? 'text-white' : 'text-[#848e9f] hover:text-white'
                    }`}
                  >
                    {!showingIntro && <TactileTabPill layoutId="modalVideoTab" accentColor={accentHex} />}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Gamepad2 className="w-3.5 h-3.5" />
                      Gameplay preview
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={showingIntro}
                    onClick={() => {
                      audioEngine.playTick(760, 140);
                      setVideoView('intro');
                    }}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      showingIntro ? 'text-white' : 'text-[#848e9f] hover:text-white'
                    }`}
                  >
                    {showingIntro && <TactileTabPill layoutId="modalVideoTab" accentColor="#818cf8" />}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Clapperboard className="w-3.5 h-3.5" />
                      Intro cinematic
                    </span>
                  </button>
                </div>
              )}

              <div className={`relative w-full aspect-video rounded-xl overflow-hidden bg-black border flex items-center justify-center ${theme.mediaHolderClass}`}>
                <ArcSwap itemKey={stageVideoSrc || activeImage} direction={showingIntro ? 1 : -1} className="w-full h-full">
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
                      <img src={getAssetUrl(activeImage)} alt={activeTitle} className="w-full h-full object-cover" />
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/80 text-xs text-white opacity-85 group-hover:opacity-100 inline-flex items-center gap-1.5">
                        <ZoomIn className="w-3.5 h-3.5" />
                        Expand
                      </span>
                    </button>
                  )}
                </ArcSwap>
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
                      className="relative rounded-md overflow-hidden border border-white/10 hover:border-white/35 bg-black aspect-[16/10] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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

              {/* Semantic high-contrast action dock */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                {activeItch && (
                  <motion.a
                    href={activeItch}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => audioEngine.playPop()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs sm:text-sm transition-colors shadow-md shadow-rose-950/40"
                  >
                    <Gamepad2 className="w-4 h-4 shrink-0" />
                    <span>Play on Itch.io</span>
                  </motion.a>
                )}

                {isLiveDemo && (
                  <motion.a
                    href={getAssetUrl(project.links.demo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => audioEngine.playPop()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs sm:text-sm transition-colors shadow-md shadow-sky-950/40"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" />
                    <span>Play in browser</span>
                  </motion.a>
                )}

                {project.links?.gdd && (
                  <RingToCheckButton
                    onClick={handleDownloadGdd}
                    doneLabel="Download started"
                    icon={<BookOpen className="w-4 h-4 text-amber-300" />}
                    className="px-4 py-2.5 rounded-lg bg-amber-950/70 hover:bg-amber-900/80 text-amber-100 border border-amber-500/45 text-xs sm:text-sm font-medium transition-colors"
                  >
                    Design doc
                  </RingToCheckButton>
                )}

                {project.marketingSite && (
                  <motion.button
                    type="button"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => {
                      audioEngine.playPop();
                      setRightTab('marketing');
                      setMarketingSubTab('live');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-950/75 hover:bg-emerald-900/80 text-emerald-100 border border-emerald-500/45 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Globe className="w-4 h-4 text-emerald-300" />
                    <span>Companion site</span>
                  </motion.button>
                )}

                {isSpecificRepo(project.links?.github) && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600/50 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <span>Source code</span>
                  </a>
                )}

                {project.links?.video && (
                  <a
                    href={getAssetUrl(project.links.video)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-red-300 hover:text-red-200 underline underline-offset-4 decoration-red-400/35"
                  >
                    <Clapperboard className="w-3.5 h-3.5" />
                    <span>YouTube</span>
                  </a>
                )}

                {isSpecificLinkedIn(project.links?.linkedin) && (
                  <a
                    href={project.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playPop()}
                    className="px-2 py-2 text-xs sm:text-sm font-medium text-sky-300 hover:text-sky-200 underline underline-offset-4 decoration-sky-400/35"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-5 flex flex-col min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-2 mb-5">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTick();
                    setRightTab('overview');
                  }}
                  className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg cursor-pointer transition-colors ${
                    rightTab === 'overview' ? 'text-white' : 'text-[#848e9f] hover:text-slate-200'
                  }`}
                >
                  {rightTab === 'overview' && (
                    <TactileTabPill layoutId="modalRightTab" accentColor={accentHex} />
                  )}
                  <span className="relative z-10">Overview</span>
                </button>

                {hasSystemsContent && (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playTick();
                      setRightTab('code');
                    }}
                    className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg cursor-pointer transition-colors ${
                      rightTab === 'code' ? 'text-white' : 'text-[#848e9f] hover:text-slate-200'
                    }`}
                  >
                    {rightTab === 'code' && (
                      <TactileTabPill layoutId="modalRightTab" accentColor={accentHex} />
                    )}
                    <span className="relative z-10">Systems &amp; code</span>
                  </button>
                )}

                {project.marketingSite && (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playTick();
                      setRightTab('marketing');
                    }}
                    className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg cursor-pointer transition-colors ${
                      rightTab === 'marketing' ? 'text-white' : 'text-emerald-300/80 hover:text-emerald-200'
                    }`}
                  >
                    {rightTab === 'marketing' && (
                      <TactileTabPill layoutId="modalRightTab" accentColor="#10b981" />
                    )}
                    <span className="relative z-10">Companion &amp; repo</span>
                  </button>
                )}
              </div>

              {rightTab === 'overview' && (
                <div className="divide-y divide-white/[0.08]">
                  <div className="pb-4">
                    <h3 className="text-xs font-mono mb-2" style={{ color: accentHex }}>Summary</h3>
                    <p className="text-sm text-[#d6dbe3] leading-relaxed whitespace-pre-line">
                      {activeSummary}
                    </p>
                  </div>

                  {activeHighlights.length > 0 && (
                    <div className="py-4">
                      <h3 className="text-xs font-mono mb-2.5" style={{ color: accentHex }}>What I built</h3>
                      <ul className="space-y-2.5">
                        {activeHighlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#b4bcc8] leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: accentHex }} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.funFact && (
                    <div className="py-4">
                      <p className="pl-3.5 border-l-2 text-xs text-[#b4bcc8] leading-relaxed" style={{ borderColor: accentHex }}>
                        {project.funFact}
                      </p>
                    </div>
                  )}

                  {project.tools && project.tools.length > 0 && (
                    <div className="pt-4">
                      <h3 className="text-xs font-mono text-[#848e9f] mb-2">Stack</h3>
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
                          <div className="text-[11px] font-mono mt-0.5 opacity-85" style={{ color: accentHex }}>
                            {node.sub}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeDeepDive && (
                    <div>
                      <h3 className="text-xs font-mono mb-2" style={{ color: accentHex }}>Problem &amp; solution</h3>
                      <p className="text-xs sm:text-sm text-[#d6dbe3] leading-relaxed whitespace-pre-line">
                        {activeDeepDive}
                      </p>
                    </div>
                  )}

                  {project.codeSnippet && (
                    <div className="rounded-lg bg-black/60 border border-white/[0.09] overflow-hidden">
                      <div className="px-3.5 py-2 border-b border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#848e9f]">
                        <span style={{ color: accentHex }}>Code excerpt</span>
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
                <div className="rounded-lg bg-black/55 border border-emerald-500/30 overflow-hidden">
                  <div className="p-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-xs font-semibold text-white">{project.marketingSite.title}</h3>
                      <p className="text-[11px] text-[#b4bcc8] mt-0.5">{project.marketingSite.description}</p>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-medium shrink-0">
                      <button
                        type="button"
                        onClick={() => setMarketingSubTab('live')}
                        className={`cursor-pointer ${marketingSubTab === 'live' ? 'text-emerald-300 underline underline-offset-4' : 'text-[#848e9f] hover:text-slate-200'}`}
                      >
                        Live site
                      </button>
                      <button
                        type="button"
                        onClick={() => setMarketingSubTab('source')}
                        className={`cursor-pointer ${marketingSubTab === 'source' ? 'text-sky-300 underline underline-offset-4' : 'text-[#848e9f] hover:text-slate-200'}`}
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
                        <a href={getAssetUrl(project.marketingSite.path)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 font-medium">
                          <span>Open fullscreen</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ) : isLoadingRepo ? (
                    <div className="p-8 text-center text-xs text-[#848e9f]">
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
                                activeRepoFileIdx === fIdx ? 'bg-sky-500/20 text-white' : 'text-[#848e9f] hover:text-slate-200'
                              }`}
                            >
                              <FileCode className="w-3 h-3" />
                              <span>{file.name}</span>
                            </button>
                          ))}
                        </div>
                        <a href={project.marketingSite.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] text-sky-300 hover:text-sky-200">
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
      </GenieModalShell>

      {/* Lightbox with ArcSwap transitions */}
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
            <BlurIconSwap iconKey="lightbox-close">
              <X className="w-5 h-5" />
            </BlurIconSwap>
          </button>

          {activeGallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxDir(-1);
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
                  setLightboxDir(1);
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
            <ArcSwap itemKey={activeGallery[lightboxIndex]} direction={lightboxDir}>
              <img
                src={getAssetUrl(activeGallery[lightboxIndex])}
                alt={`${activeTitle} full resolution ${lightboxIndex + 1}`}
                className="max-w-full max-h-[78vh] object-contain rounded-lg border border-white/15"
              />
            </ArcSwap>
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
