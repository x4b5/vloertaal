import { deurgat } from '../echt/vakdingen';
import type { JSX } from 'react';
import { Ground, Move } from '../kit';
import { Clock } from '../kitMeer';
import { Figure } from '../bust';

export default {
  // "opwachten": to wait for someone and meet them at the door — Bram stands at the open door of the
  // building (a small clock over it: he is there in time) and raises his hand to a visitor who walks
  // up to him from the right. On the intro card the visitor walks in once and stops in front of him.
  'w.opwachten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The open door: white frame, dark hall */}
      <g transform="translate(-10 -9) scale(.8 1.07)">{deurgat()}</g>
      <Clock cx={105} cy={15} r={11} hour={9} minute={0} />
      {/* Bram in front of the door, his hand raised */}
      <Figure who="bram" x={38} y={104} s={0.92} step={0} expr="pleased" near={[[19, -82], [20.6, -96.4]]} open />
      {/* The visitor walking up */}
      <Move kind="from" dx={36} once>
        <Figure who="stranger" x={88} y={104} s={0.92} step={0.8} left />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
