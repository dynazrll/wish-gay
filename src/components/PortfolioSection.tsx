import {
  ArrowRight,
  Award,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Certificate, Project, TechItem } from '../types/portfolio';
import type { PortfolioTab } from './HeroAbout';
import { TopographicBg } from './TopographicBg';

interface PortfolioSectionProps {
  activeTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab) => void;
  projects: Project[];
  certificates: Certificate[];
  techStack: TechItem[];
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function TechBadgeMark({ name }: { name: string }) {
  const key = name.trim().toLowerCase();
  const short =
    key === 'javascript'
      ? 'JS'
      : key === 'html'
        ? 'HTML'
        : key === 'css'
          ? 'CSS'
          : key === 'php'
            ? 'PHP'
            : key === 'java'
              ? 'JAVA'
              : key === 'mysql'
                ? 'SQL'
                : key === 'rust'
                  ? 'RS'
                  : key === 'laravel'
                    ? 'LV'
                    : key === 'next.js' || key === 'nextjs'
                      ? 'NEXT'
                      : name.trim().slice(0, 3).toUpperCase();

  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 -rotate-3 items-center justify-center rounded-2xl border-2 border-sage-200 bg-sage-100 font-mono text-xs font-bold text-sage-600"
    >
      {short}
    </div>
  );
}

