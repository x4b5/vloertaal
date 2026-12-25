import { fabriek } from '../echt/plekken';
import { Inzittend } from '../basis/inzittend';
import { Ground } from '../kit';
import { Bus } from '../echt/voertuigen';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het vervoer": the transport (the bus or van to work) — a white minibus with an orange stripe, the
  // workers' heads in its windows, on the road to the factory (small, on the right). On the intro card
  // the minibus drives in from the left and stops (once, slowly).
  'w.vervoer': () => (
    <g strokeLinejoin="round">
      <Ground cx={52} cy={96} rx={48} ry={6} />
      {/* The factory they go to */}
      <g transform="translate(66 20) scale(0.46)">{fabriek()}</g>
      <Move kind="slow" dx={-40} once>
        <Bus kleur="#e3e8ea" ramen x={48} y={104} s={0.82} />
          <Inzittend who="amina" raam="M8.0 58.0L20.5 58.8L19.8 68.0L7.5 67.0Z" x={14.2} y={67.8} s={0.135} />
          <Inzittend who="henk" raam="M24.8 59.0L37.5 60.0L36.8 69.6L24.0 68.5Z" x={31.0} y={69.2} s={0.135} />
          <Inzittend who="jada" raam="M41.8 60.0L49.5 61.0L54.0 72.0L40.8 70.8Z" x={45.2} y={70.5} s={0.13} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
