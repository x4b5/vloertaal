import { Boot } from '../echt/werkschoen';
import { broekspijp } from '../echt/achtste';
import { pedaalkap } from '../echt/allerlei';
import { pedaal } from '../echt/allerlei';
import type { JSX } from 'react';
import { Move } from '../kit';

/** The leg with its boot, the toe in the opening of the hood. */
const been = (
  <Move kind="from" dy={-14} dx={-8}>
    <g transform="translate(43 0) scale(.56 1.16)">{broekspijp()}</g>
    <Boot x={43} y={52} s={0.45} />
  </Move>
);

export default {
  // "de voetpedaal": the foot pedal — a leg with a work boot steps from the front into the opening of a heavy
  // yellow foot switch, the sole on the ribbed pedal: the toe is under the hood, the heel and the leg in front of it.
  // On the intro card the boot steps down onto the pedal.
  'w.voetpedaal': () => (
    <g>
      <clipPath id="voetpedaal-voor"><path d="M0 0H80V120H0Z" /></clipPath>
      <g transform="translate(156 0) scale(-1 1)">{pedaal()}</g>
      {been}
      <g transform="translate(156 0) scale(-1 1)">{pedaalkap()}</g>
      <g clipPath="url(#voetpedaal-voor)">{been}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
