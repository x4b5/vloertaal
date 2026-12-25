import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, Move, PAL } from '../kit';

export default {
  // "de thuiszorg": home care — a client's own house (red roof, the front door open) and the carer (Jada,
  // in her sky-blue care tunic, a blue care bag in her hand) walking up to the door.
  // On the intro card she walks in from the left to the door. Once and slowly (she arrives once).
  'w.thuiszorg': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={78} cy={97} rx={40} ry={4} /><Ground cx={24} cy={109} rx={18} ry={3} />
      <Huis x={78} y={97} s={1.24} />
      {/* The carer walking up to the door */}
      <Move kind="from" dx={-30} once>
        <Figure who="jada" x={24} y={109} s={0.68} step={0.8} near={[[14.6, -60], [17, -47.6]]} clothes={[PAL.sky, PAL.skyShade, PAL.sky, PAL.skyShade, PAL.navyLight, PAL.navy]}
          wear={<path d="M-4.6 -77.4L0 -69L4.6 -77.4" fill="none" stroke={PAL.white} strokeWidth="2.2" />}
        >
          {/* The care bag, its handle in her hand */}
          <path d="M12.6 -36.6Q18 -46 23.4 -36.6" fill="none" stroke={PAL.navyShade} strokeWidth="2.4" />
          <rect x="8.6" y="-37" width="19" height="14.6" rx="3" fill={PAL.navy} />
          <rect x="16.1" y="-33.4" width="4" height="7.4" rx="1" fill={PAL.white} />
          <path d="M14.6 -29.7H21.6" stroke={PAL.white} strokeWidth="2.6" />
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
