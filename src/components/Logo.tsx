import { useId } from 'react';

const SKIN = '#efc19b';
const SHADE = '#d29c74';
const HAIR = '#5a3a24';
const HAT = '#ecb23c';
const HAT_DARK = '#cf8f26';
const COLLAR = '#fff6e8';
const INK = '#2b2620';

/**
 * The Vloertaal logo: Bram, the mascot, as a quiet portrait. Upright, a calm smile, navy work
 * clothes with a light collar, on plain sand. The owner's choice, 23 December 2026: the waving
 * Bram before the sun was too childish; light, friendly and warm, but businesslike. His face and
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
          <g transform={full ? 'translate(-17.9 -12) scale(1.26)' : 'translate(-20.4 -14.8) scale(1.3)'}>
            {/* Shoulders, neck and collar */}
            <path d="M8 150C9 118 20 106 47 95.5H73C100 106 110 118 111 150Z" fill="#34506b" />
            <path d="M50.4 70C51 80 50.6 88 47.6 98H72C69.2 91 68.6 86 68.6 80Z" fill={SKIN} />
            <path d="M50.8 77C55 84 62 88 68.7 86.4C68.8 88.4 69.2 90.4 69.8 92.4C61.6 92.6 54 88.4 50.3 82.4Z" fill={SHADE} />
            <path d="M49.4 90.5L46 95L52 109L61 102C56 99.4 52 95.4 49.4 90.5ZM70 90.5L74 94.6L70 108L61 102C65 99.4 68.4 95.6 70 90.5Z" fill={COLLAR} />
            {/* Ear and face, the far side in shade */}
            <path d="M45.6 55.6C41.6 53.2 38.6 56 39.2 60.4C39.8 64.6 42 68 45.6 67.4Z" fill={SKIN} />
            <path d="M43.4 52C42.8 59 43.2 65.6 44.6 70C46.6 76.4 52.4 82 59.6 85.2C63.6 86.9 67.2 86 69.8 83C73.2 79 75.2 74.4 75.8 69.2C76 66.8 77 65.2 77.2 62.4C77.4 60 76.4 58 76.6 55C77.2 43 72 34 60 34C49 34 43.8 41 43.4 52Z" fill={SKIN} />
            <path d="M71 37.4C75 42 77 48 76.6 55C76.4 58 77.4 60 77.2 62.4C77 65.2 76 66.8 75.8 69.2C75.2 74.4 73.2 79 69.8 83C67.8 85.3 65.2 86.4 62.4 86C68 82.6 71.2 77 72 70.6C72.2 68 73.4 66 73.6 63C73.8 60 72.8 58 73 55C73.4 48 72.8 42 71 37.4Z" fill={SHADE} opacity=".55" />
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
              <path d="M39.6 45C38.8 30.4 47.6 21.6 60.4 21.4C73.4 21.4 81.4 30 81.6 43.4Z" fill={HAT} />
              <path d="M71.8 24.2C78.2 28 81.5 34.6 81.6 43.4L75.4 43.8C75.8 36.4 74.8 29.4 71.8 24.2Z" fill={HAT_DARK} />
              {full && <path d="M51.4 23.8C46.8 29.6 44.8 36.6 44.8 42M61 21.8C57.6 28 56.2 35.6 56.4 41" stroke={HAT_DARK} strokeWidth="1.3" />}
              <path d="M37.4 43.4C48 40.6 70 40 81 41.6C87.4 42.8 91.4 45.2 91 47C90.2 49 83.8 49 77.4 48.7C63 48 50 49.6 39 48.4C35.4 47.6 35 44.6 37.4 43.4Z" fill={HAT} />
              <path d="M77.4 41.2C85.6 42 91.5 44.8 91 47C90.2 49 83.8 49 77.4 48.7Z" fill={HAT_DARK} />
              <path d="M39 48.4C50 49.6 63 48 77.4 48.7C83 49 88 48.8 90.2 47.6" stroke={HAT_DARK} strokeWidth="1.4" />
              <path d="M63.4 30.2L66.8 37.6L70.2 30.2" stroke={INK} strokeWidth={full ? 2.5 : 3.2} />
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
