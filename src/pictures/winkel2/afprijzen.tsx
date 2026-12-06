import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "afprijzen": to mark down (to give a lower price) — round 8, 5 December 2026: in the shop a carton of
  // juice stands on the shelf edge; its yellow price label (grey bars, no digits) is struck through with
  // a red line, and a hand presses a round red sticker with a big white arrow pointing down over it: a
  // lower price. Before, a meat tray: it read as a cake.
  // On the intro card the hand brings the sticker down onto the carton: three rounds (pack after pack).
  'w.afprijzen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={100} rx={50} ry={3} />
      {/* The shelf edge */}
      <rect x="2" y="96" width="116" height="10" rx="1.6" fill={PAL.steel} />
      <rect x="2" y="96" width="116" height="3" rx="1.2" fill={PAL.mist} />
      {/* The carton: front, side, the gable top */}
      <Shade color={PAL.orangeShade} opacity={1} at={[76, 70, 10, 60]}>
        <rect x="20" y="36" width="56" height="60" rx="1.6" fill={PAL.orange} />
      </Shade>
      <path d="M76 36L90 28V88L76 96Z" fill={PAL.orangeShade} />
      <path d="M20 36L30 18H66L76 36Z" fill={PAL.orangeLight} />
      <path d="M76 36L66 18L80 12L90 28Z" fill={PAL.orange} />
      <circle cx="48" cy="52" r="9" fill={PAL.yellow} />
      <path d="M44 46Q48 40 52 44" fill="none" stroke={PAL.leaf} strokeWidth="2.6" />
      {/* The old price label, struck through */}
      <rect x="26" y="68" width="40" height="20" rx="2" fill={PAL.yellowLight} stroke={PAL.yellowShade} strokeWidth="1.6" />
      <path d="M31 75H58M31 81H50" stroke={PAL.line} strokeWidth="2.6" />
      <path d="M24 88L68 66" stroke={PAL.red} strokeWidth="3.6" />
      {/* The red sticker with the down arrow, and the hand that puts it on */}
      <Move kind="from" dy={-30}>
        <circle cx="74" cy="58" r="15" fill={PAL.redShade} />
        <circle cx="74" cy="56" r="15" fill={PAL.red} />
        <path d="M74 47V64M67 58L74 65L81 58" fill="none" stroke={PAL.white} strokeWidth="4.4" />
        <Shine d="M63 51Q66 44 72 43" width={2.4} opacity={0.5} />
        <Hand pose="press" x={110} y={30} rotate={-125} scale={0.7} skin={SKIN.henk} sleeve={[PAL.navy, PAL.navyShade]} mirror />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
