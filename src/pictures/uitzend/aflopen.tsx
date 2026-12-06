import type { JSX } from 'react';
import { Move, PAL, Shade } from '../kit';

export default {
  // "aflopen": to end, to run out (a contract) — a contract sheet, and under it its time as a long bar: the
  // blue fill has run all the way along to a red end line, and there it stops. On the intro card the
  // marker runs along the bar to the red line, once (it happens once: the contract runs out).
  'w.aflopen': () => (
    <g strokeLinejoin="round">
      {/* The contract */}
      <rect x="30" y="14" width="44" height="52" rx="3" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[76, 38, 8, 40]}>
        <rect x="30" y="10" width="44" height="52" rx="3" fill={PAL.paper} />
      </Shade>
      <path d="M37 20H60M37 28H66M37 36H56" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M38 51c2 -6 4 -7 5 -3s-2 5 1 3 3 -5 5 -3 2 3 5 0" fill="none" stroke={PAL.navy} strokeWidth="2" strokeLinecap="round" />
      {/* The bar: the track, the blue fill up to the end */}
      <rect x="10" y="78" width="88" height="16" rx="5" fill={PAL.mist} />
      <rect x="10" y="78" width="88" height="16" rx="5" fill={PAL.blue} />
      <rect x="10" y="89" width="88" height="5" rx="2.5" fill={PAL.blueShade} />
      {/* The red end line */}
      <rect x="99" y="70" width="8" height="32" rx="2.4" fill={PAL.red} />
      {/* The marker that runs to the end */}
      <Move kind="slow" dx={-76} once>
        <circle cx="92" cy="86" r="10" fill={PAL.navy} />
        <circle cx="92" cy="86" r="5.6" fill={PAL.white} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
