import { r1 } from '../kit';
import { Film } from '../film';
import type { JSX } from 'react';
import { ventilatorRooster, wandventilator, ventilatorBladen } from '../echt/huisspul';
import { ventilatie } from '../echt/zesde';

export default {
  // "de ventilatie": the ventilation: the fan of a stable, the air comes out of the grille towards us.
  // On the intro card the blades turn and the air comes out.
  'w.ventilatie': () => (
    <Film ms={3600} draw={(t) => ventilatie(<g>{wandventilator()}<g transform={`rotate(${r1(-1440 * (1 - t) ** 1.5)} 55 61.5)`}>{ventilatorBladen()}</g>{ventilatorRooster()}</g>)} />
  ),
} as Record<string, () => JSX.Element>;
