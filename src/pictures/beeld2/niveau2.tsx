import { betontrap } from '../echt/vakdingen';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "niveau 2": level 2 (the next level of the mbo) — the levels as steps of one staircase: the
  // first step has the blue done tick, and Jada stands on the second step, in the yellow glow of
  // "who or what is meant": this level. No digits. A memory picture ('hook'); "doorstromen" is the
  // same stairs with Jada stepping up, with an arrow.
  'w.niveau2': () => (
    <g>
      {betontrap()}
      <Tick x={20} y={79} r={9} />
      <ellipse cx={48} cy={50} rx={17} ry={25} fill={PAL.yellowLight} opacity=".85" />
      <Figure who="jada" x={47} y={72} s={0.46} step={0.15} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
