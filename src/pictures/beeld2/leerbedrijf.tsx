import type { JSX } from 'react';
import { Hall } from './praktijkopleider';

export default {
  // "het leerbedrijf": the training company (a company where students may learn) — the company hall
  // of "de praktijkopleider", with the green learner badge of "de stage" on the wall by the door, as
  // the sign a recognised training company puts up. A memory picture ('hook'): the gloss says what
  // the sign means; "de school" of the same lesson is the red brick school with the clock.
  'w.leerbedrijf': () => (
    <g>
      <Hall sign />
    </g>
  ),
} as Record<string, () => JSX.Element>;
