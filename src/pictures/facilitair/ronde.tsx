import { deurenrij } from '../echt/allerlei';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "de ronde": the round (a walk past every room) — three closed doors in a row, a blue route line
  // walks along under them and turns back at the end, and each door has a green tick above it: all checked.
  // Once: the route grows from the left past the three doors, then the ticks appear.
  'w.ronde': () => (
    <g strokeLinejoin="round">
      {deurenrij()}
      {/* The route along the doors and back */}
      <Move kind="grow" grow={0.1} once>
        <path d="M8 93Q50 104 96 112Q112 114 112 104" fill="none" stroke={PAL.sky} strokeWidth="5" strokeLinecap="round" strokeDasharray="7 6" />
      </Move>
      <Move kind="show">
        <Tick x={20} y={16} r={11} color={PAL.ok} shade={PAL.okShade} />
        <Tick x={58} y={17} r={11} color={PAL.ok} shade={PAL.okShade} />
        <Tick x={97} y={18} r={11} color={PAL.ok} shade={PAL.okShade} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
