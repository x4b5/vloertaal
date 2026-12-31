import { pompEnAccu } from '../echt/achttiende';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Car } from './parts';

export default {
  // "de hybride auto": the hybrid car — a green car side on (the car of the unit), and above it its two
  // ways to drive side by side: a red fuel pump with its hose and nozzle (the engine) and a green battery
  // with a lightning bolt (the big battery), a small plus between them.
  'w.hybride': () => (
    <g>
      <Ground cx={60} cy={108} rx={50} ry={3.6} />
      <g transform="translate(60 98) scale(1.02)">
        <Car body={PAL.green} />
      </g>
      {pompEnAccu()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
