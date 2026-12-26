import { Boot } from '../echt/werkschoen';
import { broekspijp } from '../echt/achtste';
import { pedaalkap } from '../echt/allerlei';
import { pedaal } from '../echt/allerlei';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de voetpedaal": the foot pedal — a leg with a work boot steps into the dark opening of a heavy yellow foot
  // switch, onto the ribbed pedal. On the intro card the boot steps down onto the pedal.
  'w.voetpedaal': () => (
    <g>
      <g transform="translate(156 0) scale(-1 1)">{pedaal()}</g>
      <Move kind="from" dy={-14} dx={-8}>
        <g transform="translate(9 0) scale(.74 .86)">{broekspijp()}</g>
        <Boot x={9} y={30} s={0.6} />
      </Move>
      <g transform="translate(156 0) scale(-1 1)">{pedaalkap()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
