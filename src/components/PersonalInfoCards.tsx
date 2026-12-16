import {
  Code2,
  GraduationCap,
  Lightbulb,
  Plus,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Certificate, Profile, Project, TechItem } from '../types/portfolio';

interface PersonalInfoCardsProps {
  profile: Profile;
  techStack: TechItem[];
  projects: Project[];
  certificates: Certificate[];
}

type CardAccent = 'sage' | 'blush' | 'butter' | 'light';

interface PersonalFactCard {
  id: string;
  icon: LucideIcon;
  label: string;
  headline: string;
  detail: string;
  tags: string[];
  accent: CardAccent;
}

const ACCENT_STYLES: Record<
  CardAccent,
  { card: string; icon: string; chip: string; ring: string }
> = {
  sage: {
    card: 'border-sage-200 bg-white hover:border-sage-400',
    icon: 'bg-sage-500 text-white',
    chip: 'bg-sage-100 text-sage-700',
    ring: 'ring-sage-300/60',
  },
  blush: {
    card: 'border-blush-200 bg-blush-100/70 hover:border-blush-300',
    icon: 'bg-blush-300 text-sage-900',
    chip: 'bg-blush-200/80 text-sage-800',
    ring: 'ring-blush-300/60',
  },
  butter: {
    card: 'border-[#ecdfb8] bg-butter/65 hover:border-[#dcc88e]',
    icon: 'bg-butter text-sage-800',
    chip: 'bg-butter/90 text-sage-800',
    ring: 'ring-[#e3d29f]/70',
  },
  light: {
    card: 'border-sage-200 bg-white/90 hover:border-sage-400',
    icon: 'bg-sage-100 text-sage-600',
    chip: 'bg-sage-100 text-sage-600',
    ring: 'ring-sage-200/70',
  },
};

function joinWithAnd(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural;
}

export function PersonalInfoCards({
  profile,
  techStack,
  projects,
  certificates,
}: PersonalInfoCardsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const cards = useMemo<PersonalFactCard[]>(() => {
    const schoolParts = profile.school
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    const schoolName =
      schoolParts.length > 1 ? schoolParts[schoolParts.length - 1] : profile.school.trim();
    const schoolProgram = schoolParts.length > 1 ? schoolParts.slice(0, -1).join(', ') : '';

    const categories = Array.from(
      new Set(techStack.map((item) => item.category?.trim()).filter(Boolean))
    );
    const skillNames = techStack.map((item) => item.name).filter(Boolean);
    const exploring = skillNames.slice(-3);

    return [
      {
        id: 'education',
        icon: GraduationCap,
        label: 'Education',
        headline: schoolName || 'Always studying',
        detail: schoolProgram
          ? `Currently working through ${schoolProgram}.`
          : `${profile.role} in progress, one project at a time.`,
        tags: schoolParts.slice(0, 2),
        accent: 'sage',
      },
      {
        id: 'interests',
        icon: Code2,
        label: 'Interests',
        headline: categories.length > 0 ? categories.slice(0, 3).join(' · ') : 'Building for the web',
        detail:
          'I enjoy turning small ideas into playful, useful things, and picking up whatever tool the next idea needs.',
        tags: skillNames.slice(0, 4),
        accent: 'blush',
      },
      {
        id: 'exploring',
        icon: Lightbulb,
        label: 'Exploring',
        headline: exploring[0] ? `Currently exploring ${exploring[0]}` : 'Exploring new ideas',
        detail: exploring.length
          ? `Lately I have been tinkering with ${joinWithAnd(exploring)} and seeing what sticks.`
          : 'Always poking at something new in my spare time.',
        tags: exploring,
        accent: 'butter',
      },
      {
        id: 'creativity',
        icon: Sparkles,
        label: 'Creativity',
        headline: 'Designing little moments',
        detail: `${projects.length} ${pluralize(projects.length, 'project', 'projects')} and ${certificates.length} ${pluralize(certificates.length, 'certificate', 'certificates')} so far, each one a chance to make something feel a little more human.`,
        tags: ['UI details', 'Playful ideas', 'Clean code'],
        accent: 'light',
      },
    ];
  }, [profile, techStack, projects, certificates]);

  return (
    <div ref={rootRef} className="relative mt-20 lg:mt-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h3
              id="personal-facts-title"
              className="font-display text-2xl font-bold tracking-tight text-sage-800 sm:text-3xl"
            >
              A few things about me
            </h3>
            <Sparkles
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-blush-300 animate-twinkle"
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 150 12"
            className="mt-1.5 h-3 w-36 text-blush-300"
          >
            <path
              d="M2 8 C 18 2, 30 2, 44 8 S 68 14, 82 8 S 112 2, 148 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-1 font-hand text-2xl leading-none text-sage-500">
            little notes from my corner of the internet
          </p>
        </div>

        <span className="inline-flex -rotate-1 items-center gap-2 rounded-full border-2 border-dashed border-sage-300 bg-white/70 px-4 py-1.5 text-xs font-bold text-sage-600 shadow-[0_4px_12px_rgba(102,124,85,0.08)]">
          <Sparkles className="h-3.5 w-3.5 text-sage-500" aria-hidden="true" />
          tap a card to peek
        </span>
      </div>

      <div
        role="list"
        aria-labelledby="personal-facts-title"
        className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2"
      >
        {cards.map((card, index) => {
          const Icon = card.icon;
          const accent = ACCENT_STYLES[card.accent];
          const isOpen = openId === card.id;
          const showTape = index === 0 || index === cards.length - 1;

          return (
            <div
              role="listitem"
              key={card.id}
              style={{ transitionDelay: revealed ? `${index * 90}ms` : '0ms' }}
              className={`transition-all duration-500 ease-out ${
                revealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId((current) => (current === card.id ? null : card.id))}
                className={`group relative flex w-full flex-col overflow-hidden rounded-[1.75rem] border-2 p-5 text-left shadow-[0_6px_20px_rgba(102,124,85,0.08)] transition-all duration-300 hover:-translate-y-1 hover:-rotate-[0.5deg] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500 sm:p-6 ${
                  accent.card
                } ${isOpen ? `shadow-cute-lg ring-2 ${accent.ring}` : ''}`}
              >
                {showTape && (
                  <span
                    aria-hidden="true"
                    className={`tape-strip absolute -top-1 h-5 w-16 rounded-sm shadow-sm transition-transform duration-300 group-hover:rotate-0 ${
                      index === 0
                        ? 'left-7 -rotate-3 bg-blush-200/75'
                        : 'right-7 rotate-3 bg-sage-200/85'
                    }`}
                  />
                )}

                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-11 w-11 shrink-0 -rotate-3 items-center justify-center rounded-2xl border-2 border-white shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 ${accent.icon}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 border-sage-400 bg-sage-100 text-sage-700'
                        : 'border-sage-200 bg-white/70 text-sage-500 group-hover:border-sage-300 group-hover:text-sage-700'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-4 text-[11px] font-bold tracking-[0.16em] text-sage-500 uppercase">
                  {card.label}
                </p>
                <p className="mt-1 font-display text-lg leading-snug font-bold text-sage-800">
                  {card.headline}
                </p>

                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-relaxed text-sage-600">{card.detail}</p>
                    {card.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${accent.chip}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
