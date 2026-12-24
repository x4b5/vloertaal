import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN } from '../kit';

/** A tin seen from above (in the box): a grey lid with a rim. */
const top = (cx: number, cy: number) => (
  <g key={`${cx}-${cy}`}>
    <ellipse cx={cx} cy={cy + 1.6} rx="7.4" ry="5.4" fill={PAL.steelDark} />
    <ellipse cx={cx} cy={cy} rx="7.4" ry="5.4" fill={PAL.mist} />
    <ellipse cx={cx} cy={cy} rx="5" ry="3.4" fill={PAL.paperShade} />
  </g>
);

export default {
  // "het stuk": the piece (one item: "twaalf stuks" is twelve pieces) — an open tray of tins, eleven
  // left in their rows, and one single tin lifted out in a hand: one piece.
  'w.stuk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={46} cy={106} rx={42} ry={4} />
      {/* The tray, seen a little from above */}
      <path d="M6 58L16 50H82L72 58Z" fill={PAL.cardDark} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (r === 0 && c === 3 ? null : top(22 + c * 15 - r * 3, 60 + r * 11))))}
      <path d="M72 58L82 50V82L72 92Z" fill={PAL.cardShade} />
      <rect x="6" y="88" width="66" height="16" rx="1" fill={PAL.card} />
      <path d="M72 92L82 82V96L72 104Z" fill={PAL.cardShade} />
      {/* The tin in the hand: drawn first, the hand round it */}
      <g>
        <rect x="86" y="30" width="20" height="26" rx="2" fill={PAL.steel} />
        <rect x="86" y="36" width="20" height="14" fill={PAL.red} />
        <ellipse cx="96" cy="30" rx="10" ry="3" fill={PAL.mist} />
      </g>
      <Hand pose="hold" x={96} y={64} scale={0.66} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={103} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
