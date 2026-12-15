import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';

const DEFAULT_HERO_SCENE_URL = '/src/assets/images/hero_twilight_mountains_1796563364490.jpg';

interface ParallaxHeroProps {
  heroImageUrl?: string;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function ParallaxHero({ heroImageUrl }: ParallaxHeroProps) {
  const sceneUrl = heroImageUrl?.trim() || DEFAULT_HERO_SCENE_URL;
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let currentProgress = 0;

    const getTargetProgress = () => {
      const section = sectionRef.current;
      if (!section) return 0;
      const rect = section.getBoundingClientRect();
      const totalScrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      return clamp01(-rect.top / totalScrollable);
    };

    const applyProgress = (progress: number) => {
      if (bgRef.current) {
        const scale = 1 + progress * 0.16;
        const translateY = progress * 10;
        bgRef.current.style.transform = `translate3d(0, ${translateY}%, 0) scale(${scale})`;
      }

      if (textRef.current) {
        const yVh = 38 - progress * 62;
        const scale = 0.92 + progress * 0.12;
        const fadeIn = clamp01((progress - 0.03) / 0.18);
        const fadeOut = 1 - clamp01((progress - 0.72) / 0.24);
        const opacity = Math.max(0, Math.min(1, fadeIn * fadeOut));
        textRef.current.style.transform = `translate3d(0, ${yVh}vh, 0) scale(${scale})`;
        textRef.current.style.opacity = String(opacity);
      }

      if (fadeRef.current) {
        const darkOpacity = clamp01((progress - 0.55) / 0.42);
        fadeRef.current.style.opacity = String(darkOpacity);
      }

      if (hintRef.current) {
        const hintOpacity = 1 - clamp01(progress / 0.18);
        hintRef.current.style.opacity = String(hintOpacity);
        hintRef.current.style.pointerEvents = hintOpacity < 0.05 ? 'none' : 'auto';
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
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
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

  return (
    <section
      id="Home"
      ref={sectionRef}
      className="relative h-[170vh] w-full bg-[#2b3627] md:h-[190vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#2b3627]">
        {/* Full-bleed twilight mountain & moon scenic backdrop, tinted sage */}
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          <img
            src={sceneUrl}
            alt="Hero scenic backdrop"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center [filter:hue-rotate(-68deg)_saturate(0.62)_brightness(1.08)_contrast(0.94)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#2b3627]/45 via-[#4b6144]/10 to-[#fbf9f4]"
          />
        </div>

        {/* Rising display headline revealed as visitor scrolls */}
        <div
          ref={textRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <p className="mb-3 font-hand text-3xl font-semibold text-sage-100 drop-shadow-[0_6px_18px_rgba(28,36,26,0.65)] sm:text-4xl">
            hi there, welcome! ♡
          </p>
          <p className="font-display text-5xl leading-[1.02] font-bold tracking-tight text-white drop-shadow-[0_12px_36px_rgba(28,36,26,0.75)] sm:text-7xl md:text-8xl lg:text-[96px]">
            welcome to my
            <span className="mt-1 block text-sage-100">
              little portfolio
              <span aria-hidden="true" className="ml-2 inline-block animate-wiggle">
                ✿
              </span>
            </span>
          </p>
        </div>

        {/* Foreground bottom horizon fade blending seamlessly into the cream About section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-t from-[#fbf9f4] via-[#fbf9f4]/80 to-transparent"
        />

        {/* Scroll-to-light veil transitioning smoothly into #About */}
        <div
          ref={fadeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#fbf9f4] opacity-0"
        />

        {/* Quiet scroll cue on initial load */}
        <a
          ref={hintRef}
          href="#About"
          aria-label="Scroll to About Me"
          className="absolute bottom-8 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-cream backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          <span>scroll down, cutie</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
