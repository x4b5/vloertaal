import type { JSX } from 'react';
import { Move, PAL, Shine } from '../kit';

/** The foam: [cx, cy, r] bubbles, back ones first. */
const BUBBLES: [number, number, number][] = [
  [44, 46, 13], [62, 40, 15], [80, 46, 13], [28, 60, 12], [48, 58, 14], [70, 58, 14], [92, 60, 11],
  [18, 70, 8], [34, 70, 10], [54, 70, 11], [74, 70, 11], [92, 70, 9], [104, 70, 6],
];

export default {
  // "het schuim": the foam — round 8, 5 December 2026: a blue bucket of soapy water with a big heap of
  // thick white foam rising over its rim, round bubbles with a grey shade below and a few loose bubbles
  // floating up. Before, the foam on a table: it read as snow or cotton wool. The shade is a clear grey
  // (PAL.silverShade), so the white foam reads on the white card too (5 December 2026).
  // On the intro card the loose bubbles float up off the heap (three rounds).
  'w.schuim': () => (
    <g strokeLinejoin="round">
      {/* The bucket: its body, the handle */}
      <path d="M22 50Q20 14 60 14Q100 14 98 50" fill="none" stroke={PAL.steel} strokeWidth="3" />
      <path d="M16 74H104L96 106Q95 110 90 110H30Q25 110 24 106Z" fill={PAL.blue} />
      <path d="M86 74H104L96 106Q95 110 90 110H84Z" fill={PAL.blueShade} />
      <rect x="12" y="70" width="96" height="8" rx="2" fill={PAL.blueShade} />
      {/* The foam: a light grey edge, a grey shade layer, then the white bubbles */}
      {BUBBLES.map(([x, y, r]) => <circle key={`e${x}${y}`} cx={x} cy={y} r={r + 1.6} fill={PAL.mist} />)}
      {BUBBLES.map(([x, y, r]) => <circle key={`s${x}${y}`} cx={x + 1.8} cy={y + 3.2} r={r} fill={PAL.silverShade} />)}
      {BUBBLES.map(([x, y, r]) => <circle key={`b${x}${y}`} cx={x} cy={y} r={r} fill={PAL.white} />)}
      {BUBBLES.slice(0, 7).map(([x, y, r]) => <circle key={`h${x}${y}`} cx={x - r * 0.4} cy={y - r * 0.4} r={r * 0.22} fill={PAL.ice} opacity=".7" />)}
            {/* Loose bubbles floating up */}
      <Move kind="slow" dy={24}>
        <circle cx="92" cy="22" r="5" fill={PAL.silverShade} />
        <circle cx="91" cy="21" r="5" fill={PAL.white} />
        <circle cx="104" cy="32" r="3.5" fill={PAL.silverShade} />
        <circle cx="103" cy="31" r="3.5" fill={PAL.white} />
        <circle cx="26" cy="28" r="4" fill={PAL.silverShade} />
        <circle cx="25" cy="27" r="4" fill={PAL.white} />
      </Move>
      <Shine d="M54 30Q58 25 64 24" width={3} opacity={0.9} color={PAL.ice} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
