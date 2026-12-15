import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'Home', label: 'Home' },
  { id: 'About', label: 'About' },
  { id: 'Portfolio', label: 'Portfolio' },
  { id: 'Contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('Home');
  const [onLightSection, setOnLightSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('About');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        setOnLightSection(rect.top <= 90);
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId('Contact');
        return;
      }

      const scrollOffset = window.scrollY + 260;
      let current = 'Home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollOffset) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex justify-center px-3 pt-5 md:pt-6">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto relative flex items-center gap-1 rounded-full px-2 py-1.5 backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 sm:gap-1.5 sm:px-2.5 sm:py-2 ${
          onLightSection
            ? 'border-2 border-sage-200/80 bg-white/90 text-sage-800 shadow-[0_12px_30px_rgba(102,124,85,0.16)]'
            : 'border border-white/30 bg-sage-900/45 text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_28px_rgba(28,36,26,0.3)]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500 sm:px-5 sm:py-2 sm:text-sm ${
                isActive
                  ? 'bg-sage-600 text-white shadow-[0_5px_16px_rgba(102,124,85,0.45)]'
                  : onLightSection
                    ? 'text-sage-600 hover:-translate-y-0.5 hover:bg-sage-100 hover:text-sage-800'
                    : 'text-cream/85 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white'
              }`}
            >
              {isActive && (
                <span aria-hidden="true" className="mr-1 text-[10px] leading-none">
                  ✿
                </span>
              )}
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
