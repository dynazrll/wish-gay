interface GinghamBgProps {
  tone: 'dark' | 'light';
}

export function GinghamBg({ tone }: GinghamBgProps) {
  const band = tone === 'dark' ? 'rgba(215, 225, 204, 0.08)' : 'rgba(155, 176, 136, 0.12)';
  const overlap = tone === 'dark' ? 'rgba(215, 225, 204, 0.07)' : 'rgba(127, 151, 108, 0.09)';
  const patternId = tone === 'dark' ? 'gingham-dark' : 'gingham-light';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Soft gingham check pattern made of overlapping rounded bands */}
          <pattern id={patternId} width="88" height="88" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="44" height="88" fill={band} />
            <rect x="0" y="0" width="88" height="44" fill={band} />
            <rect x="0" y="0" width="44" height="44" fill={overlap} />
            <circle cx="22" cy="22" r="3" fill={overlap} />
            <circle cx="66" cy="66" r="3" fill={overlap} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
