import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de kantjes ervan aflopen" (literally: to walk the little edges off it): to do as little as you
  // can (round 7, 5 December 2026) — a floor seen from above that was swept only along its edges: a
  // clean light band all round, the middle still grey with dirt, crumbs and a paper ball. The push
  // broom lies big on the clean front edge; a blue arrow goes round along the band, never across.
  'w.kantjes': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={102} rx={54} ry={4} />
      {/* The floor: its front edge and right side, then the top, swept clean along the edges */}
      <path d="M6 96H82V102H6Z" fill={PAL.steel} />
      <path d="M82 96L114 46V52L82 102Z" fill={PAL.steelDark} />
      <path d="M6 96L38 46H114L82 96Z" fill={PAL.paper} />
      {/* The middle, not swept: grey dirt with crumbs and a paper ball */}
      <path d="M25 86.6L43.2 58.4H96.6L78.4 86.6Z" fill={PAL.mist} />
      <g fill={PAL.steel}>
        <circle cx="38" cy="80" r="2.4" />
        <circle cx="52" cy="66" r="2" />
        <circle cx="66" cy="82" r="2.6" />
        <circle cx="82" cy="64" r="2.2" />
        <circle cx="47" cy="75" r="1.6" />
        <circle cx="74" cy="72" r="1.8" />
      </g>
      <path d="M57 74l4 -3 4 2 -1 4 -5 1z" fill={PAL.cardShade} />
      <path d="M85 74q4 -5 9 -1q1 5 -4 6q-5 0 -5 -5z" fill={PAL.white} stroke={PAL.line} strokeWidth="1.4" />
      {/* The way the broom went: round along the clean band */}
      <path d="M20 91H76L101 52H43L28 76" fill="none" stroke={PAL.sky} strokeWidth="3.4" strokeDasharray="6 6" />
      <path d="M22.6 85.8L24.4 72.6L33.8 79.6Z" fill={PAL.sky} />
      {/* The push broom on the front edge: the handle up to the right, the red head, dark bristles */}
      <path d="M106 12L74 88" stroke={PAL.wood} strokeWidth="6" />
      <Shine d="M103 19L96 36" width={2} opacity={0.5} />
      <path d="M48 90H98L100 101H46Z" fill={PAL.slate} />
      <path d="M88 90H98L100 101H90Z" fill={PAL.slateDark} />
      <rect x="46" y="82" width="54" height="10" rx="2" fill={PAL.red} />
      <rect x="88" y="82" width="12" height="10" rx="2" fill={PAL.redShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
