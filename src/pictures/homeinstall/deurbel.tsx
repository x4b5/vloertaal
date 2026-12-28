import { belwand } from '../echt/ruimtes';
import type { JSX } from 'react';
import { Hand, PAL, SKIN, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "de deurbel": the doorbell — a green front door in its white frame, and on the brick wall beside it
  // the doorbell: a steel plate with a round lit button. A hand (in the blue sleeve of Bram's work shirt)
  // presses it, and the bell rings (sound arcs).
  'w.deurbel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {belwand()}
      {/* The finger comes to the button and pushes; then the bell rings */}
      <Film ms={2600} draw={(t) => {
        const weg = 1 - zacht(t, 0.08, 0.34);
        const luidt = t > 0.36 && (t >= 1 || Math.sin(t * 60) > -0.3);
        return (
          <>
            {luidt && <g fill="none" stroke={PAL.slate} strokeWidth="2.6">
              <path d="M92 22Q99 28 98 38" />
              <path d="M98 14Q109 26 107 42" />
            </g>}
            <g transform={`translate(${r1(7 * weg)} ${r1(10 * weg)})`}>
              <Hand pose="press" x={97.5} y={73} rotate={-30} scale={0.9} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={50} />
            </g>
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
