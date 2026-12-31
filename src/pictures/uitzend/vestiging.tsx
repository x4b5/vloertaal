import { vestiging } from '../echt/panden';
import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de vestiging": the branch (the office of the agency in your town) — the agency's shop front on a
  // street: an orange sign band, a striped awning, a big window with job cards and a glass door, and a
  // red map pin on its roof: this office, here in your town.
  'w.vestiging': () => (
    <g strokeLinejoin="round">
      <g transform="translate(0 6)">{vestiging()}</g>
      {/* The map pin */}
      <path d="M60 42C52 32 46 26 46 19A14 14 0 0 1 74 19C74 26 68 32 60 42Z" fill={PAL.redShade} transform="translate(1.5 1.5)" />
      <path d="M60 42C52 32 46 26 46 19A14 14 0 0 1 74 19C74 26 68 32 60 42Z" fill={PAL.red} />
      <circle cx="60" cy="19" r="5.4" fill={PAL.white} />
      <Shine d="M50 16A10 10 0 0 1 55 9" width={2.6} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
