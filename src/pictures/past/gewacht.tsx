import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Clock } from '../kitMeer';
import { Pose } from '../poses';

export default {
  // "gewacht": waited — Amina sits on a wooden crate, her hands on her knees, next to the wall
  // clock: three quarters of an hour have gone by (marked light orange on the dial), and still she sits.
  'w.gewacht': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={44} cy={106} rx={40} ry={4} />
      {/* The clock: the time gone by marked light orange */}
      <Clock cx={92} cy={32} r={19} hour={8} minute={45} face={<path d="M92 32V15.5A16.5 16.5 0 1 1 75.5 32Z" fill={PAL.orangeLight} opacity=".7" />} />
      {/* The crate she sits on */}
      <rect x="12" y="78" width="42" height="28" rx="1.4" fill={PAL.wood} />
      <rect x="44" y="78" width="10" height="28" rx="1" fill={PAL.woodShade} />
      <path d="M14 87H52M14 96.6H52" stroke={PAL.woodShade} strokeWidth="2" />
      <Pose who="amina" x={34} y={73.4} s={1.16} expr="neutral" gaze={[1, -0.6]} thighFront
        near={[[21, 0.8], [22.4, 22]]} far={[[19, 1.4], [20, 22]]}
        nearArm={[[7, -11.4], [19, -3.6]]} farArm={[[5, -12], [21, -4.4]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
