import { popnageltang } from '../echt/apparaten';
import type { JSX } from 'react';
import { Ground } from '../kit';

/** The tool is drawn lying along x (handles left, nose right) and turned to rise to the top right. */
const TURN = 'translate(60 60) rotate(-30) scale(0.86) translate(-70 -68)';

export default {
  // "de popnageltang": the hand rivet gun — two long handles with orange grips at the bottom left, the steel head with
  // its nose piece at the top right, and a blind rivet (flange and sleeve) sitting in the nose.
  'w.popnageltang': () => (
    <g>
      <Ground cx={58} cy={104} rx={42} ry={4} />
      <g transform={TURN}>{popnageltang()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
