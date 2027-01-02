import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Globe, FileCode, ZoomIn, Gamepad2, BookOpen, Clapperboard } from 'lucide-react';
import { getAssetUrl, isSpecificRepo, isSpecificLinkedIn } from '../utils/assetUrl';
import { getProjectTheme } from '../utils/projectThemes';
import { ProjectAtmosphere } from './gameAtmospheres';
import EmbeddedBrowserViewport from './EmbeddedBrowserViewport';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';
import {
  EdgeGlowFrame,
  TactileTabPill,
  MorphText
} from './MotionPrimitives';
import { EASE_OUT } from '../utils/motionConstants';

export default function ProjectCard({ project, onSelectProject }) {
  const shouldReduceMotion = useReducedMotion();
  const theme = getProjectTheme(project.id);
  const accentHex = theme.accentHex || '#38bdf8';

  const versions = project.versions || project.splitPhases || null;
  const hasVersions = Boolean(versions && versions.length > 0);

  const [activeVersionIndex, setActiveVersionIndex] = useState(0);
  const [viewMode, setViewMode] = useState('overview');
  const [marketingSubTab, setMarketingSubTab] = useState('live');
  const [activeRepoFileIdx, setActiveRepoFileIdx] = useState(0);
  const [marketingRepos, setMarketingRepos] = useState(null);
  const isLoadingRepo = viewMode === 'marketing' && marketingSubTab === 'source' && !marketingRepos;

  const currentVersion = hasVersions ? versions[activeVersionIndex] : null;

  const activeTitle = project.title;
  const activeTagline = currentVersion?.label || currentVersion?.phaseSubtitle || project.tagline;
  const activeDesc = currentVersion?.summary || project.shortDesc;
  const activeHighlights = currentVersion?.highlights || project.highlights || [];
  const activeDeepDive = currentVersion?.technicalDeepDive || project.technicalDeepDive;
  const activeVideo =
    currentVersion?.videoPreview !== undefined
      ? currentVersion.videoPreview
      : currentVersion?.video !== undefined
      ? currentVersion.video
      : project.videoPreview || project.video;
  const activeImage = currentVersion?.image || project.image;
  const activeGallery =
    currentVersion?.gallery?.length > 0
      ? currentVersion.gallery
      : project.gallery?.length > 0
      ? project.gallery
      : activeImage
      ? [activeImage]
      : [];
  const activeEngine = currentVersion?.engine || project.engine;
  const activeDates = currentVersion?.dates || project.dates;
  const activeItch = currentVersion?.itch || project.links?.itch;

  useEffect(() => {
    if (viewMode !== 'marketing' || marketingSubTab !== 'source' || marketingRepos) return;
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
  }, [viewMode, marketingSubTab, marketingRepos]);

  const repoData =
    project.marketingSite?.repoSlug && marketingRepos
      ? marketingRepos[project.marketingSite.repoSlug]
      : null;
  const repoFiles = repoData?.files || [];
  const currentRepoFile = repoFiles[activeRepoFileIdx] || repoFiles[0] || null;

  const isPlayableInBrowser =
    Boolean(project.links?.demo) && project.links.demo.startsWith('/games/');

  const handleOpenCaseStudy = (initialLightboxIndex = null) => {
    audioEngine.playSweep();
    onSelectProject({
      ...project,
      initialVersionIndex: activeVersionIndex,
      initialPhaseIndex: activeVersionIndex,
      initialLightboxIndex
    });
  };

  // Subtle color-coded secondary links row beneath max-2 primary buttons
  const secondaryLinks = [];
  if (isSpecificRepo(project.links?.github)) {
    secondaryLinks.push({
      label: 'Source code',
      href: project.links.github,
      external: true,
      colorClass: 'text-slate-300 hover:text-white border-white/15 hover:border-white/30 bg-white/[0.03]'
    });
  }
  if (project.links?.gdd) {
    secondaryLinks.push({
      label: 'Design doc',
      href: getAssetUrl(project.links.gdd),
      download: true,
      colorClass: 'text-amber-200 hover:text-amber-100 border-amber-500/35 hover:border-amber-400/60 bg-amber-950/35'
    });
  }
  if (project.links?.video) {
    secondaryLinks.push({
      label: 'Walkthrough',
      href: getAssetUrl(project.links.video),
      external: true,
      colorClass: 'text-red-200 hover:text-red-100 border-red-500/35 hover:border-red-400/60 bg-red-950/35'
    });
  }
  if (project.marketingSite) {
    secondaryLinks.push({
      label: 'Companion site',
      onClick: () => {
        audioEngine.playPop();
        setViewMode('marketing');
        setMarketingSubTab('live');
      },
      colorClass: 'text-emerald-200 hover:text-emerald-100 border-emerald-500/35 hover:border-emerald-400/60 bg-emerald-950/35'
    });
  }
  if (isSpecificLinkedIn(project.links?.linkedin)) {
    secondaryLinks.push({
      label: 'LinkedIn',
      href: project.links.linkedin,
      external: true,
      colorClass: 'text-sky-200 hover:text-sky-100 border-sky-500/35 hover:border-sky-400/60 bg-sky-950/35'
    });
  }

  return (
    <EdgeGlowFrame
      accentColor={accentHex}
      className={`group rounded-2xl border overflow-hidden transition-colors ${theme.containerClass}`}
    >
      {/* Subtle unique per-game atmosphere behind content */}
      <div className="pointer-events-none opacity-65">
        <ProjectAtmosphere projectId={project.id} />
      </div>

      <article className="relative z-10 pt-7 px-5 pb-6 sm:pt-8 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col min-w-0">
            <p className="text-xs font-mono text-[#848e9f] mb-2 leading-relaxed">
              <span style={{ color: accentHex }}>{project.discipline}</span>
              <span className="mx-1.5">·</span>
              <span className="whitespace-nowrap">{activeDates}</span>
              {project.gradeBadge && (
                <>
                  <span className="mx-1.5">·</span>
                  <span className="text-emerald-300 font-semibold">{project.gradeBadge}</span>
                </>
              )}
            </p>

            <button
              type="button"
              onClick={() => handleOpenCaseStudy(null)}
              className="text-left cursor-pointer group/title focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm w-fit"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif] group-hover/title:text-sky-200 transition-colors">
                {activeTitle}
              </h3>
            </button>

            <p className="text-sm text-[#b4bcc8] mt-1 leading-relaxed">
              <MorphText textKey={`${project.id}-tag-${activeVersionIndex}`}>{activeTagline}</MorphText>
              <span className="text-[#848e9f]"> · {activeEngine}</span>
            </p>

            {/* Shared-layout spring Phase 1 / Phase 2 toggle */}
            {hasVersions && (
              <div
                role="group"
                aria-label="Select project iteration"
                className="mt-4 inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-black/45 border border-white/10 w-fit"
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
                      }}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        isSelected ? 'text-white' : 'text-[#848e9f] hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <TactileTabPill layoutId={`phase-${project.id}`} accentColor={accentHex} />
                      )}
                      <span className="relative z-10">{ver.badge || ver.label || `Phase ${idx + 1}`}</span>
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* Tabs with shared-layout spring pill */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.1] mt-5 mb-5 pb-2">
              <button
                type="button"
                onClick={() => setViewMode('overview')}
                className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'overview' ? 'text-white' : 'text-[#848e9f] hover:text-slate-200'
                }`}
              >
                {viewMode === 'overview' && (
                  <TactileTabPill layoutId={`cardtab-${project.id}`} accentColor={accentHex} />
                )}
                <span className="relative z-10">Overview</span>
              </button>

              {(activeDeepDive || project.codeSnippet) && (
                <button
                  type="button"
                  onClick={() => setViewMode('code')}
                  className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'code' ? 'text-white' : 'text-[#848e9f] hover:text-slate-200'
                  }`}
                >
                  {viewMode === 'code' && (
                    <TactileTabPill layoutId={`cardtab-${project.id}`} accentColor={accentHex} />
                  )}
                  <span className="relative z-10">Systems &amp; code</span>
                </button>
              )}

              {project.marketingSite && (
                <button
                  type="button"
                  onClick={() => setViewMode('marketing')}
                  className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'marketing' ? 'text-white' : 'text-emerald-300/80 hover:text-emerald-200'
                  }`}
                >
                  {viewMode === 'marketing' && (
                    <TactileTabPill layoutId={`cardtab-${project.id}`} accentColor="#10b981" />
                  )}
                  <span className="relative z-10">Companion site</span>
                </button>
              )}
            </div>

            {viewMode === 'overview' && (
              <div className="space-y-4">
                <p className="text-[#d6dbe3] text-sm sm:text-[15px] leading-relaxed">
                  <MorphText textKey={`${project.id}-desc-${activeVersionIndex}`}>{activeDesc}</MorphText>
                </p>

                <ul className="space-y-2 pt-1">
                  {activeHighlights.slice(0, 4).map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#b4bcc8] leading-relaxed">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: accentHex }}
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {project.architectureNodes && project.architectureNodes.length > 0 && (
                  <div className="pt-5 mt-2 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {project.architectureNodes.map((node, nIdx) => (
                      <button
                        key={nIdx}
                        type="button"
                        onClick={() => {
                          audioEngine.playTick();
                          if (activeDeepDive || project.codeSnippet) setViewMode('code');
                          else handleOpenCaseStudy(null);
                        }}
                        className="text-left cursor-pointer group/node focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                      >
                        <div className="text-xs font-semibold text-slate-100 group-hover/node:text-white transition-colors leading-snug">
                          {node.label}
                        </div>
                        <div
                          className="text-[11px] font-mono mt-0.5 leading-snug opacity-80"
                          style={{ color: accentHex }}
                        >
                          {node.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {viewMode === 'code' && (
              <div className="space-y-4">
                {activeDeepDive && (
                  <p
                    className="text-xs sm:text-sm text-[#d6dbe3] leading-relaxed whitespace-pre-line pl-4 border-l-2"
                    style={{ borderColor: accentHex }}
                  >
                    {activeDeepDive}
                  </p>
                )}

                {project.codeSnippet && (
                  <div className="rounded-lg bg-black/55 border border-white/[0.09] overflow-hidden">
                    <div className="px-3.5 py-2 border-b border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#848e9f]">
                      <span style={{ color: accentHex }}>Code excerpt</span>
                      <span>{activeEngine}</span>
                    </div>
                    <pre className="p-3.5 text-[11px] sm:text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                      <code>{project.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}

            {viewMode === 'marketing' && project.marketingSite && (
              <div className="rounded-lg bg-black/50 border border-emerald-500/30 overflow-hidden">
                <div className="px-4 py-3 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{project.marketingSite.title}</span>
                    </div>
                    <p className="text-[11px] text-[#b4bcc8] mt-0.5">
                      {project.marketingSite.description}
                    </p>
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
                      Repo source
                    </button>
                  </div>
                </div>

                {marketingSubTab === 'live' ? (
                  <div>
                    <EmbeddedBrowserViewport
                      src={getAssetUrl(project.marketingSite.path)}
                      title={project.marketingSite.title}
                    />
                    <div className="px-4 py-2.5 border-t border-white/[0.08] flex flex-wrap items-center justify-end gap-4 text-xs">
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
                        View on GitHub
                      </a>
                    </div>

                    {currentRepoFile && (
                      <pre className="p-4 text-[11px] font-mono text-slate-200 overflow-x-auto max-h-[340px] overflow-y-auto leading-relaxed">
                        <code>{currentRepoFile.code}</code>
                      </pre>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN (5 Cols): Unobstructed media, thumbnails, semantic colors */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {activeVideo ? (
              <button
                type="button"
                onClick={() => handleOpenCaseStudy(null)}
                aria-label={`Open ${activeTitle} case study`}
                className={`block w-full text-left overflow-hidden rounded-xl bg-black border cursor-pointer group/vid aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-all ${theme.mediaHolderClass}`}
              >
                <SafeVideoPlayer
                  src={activeVideo}
                  poster={activeImage}
                  title={activeTitle}
                  className="w-full h-full object-cover group-hover/vid:scale-[1.03] transition-transform duration-500"
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleOpenCaseStudy(0)}
                aria-label={`Inspect ${activeTitle} image fullscreen`}
                className={`block w-full text-left overflow-hidden rounded-xl bg-black border cursor-pointer group/img aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-all ${theme.mediaHolderClass}`}
              >
                <img
                  src={getAssetUrl(activeImage)}
                  alt={activeTitle}
                  className="w-full h-full object-cover group-hover/img:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
              </button>
            )}

            {activeGallery.length > 1 && (
              <div
                className={`grid gap-2 ${
                  activeGallery.length === 2
                    ? 'grid-cols-2'
                    : activeGallery.length === 3
                    ? 'grid-cols-3'
                    : 'grid-cols-4'
                }`}
              >
                {activeGallery.slice(0, 4).map((thumb, tIdx) => (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => handleOpenCaseStudy(tIdx)}
                    aria-label={`Inspect ${activeTitle} image ${tIdx + 1} of ${activeGallery.length}`}
                    className="relative rounded-md overflow-hidden aspect-[16/10] border border-white/10 hover:border-white/35 bg-black group/t cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <img
                      src={getAssetUrl(thumb)}
                      alt={`${activeTitle} capture ${tIdx + 1}`}
                      className="w-full h-full object-cover opacity-85 group-hover/t:opacity-100 transition-opacity"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/t:opacity-100 transition-opacity flex items-center justify-center">
                      <ZoomIn className="w-3.5 h-3.5 text-white" />
                    </div>
                    {tIdx === 3 && activeGallery.length > 4 && (
                      <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-[11px] font-mono text-white">
                        +{activeGallery.length - 4}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Max 2 primary buttons: game-themed Breakdown + semantic Itch/Browser */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <motion.button
                type="button"
                onClick={() => handleOpenCaseStudy(null)}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.12, ease: EASE_OUT }}
                className={`flex-1 min-w-[140px] px-4 py-2.5 rounded-lg border font-semibold text-xs sm:text-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${theme.buttonClass}`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Full breakdown</span>
              </motion.button>

              {activeItch ? (
                <motion.a
                  href={activeItch}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => audioEngine.playPop()}
                  className="flex-1 min-w-[140px] text-center px-4 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-1.5 shadow-md shadow-rose-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Play on Itch.io</span>
                </motion.a>
              ) : isPlayableInBrowser ? (
                <motion.a
                  href={getAssetUrl(project.links.demo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => audioEngine.playPop()}
                  className="flex-1 min-w-[140px] text-center px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-1.5 shadow-md shadow-sky-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>Play in browser</span>
                </motion.a>
              ) : null}
            </div>

            {secondaryLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {secondaryLinks.map((lnk) =>
                  lnk.onClick ? (
                    <button
                      key={lnk.label}
                      type="button"
                      onClick={lnk.onClick}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer inline-flex items-center gap-1 ${lnk.colorClass}`}
                    >
                      <Globe className="w-3 h-3" />
                      <span>{lnk.label}</span>
                    </button>
                  ) : (
                    <a
                      key={lnk.label}
                      href={lnk.href}
                      download={lnk.download || undefined}
                      target={lnk.external ? '_blank' : undefined}
                      rel={lnk.external ? 'noopener noreferrer' : undefined}
                      onClick={() => audioEngine.playPop()}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors inline-flex items-center gap-1 ${lnk.colorClass}`}
                    >
                      {lnk.label === 'Walkthrough' && <Clapperboard className="w-3 h-3" />}
                      <span>{lnk.label}</span>
                    </a>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </EdgeGlowFrame>
  );
}
