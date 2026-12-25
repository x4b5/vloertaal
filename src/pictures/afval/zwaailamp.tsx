import { zwaailamp } from '../echt/signaal';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de zwaailamp": the flashing light — a big orange rotating beacon up close on the yellow roof of
  // a machine: a dark base, a ribbed orange dome lit from inside, and orange beams of light to the
  // sides.
  // On the intro card the beams appear: the light goes on (once, one fade, never a flash).
  'w.zwaailamp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {zwaailamp()}
      {/* The beams */}
      <Move kind="show" once>
        <g stroke={PAL.orangeLight} strokeWidth="6">
          <path d="M28 52H12M30 34L18 22M90 34L102 22M92 52H108" />
        </g>
        <path d="M60 16V8" stroke={PAL.orangeLight} strokeWidth="6" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
