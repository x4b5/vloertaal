import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { Ground, PAL, SKIN, Shade } from '../kit';
import { ChildHead } from '../child';

export default {
  // "de geboortedatum": the date of birth — the month calendar with one day marked, and in front of it
  // a newborn baby asleep in its blanket: the day you were born.
  'w.geboortedatum': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Calendar x={12} y={14} w={64} h={62} mark={6} />
      <Ground cx={74} cy={106} rx={36} ry={4} />
      {/* The baby in its blanket, lying across the card, the head on the left */}
      <Shade color={PAL.skyShade} opacity={0.45} at={[112, 104, 18, 20]}>
        <path d="M50 92Q50 78 64 77H100Q110 78 110 91Q110 104 100 105H64Q50 104 50 92Z" fill={PAL.ice} />
      </Shade>
      {/* The fold of the blanket over the chest */}
      <path d="M70 77Q80 91 74 105" fill="none" stroke={PAL.sky} strokeWidth="2" opacity=".7" />
      {/* The blanket's hood round the head */}
      <ellipse cx="45" cy="87" rx="19" ry="17" fill={PAL.ice} />
      <ChildHead x={62} y={98} s={0.68} age="baby" hair="baby" tone="brown" skin={SKIN.amina} emotion="rest" bold rot={-62} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
