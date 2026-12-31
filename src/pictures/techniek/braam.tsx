import { braam } from '../echt/apparaten';
import type { JSX } from 'react';
import { Motion, PAL } from '../kit';

export default {
  // "de braam": the burr — the freshly cut end of a steel tube seen from the front left: a light cut face
  // round a dark bore, and along the bore's edge a ragged white ring of sharp points; red lines warn
  // that the edge is sharp.
  'w.braam': () => (
    <g>
      {braam()}
      <Motion x={20} y={34} dir={-130} spread={80} n={3} len={9} gap={4} color={PAL.red} width={2.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
