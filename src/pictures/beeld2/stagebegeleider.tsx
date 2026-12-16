import type { JSX } from 'react';
import { Ground } from '../kit';
import group25 from '../group25';
import { Guide } from './praktijkopleider';

export default {
  // "de stagebegeleider": the placement coach (your guide from school) — the template of the guides
  // (see praktijkopleider.tsx): Amina in the glow, talking to Jada the student; above her the badge
  // with the school of "de school". A memory picture ('hook'): "de praktijkopleider" is the same
  // picture with the company hall in the badge.
  'w.stagebegeleider': () => (
    <Guide who="amina" place={(
      <g>
        <Ground cx={60} cy={105} rx={50} ry={4} />
        {group25['w.school']()}
      </g>
    )} />
  ),
} as Record<string, () => JSX.Element>;
