import { LeaveCalendar } from '../gedeeld';
import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "het calamiteitenverlof": the emergency leave — the leave calendar, and a house with a red alarm
  // badge on it: something urgent at home, you must go now.
  'w.calamiteitenverlof': () => (
    <g strokeLinejoin="round">
      <LeaveCalendar />
      <Ground cx={78} cy={105} rx={30} ry={4} />
      <Huis x={74} y={104} s={1.02} muur={WIT} dak={PANNEN} deur={PAL.blue} />
      {/* The alarm: a red badge with ! */}
      <circle cx="96" cy="30" r="17" fill={PAL.redShade} transform="translate(0 2.6)" />
      <circle cx="96" cy="30" r="17" fill={PAL.red} />
      <ExclaimMark x={96} y={30} size={24} color={PAL.white} />
      <Shine d="M83 26A13 13 0 0 1 90 17" width={2.8} opacity={0.45} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
