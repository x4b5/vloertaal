import { mestput } from '../echt/figspul3';
import { type JSX } from 'react';
import { PAL } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren, copied from ./koe.tsx (the farm words share one drawing; change it there
 * first, then in the copies).
 */

export default {
  // "de mestkelder": the manure pit — the cow stands on the slatted floor of the stable, and under the
  // floor (a cross-section) is the dark pit with its concrete walls and the brown manure in it, gas
  // bubbles rising; a yellow warning sign with an exclamation mark on the pit wall: dangerous gas.
  'w.mestkelder': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {mestput()}
      {/* The warning sign on the pit wall */}
      <path d="M90 66L103 88H77Z" fill={PAL.yellow} stroke={PAL.ink} strokeWidth="2.4" />
      <path d="M90 73V81" stroke={PAL.ink} strokeWidth="3" />
      <circle cx="90" cy="84.6" r="1.7" fill={PAL.ink} />
      {/* The cow, standing on the slats */}
      <g transform="translate(16 0) scale(0.56)">
        <Koe />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
