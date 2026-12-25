import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import { flat } from '../echt/gebouwen';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de woning": the home — a house or a flat: a small white house with a red roof in front, and a
  // block of flats with rows of windows and balconies beside it.
  'w.woning': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      <g transform="translate(30 2) scale(0.92)">{flat()}</g>
      <Huis x={33} y={106} s={1.06} muur={WIT} dak={PANNEN} deur={PAL.blue} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
