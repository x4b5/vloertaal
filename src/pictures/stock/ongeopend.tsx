import type { JSX } from 'react';
import { Ground, PAL, Shine, Sparkle } from '../kit';
import { Kettle } from './parts';

export default {
  // "ongeopend": unopened (still closed, as new) — the kettle's own product box, still closed: its tape
  // whole across the top, the shine of the shrink film over it, and a sparkle: as new.
  'w.ongeopend': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={104} rx={44} ry={4} />
      {/* The box: top, side, front */}
      <path d="M22 34L36 24H96L82 34Z" fill={PAL.blueLight} />
      <path d="M82 34L96 24V94L82 104Z" fill={PAL.blueShade} />
      <rect x="22" y="34" width="60" height="70" rx="1" fill={PAL.blue} />
      {/* The picture of the kettle on its front */}
      <rect x="28" y="42" width="48" height="52" rx="2" fill={PAL.white} />
      <Kettle x={52} y={90} s={0.84} />
      {/* The tape, whole, over the top and down the front */}
      <path d="M48 34L62 24H70L56 34Z" fill={PAL.tape} />
      <rect x="48" y="34" width="8" height="12" fill={PAL.tape} />
      {/* The shrink film */}
      <Shine d="M26 40L40 30" width={3} opacity={0.9} />
      <Shine d="M86 40V70" width={2.4} opacity={0.6} />
      <Sparkle x={100} y={14} r={8} />
      <Sparkle x={14} y={26} r={5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
