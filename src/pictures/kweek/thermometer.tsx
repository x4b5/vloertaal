import { Thermometer } from '../echt/thermometer';
import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { Ground, Move } from '../kit';

export default {
  // "de thermometer": the thermometer — a classic thermometer on a white board: a glass tube with a
  // red bulb and a red column halfway up a grey scale, a small sun beside it.
  'w.thermometer': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={106} rx={22} ry={3.5} />
      {/* The sun */}
      <Zon x={96} y={26} r={11} />
      <Thermometer x={56} y={112} h={108} stand={0.62} hout om={(v) => <Move kind="sag" grow={0.2}>{v}</Move>} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
