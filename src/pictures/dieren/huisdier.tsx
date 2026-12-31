import type { JSX } from 'react';
import { PAL } from '../kit';
import { Kat, ZitHond } from '../echt/dieren';

export default {
  // "het huisdier": the pet — the brown dog and the grey cat sit side by side on a soft pet cushion.
  'w.huisdier': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The cushion: the raised rim and the soft bed */}
      <ellipse cx="60" cy="98" rx="52" ry="11" fill={PAL.purpleShade} />
      <ellipse cx="60" cy="95" rx="50" ry="9.6" fill={PAL.purple} />
      <ellipse cx="60" cy="96" rx="40" ry="6" fill={PAL.purpleLight} />
      <ZitHond x={40} y={98} s={0.58} />
      <Kat x={86} y={98} s={0.66} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
