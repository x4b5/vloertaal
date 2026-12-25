import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade, Shine } from '../kit';
import { Pose } from '../poses';

export default {
  // "de beugel": the safety bar of a ride — the red ride car of "de attractie" from the side, on its
  // blue track, facing right: Jada sits in it, and the yellow padded lap bar has come down from its
  // hinge at the front of the car onto her lap, her hands on it. A curved arrow: it comes down.
  'w.beugel': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The track */}
      <path d="M6 103H114" stroke={PAL.blue} strokeWidth="6" />
      <path d="M8 101.4H112" stroke={PAL.blueLight} strokeWidth="1.6" />
      {/* The high seat back */}
      <path d="M16 78V40Q16 34 22 34H28Q32 34 32 38V78Z" fill={PAL.redShade} />
      {/* Jada on the seat, her hands on the bar */}
      <Pose who="jada" x={40} y={66} s={0.94} lean={-6} expr="pleased" gaze={[1, -0.2]} thighFront
        near={[[21, -1.6], [25, 17]]} far={[[19.6, -1], [23, 17.2]]}
        nearArm={[[17.6, -17], [21.4, -10.2]]} farArm={[[15, -18], [18.4, -10.6]]}
      >
        {/* The padded bar, seen end on, lying on her thighs */}
        <rect x="12.4" y="-14.6" width="15" height="11" rx="2" fill={PAL.yellow} stroke={PAL.yellowDark} strokeWidth="1.4" paintOrder="stroke" />
        <rect x="12.4" y="-8" width="15" height="4.4" rx="1.6" fill={PAL.yellowShade} />
      </Pose>
      {/* The car's body, from the side, with its yellow stripe and wheels */}
      <Shade color={PAL.redShade} opacity={1} at={[112, 84, 14, 22]}>
        <path d="M14 94V74Q14 70 18 70H84Q98 70 104 80L108 88Q109 94 104 94Z" fill={PAL.red} />
      </Shade>
      <path d="M14 84H107" stroke={PAL.yellow} strokeWidth="3" />
      <Shine d="M20 74H44" color={PAL.redLight} width={2.4} opacity={0.8} />
      <circle cx="30" cy="96" r="5" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <circle cx="90" cy="96" r="5" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      {/* The bar's arm, from its hinge at the front of the car up to the pad */}
      <path d="M90 72L68 55" stroke={PAL.yellowDark} strokeWidth="6.4" />
      <path d="M90 72L68 55" stroke={PAL.yellow} strokeWidth="4" />
      <circle cx="90" cy="72" r="4" fill={PAL.steel} />
      <CurveArrow from={[88, 22]} to={[70, 42]} bend={-10} color={PAL.sky} width={5.4} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
