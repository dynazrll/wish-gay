import { useId } from 'react';

export type PatternVariant = 'gingham' | 'dots' | 'scallops' | 'stripes';

interface PatternBgProps {
  tone: 'dark' | 'light';
  variant: PatternVariant;
}

export function PatternBg({ tone, variant }: PatternBgProps) {
  const uid = useId().replace(/:/g, '');
  const light = tone === 'light';
  const main = light ? 'rgba(155, 176, 136, 0.14)' : 'rgba(215, 225, 204, 0.08)';
  const soft = light ? 'rgba(127, 151, 108, 0.10)' : 'rgba(215, 225, 204, 0.07)';
  const patternId = `bg-${variant}-${tone}-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {variant === 'gingham' && (
            /* Soft plaid/gingham check made of overlapping bands */
            <pattern id={patternId} width="88" height="88" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="44" height="88" fill={main} />
              <rect x="0" y="0" width="88" height="44" fill={main} />
              <rect x="0" y="0" width="44" height="44" fill={soft} />
              <circle cx="22" cy="22" r="3" fill={soft} />
              <circle cx="66" cy="66" r="3" fill={soft} />
            </pattern>
          )}

          {variant === 'dots' && (
            /* Playful polka dots in alternating sizes */
            <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
              <circle cx="16" cy="16" r="5.5" fill={main} />
              <circle cx="48" cy="48" r="5.5" fill={main} />
              <circle cx="48" cy="16" r="2.5" fill={soft} />
              <circle cx="16" cy="48" r="2.5" fill={soft} />
              <circle cx="32" cy="32" r="1.75" fill={soft} />
            </pattern>
          )}

          {variant === 'scallops' && (
            /* Layered rounded scallop arches */
            <pattern id={patternId} width="48" height="48" patternUnits="userSpaceOnUse">
              <g fill="none" stroke={main} strokeWidth="1.8">
                <path d="M -24 24 A 24 24 0 0 1 24 24" />
                <path d="M 24 24 A 24 24 0 0 1 72 24" />
                <path d="M 0 48 A 24 24 0 0 1 48 48" />
              </g>
              <g fill="none" stroke={soft} strokeWidth="1.4">
                <path d="M -14 24 A 14 14 0 0 1 14 24" />
                <path d="M 34 24 A 14 14 0 0 1 62 24" />
                <path d="M 10 48 A 14 14 0 0 1 38 48" />
              </g>
            </pattern>
          )}

          {variant === 'stripes' && (
            /* Diagonal candy stripes */
            <pattern
              id={patternId}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect x="0" y="0" width="12" height="28" fill={soft} />
              <rect x="15" y="0" width="3" height="28" fill={main} />
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
