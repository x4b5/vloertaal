import { stembusDicht, stembusVol } from '../echt/zeventiende';
import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { Ground } from '../kit';

/**
 * The ballot box of "stemmen" (group25), standing still, with a folded ballot paper half in its slot;
 * drawn in the 120 box (the box from x 16 to 104, its foot at y 106), place it with a transform.
 */
export function BallotBox({ paper = true }: { paper?: boolean }) {
  return paper ? stembusVol() : stembusDicht();
}

export default {
  // "de verkiezing": the election — the calendar with one day ringed, and in front of it the ballot
  // box of "stemmen": the day on which everyone votes. A memory picture ('hook'): the ballot box is
  // also "stemmen", the calendar any day; only the gloss says it is the election.
  'w.verkiezing': () => (
    <g>
      <Calendar x={10} y={14} w={58} h={60} mark={6} />
      <Ground cx={77} cy={106} rx={36} ry={4} />
      <g transform="translate(33 27.6) scale(0.74)">
        <BallotBox />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
