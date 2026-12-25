import { deurOpen } from '../echt/ruimtes';
import { deuropening } from '../echt/ruimtes';
import type { JSX } from 'react';
import { Arrow, Tick } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "de toegang": the access (you may go in) — an open doorway with the light room behind it, the door
  // swung inward; a big green arrow goes in through it, and a green tick badge hangs above the door:
  // you may go in.
  // Once: the arrow goes in through the doorway, then the tick appears.
  'w.toegang': () => (
    <g strokeLinejoin="round">
      {deuropening()}
      {deurOpen()}
      {/* The way in */}
      <Move kind="from" dx={-28} once>
        <Arrow from={[12, 76]} to={[74, 76]} color={PAL.ok} width={11} head={18} />
      </Move>
      <Move kind="show">
        <Tick x={67} y={20} r={13} color={PAL.ok} shade={PAL.okShade} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
