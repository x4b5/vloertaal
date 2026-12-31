import { Kop } from '../leven/kop';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Clock } from '../kitMeer';
import { Loopt } from '../loopt';

export default {
  // "de haast": the hurry, the rush — Bram hurries on as fast as he can, leaning forward, his bent
  // arms pumping, speed lines behind him; a small clock ahead of him: no time to lose.
  'w.haast': () => (
    <g>
      <path d="M6 46H24M2 60H22M8 74H24" stroke={PAL.line} strokeWidth="4" strokeLinecap="round" />
      <g transform="rotate(14 50 104)">
        <Loopt n={2.4} ms={1700} mee={<g transform="rotate(-14 50 104)"><Ground cx={50} cy={106} rx={30} ry={3.6} /></g>} who="bram" x={50} y={104} s={0.92} step={1.15} head={<Kop who="bram" emotion="worried" gaze={[1, 0]} collar />} near={[[17, -55], [28, -50]]} far={[[-20, -60], [-23, -48]]} />
      </g>
      <Clock cx={97} cy={25} r={13} hour={8} minute={55} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
