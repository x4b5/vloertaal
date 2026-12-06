import type { JSX } from 'react';
import { Ground } from '../kit';
import { Glove } from '../gear';
import { Meat } from './parts';

export default {
  // "de maliënhandschoen": the chain-mail glove (a glove of steel rings that protects your hand from
  // the knife) — the shared steel-mesh glove of the work gear, large, with its red wrist strap; beside it
  // the piece of meat it is worn for (the hand that holds the meat wears it).
  'w.malienhandschoen': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <Meat cx={84} cy={94} s={0.56} />
      <Glove kind="mesh" x={48} y={94} rotate={-6} s={1.14} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
