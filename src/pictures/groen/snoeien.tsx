import { snoeiHaak, snoeiMes } from '../echt/spulletjes';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, Move, PAL } from '../kit';
import { Kruin } from '../echt/groen';

/** A leaf from its stalk at (x, y), `len` long, pointing `deg` degrees (0 = right). */
const leaf = (x: number, y: number, len: number, deg: number, c: string) => (
  <path transform={`translate(${x} ${y}) rotate(${deg})`} d={`M0 0Q${len * 0.45} ${-len * 0.36} ${len} 0Q${len * 0.45} ${len * 0.36} 0 0Z`} fill={c} />
);

/** The bolt of the shears, and how they lie: blades to the left round the branch, handles to the right. */
const PX = 62;
const PY = 42;
const LIE = -90;
const K = 0.5;

export default {
  // "snoeien": to prune — a green bush with one branch growing up out of it; Jada stands beside it
  // with red pruning shears round the branch, and the cut-off top, with its leaves, lies on the ground.
  // On the intro card the shears close, then the top falls off the branch onto the ground (once: a
  // story with an end).
  'w.snoeien': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={103} rx={48} ry={4} />
      {/* The branch up out of the bush, cut at the shears */}
      <path d="M38 70L46 44" stroke={PAL.wood} strokeWidth="6" />
      {leaf(41, 60, 12, -150, PAL.leaf)}
      {leaf(44, 51, 12, -20, PAL.green)}
      {/* The bush */}
      <Kruin bollen={[[24, 78, 15], [40, 71, 16], [54, 84, 14], [20, 90, 12], [38, 90, 13]]} />
      {/* The cut-off top: it falls from the branch and lies on the ground */}
      <Move kind="drop" dx={-34} dy={-66} once>
        <Move kind="tip" turn={-55} at={[84, 94]}>
          <path d="M70 100L98 88" stroke={PAL.wood} strokeWidth="5" />
          {leaf(98, 88, 15, -60, PAL.leaf)}
          {leaf(98, 88, 14, 10, PAL.green)}
          {leaf(86, 93, 13, -110, PAL.leaf)}
        </Move>
      </Move>
      {/* The shears: the fixed half (anvil and handle) */}
      <g transform={`translate(${PX} ${PY}) rotate(${LIE}) scale(${K})`}>
        {snoeiHaak()}
      </g>
      {/* The moving half: the blade and the other handle */}
      <Move kind="turn" turn={-28} at={[PX, PY]}>
        <g transform={`translate(${PX} ${PY}) rotate(${LIE}) scale(${K})`}>
          {snoeiMes()}
        </g>
      </Move>
      {/* Jada stands behind them, her fist round both handles */}
      <Figure who="jada" x={101} y={107} s={0.98} step={0.35} left expr="neutral" gaze={[1, 0.3]} near={[[13, -57], [22, -65.500]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
