import type { JSX } from 'react';
import { Ground } from '../kit';
import { Hall } from './praktijkopleider';

export default {
  // "het leerbedrijf": the training company (a company where students may learn) — the company hall
  // of "de praktijkopleider", with the green learner badge of "de stage" on the wall by the door, as
  // the sign a recognised training company puts up. A memory picture ('hook'): the gloss says what
  // the sign means; "de school" of the same lesson is the red brick school with the clock.
  'w.leerbedrijf': () => (
    <g>
      <Ground cx={60} cy={105} rx={52} ry={4.5} />
      <Hall sign />
    </g>
  ),
} as Record<string, () => JSX.Element>;
