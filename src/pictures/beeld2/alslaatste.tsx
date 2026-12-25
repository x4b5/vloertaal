import { buitendeur } from '../echt/figspul2';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "als laatste": as the last one ("Wie gaat er als laatste weg?") — the open door of the hall at
  // the end of the day: through it, far off on the path outside, Henk and Amina are already going
  // home; Bram is the last one still inside, walking to the door, in the yellow glow of "Wie" (who
  // is meant). Not the shelf of "achteraan", not the bench of "achterlaten". A memory picture ('hook').
  'w.alslaatste': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The door frame in the wall, the outside light in it, the path going away */}
      {buitendeur()}
      {/* The two colleagues, small and far off: already out */}
      <Figure who="henk" x={26} y={90} s={0.36} step={0.8} left gaze={[-1, 0]} />
      <Figure who="amina" x={41} y={92} s={0.38} step={0.8} left gaze={[-1, 0]} />
      {/* Bram, the last one, in the glow */}
      <ellipse cx="91" cy="58" rx="22" ry="45" fill={PAL.yellowLight} opacity=".85" />
      <Ground cx={90} cy={105} rx={18} ry={3} />
      <Figure who="bram" x={90} y={104} s={0.86} step={0.7} left gaze={[-1, 0]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
