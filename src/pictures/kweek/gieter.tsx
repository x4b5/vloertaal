import { gieterKan } from '../echt/gewas';
import type { JSX } from 'react';
import { Ground, Move, PAL } from '../kit';

export default {
  // "de gieter": the watering can — a green can with a round body, a big loop handle over the top, a
  // long spout up to the right ending in a round sprinkler head (the rose), three blue drops falling from it.
  'w.gieter': () => (
    <g strokeLinejoin="round">
      <Ground cx={50} cy={104} rx={36} ry={4} />
      {/* The can tips forward on its back heel into the pour (Move), then the drops fall from the rose */}
      <Move kind="turn" turn={-21} at={[16, 104]}>
      <g transform="translate(-2 -6) scale(.86) rotate(21 16 104)">{gieterKan()}</g>
      </Move>
      {/* The drops */}
      <Move kind="show">
      <Move kind="then" dy={-16}>
      {[[104, 72], [96, 82], [109, 86]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}Q${x + 4} ${y + 6} ${x + 4} ${y + 8}A4 4 0 0 1 ${x - 4} ${y + 8}Q${x - 4} ${y + 6} ${x} ${y}Z`} fill={PAL.sky} />
      ))}
      </Move>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
