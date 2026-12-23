import { useId } from 'react';
import { EAR_D, FACE_D, NECK_SHADE_D, RIDGE_D, RIM_D, SHELL_D, SIDE_D } from './Kop';

const SKIN = '#efc19b';
const SHADE = '#d29c74';
const HAIR = '#5a3a24';
const HAT = '#ecb23c';
const HAT_DARK = '#cf8f26';
const COLLAR = '#7fa9cb';
const INK = '#2b2620';

/**
 * The Vloertaal logo: Bram, the mascot, as a quiet portrait. Upright, a calm smile, an orange
 * hi-vis vest over navy work clothes, on plain sand. The owner's choice, 23 December 2026: the
 * waving Bram before the sun was too childish; light, friendly and warm, but businesslike. The vest
 * is his wish too: without it Bram seemed to wear a suit. His face and
 * hard hat have the outline of the character (Characters.tsx), with fewer lines and quieter
 * colours, so this drawing is its own and does not move. His hard hat carries the V.
 *
 *  - `full` (56 px and up, and the 180/192/512 app icons): the eyes, ear and ribs of the hat drawn out.
 *  - `small` (under 56 px: top bar, favicon): coarser features, so the face still reads in a browser tab.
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
        <rect width="120" height="120" fill="#f8e8cb" />
        <g transform={shape === 'mask' ? 'translate(10.8 14) scale(.82)' : undefined}>
          <g transform={full ? 'translate(-2.2 -4.8) scale(1.02)' : 'translate(-5.3 -7) scale(1.07)'}>
            {/* Shoulders, neck and collar */}
            <path d="M8 150C9 118 20 106 47 95.5H73C100 106 110 118 111 150Z" fill="#34506b" />
            {/* The hi-vis vest: orange, with the reflective bands over the shoulders and across the chest */}
            <path d="M46.5 95.7C38 99 31 101.5 25 105.5C28 114 28 130 27 150H93C92 130 92 114 95 105.5C89 101.5 82 99 73.5 95.7L60 116Z" fill="#ee7a26" />
            <path d="M36.5 99.8L35.5 150M83.5 99.8L84.5 150M27.6 117.5H92.4" fill="none" stroke="#e9ece8" strokeWidth="5" />
            <path d="M50.4 70C51 80 50.6 88 47.6 98H72C69.2 91 68.6 86 68.6 80Z" fill={SKIN} />
            <path d={NECK_SHADE_D} fill={SHADE} />
            <path d="M49.4 90.5L46 95L52 109L61 102C56 99.4 52 95.4 49.4 90.5ZM70 90.5L74 94.6L70 108L61 102C65 99.4 68.4 95.6 70 90.5Z" fill={COLLAR} />
            {/* Ear and face, the far side in shade */}
            <path d={EAR_D} fill={SKIN} />
            <path d={FACE_D} fill={SKIN} />
            <path d={SIDE_D} fill={SHADE} opacity=".55" />
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {full ? (
                <>
                  <path d="M42.2 58.6Q41.2 61.4 44 64.4" stroke={SHADE} strokeWidth="1.3" />
                  <path d="M53.3 60.6C55.2 57 59 57 60.9 60.2C58.9 62.2 55.3 62.4 53.3 60.6ZM67.4 60.6C69.3 57 71.7 57 73.6 60.2C71.6 62.2 69.4 62.4 67.4 60.6Z" fill="#fffaf2" />
                  <path d="M57.7 59.9h.01M71.1 59.9h.01" stroke={INK} strokeWidth="3.5" />
                  <path d="M53.3 60.6C55.2 57 59 57 60.9 60.2M67.4 60.6C69.3 57 71.7 57 73.6 60.2" stroke={INK} strokeWidth="1.4" />
                </>
              ) : <path d="M57.4 59.4v.5M71 59.4v.5" stroke={INK} strokeWidth="5" />}
              <path d="M52 53.6Q56 51.2 60.6 52.6M67.2 52.5Q70.8 51.5 73.8 53.8" stroke={HAIR} strokeWidth={full ? 2.3 : 3} />
              <path d="M66.2 61.4C67 64.4 69 66.8 68.6 69C68.2 70.7 66 71 64 70.4" stroke={SHADE} strokeWidth={full ? 1.7 : 2.2} />
              <path d="M57.6 75.4C60.6 78.9 66.4 79 69.6 75" stroke="#8a4a3a" strokeWidth={full ? 2 : 3} />
              {/* Hair and the hard hat with the V */}
              <path d="M41.2 45.6H48.4C48 50 47.4 53.6 45.6 57.2L42.6 55.4C41.4 52.4 41 49 41.2 45.6Z" fill={HAIR} />
              <path d={SHELL_D} fill={HAT} />
              <path d="M72 21C79.6 25.4 82.4 34 82 43.6H75Z" fill={HAT_DARK} />
              <path d={RIDGE_D} fill={HAT} />
              <path d={`M53.8 20C56.8 26 58 33 58.6 42M71 19.8C74.4 27 75.4 35 75.2 42${full ? 'M46.6 25.6C43.8 30.4 43 35.6 43 41' : ''}`} stroke={HAT_DARK} strokeWidth={full ? 1.4 : 2} />
              <path d={RIM_D} fill={HAT} />
              <path d="M77.4 40.7L85 41.6C88.8 42.4 89 45.8 86.8 47.2L77.4 48.7Z" fill={HAT_DARK} />
              <path d="M35.6 47.8Q60 51.2 86.8 47.2" stroke={HAT_DARK} strokeWidth="1.6" />
              <path d="M63.4 28.2L66.8 35.6L70.2 28.2" stroke={INK} strokeWidth={full ? 2.5 : 3.2} />
            </g>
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