export function PortfolioSection({
  activeTab,
  onTabChange,
  projects,
  certificates,
  techStack,
}: PortfolioSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [stackCategory, setStackCategory] = useState<string>('All');

  const transitionRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const whiteVeilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let currentProgress = 0;

    const getTargetProgress = () => {
      const el = transitionRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const span = Math.max(1, el.offsetHeight + window.innerHeight);
      return clamp01((window.innerHeight - rect.top) / span);
    };

    const applyProgress = (progress: number) => {
      if (bannerRef.current) {
        const zoomP = clamp01((progress - 0.12) / 0.6);
        const scale = 0.86 + zoomP * 0.28;
        const rotate = -zoomP * 1.5;
        const fadeIn = clamp01((progress - 0.05) / 0.18);
        const fadeOut = 1 - clamp01((progress - 0.68) / 0.18);
        bannerRef.current.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
        bannerRef.current.style.opacity = String(fadeIn * fadeOut);
      }

      if (whiteVeilRef.current) {
        const whiteOpacity = clamp01((progress - 0.62) / 0.24);
        whiteVeilRef.current.style.opacity = String(whiteOpacity);
      }
    };

    const tick = () => {
      rafId = 0;
      const targetProgress = getTargetProgress();
      if (prefersReducedMotion) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        return;
      }
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        return;
      }
      currentProgress += diff * 0.28;
      applyProgress(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    currentProgress = getTargetProgress();
    applyProgress(currentProgress);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const item of techStack) {
      if (item.category?.trim()) unique.add(item.category.trim());
    }
    return ['All', ...Array.from(unique)];
  }, [techStack]);

  const activeCategory = categories.includes(stackCategory) ? stackCategory : 'All';
  const filteredStack = useMemo(() => {
    if (activeCategory === 'All') return techStack;
    return techStack.filter((item) => item.category.trim() === activeCategory);
  }, [techStack, activeCategory]);

  return (
    <section id="Portfolio" className="relative bg-cream">
      {/* Scroll-driven oversized PORTFOLIO sage-to-cream transition */}
      <div
        ref={transitionRef}
        className="relative h-[135vh] w-full overflow-x-clip bg-[#dce7d3] md:h-[155vh]"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#dce7d3]">
          <TopographicBg tone="light" />

          <div
            ref={bannerRef}
            className="relative z-10 select-none px-6 text-center will-change-transform"
          >
            <p className="mb-2 font-hand text-3xl font-semibold text-sage-600">
              scroll for my work ♡
            </p>
            <span className="block font-display text-[clamp(2.75rem,9.5vw,8.5rem)] leading-none font-bold tracking-tight text-sage-700">
              portfolio
              <span aria-hidden="true" className="ml-3 inline-block animate-wiggle text-sage-500">
                ✿
              </span>
            </span>
          </div>

          {/* Smooth transition veil to the cream canvas */}
          <div
            ref={whiteVeilRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-cream opacity-0"
          />
        </div>
      </div>

      {/* Organic Topographic Portfolio Content */}
      <div
        id="Portfolio-content"
        className="relative overflow-hidden bg-cream pt-24 pb-24 text-sage-900 lg:pt-28 lg:pb-28"
      >
        <TopographicBg tone="light" />

        {/* Soft pastel blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 -left-24 h-72 w-72 rounded-full bg-sage-200/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-16 h-80 w-80 rounded-full bg-blush-100/60 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="font-hand text-2xl font-semibold text-sage-500">
              my little collection ♡
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-sage-800 sm:text-5xl">
              Portfolio
            </h2>

            {/* Floating pill 3-tab bar */}
            <div
              role="tablist"
              aria-label="Portfolio sections"
              className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-2 rounded-[2rem] border-2 border-sage-100 bg-white/90 p-2 shadow-cute backdrop-blur-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'projects'}
                onClick={() => onTabChange('projects')}
                className={`flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[1.5rem] px-3 py-3 text-xs font-bold whitespace-nowrap transition-all duration-200 sm:text-sm ${
                  activeTab === 'projects'
                    ? '-translate-y-0.5 bg-sage-600 text-white shadow-[0_8px_20px_rgba(102,124,85,0.35)]'
                    : 'text-sage-600 hover:-translate-y-0.5 hover:bg-sage-50 hover:text-sage-800'
                }`}
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Projects</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'certificates'}
                onClick={() => onTabChange('certificates')}
                className={`flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[1.5rem] px-3 py-3 text-xs font-bold whitespace-nowrap transition-all duration-200 sm:text-sm ${
                  activeTab === 'certificates'
                    ? '-translate-y-0.5 bg-sage-600 text-white shadow-[0_8px_20px_rgba(102,124,85,0.35)]'
                    : 'text-sage-600 hover:-translate-y-0.5 hover:bg-sage-50 hover:text-sage-800'
                }`}
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Certificates</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'stack'}
                onClick={() => onTabChange('stack')}
                className={`flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[1.5rem] px-3 py-3 text-xs font-bold whitespace-nowrap transition-all duration-200 sm:text-sm ${
                  activeTab === 'stack'
                    ? '-translate-y-0.5 bg-sage-600 text-white shadow-[0_8px_20px_rgba(102,124,85,0.35)]'
                    : 'text-sage-600 hover:-translate-y-0.5 hover:bg-sage-50 hover:text-sage-800'
                }`}
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>My Skill</span>
              </button>
            </div>
          </div>

          {/* Projects Tab Panel */}
          {activeTab === 'projects' && (
            <div role="tabpanel" aria-label="Projects" className="mt-14">
              {projects.length === 0 ? (
                <div className="mx-auto max-w-xl rounded-[2rem] border-2 border-dashed border-sage-200 bg-white/85 px-8 py-14 text-center shadow-cute">
                  <span aria-hidden="true" className="text-3xl">
                    ✿
                  </span>
                  <p className="mt-2 font-display text-lg font-bold text-sage-800">
                    Projects coming soon
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-sage-600">
                    I am currently building new web projects. Published work will appear here once
                    ready.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col rounded-[2rem] border-2 border-sage-100 bg-white p-5 shadow-cute transition-all duration-200 hover:-translate-y-1.5 hover:rotate-[-0.6deg] hover:border-sage-200 hover:shadow-cute-lg"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] bg-sage-100">
                        {project.imageUrl ? (
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-sage-100 px-6 text-center">
                            <span className="font-display text-lg font-bold text-sage-500">
                              {project.title}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex flex-1 flex-col">
                        <h3 className="font-display text-xl font-bold text-sage-800">
                          {project.title}
                        </h3>

                        {project.techTags.length > 0 && (
                          <p className="mt-1.5 text-xs font-semibold text-sage-500">
                            {project.techTags.join(' · ')}
                          </p>
                        )}

                        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-sage-600">
                          {project.description}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-sage-600 px-5 py-2 text-sm font-bold text-white whitespace-nowrap shadow-[0_5px_14px_rgba(102,124,85,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-700"
                          >
                            Details
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>

                          <div className="flex items-center gap-4 text-xs font-bold text-sage-600">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-sage-800"
                              >
                                Live
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-sage-800"
                              >
                                GitHub
                                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Certificates Tab Panel */}
          {activeTab === 'certificates' && (
            <div role="tabpanel" aria-label="Certificates" className="mt-14">
              {certificates.length === 0 ? (
                <div className="mx-auto max-w-xl rounded-[2rem] border-2 border-dashed border-sage-200 bg-white/85 px-8 py-14 text-center shadow-cute">
                  <span aria-hidden="true" className="text-3xl">
                    ✿
                  </span>
                  <p className="mt-2 font-display text-lg font-bold text-sage-800">
                    Certificates coming soon
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-sage-600">
                    Completed courses and certifications will be published here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {certificates.map((cert) => (
                    <article
                      key={cert.id}
                      className="flex flex-col rounded-[2rem] border-2 border-sage-100 bg-white p-5 shadow-cute transition-all duration-200 hover:-translate-y-1.5 hover:rotate-[0.6deg] hover:border-sage-200 hover:shadow-cute-lg"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        aria-label={`View certificate: ${cert.title}`}
                        className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[1.4rem] bg-sage-100 text-left"
                      >
                        {cert.imageUrl ? (
                          <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-sage-100 px-6 text-center">
                            <Award className="h-8 w-8 text-sage-400" aria-hidden="true" />
                            <span className="mt-2 text-xs font-semibold text-sage-500">
                              {cert.issuer}
                            </span>
                          </div>
                        )}
                      </button>

                      <div className="mt-5">
                        <h3 className="font-display text-lg font-bold text-sage-800">
                          {cert.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-medium text-sage-600">
                          <span>{cert.issuer}</span>
                          <span aria-hidden="true" className="mx-2 text-sage-400">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{cert.date}</span>
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tech Stack Tab Panel */}
          {activeTab === 'stack' && (
            <div role="tabpanel" aria-label="My Skill" className="mt-12">
              {categories.length > 2 && (
                <div className="mb-8 flex flex-wrap justify-center gap-2">
                  {categories.map((cat) => {
                    const isSelected = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setStackCategory(cat)}
                        className={`min-h-9 cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                          isSelected
                            ? '-translate-y-0.5 bg-sage-600 text-white shadow-[0_5px_14px_rgba(102,124,85,0.3)]'
                            : 'border-2 border-sage-200 bg-white text-sage-600 hover:-translate-y-0.5 hover:border-sage-300 hover:bg-sage-50'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              )}

              {filteredStack.length === 0 ? (
                <div className="mx-auto max-w-xl rounded-[2rem] border-2 border-dashed border-sage-200 bg-white/85 px-8 py-14 text-center shadow-cute">
                  <p className="font-display text-lg font-bold text-sage-800">Skills coming soon</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredStack.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-[2rem] border-2 border-sage-100 bg-white p-5 shadow-cute transition-all duration-200 hover:-translate-y-1 hover:rotate-[0.5deg] hover:border-sage-200 hover:shadow-cute-lg"
                    >
                      <TechBadgeMark name={item.name} />
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-base font-bold text-sage-800">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-sage-500">
                          {item.category}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-sage-950/45 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border-2 border-sage-100 bg-cream text-sage-900 shadow-cute-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-sage-100 px-6 py-4">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-sage-800"
                >
                  {selectedProject.title}
                </h3>
                {selectedProject.techTags.length > 0 && (
                  <p className="mt-1 text-xs font-semibold text-sage-500">
                    {selectedProject.techTags.join(' · ')}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-sage-500 transition-colors hover:bg-sage-100 hover:text-sage-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedProject.imageUrl && (
              <div className="aspect-[16/10] w-full bg-sage-100">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-6">
              <p className="text-sm leading-relaxed whitespace-pre-line text-sage-700">
                {selectedProject.description}
              </p>

              {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-sage-100 pt-5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-sage-600 px-5 py-2 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-700"
                    >
                      Live Site
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-sage-200 bg-white px-4 py-2 text-sm font-bold text-sage-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-50"
                    >
                      GitHub Repository
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-sage-950/45 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border-2 border-sage-100 bg-cream text-sage-900 shadow-cute-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-sage-100 px-6 py-4">
              <div>
                <h3
                  id="cert-modal-title"
                  className="font-display text-xl font-bold text-sage-800"
                >
                  {selectedCert.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-sage-600">
                  {selectedCert.issuer} ·{' '}
                  <span className="font-mono tabular-nums">{selectedCert.date}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-sage-500 transition-colors hover:bg-sage-100 hover:text-sage-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {selectedCert.imageUrl && (
              <div className="bg-sage-100 p-4">
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[65vh] w-auto rounded-[1.4rem] object-contain"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
