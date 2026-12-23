import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';
import { Pose } from '../poses';

export default {
  // "de zitmaaier": the ride-on mower — a small green tractor-like mower from the side (facing right),
  // Bram sitting on its yellow seat with his hands on the steering wheel and his feet on the footboard,
  // the grey cutting deck under its belly, a big wheel at the back and a small one at the front.
  // On the intro card the mower drives in from the left and stops: once, slowly (a vehicle drives, 23 November 2026).
  'w.zitmaaier': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      <Move kind="slow" dx={-40} once>
        {/* The cutting deck under the belly */}
        <path d="M38 88H94Q96 88 96 90V96Q96 98 94 98H38Q36 98 36 96V90Q36 88 38 88Z" fill={PAL.steel} />
        <rect x="36" y="94.6" width="60" height="3.4" rx="1.2" fill={PAL.steelDark} />
        {/* The green body: the hood at the front, the low back under the seat */}
        <Shade color={PAL.greenShade} opacity={1} at={[112, 80, 18, 28]}>
          <path d="M14 90V72Q14 68 18 68H60L64 58Q66 54 71 54H98Q105 54 107 61L110 82Q110 90 104 90Z" fill={PAL.green} />
        </Shade>
        <path d="M72 61H100" stroke={PAL.lime} strokeWidth="2.6" opacity=".7" />
        {/* The grille slots at the front of the hood */}
        <path d="M103 66L105 80" stroke={PAL.greenShade} strokeWidth="2" />
        {/* The steering column and the wheel (seen edge on) */}
        <path d="M70 56L63 40" stroke={PAL.slateDark} strokeWidth="4" />
        <path d="M55 38.6L70 41.4" stroke={PAL.slateDark} strokeWidth="5" />
        {/* The yellow seat with its high back */}
        <path d="M14 46Q14 43 17 43H21Q23 43 23 45V62H14Z" fill={PAL.yellowShade} />
        <path d="M16 60H44Q46 60 46 62V66Q46 68 44 68H16Q14 68 14 66V62Q14 60 16 60Z" fill={PAL.yellow} />
        {/* Bram on the seat, hands on the wheel, feet on the footboard */}
        <Pose who="bram" x={30} y={55.4} s={0.82} lean={13} expr="pleased" gaze={[1, -0.2]} thighFront
          near={[[21, -1.4], [27, 17.4]]} far={[[19, -1], [24.6, 17.6]]}
          nearArm={[[22, -16], [33, -18.6]]} farArm={[[18, -20], [30, -20.6]]}
          nearFoot={-6} farFoot={-6}
        />
        {/* The wheels: big at the back, small at the front, yellow rims */}
        <circle cx="30" cy="89" r="16" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
        <circle cx="30" cy="89" r="6.6" fill={PAL.yellow} />
        <circle cx="30" cy="89" r="2.4" fill={PAL.yellowShade} />
        <circle cx="98" cy="96" r="9.6" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
        <circle cx="98" cy="96" r="4" fill={PAL.yellow} />
        <Shine d="M20 74Q22 71 30 71" width={3} opacity={0.5} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
