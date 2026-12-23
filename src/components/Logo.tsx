import { useId } from 'react';
import { Character } from './Characters';

/**
 * The Vloertaal logo: Bram, the mascot, as he stands on the start screen (src/components/Crew.tsx):
 * his head a little to the side, a warm smile, the sun behind him. The owner's choice, 23 December
 * 2026: friendlier than the straight portrait on ink it was. His yellow hard hat carries the V.
 *
 *  - `full` (56 px and up, and the 180/192/512 app icons): he waves.
 *  - `small` (under 56 px: top bar, favicon): only his head, so the face still reads at 16 px.
 *
 * `shape`: 'round' is the app icon with rounded corners; 'square' fills the whole square (the
 * phone rounds it: apple-touch-icon); 'mask' also keeps everything inside the middle 80 %
 * (Android's maskable icon). public/icon*.svg and the PNG icons are made from this file:
 * `node scripts/icons/make-icons.cjs` (dev server on :5173).
 * `check` is kept for older call sites and no longer changes the mark.
 */
export function LogoMark({ size = 40, variant, shape = 'round' }: {
  size?: number;
  check?: boolean;
  variant?: 'full' | 'small';
  shape?: 'round' | 'square' | 'mask';
}) {
  const clip = `logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const full = (variant ?? (size >= 56 ? 'full' : 'small')) === 'full';
  return (
    <svg className="logo-mark" viewBox="0 0 120 120" width={size} height={size} aria-hidden focusable="false">
      <defs>
        <clipPath id={clip}><rect width="120" height="120" rx={shape === 'round' ? 28 : 0} /></clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="120" height="120" fill="#f4c48f" />
        <g transform={shape === 'mask' ? 'translate(10.8 14) scale(.82)' : undefined}>
          <circle cx="62" cy="64" r="55" fill="#fdecd2" />
          {/* The rig (Characters.tsx, its box 6 14 108 126) at `k` times its size, moved so that Bram fills the tile. */}
          <g transform={full ? 'translate(-29.5 -23) scale(1.32)' : 'translate(-38 -26) scale(1.55)'}>
            <g transform="translate(6 14)"><Character who="bram" mood="wave" size={126} /></g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/** While the whole app is a test version (the pilot): a small "bèta" tag beside the wordmark. */
export const APP_BETA = true;

/** "vloertaal." in ink (white in dark mode) with a yellow full stop. Always left to right, isolated
 *  from the page direction: in Arabic or Persian the full stop must not jump to the front (".vloertaal").
 *  With APP_BETA a small "bèta" tag after it, wherever the name is shown (not a button).
 *  role="img": an aria-label on a plain span has no role to name, so screen readers may skip it. */
export function Wordmark({ className, beta = APP_BETA }: { className?: string; beta?: boolean }) {
  return (
    <span className={`wordmark ${className ?? ''}`} role="img" aria-label={beta ? 'Vloertaal bèta' : 'Vloertaal'} lang="nl" dir="ltr">
      vloertaal<span className="wordmark-dot">.</span>
      {beta && <span className="wordmark-beta" aria-hidden>bèta</span>}
    </span>
  );
}
