import { ArrowRight, Code2, Layers, Sparkles, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { AboutFact, Certificate, Profile, Project, TechItem } from '../types/portfolio';
import { type FolderPreviewCard, GlassFolderCard } from './GlassFolderCard';
import { PatternBg } from './PatternBg';
import { PersonalInfoCards } from './PersonalInfoCards';

export type PortfolioTab = 'projects' | 'certificates' | 'stack';

interface HeroAboutProps {
  profile: Profile;
  aboutFacts: AboutFact[];
  techStack: TechItem[];
  projects: Project[];
  certificates: Certificate[];
  onSelectPortfolioTab: (tab: PortfolioTab) => void;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

const ACCENT_CYCLE: Array<NonNullable<FolderPreviewCard['accent']>> = [
  'cream',
  'light',
  'sage',
  'blush',
];

export function HeroAbout({
  profile,
  aboutFacts,
  techStack,
  projects,
  certificates,
  onSelectPortfolioTab,
}: HeroAboutProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(profile.photoUrl?.trim()) && !imgFailed;

  const projectCards = useMemo<FolderPreviewCard[]>(() => {
    const selected = projects.filter((p) => p.showInFolder);
    const source = selected.length > 0 ? selected : projects;
    return source.slice(0, 4).map((project, idx) => ({
      id: project.id,
      title: project.title,
      subtitle: project.techTags.join(' · ') || 'Web Project',
      imageUrl: project.imageUrl || undefined,
      accent: ACCENT_CYCLE[idx % ACCENT_CYCLE.length],
      items: project.techTags.slice(0, 3),
    }));
  }, [projects]);

  const certificateCards = useMemo<FolderPreviewCard[]>(() => {
    const selected = certificates.filter((c) => c.showInFolder);
    const source = selected.length > 0 ? selected : certificates;
    return source.slice(0, 4).map((cert, idx) => ({
      id: cert.id,
      title: cert.title,
      subtitle: `${cert.issuer} · ${cert.date}`,
      imageUrl: cert.imageUrl || undefined,
      accent: ACCENT_CYCLE[idx % ACCENT_CYCLE.length],
    }));
  }, [certificates]);

  const techStackCards = useMemo<FolderPreviewCard[]>(() => {
    const selected = techStack.filter((item) => item.showInFolder);
    const source = selected.length > 0 ? selected : techStack;
    const grouped = new Map<string, string[]>();
    for (const item of source) {
      const cat = item.category?.trim() || 'Skill';
      const list = grouped.get(cat) ?? [];
      list.push(item.name);
      grouped.set(cat, list);
    }
    return Array.from(grouped.entries())
      .slice(0, 4)
      .map(([category, names], idx) => ({
        id: `stack-group-${category}`,
        title: category,
        subtitle: `${names.length} ${names.length === 1 ? 'skill' : 'skills'}`,
        accent: ACCENT_CYCLE[idx % ACCENT_CYCLE.length],
        items: names,
      }));
  }, [techStack]);

  return (
    <section
      id="About"
      className="relative overflow-hidden bg-cream pt-24 pb-24 text-sage-900 lg:pt-28 lg:pb-32"
    >
      <PatternBg tone="light" variant="gingham" />

      {/* Soft cream fade at the top so the hero image blends in without a hard seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-cream via-cream/70 to-transparent"
      />

      {/* Soft pastel shapes for a calm backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-20 h-64 w-72 rotate-12 rounded-[3.5rem] bg-sage-200/55 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-72 w-80 -rotate-12 rounded-[4rem] bg-blush-100/75 blur-2xl"
      />

      {/* Floating doodles for a scrapbook feel */}
      <Star
        aria-hidden="true"
        className="animate-floaty-slow pointer-events-none absolute top-32 right-[9%] hidden h-9 w-9 text-sage-300/80 lg:block"
      />
      <Sparkles
        aria-hidden="true"
        className="animate-twinkle pointer-events-none absolute top-1/2 left-[4%] hidden h-8 w-8 text-blush-300 lg:block"
      />
      <Star
        aria-hidden="true"
        className="animate-floaty pointer-events-none absolute bottom-24 left-[12%] hidden h-5 w-5 text-butter lg:block"
        style={{ animationDelay: '1.4s' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Centered Section Title */}
        <div className="relative mb-14 text-center lg:mb-20">
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-dashed border-sage-300 bg-white/75 px-4 py-1.5 text-xs font-bold tracking-wide text-sage-600 uppercase shadow-[0_4px_14px_rgba(102,124,85,0.08)]">
            <Sparkles className="h-4 w-4 text-sage-500" aria-hidden="true" />
            Profile
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-sage-800 sm:text-5xl lg:text-6xl">
            About Me
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 180 14"
            className="mx-auto mt-1 h-4 w-44 text-blush-300"
          >
            <path
              d="M3 9 C 24 2, 40 2, 60 9 S 96 16, 118 9 S 152 2, 177 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-2 text-sm font-medium text-sage-600">
            Background, interests, and current focus.
          </p>
        </div>

        {/* Iconic 3-column composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Introduction label + Name + Skills CTA */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-4">
            <span className="text-xs font-bold tracking-[0.28em] text-sage-500 uppercase">
              Introduction
            </span>
            <h1 className="mt-3 font-display text-4xl leading-[1.06] font-bold tracking-tight text-sage-800 [text-wrap:balance] sm:text-5xl lg:text-[56px]">
              {profile.name}
            </h1>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectPortfolioTab('stack')}
                className="group inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-sage-600 px-6 py-3 text-sm font-bold text-white whitespace-nowrap shadow-[0_6px_18px_rgba(102,124,85,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:rotate-[-1deg] hover:bg-sage-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500"
              >
                <Layers
                  className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12"
                  aria-hidden="true"
                />
                Explore My Skills
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Center Column: Scrapbook-style portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-4">
            <div className="relative flex h-[400px] w-full max-w-[340px] items-center justify-center sm:h-[460px]">
              <Sparkles
                aria-hidden="true"
                className="animate-twinkle absolute top-10 -left-1 z-20 h-6 w-6 text-blush-300"
              />
              <Star
                aria-hidden="true"
                className="animate-floaty absolute top-28 -right-2 z-20 h-4 w-4 text-butter"
                style={{ animationDelay: '0.8s' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-5 top-8 bottom-4 rotate-[-4deg] rounded-[2.6rem] bg-sage-200/80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-10 bottom-0 h-16 rounded-full bg-sage-300/50 blur-xl"
              />
              <span
                aria-hidden="true"
                className="tape-strip absolute -top-1 left-1/2 z-20 h-7 w-24 -translate-x-1/2 -rotate-3 rounded-md bg-blush-200/85 shadow-sm"
              />
              <div className="relative h-full w-full rotate-[2deg] rounded-[2.6rem] border-2 border-white bg-white p-3 shadow-cute-lg transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]">
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-sage-900">
                  {showImage ? (
                    <img
                      src={profile.photoUrl}
                      alt={`${profile.name} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top brightness-110"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                      <span className="font-display text-5xl font-bold tracking-tight text-sage-200">
                        {getInitials(profile.name) || 'MD'}
                      </span>
                      <span className="mt-2 text-sm font-semibold text-sage-300">
                        {profile.role}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute -right-1 bottom-1 z-30 rotate-[-7deg] rounded-2xl border-2 border-white bg-butter px-3 py-1.5 shadow-cute transition-transform duration-300 hover:rotate-0 hover:scale-105"
              >
                <p className="flex items-center gap-1.5 font-display text-[11px] font-bold text-sage-800">
                  <Star className="h-3.5 w-3.5 fill-sage-600 text-sage-600" />
                  Portfolio
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio + Education line + Work CTA */}
          <div className="order-3 flex flex-col items-start lg:col-span-4">
            <p className="text-base leading-relaxed font-medium text-sage-700 sm:text-lg">
              {profile.bio}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sage-600 sm:text-base">
              {profile.role}
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectPortfolioTab('projects')}
                className="group inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border-2 border-sage-300 bg-white px-6 py-3 text-sm font-bold text-sage-700 whitespace-nowrap shadow-[0_6px_18px_rgba(102,124,85,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:rotate-[1deg] hover:border-sage-400 hover:bg-sage-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500"
              >
                <Code2
                  className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6"
                  aria-hidden="true"
                />
                Discover My Work
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <PersonalInfoCards facts={aboutFacts} />

        {/* Core Skills Strip */}
        <div className="mt-24 border-t-2 border-dashed border-sage-200 pt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-sage-800">Core Skills</h3>
              <p className="mt-1 text-sm text-sage-600">
                Technologies and tools I use to build web applications.
              </p>
            </div>
            <span className="rounded-full bg-sage-100 px-3 py-1 font-mono text-xs font-semibold text-sage-600 tabular-nums">
              {techStack.length} {techStack.length === 1 ? 'skill' : 'skills'}
            </span>
          </div>

          {techStack.length === 0 ? (
            <p className="mt-6 text-sm text-sage-600">Skills will be listed here soon.</p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {techStack.map((item) => (
                <div
                  key={item.id}
                  title={`${item.name} · ${item.category}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border-2 border-sage-100 bg-white/85 px-4 py-3 shadow-[0_4px_14px_rgba(102,124,85,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:-rotate-1 hover:border-sage-300 hover:bg-white"
                >
                  <span className="truncate font-display text-sm font-semibold text-sage-800">
                    {item.name}
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold text-sage-500">
                    {item.category}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Iconic 3 Interactive Folder Cards */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-8">
          <GlassFolderCard
            count={projects.length}
            label="Projects"
            cards={projectCards}
            emptyMessage="No projects published yet"
            onExploreAll={() => onSelectPortfolioTab('projects')}
          />
          <GlassFolderCard
            count={certificates.length}
            label="Certificates"
            cards={certificateCards}
            emptyMessage="No certificates published yet"
            onExploreAll={() => onSelectPortfolioTab('certificates')}
          />
          <GlassFolderCard
            count={techStack.length}
            label="Skills"
            cards={techStackCards}
            emptyMessage="No skills listed yet"
            onExploreAll={() => onSelectPortfolioTab('stack')}
          />
        </div>
      </div>
    </section>
  );
}
