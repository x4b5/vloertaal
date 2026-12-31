import { wandventilator, ventilatorBladen, ventilatorRooster } from '../echt/huisspul';
import type { JSX } from 'react';
import { r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "de ventilator": the fan — a big round circulation fan hanging from two rods: a steel ring with a
  // dark inside, four light blades round a hub, and air lines blowing out to the left.
  'w.ventilator': () => (
    <g>
      {wandventilator()}
      {/* It starts, turns fast and runs down */}
      <Film ms={4200} draw={(t) => <g transform={`rotate(${r1(-1440 * (1 - zacht(t)))} 55 61.5)`}>{ventilatorBladen()}</g>} />
      {ventilatorRooster()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
