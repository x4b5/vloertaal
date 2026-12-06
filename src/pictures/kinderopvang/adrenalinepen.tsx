import type { JSX } from 'react';
import { GRIP, Ground, Hand, Move, PAL, SKIN, Shine } from '../kit';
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
      <rect x="14" y="40" width="7" height="40" rx="1.6" fill={PAL.steelDark} />
      <rect x="14" y="76" width="46" height="7" rx="1.6" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
      <rect x="18" y="83" width="5" height="22" fill={PAL.steelDark} />
      <rect x="52" y="83" width="5" height="22" fill={PAL.steelDark} />
      <Pose who="jada" x={HIP[0]} y={HIP[1]} s={S} emotion="worried" gaze={[0.6, 1]} thighFront
        near={[[24, 0], [25, 22]]} far={[[23, 0.6], [23, 22]]}
        nearArm={[[12, -8], [15, -18]]} farArm={[[6, -10], [16, -6]]} />
      <Move kind="fast" dy={-18} once>
        {/* The pen: the big orange tip on the thigh, the yellow body, the blue cap */}
        <rect x="52" y="62" width="12" height="11" rx="2" fill={PAL.orange} />
        <rect x="59" y="62" width="5" height="11" rx="1.6" fill={PAL.orangeShade} />
        <rect x="51" y="36" width="14" height="28" rx="2.4" fill={PAL.yellow} />
        <rect x="60" y="36" width="5" height="28" rx="2" fill={PAL.yellowShade} />
        <rect x="53" y="28" width="10" height="9" rx="2" fill={PAL.sky} />
        <Shine d="M54 40V46" color={PAL.yellowShine} width={2.4} opacity={0.9} />
        {/* Her fist round the pen */}
        <Hand pose="grip" x={58} y={50 - GRIP[1] * 0.5} scale={0.5} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={8} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
