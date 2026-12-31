import { LeaveCalendar } from '../gedeeld';
import { BabyInDoek } from '../baby';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "het geboorteverlof": the birth leave (for the partner) — the leave calendar, and Bram, glad, with
  // his newborn baby in his arm, wrapped in its blanket: a baby is born, the partner stays home.
  'w.geboorteverlof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <LeaveCalendar />
      {/* The baby in the crook of his arm: one forearm under it, the other hand on it */}
      <Bust who="bram" bare trui={[PAL.green, PAL.greenShade]} x={78} y={120} scale={0.72} expr="joy" bold reach={[
        { side: 'l', pose: 'side', x: 80, y: 116, rotate: 82, scale: 0.46, elbow: [52, 115], under: <BabyInDoek x={78} y={102} /> },
        { side: 'r', pose: 'side', x: 103, y: 108, rotate: -76, scale: 0.42, elbow: [108, 121] },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
