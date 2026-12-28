import { mokKoffie, mokTafel, vallendeMok } from '../echt/bijmensen';
import type { JSX } from 'react';
import { Ground, r1 } from '../kit';
import { Bust } from '../bust';
import { handenOp } from '../reiken';
import { Film } from '../film';
import { pose, zacht } from '../gang';

export default {
  // "per ongeluk": by accident (not on purpose) — Bram turns round at the work table and his elbow
  // knocks his mug off the edge: the mug tips over in the air, the coffee flies out, and Bram, startled,
  // lifts his hand ("oops"). A memory picture ('hook'): the gloss says "not on purpose".
  'w.perongeluk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={34} cy={106} rx={30} ry={3.6} />
      {/* The mug tips over the edge of the table, the coffee flies out */}
      {mokTafel()}
      <Film ms={3000} draw={(t) => {
        // The mug stands on the table, slides to the edge, tips over it, and then the coffee comes out
        const { p: [x, y, h] } = pose(t, [0, { p: [-19, -22.400, -118] }], [0.12, { p: [-19, -22.400, -118] }], [0.4, { p: [-5, -22.400, -118] }], [0.56, { p: [-2, -13, -50] }], [0.7, { p: [0, 0, 0] }], [1, { p: [0, 0, 0] }]);
        const uit = zacht(t, 0.56, 0.78);
        const schrik = zacht(t, 0.5, 0.74);
        return (
          <>
            <clipPath id="koffie-uit"><rect x="30" y="50" width="50" height={r1(24 + 36 * uit)} /></clipPath>
            {uit > 0 && <g clipPath="url(#koffie-uit)">{mokKoffie()}</g>}
            <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(h)} 43.600 69.700)`}>{vallendeMok()}</g>
            {/* Bram, startled: his hands go up */}
            <Bust who="bram" x={87.2} y={124} scale={0.52} emotion={schrik > 0.3 ? 'afraid' : undefined} bold reach={schrik > 0 ? handenOp(87.2, 124, 0.52).map((r) => ({ ...r, y: r.y + 34 * (1 - schrik), elbow: r.elbow && [r.elbow[0], r.elbow[1] + 14 * (1 - schrik)] })) : undefined} />
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
