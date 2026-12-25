import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL, Shine } from '../kit';
import { Figure } from '../bust';

/** The level stairs: four steps up to the right, seen a little from above (the treads of "de stap"). */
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
  // "niveau 2": level 2 (the next level of the mbo) — the levels as steps of one staircase: the
  // first step has the blue done tick, and Jada stands on the second step, in the yellow glow of
  // "who or what is meant": this level. No digits. A memory picture ('hook'); "doorstromen" is the
  // same stairs with Jada stepping up, with an arrow.
  'w.niveau2': () => (
    <g>
      <Stairs />
      <Tick x={20} y={79} r={9} />
      <ellipse cx={48} cy={50} rx={17} ry={25} fill={PAL.yellowLight} opacity=".85" />
      <Figure who="jada" x={47} y={72} s={0.46} step={0.15} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
