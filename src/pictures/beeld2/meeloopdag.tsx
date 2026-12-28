import { voetspoor } from '../echt/figspul2';
import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { Ground } from '../kit';
import { Loopt } from '../loopt';

export default {
  // "de meeloopdag": the job shadow day (a day you join someone at work) — the two of "meelopen":
  // Bram walks ahead and shows the work, Jada follows a step behind and looks; at the top the
  // calendar with one day ringed: one day. A memory picture ('hook').
  'w.meeloopdag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Calendar x={8} y={14} w={39} h={42} mark={5} />
      <Ground cx={74} cy={106} rx={40} ry={4} />
      {/* The footsteps behind them */}
      <g transform="translate(8 -1)">{voetspoor()}</g>
      {/* Jada follows a step behind, looking where he points */}
      <Loopt n={2} ms={2200} who="jada" x={58} y={105} s={0.82} step={0.6} gaze={[1, -0.3]} />
      {/* Bram ahead, his hand out to the work in front of them */}
      <Loopt n={2} ms={2200} who="bram" x={95} y={105} s={0.84} step={0.5} gaze={[1, -0.2]} near={[[15, -60], [20, -67]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
