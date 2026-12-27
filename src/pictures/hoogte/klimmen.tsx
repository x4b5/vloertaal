import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL, SKIN, r1, type Pt } from '../kit';
import { Pose, type PoseLimb } from '../poses';
import { Vuist } from '../vuist';

/*
 * The ladder leans against a wall on the right; its near rail runs from (40, 104) up to (63, 12),
 * the far rail 14 units to the right of it (the 3/4 view of "de ladder", group14.tsx).
 */
const rail = (y: number) => 40 + (104 - y) / 4;
const RUNGS = [92, 80, 68, 56, 44, 32, 20];

/* The climber: the hip at H, the scale S; every joint in picture units, turned into the figure's own. */
const H: Pt = [35, 59];
const S = 0.76;
const own = ([x, y]: Pt): Pt => [(x - H[0]) / S, (y - H[1]) / S];
const limbOf = (a: Pt, b: Pt): PoseLimb => [own(a), own(b)];
const nearArm = limbOf([48, 50], [52.8, 42.600]);
const farArm = limbOf([49, 40], [55, 31.500]);

export default {
  // "klimmen": to climb — Bram halfway up a ladder that leans against a wall: face to the ladder, one foot
  // a rung higher than the other, both hands round the rail; a blue up arrow beside him.
  'w.klimmen': () => (
    <g>
      <Ground cx={60} cy={105} rx={36} ry={3.5} />
      {/* The wall the ladder leans on: grey concrete blocks */}
      <rect x="79" y="10" width="23" height="96" rx="1.5" fill={PAL.mist} />
      <rect x="95" y="10" width="7" height="96" fill={PAL.paperShade} />
      <path d="M79 30H102M79 54H102M79 78H102M91 10V30M88 54V78M91 78V106M95 30V54" stroke={PAL.line} strokeWidth="1.4" />
      {/* The ladder: far rail, rungs, near rail, rubber feet */}
      <path d={`M${rail(104) + 14} 104L${rail(12) + 14} 12`} stroke={PAL.orangeShade} strokeWidth="6" strokeLinecap="round" />
      {RUNGS.map((y) => (
        <path key={y} d={`M${r1(rail(y))} ${y}H${r1(rail(y) + 14)}`} stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" />
      ))}
      <rect x="49" y="101" width="11" height="5" rx="1.2" fill={PAL.slate} />
      <Pose who="bram" x={H[0]} y={H[1]} s={S} lean={12} tilt={-10} expr="neutral" gaze={[1, -1]}
        near={limbOf([50.500, 62], [46.500, 76])} far={limbOf([44, 73], [44.500, 87.500])}
        nearArm={nearArm} farArm={farArm} hand={false} />
      {/* The near rail, in front of his feet, and his fists round it */}
      <path d={`M${rail(104)} 104L${rail(12)} 12`} stroke={PAL.orange} strokeWidth="6" strokeLinecap="round" />
      <rect x="35" y="101" width="11" height="5" rx="1.2" fill={PAL.slate} />
      <g transform={`translate(${H[0]} ${H[1]}) scale(${S})`}>
        <Vuist arm={farArm} skin={SKIN.bram[1]} />
        <Vuist arm={nearArm} skin={SKIN.bram[0]} />
      </g>
      {/* Up */}
      <Arrow from={[14, 82]} to={[14, 36]} color={PAL.sky} width={6} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
