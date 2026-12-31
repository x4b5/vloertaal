import { nummerbon, nummerkast } from '../echt/dagding';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "het volgnummer": the queue number — a red ticket machine with a clock face (your wait) and a paper ticket coming out
  // under it, a hand takes it; the ticket shows one bold grey bar for the number (no digits). On the intro card the
  // ticket slides out of the machine (once).
  'w.volgnummer': () => (
    <g>
      {/* The ticket, coming out under the machine's bottom edge */}
      <Move kind="from" dy={-26} once>
        {nummerbon()}
      </Move>
      {/* The machine */}
      {nummerkast()}
      {/* A hand takes it by its edge, between finger and thumb (5 December 2026, pose "pinch") */}
      <Hand pose="pinch" x={98.6} y={95.2} rotate={-90} scale={0.8} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
