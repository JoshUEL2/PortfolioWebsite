import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe, FileCode, ZoomIn } from 'lucide-react';
import { getAssetUrl, isSpecificRepo, isSpecificLinkedIn } from '../utils/assetUrl';
import EmbeddedBrowserViewport from './EmbeddedBrowserViewport';
import { audioEngine } from '../utils/audioEngine';
import SafeVideoPlayer from './SafeVideoPlayer';

export default function ProjectCard({ project, onSelectProject }) {
  const versions = project.versions || project.splitPhases || null;
  const hasVersions = Boolean(versions && versions.length > 0);

  const [activeVersionIndex, setActiveVersionIndex] = useState(0);
  const [viewMode, setViewMode] = useState('overview'); // 'overview' | 'code' | 'marketing'
  const [marketingSubTab, setMarketingSubTab] = useState('live'); // 'live' | 'source'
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

  // Lazy-load large repo source bundle only when inspecting Companion Repo Source
  useEffect(() => {
    if (viewMode !== 'marketing' || marketingSubTab !== 'source' || marketingRepos) {
      return;
    }
    let cancelled = false;
    import('../data/marketingReposData')
      .then((mod) => {
        if (!cancelled) {
          setMarketingRepos(mod.MARKETING_REPOS || {});
        }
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

  // Secondary text links tucked cleanly below the max-2 button row
  const secondaryLinks = [];
  if (isSpecificRepo(project.links?.github)) {
    secondaryLinks.push({ label: 'Source code', href: project.links.github, external: true });
  }
  if (project.links?.gdd) {
    secondaryLinks.push({ label: 'Design doc', href: getAssetUrl(project.links.gdd), download: true });
  }
  if (project.links?.video) {
    secondaryLinks.push({ label: 'Walkthrough video', href: getAssetUrl(project.links.video), external: true });
  }
  if (project.marketingSite) {
    secondaryLinks.push({
      label: 'Companion site',
      onClick: () => {
        audioEngine.playPop();
        setViewMode('marketing');
        setMarketingSubTab('live');
      }
    });
  }
  if (isSpecificLinkedIn(project.links?.linkedin)) {
    secondaryLinks.push({ label: 'LinkedIn', href: project.links.linkedin, external: true });
  }

  return (
    <motion.article
      initial={{ opacity: 0.9, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="rounded-xl p-5 sm:p-7 lg:p-8 bg-[#11141b] border border-white/[0.09] hover:border-white/[0.18] transition-colors"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN (7 Cols): Metadata, title, tabs, content */}
        <div className="lg:col-span-7 flex flex-col min-w-0">
          {/* Quiet single typographic metadata line */}
          <p className="text-xs font-mono text-[#7b8494] mb-2 leading-relaxed">
            <span className="text-sky-400/90">{project.discipline}</span>
            <span className="mx-1.5">·</span>
            <span className="whitespace-nowrap">{activeDates}</span>
            {project.gradeBadge && (
              <>
                <span className="mx-1.5">·</span>
                <span className="text-slate-200">{project.gradeBadge}</span>
              </>
            )}
          </p>

          <button
            type="button"
            onClick={() => handleOpenCaseStudy(null)}
            className="text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm w-fit"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif] group-hover:text-sky-300 transition-colors">
              {activeTitle}
            </h3>
          </button>

          <p className="text-sm text-[#b4bcc8] mt-1 leading-relaxed">
            <span>{activeTagline}</span>
            <span className="text-[#7b8494]"> · {activeEngine}</span>
          </p>

          {/* Compact inline phase toggle (no status dots) */}
          {hasVersions && (
            <div
              role="group"
              aria-label="Select project iteration"
              className="mt-4 inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0a0c10] border border-white/[0.09] w-fit"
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
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-100 text-slate-950'
                        : 'text-[#b4bcc8] hover:text-white'
                    }`}
                  >
                    {ver.badge || ver.label || `Phase ${idx + 1}`}
                  </button>
                );
              })}
            </div>
          )}

          {/* Clean underline tabs */}
          <div className="flex flex-wrap items-center gap-5 border-b border-white/[0.09] mt-5 mb-5">
            <button
              type="button"
              onClick={() => setViewMode('overview')}
              className={`pb-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer border-b-2 -mb-[1px] ${
                viewMode === 'overview'
                  ? 'text-white border-sky-400'
                  : 'text-[#7b8494] hover:text-slate-200 border-transparent'
              }`}
            >
              Overview
            </button>

            {(activeDeepDive || project.codeSnippet) && (
              <button
                type="button"
                onClick={() => setViewMode('code')}
                className={`pb-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer border-b-2 -mb-[1px] ${
                  viewMode === 'code'
                    ? 'text-white border-sky-400'
                    : 'text-[#7b8494] hover:text-slate-200 border-transparent'
                }`}
              >
                Systems &amp; code
              </button>
            )}

            {project.marketingSite && (
              <button
                type="button"
                onClick={() => setViewMode('marketing')}
                className={`pb-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer border-b-2 -mb-[1px] ${
                  viewMode === 'marketing'
                    ? 'text-white border-sky-400'
                    : 'text-[#7b8494] hover:text-slate-200 border-transparent'
                }`}
              >
                Companion site
              </button>
            )}
          </div>

          {/* OVERVIEW */}
          {viewMode === 'overview' && (
            <div className="space-y-4">
              <p className="text-[#d2d7e0] text-sm sm:text-[15px] leading-relaxed">
                {activeDesc}
              </p>

              <ul className="space-y-2 pt-1">
                {activeHighlights.slice(0, 4).map((highlight, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#b4bcc8] leading-relaxed">
                    <span className="w-1 h-1 rounded-full bg-sky-400 mt-2 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Flat hairline architecture summary strip (no nested rounded boxes) */}
              {project.architectureNodes && project.architectureNodes.length > 0 && (
                <div className="pt-5 mt-2 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {project.architectureNodes.map((node, nIdx) => (
                    <button
                      key={nIdx}
                      type="button"
                      onClick={() => {
                        audioEngine.playTick();
                        if (activeDeepDive || project.codeSnippet) {
                          setViewMode('code');
                        } else {
                          handleOpenCaseStudy(null);
                        }
                      }}
                      className="text-left cursor-pointer group/node focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                    >
                      <div className="text-xs font-semibold text-slate-100 group-hover/node:text-sky-300 transition-colors leading-snug">
                        {node.label}
                      </div>
                      <div className="text-[11px] font-mono text-[#7b8494] mt-0.5 leading-snug">
                        {node.sub}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SYSTEMS & CODE */}
          {viewMode === 'code' && (
            <div className="space-y-4">
              {activeDeepDive && (
                <p className="text-xs sm:text-sm text-[#d2d7e0] leading-relaxed whitespace-pre-line pl-4 border-l-2 border-sky-400/60">
                  {activeDeepDive}
                </p>
              )}

              {project.codeSnippet && (
                <div className="rounded-lg bg-[#0a0c10] border border-white/[0.08] overflow-hidden">
                  <div className="px-3.5 py-2 border-b border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#7b8494]">
                    <span>Code excerpt</span>
                    <span>{activeEngine}</span>
                  </div>
                  <pre className="p-3.5 text-[11px] sm:text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                    <code>{project.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* COMPANION SITE */}
          {viewMode === 'marketing' && project.marketingSite && (
            <div className="rounded-lg bg-[#0a0c10] border border-white/[0.09] overflow-hidden">
              <div className="px-4 py-3 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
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
                    className={`cursor-pointer ${marketingSubTab === 'live' ? 'text-white underline underline-offset-4 decoration-sky-400' : 'text-[#7b8494] hover:text-slate-200'}`}
                  >
                    Live site
                  </button>
                  <button
                    type="button"
                    onClick={() => setMarketingSubTab('source')}
                    className={`cursor-pointer ${marketingSubTab === 'source' ? 'text-white underline underline-offset-4 decoration-sky-400' : 'text-[#7b8494] hover:text-slate-200'}`}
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
                    <a
                      href={project.marketingSite.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#b4bcc8] hover:text-white"
                    >
                      GitHub repo
                    </a>
                    <a
                      href={getAssetUrl(project.marketingSite.path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium"
                    >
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
                            activeRepoFileIdx === fIdx
                              ? 'bg-white/10 text-white'
                              : 'text-[#7b8494] hover:text-slate-200'
                          }`}
                        >
                          <FileCode className="w-3 h-3" />
                          <span>{file.name}</span>
                        </button>
                      ))}
                    </div>
                    <a
                      href={project.marketingSite.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-sky-400 hover:text-sky-300"
                    >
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

        {/* RIGHT COLUMN (5 Cols): Unobstructed media, thumbnails, max 2 buttons + text links */}
        <div className="lg:col-span-5 flex flex-col space-y-3">
          {activeVideo ? (
            <button
              type="button"
              onClick={() => handleOpenCaseStudy(null)}
              aria-label={`Open ${activeTitle} case study`}
              className="block w-full text-left overflow-hidden rounded-lg bg-black border border-white/[0.09] hover:border-white/25 transition-colors cursor-pointer group/vid aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <SafeVideoPlayer
                src={activeVideo}
                poster={activeImage}
                title={activeTitle}
                className="w-full h-full object-cover group-hover/vid:scale-[1.02] transition-transform duration-500"
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleOpenCaseStudy(0)}
              aria-label={`Inspect ${activeTitle} image fullscreen`}
              className="block w-full text-left overflow-hidden rounded-lg bg-black border border-white/[0.09] hover:border-white/25 transition-colors cursor-pointer group/img aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <img
                src={getAssetUrl(activeImage)}
                alt={activeTitle}
                className="w-full h-full object-cover group-hover/img:scale-[1.02] transition-transform duration-500"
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
                  className="relative rounded-md overflow-hidden aspect-[16/10] border border-white/[0.08] hover:border-white/30 bg-black group/t cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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

          {/* Max 2 buttons: 1 primary + 1 secondary */}
          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleOpenCaseStudy(null)}
              className="flex-1 min-w-[140px] px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-semibold text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Full breakdown
            </button>

            {activeItch ? (
              <a
                href={activeItch}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioEngine.playPop()}
                className="flex-1 min-w-[140px] text-center px-4 py-2.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-slate-100 font-medium text-xs sm:text-sm border border-white/15 hover:border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Play on Itch.io
              </a>
            ) : isPlayableInBrowser ? (
              <a
                href={getAssetUrl(project.links.demo)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioEngine.playPop()}
                className="flex-1 min-w-[140px] text-center px-4 py-2.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-slate-100 font-medium text-xs sm:text-sm border border-white/15 hover:border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Play in browser
              </a>
            ) : null}
          </div>

          {/* Quiet text links row for all secondary artifacts */}
          {secondaryLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-[#b4bcc8]">
              {secondaryLinks.map((lnk) =>
                lnk.onClick ? (
                  <button
                    key={lnk.label}
                    type="button"
                    onClick={lnk.onClick}
                    className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors cursor-pointer"
                  >
                    {lnk.label}
                  </button>
                ) : (
                  <a
                    key={lnk.label}
                    href={lnk.href}
                    download={lnk.download || undefined}
                    target={lnk.external ? '_blank' : undefined}
                    rel={lnk.external ? 'noopener noreferrer' : undefined}
                    onClick={() => audioEngine.playPop()}
                    className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors"
                  >
                    {lnk.label}
                  </a>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
