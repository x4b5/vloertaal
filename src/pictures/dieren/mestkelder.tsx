import { type JSX } from 'react';
import { PAL } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren, copied from ./koe.tsx (the farm words share one drawing; change it there
 * first, then in the copies).
 */

/** Manure in the pit: PAL.brown, its surface a step lighter. */
const SURFACE = '#8a5634';

export default {
  // "de mestkelder": the manure pit — the cow stands on the slatted floor of the stable, and under the
  // floor (a cross-section) is the dark pit with its concrete walls and the brown manure in it, gas
  // bubbles rising; a yellow warning sign with an exclamation mark on the pit wall: dangerous gas.
  'w.mestkelder': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The pit: walls, the dark air, the manure */}
      <path d="M6 62H114V110H6Z" fill={PAL.steel} />
      <path d="M11 66H109V105H11Z" fill={PAL.slate} />
      <path d="M11 84Q34 80 60 84Q86 88 109 84V105H11Z" fill={PAL.brown} />
      <path d="M11 84Q34 80 60 84Q86 88 109 84" fill="none" stroke={SURFACE} strokeWidth="3" />
      <circle cx="30" cy="76" r="2.4" fill="none" stroke={PAL.line} strokeWidth="1.6" />
      <circle cx="36" cy="70" r="1.8" fill="none" stroke={PAL.line} strokeWidth="1.4" />
      {/* The warning sign on the pit wall */}
      <path d="M90 66L103 88H77Z" fill={PAL.yellow} stroke={PAL.ink} strokeWidth="2.4" />
      <path d="M90 73V81" stroke={PAL.ink} strokeWidth="3" />
      <circle cx="90" cy="84.6" r="1.7" fill={PAL.ink} />
      {/* The slatted floor: concrete slats with gaps */}
      {[6, 18, 30, 42, 54, 66, 78, 90, 102].map((x) => (
        <rect key={x} x={x} y="58" width="9" height="7" rx="1" fill={PAL.mist} />
      ))}
      {/* The cow, standing on the slats */}
      <g transform="translate(16 2) scale(0.56)">
        <Koe />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
