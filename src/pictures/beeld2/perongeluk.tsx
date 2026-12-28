import { vallendeMok } from '../echt/bijmensen';
import type { JSX } from 'react';
import { Ground } from '../kit';
import { Bust } from '../bust';
import { handenOp } from '../reiken';

export default {
  // "per ongeluk": by accident (not on purpose) — Bram turns round at the work table and his elbow
  // knocks his mug off the edge: the mug tips over in the air, the coffee flies out, and Bram, startled,
  // lifts his hand ("oops"). A memory picture ('hook'): the gloss says "not on purpose".
  'w.perongeluk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={34} cy={106} rx={30} ry={3.6} />
      {/* The mug tips over the edge of the table, the coffee flies out */}
      {vallendeMok()}
      {/* Bram, startled, a hand to his cheek */}
      <Bust who="bram" x={87.2} y={124} scale={0.52} emotion="afraid" bold reach={handenOp(87.2, 124, 0.52)} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
