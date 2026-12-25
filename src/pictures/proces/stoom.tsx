import { Rook } from '../echt/rook';
import type { JSX } from 'react';
import { Ground, Move, PAL, Shine } from '../kit';

export default {
  // "de stoom": the steam — a thick white cloud of steam pouring up out of the open end of a vent pipe that
  // rises from a steel pipe with a red hand wheel; small red heat waves beside it.
  // On the intro card the steam keeps rising out of the vent: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.stoom': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={48} ry={3.5} />
      {/* The steam cloud, rising out of the vent */}
      <Move kind="rise" dy={14}>
        <Rook x={53} y={64} h={62} soort="wit" recht />
      </Move>
      {/* Heat waves */}
      <path d="M90 50q-4 -4 0 -8t0 -8t0 -8M100 56q-4 -4 0 -8t0 -8t0 -8" fill="none" stroke={PAL.red} strokeWidth="3.2" />
      {/* The vent pipe and its open end */}
      <rect x="46" y="62" width="14" height="28" fill={PAL.steel} />
      <rect x="55" y="62" width="5" height="28" fill={PAL.slate} opacity=".6" />
      <rect x="43" y="58" width="20" height="7" rx="2" fill={PAL.slate} />
      {/* The main pipe and the valve with its red hand wheel */}
      <rect x="8" y="86" width="104" height="14" rx="3" fill={PAL.steel} />
      <rect x="8" y="95" width="104" height="5" rx="2" fill={PAL.slate} opacity=".55" />
      <Shine d="M12 89H108" width={2.4} opacity={0.6} />
      <rect x="82" y="78" width="16" height="16" rx="2" fill={PAL.slate} />
      <rect x="88" y="68" width="4" height="12" fill={PAL.slate} />
      <ellipse cx="90" cy="68" rx="13" ry="4.5" fill={PAL.redShade} />
      <ellipse cx="90" cy="66.5" rx="13" ry="4.5" fill={PAL.red} />
      <ellipse cx="90" cy="66.5" rx="7" ry="2" fill={PAL.redShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
