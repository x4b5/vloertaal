import type { JSX } from 'react';
import { Hangend } from '../echt/werkvloer';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "hijsen": to lift with a crane — a crane hook on its steel cable lifts a load of two green crates on
  // two slings straight up; a big blue arrow up beside it.
  // Once and slowly: the load goes up (a crane lifts it once).
  'w.hijsen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The floor where the load came from */}
      <ellipse cx="50" cy="106" rx="30" ry="3.5" fill="#000" opacity=".1" />
      <Arrow from={[106, 96]} to={[106, 26]} color={PAL.sky} width={7} head={13} />
      <Move kind="from" dy={14} once>
        <Hangend />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
