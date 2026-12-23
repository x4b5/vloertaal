import { useId } from 'react';
import { SOLID_V, type CharacterId } from './Characters';
import { Kop } from './Kop';
import { BUST_TORSO } from '../pictures/kit';

/**
 * The Vloertaal logo: Bram, the mascot, on ink. His yellow hard hat carries a bold stencil V
 * (the V of Vloertaal; he wears it on his hat in every lesson too).
 *
 *  - `full` (56 px and up, and the 192/512 app icons): Bram's own bust from the lessons
 *    (Kop on BUST_TORSO, calm closed smile), the vest and collar at the bottom edge.
 *  - `small` (under 56 px: top bar, favicon): a drawing of its own for small sizes, not the head
 *    scaled down: Bram in style B in big shapes. The hat and the V fill the top half, the face has
 *    small eyes under a lid line and a calm smile, and the V has no bridge gap (it would only blur
 *    at 16 px).
 *
 * `shape`: 'round' is the app icon with rounded corners; 'square' fills the whole square (the
 * phone rounds it: apple-touch-icon); 'mask' also keeps everything inside the middle 80 %
 * (Android's maskable icon). public/icon*.svg and the PNG icons are made from this file:
 * `node scripts/icons/make-icons.cjs` (dev server on :5173), which also rewrites index.html's splash
 * (`npm run splash`: its boot cast draws these busts).
 * `check` is kept for older call sites and no longer changes the mark.
 * `who`: another cast member in the same frame (the start screen shows all four); always `full`.
 */
export function LogoMark({ size = 40, variant, shape = 'round', who = 'bram' }: {
  size?: number;
  check?: boolean;
  variant?: 'full' | 'small';
  shape?: 'round' | 'square' | 'mask';
  who?: CharacterId;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const full = who !== 'bram' || (variant ?? (size >= 56 ? 'full' : 'small')) === 'full';
  const clip = `logo-${id}`;
  return (
    <svg className="logo-mark" viewBox="0 0 120 120" width={size} height={size} aria-hidden focusable="false">
      <defs>
        <clipPath id={clip}><rect width="120" height="120" rx={shape === 'round' ? 28 : 0} /></clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="120" height="120" fill="#1e2226" />
        <g transform={shape === 'mask' ? 'translate(12 14) scale(.8)' : undefined}>
          {full ? <FullBust who={who} vest={`${clip}-vest`} /> : <SmallBram />}
        </g>
      </g>
    </svg>
  );
}

/** A cast member's bust from the lessons (Bram: the logo), scaled up so the head fills the icon. */
function FullBust({ who, vest }: { who: CharacterId; vest: string }) {
  return (
    <g transform="translate(-27 -24) scale(1.45)">
      {/* The person's own clothes and collar, cut off by the bottom edge. */}
      {BUST_TORSO[who](vest)}
      <Kop who={who} expr="pleased" collar />
    </g>
  );
}

/**
 * The small-size drawing, Bram in style B as in the lessons (Kop): a big hard hat with the V
 * (shade, side ribs, a brim with its dark underside), a longer face with a jaw and a narrower chin,
 * small eyes under a lid line, a calm closed smile, and the hi-vis vest with its silver braces over
 * the blue shirt. Still only big shapes, so it reads at 16 and 32 px.
 */
function SmallBram() {
  return (
    <>
      {/* Neck, the blue shirt in the V of the vest, and the hi-vis vest with silver braces */}
      <path d="M50 98H70V120H50Z" fill="#d8a079" />
      <path d="M44 106L60 122L76 106Z" fill="#2f78b4" />
      <path d="M18 120Q20 110.5 32 108L48 105L60 121L72 105L88 108Q100 110.5 102 120Z" fill="#f2781c" />
      <path d="M84 107.4L88 108Q100 110.5 102 120H86Z" fill="#c95f12" />
      <path d="M33 107.8L39.6 106.6L38 120H31.4ZM87 107.8L80.4 106.6L82 120H88.6Z" fill="#d0d7db" />
      {/* Ears and face: straight cheeks down to a jaw, a narrower chin */}
      <rect x="25.5" y="67" width="9" height="16" rx="2" fill="#f0c19c" />
      <rect x="85.5" y="67" width="9" height="16" rx="2" fill="#d8a079" />
      <path d="M31 58H89V84C88 95 80 104 70 107.6Q60 110.4 50 107.6C40 104 32 95 31 84Z" fill="#f0c19c" />
      <path d="M77 58H89V84C88 94 81.6 102.6 73 106.6C77.4 99.6 79 92 79 84V58Z" fill="#d8a079" />
      {/* Small eyes under a lid line, and a calm closed smile */}
      <ellipse cx="48" cy="79.4" rx="3.6" ry="4.1" fill="#2f2a28" />
      <ellipse cx="72" cy="79.4" rx="3.6" ry="4.1" fill="#2f2a28" />
      <path d="M42.2 72.8Q48 70 53.8 72.8M66.2 72.8Q72 70 77.8 72.8" fill="none" stroke="#a8704c" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M52.4 94Q60 97.8 67.6 93.6" fill="none" stroke="#7a3f31" strokeWidth="3.4" strokeLinecap="round" />
      {/* Hard hat: shell, its shade, side ribs, the V, and the brim with its dark underside */}
      <path d="M18 60C18 30 36 11 60 11C84 11 102 30 102 60Z" fill="#f0bb22" />
      <path d="M81 16.4C95 24.4 102 40 102 60H90C90 41 87.6 27.4 81 16.4Z" fill="#cc9914" />
      <path d="M38.6 18.6Q29.6 34 29 58M81.4 18.6Q90.4 34 91 58" fill="none" stroke="#cc9914" strokeWidth="2.6" strokeLinecap="round" />
      <path d={SOLID_V} transform="translate(39.5 20) scale(2.9)" fill="#1e2226" />
      <path d="M12 57.6Q60 53.8 108 57.6Q110.4 59 109.6 62L106.4 64.6Q60 69.4 13.6 64.6L10.4 62Q9.6 59 12 57.6Z" fill="#f0bb22" />
      <path d="M86 55.8Q97.4 56.4 108 57.6Q110.4 59 109.6 62L106.4 64.6Q96.6 65.6 86 66.4Z" fill="#cc9914" />
      <path d="M13.6 64.6Q60 69.4 106.4 64.6L103.6 68.2Q60 72.8 16.4 68.2Z" fill="#a87c0e" />
      <path d="M26 39Q29.6 27.6 38.4 21" fill="none" stroke="#fbeab0" strokeWidth="3.4" strokeLinecap="round" opacity=".85" />
    </>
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
