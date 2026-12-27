import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Hand, PAL, SKIN, Move } from '../kit';
import { Figure } from '../bust';

export default {
  // "wegwijzen": to show someone the way — Bram stands with his arm stretched out, pointing ahead;
  // a colleague (a hard hat and a vest as well: the owner, 23 December 2026) stands just behind him and looks the same way; a small
  // blue arrow goes on from Bram's hand.
  // On the intro card the arrow goes on from his hand.
  'w.wegwijzen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={42} cy={106} rx={38} ry={3.4} />
      {/* The colleague, a step behind, looking where Bram points */}
      <Figure who="stranger" x={19} y={106} s={0.88} step={0.1} expr="pleased" werk />
      {/* Bram, his near arm straight out at shoulder height */}
      <Figure who="bram" x={50} y={106} s={0.94} step={0.15} expr="pleased" near={[[21, -73], [33, -73.5]]} hand={false} />
      {/* His pointing hand: the kit's index finger straight out (5 December 2026, pose "press"), over
          the figure's own small hand */}
      <Hand pose="press" x={81} y={36.9} rotate={90} scale={0.3} skin={SKIN.bram} />
      <Move kind="grow" once><Arrow from={[72, 18]} to={[108, 18]} color={PAL.sky} width={5.4} head={10} /></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
