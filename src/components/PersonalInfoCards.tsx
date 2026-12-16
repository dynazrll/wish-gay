import {
  Code2,
  GraduationCap,
  Lightbulb,
  Plus,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { AboutFact } from '../types/portfolio';

interface PersonalInfoCardsProps {
  facts: AboutFact[];
}

const FACT_ICONS: Record<AboutFact['icon'], LucideIcon> = {
  education: GraduationCap,
  code: Code2,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
};

const ACCENT_STYLES: Record<
  AboutFact['accent'],
  { card: string; icon: string; chip: string; ring: string }
> = {
  sage: {
    card: 'border-sage-200 bg-white hover:border-sage-400',
    icon: 'bg-sage-500 text-white',
    chip: 'bg-sage-100 text-sage-700',
    ring: 'ring-sage-300/60',
  },
  blush: {
    card: 'border-blush-200 bg-blush-100/85 hover:border-blush-300',
    icon: 'bg-blush-300 text-sage-900',
    chip: 'bg-blush-200/80 text-sage-800',
    ring: 'ring-blush-300/60',
  },
  butter: {
    card: 'border-[#ecdfb8] bg-butter/80 hover:border-[#dcc88e]',
    icon: 'bg-butter text-sage-800',
    chip: 'bg-butter/90 text-sage-800',
    ring: 'ring-[#e3d29f]/70',
  },
  light: {
    card: 'border-sage-200 bg-white hover:border-sage-400',
    icon: 'bg-sage-100 text-sage-600',
    chip: 'bg-sage-100 text-sage-600',
    ring: 'ring-sage-200/70',
  },
};

export function PersonalInfoCards({ facts }: PersonalInfoCardsProps) {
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

  if (facts.length === 0) {
    return null;
  }

  return (
    <div ref={rootRef} className="relative mt-20 lg:mt-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h3
              id="personal-facts-title"
              className="font-display text-2xl font-bold tracking-tight text-sage-800 sm:text-3xl"
            >
              Professional Overview
            </h3>
            <Sparkles
              aria-hidden="true"
              className="animate-twinkle h-5 w-5 shrink-0 text-blush-300"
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
          <p className="mt-2 text-sm font-medium text-sage-600">
            An overview of my background, interests, and current focus.
          </p>
        </div>

        <span className="inline-flex -rotate-1 items-center gap-2 rounded-full border-2 border-dashed border-sage-300 bg-white/70 px-4 py-1.5 text-xs font-bold text-sage-600 shadow-[0_4px_12px_rgba(102,124,85,0.08)]">
          <Sparkles className="h-3.5 w-3.5 text-sage-500" aria-hidden="true" />
          Select a card to view details
        </span>
      </div>

      <div
        role="list"
        aria-labelledby="personal-facts-title"
        className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2"
      >
        {facts.map((fact, index) => {
          const Icon = FACT_ICONS[fact.icon] ?? Sparkles;
          const accent = ACCENT_STYLES[fact.accent] ?? ACCENT_STYLES.light;
          const isOpen = openId === fact.id;
          const showTape = index === 0 || index === facts.length - 1;

          return (
            <div
              role="listitem"
              key={fact.id}
              style={{ transitionDelay: revealed ? `${index * 90}ms` : '0ms' }}
              className={`transition-all duration-500 ease-out ${
                revealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId((current) => (current === fact.id ? null : fact.id))}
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
                  {fact.label}
                </p>
                <p className="mt-1 font-display text-lg leading-snug font-bold text-sage-800">
                  {fact.headline}
                </p>

                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-relaxed text-sage-600">{fact.detail}</p>
                    {fact.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {fact.tags.map((tag) => (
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
