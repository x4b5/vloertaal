import { betontrap } from '../echt/vakdingen';
import type { JSX } from 'react';
import { CurveArrow, Tick } from '../kitMeer';
import { Figure } from '../bust';

export default {
  // "doorstromen": to go on (to a higher level) — the staircase of "niveau 2" (the same lesson): the
  // first step done (blue tick), and a curved arrow from the second step up to the third, where Jada
  // has just stepped up, still walking. No glow: here the move up is the point, not one level.
  // A memory picture ('hook').
  'w.doorstromen': () => (
    <g>
      {betontrap()}
      <Tick x={20} y={79} r={9} />
      <CurveArrow from={[36, 66]} to={[58, 40]} bend={-12} width={6} head={10} />
      <Figure who="jada" x={72} y={55} s={0.46} step={0.85} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
