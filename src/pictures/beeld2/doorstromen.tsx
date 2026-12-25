import type { JSX } from 'react';
import { CurveArrow, Tick } from '../kitMeer';
import { Ground, PAL, Shine } from '../kit';
import { Figure } from '../bust';

/** The level stairs of "niveau 2": four steps up to the right, seen a little from above. */
const W = 24;
const D = 9;
const STEPS = [0, 1, 2, 3].map((i) => ({ x: 8 + i * W, y: 92 - i * 17 }));
function Stairs() {
  const last = STEPS[STEPS.length - 1];
  return (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={54} ry={4} />
      <path d={`M${last.x + W} ${last.y}L${last.x + W + D} ${last.y - D * 0.7}V${106 - D * 0.7}L${last.x + W} 106Z`} fill={PAL.steelDark} />
      {STEPS.map(({ x, y }, i) => (
        <g key={i}>
          <path d={`M${x} ${y}H${x + W}L${x + W + D} ${y - D * 0.7}H${x + D}Z`} fill={PAL.mist} />
          <rect x={x} y={y} width={W} height={106 - y} fill={PAL.steel} />
          <path d={`M${x} ${y + 1}H${x + W}`} stroke={PAL.paperShade} strokeWidth="1.6" opacity=".8" />
        </g>
      ))}
      <Shine d="M12 96V102" width={2.6} opacity={0.5} />
    </g>
  );
}

export default {
  // "doorstromen": to go on (to a higher level) — the staircase of "niveau 2" (the same lesson): the
  // first step done (blue tick), and a curved arrow from the second step up to the third, where Jada
  // has just stepped up, still walking. No glow: here the move up is the point, not one level.
  // A memory picture ('hook').
  'w.doorstromen': () => (
    <g>
      <Stairs />
      <Tick x={20} y={79} r={9} />
      <CurveArrow from={[36, 66]} to={[58, 40]} bend={-12} width={6} head={10} />
      <Figure who="jada" x={72} y={55} s={0.46} step={0.85} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
