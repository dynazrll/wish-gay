import { useEffect, useId, useRef, useState } from 'react';

export interface FolderPreviewCard {
  id: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  accent?: 'light' | 'sage' | 'blush' | 'cream';
  items?: string[];
}

interface GlassFolderCardProps {
  count: number;
  label: string;
  cards: FolderPreviewCard[];
  emptyMessage: string;
  onExploreAll: () => void;
}

const ACCENT_STYLES: Record<NonNullable<FolderPreviewCard['accent']>, string> = {
  cream: 'border-[#e9e0c8] bg-[#faf3e2] text-sage-800',
  light: 'border-sage-200 bg-white text-sage-800',
  sage: 'border-sage-500 bg-sage-500 text-white',
  blush: 'border-blush-200 bg-blush-100 text-sage-800',
};

export function GlassFolderCard({
  count,
  label,
  cards,
  emptyMessage,
  onExploreAll,
}: GlassFolderCardProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const previewCards: FolderPreviewCard[] =
    cards.length > 0
      ? cards.slice(0, 4)
      : [
          {
            id: `${uid}-empty-1`,
            title: emptyMessage,
            subtitle: `Add ${label.toLowerCase()} via /admin`,
            accent: 'cream',
          },
          {
            id: `${uid}-empty-2`,
            title: label,
            subtitle: emptyMessage,
            accent: 'light',
          },
        ];

  const total = previewCards.length;
  const mid = (total - 1) / 2;

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative mx-auto w-full max-w-[360px] pt-10 select-none ${
        isOpen ? 'z-30' : hovered ? 'z-20' : 'z-10'
      }`}
    >
      {/* Hidden SVG clipPaths for exact notched folder front pocket */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <clipPath id={`gf-front-clip-${uid}`} clipPathUnits="objectBoundingBox">
            <path d="M 0,0.11 C 0,0.03 0.03,0 0.085,0 L 0.30,0 C 0.355,0 0.385,0.02 0.415,0.085 L 0.455,0.165 C 0.48,0.205 0.51,0.215 0.56,0.215 L 0.915,0.215 C 0.97,0.215 1,0.245 1,0.32 L 1,0.89 C 1,0.965 0.965,1 0.915,1 L 0.085,1 C 0.035,1 0,0.965 0,0.89 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Main Folder Container */}
      <div
        className={`relative h-[250px] w-full transition-transform duration-300 ${
          isOpen ? '-rotate-1' : hovered ? 'rotate-[0.6deg]' : ''
        }`}
      >
        {/* 1. Back Folder Layer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 250"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_18px_30px_rgba(102,124,85,0.24)]"
        >
          <defs>
            <linearGradient id={`gf-back-fill-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#dce7d2" stopOpacity="0.96" />
              <stop offset="45%" stopColor="#c3d4b6" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#a9be9a" />
            </linearGradient>
            <linearGradient id={`gf-back-rim-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.30)" />
              <stop offset="100%" stopColor="rgba(81,99,68,0.16)" />
            </linearGradient>
          </defs>
          <path
            d="M 28,248 L 332,248 C 347,248 358,237 358,222 L 358,28 C 358,13 347,2 332,2 L 194,2 C 179,2 170,8 161,20 L 146,38 C 138,48 128,52 114,52 L 28,52 C 13,52 2,63 2,78 L 2,222 C 2,237 13,248 28,248 Z"
            fill={`url(#gf-back-fill-${uid})`}
            stroke={`url(#gf-back-rim-${uid})`}
            strokeWidth="1.6"
          />
        </svg>

        {/* 2. Stacked Preview Cards inside the folder */}
        <div
          className="absolute inset-x-5 top-10 bottom-5 z-10 cursor-pointer"
          onClick={() => {
            setIsOpen((prev) => !prev);
          }}
        >
          {previewCards.map((card, idx) => {
            const depthFromFront = total - 1 - idx;
            const offsetFromMid = idx - mid;

            let translateY = 26 + idx * 8;
            let translateX = 0;
            let rotate = 0;
            let scale = 0.9 + idx * 0.028;

            if (isOpen) {
              // Dramatic high fanned pop-out above the folder
              translateY = -108 + idx * 24;
              translateX = offsetFromMid * 10;
              rotate = -6 + idx * 4.2;
              scale = 0.96 + idx * 0.022;
            } else if (hovered) {
              // Smooth hover lift & subtle fan peeking out
              translateY = -24 + idx * 11;
              translateX = offsetFromMid * 4;
              rotate = -2.2 + idx * 1.6;
              scale = 0.93 + idx * 0.025;
            }

            const accentClass = ACCENT_STYLES[card.accent ?? 'light'];

            return (
              <div
                key={card.id}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                  zIndex: idx + 1,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`absolute inset-x-0 top-0 h-[156px] overflow-hidden rounded-2xl border-2 shadow-[0_10px_20px_rgba(102,124,85,0.20)] transition-[transform,filter] duration-500 will-change-transform ${accentClass} ${
                  isOpen || hovered
                    ? 'brightness-100'
                    : depthFromFront === 0
                      ? 'brightness-95'
                      : 'brightness-90'
                }`}
              >
                {card.imageUrl ? (
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold">{card.title}</p>
                        <p
                          className={`mt-0.5 truncate text-[11px] font-semibold ${
                            card.accent === 'sage' ? 'text-sage-100' : 'text-sage-500'
                          }`}
                        >
                          {card.subtitle}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          card.accent === 'sage' ? 'bg-white/80' : 'bg-sage-500/80'
                        }`}
                      />
                    </div>

                    {card.items && card.items.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {card.items.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                              card.accent === 'sage'
                                ? 'bg-white/20 text-white'
                                : 'bg-sage-500/10 text-sage-700'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-1.5 opacity-25">
                        <div className="h-1.5 w-4/5 rounded-full bg-current" />
                        <div className="h-1.5 w-3/5 rounded-full bg-current" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 3. Front Translucent Frosted Pocket */}
        <div
          onClick={() => {
            setIsOpen((prev) => !prev);
          }}
          style={{
            clipPath: `url(#gf-front-clip-${uid})`,
            transform: isOpen
              ? 'perspective(900px) rotateX(-7deg) translateY(4px)'
              : hovered
                ? 'perspective(900px) rotateX(-3deg) translateY(1px)'
                : 'perspective(900px) rotateX(0deg) translateY(0px)',
            transformOrigin: 'bottom center',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="absolute inset-x-0 bottom-0 z-20 h-[182px] cursor-pointer bg-gradient-to-b from-white/65 via-[#eaf0e3]/78 to-[#d3e0c8]/92 backdrop-blur-[6px] transition-transform duration-500"
        />

        {/* Crisp rim outline matching front notched silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 182"
          preserveAspectRatio="none"
          style={{
            transform: isOpen
              ? 'perspective(900px) rotateX(-7deg) translateY(4px)'
              : hovered
                ? 'perspective(900px) rotateX(-3deg) translateY(1px)'
                : 'perspective(900px) rotateX(0deg) translateY(0px)',
            transformOrigin: 'bottom center',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[182px] w-full transition-transform duration-500"
        >
          <path
            d="M 2,20 C 2,7 12,2 30,2 L 108,2 C 128,2 138,6 149,16 L 164,30 C 173,37 183,39 201,39 L 330,39 C 349,39 358,46 358,59 L 358,162 C 358,175 347,180 330,180 L 30,180 C 12,180 2,175 2,162 Z"
            fill="none"
            stroke="rgba(102,124,85,0.38)"
            strokeWidth="1.6"
          />
        </svg>

        {/* 4. Bottom HUD overlay (count + label + ••• context trigger) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5">
          <div>
            <p className="font-display text-3xl leading-none font-bold tracking-tight text-sage-800 tabular-nums">
              {count}
            </p>
            <p className="mt-1 text-sm font-bold text-sage-700">
              {label}
              <span aria-hidden="true" className="ml-1 text-sage-500">
                ♡
              </span>
            </p>
          </div>

          <div className="pointer-events-auto relative">
            <button
              type="button"
              title={`Explore all ${label}`}
              aria-label={`Explore all ${label}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
                onExploreAll();
              }}
              className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 bg-white/85 text-sage-600 backdrop-blur-md transition-all duration-200 hover:-rotate-6 hover:border-sage-400 hover:bg-white hover:text-sage-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500 ${
                isOpen
                  ? 'border-sage-500 ring-2 ring-sage-400/45'
                  : 'border-sage-200'
              }`}
            >
              <span className="flex items-center gap-[3px]" aria-hidden="true">
                <span className="h-[7px] w-[7px] rounded-full border-[1.6px] border-current" />
                <span className="h-[7px] w-[7px] rounded-full border-[1.6px] border-current" />
                <span className="h-[7px] w-[7px] rounded-full border-[1.6px] border-current" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
