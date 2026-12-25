import { houtstoel, prikpen } from '../echt/figspul';
import type { JSX } from 'react';
import { Move, Ground } from '../kit';
import { Pose } from '../poses';

/** Jada's hip on the chair, and the scale of her figure. */
const HIP: [number, number] = [40, 74];
const S = 1.12;

export default {
  // "de adrenalinepen": the adrenaline pen (round 8, 5 December 2026) — Jada sits on a chair, a little
  // worried, and presses a fat yellow medicine pen with a blue safety cap and a big orange tip
  // straight down onto the outside of her thigh, her fist round it. No needle is shown. Before, only
  // a leg in blue trousers: the thigh read as a tap or a boot.
  // On the intro card the pen is pressed down onto the thigh, once.
  'w.adrenalinepen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={105} rx={46} ry={4} />
      {/* The chair: back, seat, legs */}
      {houtstoel()}
      <Pose who="jada" x={HIP[0]} y={HIP[1]} s={S} emotion="worried" gaze={[0.6, 1]} thighFront
        near={[[24, 0], [25, 22]]} far={[[23, 0.6], [23, 22]]}
        nearArm={[[9, -9], [16, -15]]} farArm={[[6, -10], [16, -4]]}>
        <Move kind="fast" dy={-5} once>
        <g transform={`scale(${1 / S}) translate(${-HIP[0]} ${-HIP[1]})`}>
      <g transform="translate(23 21.6) scale(.7)">{prikpen()}</g>
        </g>
        </Move>
      </Pose>
    </g>
  ),
} as Record<string, () => JSX.Element>;
