import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL, Shine } from '../kit';
import { Boot } from '../gear';

/** The stairs: three steps seen a little from above and from the left, each step a tread (top) and a riser (front). */
const STEPS = [
  { x: 10, y: 84 },
  { x: 38, y: 62 },
  { x: 66, y: 40 },
];
const W = 28;
const D = 12;

export default {
  // "de stap": the step (one small part of a task) — a task as three steps up to the tick at the top
  // (done). The boot stands on the step in the middle, its tread yellow: this step, now; the step
  // below is done, the one above still to come. A memory picture ('hook'). The tick is blue (drawing
  // review, 20 December 2026: a green tick reads as "your answer is right" in the app).
  'w.stap': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={54} ry={4} />
      {/* The right end of the stairs, in the shade */}
      <path d={`M94 40L${94 + D} ${40 - D * 0.7}V${104 - D * 0.7}L94 106Z`} fill={PAL.steelDark} />
      {STEPS.map(({ x, y }, i) => (
        <g key={i}>
          {/* Tread: the top of the step */}
          <path d={`M${x} ${y}H${x + W}L${x + W + D} ${y - D * 0.7}H${x + D}Z`} fill={i === 1 ? PAL.yellow : PAL.mist} />
          {/* Riser and the block under it */}
          <rect x={x} y={y} width={W} height={106 - y} fill={i === 1 ? PAL.yellowShade : PAL.steel} />
          <path d={`M${x} ${y + 1}H${x + W}`} stroke={i === 1 ? PAL.yellowLight : PAL.paperShade} strokeWidth="1.6" opacity=".8" />
        </g>
      ))}
      <Boot x={31} y={18} s={0.42} />
      <Tick x={96} y={20} r={13} />
      <Shine d="M14 92V102" width={2.6} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
