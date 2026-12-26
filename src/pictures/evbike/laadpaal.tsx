import { Auto } from '../echt/voertuigen';
import { laadslang, laadzuil } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "de laadpaal": the charging point — a slim white charging post on a concrete foot, its green head
  // with a white lightning bolt, a small screen with a green light, and the charging cable plugged into
  // the socket on its front, hanging in a loop and running off to the right (to the car).
  'w.laadpaal': () => (
    <g>
      <Auto kleur="#e3e8ea" x={43} y={106} s={0.96} />
      {laadzuil()}
      {laadslang()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
