import { belwand } from '../echt/ruimtes';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de deurbel": the doorbell — a green front door in its white frame, and on the brick wall beside it
  // the doorbell: a steel plate with a round lit button. A hand (in the blue sleeve of Bram's work shirt)
  // presses it, and the bell rings (sound arcs).
  'w.deurbel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {belwand()}
      {/* The ring */}
      <g fill="none" stroke={PAL.slate} strokeWidth="2.6">
        <path d="M92 22Q99 28 98 38" />
        <path d="M98 14Q109 26 107 42" />
      </g>
      {/* The finger on the button */}
      <Hand pose="press" x={97.5} y={73} rotate={-30} scale={0.9} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={50} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
