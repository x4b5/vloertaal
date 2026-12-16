import type { JSX } from 'react';
import { Calendar, PAL, SKIN, Shade } from '../kit';
import { Bust } from '../bust';
import { ChildHead } from '../child';

/**
 * The leave family (memory pictures, 'hook'): the calendar of "het verlof" (green, a day marked) top
 * left, and beside it the one thing you take the leave for. Only that thing changes between
 * calamiteitenverlof, ouderschapsverlof, zorgverlof and geboorteverlof.
 */
const LeaveCalendar = () => (
  <g transform="translate(8 14) scale(0.68)">
    <Calendar x={0} y={0} mark={5} header={PAL.green} headerShade={PAL.greenShade} />
  </g>
);

export default {
  // "het geboorteverlof": the birth leave (for the partner) — the leave calendar, and Bram, glad, with
  // his newborn baby in his arm, wrapped in its blanket: a baby is born, the partner stays home.
  'w.geboorteverlof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <LeaveCalendar />
      <Bust who="bram" x={82} y={120} scale={0.66} expr="joy" bold reach={[{ side: 'l', pose: 'side', x: 84, y: 113, rotate: 80, scale: 0.56, elbow: [56, 116], over: (
        <g>
          {/* The baby in its blanket, lying across the arm, the head on the elbow side */}
          <g transform="translate(-2 6) rotate(-6 70 100)">
            <Shade color={PAL.skyShade} opacity={0.5} at={[96, 106, 10, 18]}>
              <path d="M50 100Q50 90 62 89H88Q96 90 96 100Q96 110 88 111H62Q50 110 50 100Z" fill={PAL.ice} />
            </Shade>
            <path d="M66 89Q74 98 70 111" fill="none" stroke={PAL.sky} strokeWidth="1.8" opacity=".7" />
          </g>
          <ChildHead x={57} y={111} s={0.5} age="baby" hair="baby" tone="brown" skin={SKIN.bram} emotion="rest" bold rot={-40} />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
