import { stoompijp } from '../echt/vijfentwintigste';
import { Rook } from '../echt/rook';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de stoom": the steam — a thick white cloud of steam pouring up out of the open end of a vent pipe that
  // rises from a steel pipe with a red hand wheel; small red heat waves beside it.
  // On the intro card the steam keeps rising out of the vent: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.stoom': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Move kind="rise" dy={14}>
        <Rook x={53} y={64} h={62} soort="wit" recht />
      </Move>
      {/* Heat waves */}
      <path d="M90 50q-4 -4 0 -8t0 -8t0 -8M100 56q-4 -4 0 -8t0 -8t0 -8" fill="none" stroke={PAL.red} strokeWidth="3.2" />
      {/* The vent pipe and its open end */}
      {stoompijp()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
