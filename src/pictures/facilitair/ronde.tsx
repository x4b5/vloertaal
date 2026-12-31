import { BEWAKER } from '../echt/achtste';
import { deurenrij } from '../echt/allerlei';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Move, PAL } from '../kit';
import { Film } from '../film';
import { Loopt } from '../loopt';

export default {
  // "de ronde": the round (a walk past every room) — a guard walks along three closed doors on a blue route line; the
  // two behind him have a green tick: checked. Once: the route grows from the left, then the ticks appear.
  'w.ronde': () => (
    <g strokeLinejoin="round">
      {deurenrij()}
      {/* The route along the doors and back */}
      <Move kind="grow" grow={0.1} once>
        <path d="M8 93Q50 104 96 112Q112 114 112 104" fill="none" stroke={PAL.sky} strokeWidth="5" strokeLinecap="round" strokeDasharray="7 6" />
      </Move>
      <Film ms={3600} draw={(t) => <>
        {t > 0.35 && <Tick x={20} y={16} r={11} color={PAL.ok} shade={PAL.okShade} />}
        {t > 0.75 && <Tick x={58} y={17} r={11} color={PAL.ok} shade={PAL.okShade} />}
      </>} />
      <Loopt n={5} ms={3600} who="henk" x={90} y={113} s={0.86} step={0.7} expr="neutral" gaze={[-1.2, 0]} clothes={BEWAKER} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
