import type { JSX } from 'react';
import { BedBust, BedHead, Lap } from '../bed';
import { Bust } from '../bust';
import { soepdienblad } from '../echt/drieendertigste';
import { LeaveCalendar } from '../gedeeld';

export default {
  // "het zorgverlof": the care leave — Henk lies ill at home in his bed and Amina, in her own clothes, brings
  // him soup and tea on a tray; above the bed the leave calendar. You stay home to care for a sick family
  // member. Before 28 December 2026 her hand lay on his forehead (the owner: "vreemd om zorgverlof uit te beelden").
  'w.zorgverlof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(0 -4) scale(.66)">
        <LeaveCalendar />
      </g>
      {/* Henk, ill in bed */}
      <g transform="translate(0 28.6) scale(.74)">
        <BedHead x={2} w={84} />
        <BedBust who="henk" x={42} y={97} scale={0.6} emotion="sick" look="r" tilt={-6} bold />
        <Lap x={2} w={84} />
      </g>
      {/* Amina with the tray */}
      <Bust who="amina" bare trui={['#e9b44c', '#b9822a']} x={87} y={126} scale={0.7} look="l" bold expr="pleased" reach={[
        { side: 'r', pose: 'pinch', samen: true, mirror: true, x: 113, y: 113, rotate: -50, scale: 0.42, elbow: [112, 131] },
        { side: 'l', pose: 'pinch', samen: true, x: 61, y: 113, rotate: 50, scale: 0.42, elbow: [62, 131], keep: true, hold: <g transform="translate(59 80) scale(.47)">{soepdienblad()}</g> },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
