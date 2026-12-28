import type { JSX } from 'react';
import { Film } from '../film';
import { Ground, Hand, PAL, r1, SKIN } from '../kit';

export default {
  // "laten vallen": to drop — an open hand, and under it the scanner that slips away, turned, just above the floor.
  // On the intro card it falls faster and faster out of the hand (it happens once).
  'w.latenvallen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={70} cy={113} rx={30} ry={3.6} />
      <Film ms={2600} draw={(t) => {
        const f = Math.max(0, Math.min(1, (t - 0.3) / 0.45));
        const val = f * f;
        return (
          <>
            {t >= 0.75 && <path d="M52 44V56M70 42V60M88 44V56" stroke={PAL.sky} strokeWidth="3.4" />}
            <g transform={`translate(${r1(70)} ${r1(48 + 36 * val)}) rotate(${r1(28 * val)})`}>
              <rect x="-15" y="-24" width="30" height="48" rx="6" fill={PAL.yellow} />
              <rect x="-12" y="-21" width="24" height="42" rx="4" fill={PAL.slate} />
              <rect x="-7" y="-27" width="14" height="5" rx="2" fill={PAL.red} />
              <rect x="-9" y="-17" width="18" height="15" rx="2" fill={PAL.ice} />
              <path d="M-7 5H-3M-1 5H3M5 5H8M-7 12H-3M-1 12H3M5 12H8" stroke={PAL.steel} strokeWidth="3.6" />
            </g>
          </>
        );
      }} />
      <Hand pose="palm" x={30} y={24} rotate={90} scale={0.95} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
