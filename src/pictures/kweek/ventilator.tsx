import { wandventilator, ventilatorBladen, ventilatorRooster } from '../echt/huisspul';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de ventilator": the fan — a big round circulation fan hanging from two rods: a steel ring with a
  // dark inside, four light blades round a hub, and air lines blowing out to the left.
  'w.ventilator': () => (
    <g>
      {wandventilator()}
      <Move kind="turn" turn={-360} at={[55, 61.5]}>
        {ventilatorBladen()}
      </Move>
      {ventilatorRooster()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
