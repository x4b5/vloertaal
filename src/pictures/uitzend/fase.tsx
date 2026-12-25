import { fasetrap } from '../echt/vakdingen';
import type { JSX } from 'react';
import { Figure } from '../bust';

export default {
  // "de fase": the phase (a step in your agency contract: A, B or C) — three steps going up like a stair,
  // each its own colour (blue for A, orange for B, grey for C, still to come); Bram stands on the middle
  // one: he is in phase B now. No letters.
  'w.fase': () => (
    <g strokeLinejoin="round">
      {fasetrap()}
      <Figure who="bram" x={57} y={74} s={0.62} step={0} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
