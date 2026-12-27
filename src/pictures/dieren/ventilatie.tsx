import type { JSX } from 'react';
import { ventilatorRooster, wandventilator, ventilatorBladen } from '../echt/huisspul';
import { ventilatie } from '../echt/zesde';

export default {
  // "de ventilatie": the ventilation: the fan of a stable, the air comes out of the grille towards us.
  // On the intro card the air comes out of the fan, three times.
  'w.ventilatie': () => ventilatie(<g>{wandventilator()}{ventilatorBladen()}{ventilatorRooster()}</g>),
} as Record<string, () => JSX.Element>;
