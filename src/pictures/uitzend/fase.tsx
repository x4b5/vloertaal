import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "de fase": the phase (a step in your agency contract: A, B or C) — three steps going up like a stair,
  // each its own colour (blue for A, orange for B, grey for C, still to come); Bram stands on the middle
  // one: he is in phase B now. No letters.
  'w.fase': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={105} rx={52} ry={3} />
      <rect x="8" y="88" width="34" height="16" rx="2" fill={PAL.blue} />
      <rect x="8" y="88" width="34" height="5" rx="2" fill={PAL.blueLight} />
      <rect x="42" y="74" width="34" height="30" rx="2" fill={PAL.orange} />
      <rect x="42" y="74" width="34" height="5" rx="2" fill={PAL.yellow} opacity=".55" />
      <rect x="66" y="74" width="10" height="30" rx="2" fill={PAL.orangeShade} />
      <rect x="76" y="60" width="34" height="44" rx="2" fill={PAL.mist} />
      <rect x="76" y="60" width="34" height="5" rx="2" fill={PAL.paper} />
      <rect x="100" y="60" width="10" height="44" rx="2" fill={PAL.steel} />
      <Shine d="M12 96H24" width={2.4} opacity={0.5} />
      <Figure who="bram" x={57} y={74} s={0.62} step={0} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
