import type { JSX } from 'react';
import { Figure } from '../bust';
import { CurveArrow } from '../kitMeer';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "naar huis gaan": to go home — Jada in her work clothes walks along the path to her house (white
  // walls, red roof); a big curved arrow goes from her to the front door. On the intro card she walks
  // in from the left once and stops on the path.
  'w.naarhuis': () => {
    return (
      <g strokeLinejoin="round">
        <Ground cx={60} cy={105} rx={50} ry={4} />
        {/* The house */}
        <Shade color={PAL.paperShade} opacity={1} at={[110, 84, 10, 30]}>
          <rect x="64" y="62" width="42" height="43" rx="2" fill={PAL.paper} />
        </Shade>
        <path d="M58 65L85 42L112 65Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="5" />
        <path d="M85 42L112 65H85Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="5" />
        <rect x="70" y="72" width="12" height="11" rx="1.5" fill={PAL.sky} />
        <rect x="88" y="80" width="12" height="25" rx="1.5" fill={PAL.wood} />
        <circle cx="97" cy="93" r="1.4" fill={PAL.yellow} />
        <Shine d="M66 62L80 50" width={3} opacity={0.5} />
        {/* The way home */}
        <CurveArrow from={[52, 18]} to={[92, 30]} bend={12} color={PAL.sky} width={7} head={12} />
        {/* Jada, walking to the right */}
        <Move kind="from" dx={-30} once>
          <Figure who="jada" x={34} y={104} s={0.84} step={0.8} />
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
