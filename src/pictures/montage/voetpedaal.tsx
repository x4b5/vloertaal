import { Boot } from '../echt/werkschoen';
import { broekspijp } from '../echt/achtste';
import { pedaalkap } from '../echt/allerlei';
import { pedaal } from '../echt/allerlei';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de voetpedaal": the foot pedal (round 8, 5 December 2026) — seen from the side, big: a heavy
  // yellow foot switch on the floor, a brown work boot stepping into its dark opening onto the ribbed
  // pedal, and a black cable running from its back along the floor to the machine on the right it
  // switches (a grey press with a green lamp). Before, the boot on the pedal alone: a yellow blob at 48 px.
  // On the intro card the boot steps down onto the pedal.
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
