import { slaapkamer } from '../echt/gangen';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildHead } from '../child';

export default {
  // "de slaapkamer": the bedroom (the sleeping room of the day care) — inside the room at night: the moon and
  // two stars in the window, and in front a big white cot with a pillow and a blue blanket, a toddler
  // asleep in it.
  'w.slaapkamer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {slaapkamer()}
      <ChildHead x={33} y={67} s={0.3} rot={-78} age="toddler" skin={SKIN.jada} hair="curls" tone="dark" emotion="rest" />
      <path d="M71.5 24H99.5V50.5H71.5Z" fill="#0d1c38" />
      <path d="M85.5 23.5V50.5M71.5 36.5H99.5" stroke="#8fa3bd" strokeWidth="1.6" />
      <path d="M90 26.5A5 5 0 1 0 95 33.5A4.2 4.2 0 1 1 90 26.5Z" fill={PAL.yellow} />
      <path d="M6 14Q6 11 9 11H111Q114 11 114 14V106Q114 109 111 109H9Q6 109 6 106Z" fill="#0b1a3a" opacity=".46" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
