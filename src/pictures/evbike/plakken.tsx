import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "plakken": to patch — a finger presses a round patch (black, an orange edge) onto a red inner tube
  // lying across the card; beside it the small silver tube of glue with its cap.
  'w.plakken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The inner tube: a thick red band with its shade underneath */}
      <path d="M2 58Q60 46 118 58V84Q60 72 2 84Z" fill={PAL.red} />
      <path d="M2 76Q60 64 118 76V84Q60 72 2 84Z" fill={PAL.redShade} />
      <path d="M8 60Q60 50 112 60" fill="none" stroke={PAL.redLight} strokeWidth="2.6" opacity=".7" />
      {/* The patch */}
      <ellipse cx="58" cy="65" rx="17" ry="11" fill={PAL.orange} />
      <ellipse cx="58" cy="65" rx="12.6" ry="7.8" fill={PAL.slate} />
      {/* The glue tube */}
      <path d="M74 98H100L104 94V106L100 102H74Q72 102 72 100Q72 98 74 98Z" fill={PAL.silver} />
      <path d="M74 98H100L104 94V106L100 102H74Q72 102 72 100Q72 98 74 98Z" fill="none" stroke={PAL.silverShade} strokeWidth="1.4" />
      <rect x="62" y="97" width="11" height="6" rx="1.4" fill={PAL.slateDark} />
      {/* The finger pressing the patch on */}
      <Hand pose="press" x={53} y={20} rotate={180} scale={0.92} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
