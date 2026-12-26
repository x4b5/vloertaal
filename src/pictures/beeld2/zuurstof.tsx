import { houtvuur, luchtstroom } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "de zuurstof": the oxygen (in the air; fire needs it) — a small fire on two crossed logs, and
  // from both sides light-blue streams of air curve in to the foot of the flame: the air feeds the
  // fire. No letters (no O2): the gloss says the word.
  'w.zuurstof': () => (
    <g>
      {houtvuur()}
      {/* The air runs in to the foot of the fire from both sides */}
      {luchtstroom()}
      <g transform="translate(120 0) scale(-1 1)">{luchtstroom()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
