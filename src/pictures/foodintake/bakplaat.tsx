import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Roll } from './parts';

export default {
  // "de bakplaat": the baking tray — a flat aluminium tray with a low raised rim, seen a little from
  // above, with three rows of bread rolls on it.
  'w.bakplaat': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={54} ry={4} />
      {/* The rim's front and side, then the tray floor */}
      <path d="M6 86L114 86L114 92L6 92Z" fill={PAL.steel} />
      <path d="M6 86L24 38H110L114 86Z" fill={PAL.mist} />
      <path d="M12 84L28 42H106L109 84Z" fill={PAL.paperShade} />
      <path d="M6 86H114" stroke={PAL.paper} strokeWidth="2" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((c) => {
          const y = 52 + row * 14;
          const x = 34 - row * 5 + c * (22 + row * 0.6);
          return <Roll key={`${row}-${c}`} cx={x} cy={y} r={8 + row * 0.8} />;
        }),
      )}
    </g>
  ),
} as Record<string, () => JSX.Element>;
