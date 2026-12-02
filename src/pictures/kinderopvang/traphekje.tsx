import type { JSX } from 'react';
import { Ground, Move, PAL } from '../kit';

/**
 * The stairs in a three-quarter view: they go up and away to the right. Five steps, each a riser
 * facing us (10 high) and a tread on top, the next step 10 to the right and 5 up (the depth).
 */
const X0 = 11;
const W = 48;
const STEPS = [0, 1, 2, 3, 4].map((i) => ({ x: X0 + 10 * i, y: 94 - 15 * i }));
/** The open right side of the stairs: the saw-tooth of risers and treads, down to the floor. */
const SIDE = `M${X0 + W} 104${STEPS.map(({ x, y }) => `V${y}L${x + W + 10} ${y - 5}`).join('')}V79Z`;
/** The bars of the gate. */
const BARS = [22.5, 28.8, 35, 41.2, 47.5];

export default {
  // "het traphekje": the stair gate (style B, 2 December 2026) — wooden stairs going up and away to the
  // right, with their saw-tooth side and a hand rail on a newel post, and at the foot of the stairs a
  // white safety gate across them, closed: a frame with vertical bars, two hinges on the left and the
  // latch shut against the newel post. Until then the steps were drawn straight from the front, and
  // the picture read as stacked boxes.
  // On the intro card the gate swings shut from its hinges on the left, once.
  'w.traphekje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The stairs: from the top step down, each tread (lit) and its riser */}
      {STEPS.slice().reverse().map(({ x, y }) => (
        <g key={y}>
          <path d={`M${x} ${y}H${x + W}L${x + W + 10} ${y - 5}H${x + 10}Z`} fill={PAL.cardLight} />
          <rect x={x} y={y} width={W} height="10" fill={PAL.cardShade} />
        </g>
      ))}
      <path d={SIDE} fill={PAL.brown} />
      {/* The hand rail on its newel post at the foot of the stairs */}
      <path d="M64 64L99 11" stroke={PAL.woodShade} strokeWidth="4.4" />
      <rect x="59" y="62" width="8" height="44" rx="1.5" fill={PAL.wood} />
      <rect x="64" y="62" width="3" height="44" rx="1" fill={PAL.woodShade} />
      <rect x="58" y="58" width="10" height="5" rx="1.5" fill={PAL.woodShade} />
      {/* The gate at the foot of the stairs: the hinges on the left */}
      <rect x="8" y="67" width="5" height="5" rx="1" fill={PAL.slate} />
      <rect x="8" y="95" width="5" height="5" rx="1" fill={PAL.slate} />
      <Move kind="grow" grow={0.35} once>
        <g transform="translate(1.5 1.5)" fill={PAL.steel}>
          <rect x="11" y="63" width="48" height="5" rx="1.5" />
          <rect x="11" y="99" width="48" height="5" rx="1.5" />
          <rect x="11" y="63" width="5" height="41" rx="1.5" />
          <rect x="54" y="63" width="5" height="41" rx="1.5" />
        </g>
        <path d={BARS.map((x) => `M${x + 0.8} 67V100`).join('')} stroke={PAL.steel} strokeWidth="3" />
        <path d={BARS.map((x) => `M${x} 67V100`).join('')} stroke={PAL.white} strokeWidth="3" />
        <g fill={PAL.white}>
          <rect x="11" y="63" width="48" height="5" rx="1.5" />
          <rect x="11" y="99" width="48" height="5" rx="1.5" fill={PAL.paperShade} />
          <rect x="11" y="63" width="5" height="41" rx="1.5" />
          <rect x="54" y="63" width="5" height="41" rx="1.5" />
        </g>
      </Move>
      {/* The latch, shut: its housing across the gate and the post, the lever down */}
      <rect x="50" y="67" width="18" height="9" rx="1.5" fill={PAL.slate} />
      <rect x="52" y="76" width="4" height="9" rx="1" fill={PAL.slateDark} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
