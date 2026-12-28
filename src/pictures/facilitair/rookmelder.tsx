import { rookmelder } from '../echt/drieendertigste';
import { Rook } from '../echt/rook';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de rookmelder": the smoke alarm — a round white smoke alarm on the ceiling, seen from below: vents all
  // round, the test button and a small red light, with grey smoke curling up to it.
  // Three rounds: the smoke keeps rising to the alarm.
  'w.rookmelder': () => (
    <g>
      {rookmelder()}
      <Move kind="rise" dy={14}>
        <Rook x={56} y={118} h={66} recht />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
