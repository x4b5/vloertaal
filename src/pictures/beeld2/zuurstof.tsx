import { houtvuur, luchtstroom } from '../echt/vijftiende';
import type { JSX } from 'react';
import { Strijkt } from '../film';

export default {
  // "de zuurstof": the oxygen (in the air; fire needs it) — a small fire on two crossed logs, and
  // from both sides light-blue streams of air curve in to the foot of the flame: the air feeds the
  // fire. No letters (no O2): the gloss says the word.
  'w.zuurstof': () => (
    <g>
      {houtvuur()}
      {/* The air runs in to the foot of the fire from both sides */}
      {[0, 1].map((k) => <g key={k} transform={k ? 'translate(120 0) scale(-1 1)' : undefined}><Strijkt n={3} ms={4000} dx={-9} op={[-4, 0]}>{luchtstroom()}</Strijkt></g>)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
