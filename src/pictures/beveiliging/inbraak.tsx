import { inbraak } from '../echt/ruimtes';
import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { Hand, PAL } from '../kit';

export default {
  // "de inbraak": the break-in (someone gets in to steal) — a window with its pane smashed (a hole with
  // white cracks round it), a red crowbar wedged in under the sash to force it, and a red alarm badge
  // with an exclamation mark.
  // Once: the crowbar levers the window open (it turns up from below).
  'w.inbraak': () => (
    <g strokeLinejoin="round">
      {inbraak()}
      {/* The glove of the burglar round the crowbar */}
      <Hand pose="grip" x={99} y={71} rotate={-127} scale={0.66} skin={['#4a555d', '#232b30']} sleeve={[PAL.slateDark, PAL.ink]} arm={70} />
      {/* The alarm badge */}
      <circle cx="94" cy="26" r="15" fill={PAL.redShade} />
      <circle cx="94" cy="24" r="15" fill={PAL.red} />
      <ExclaimMark x={94} y={24} size={22} color={PAL.white} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
