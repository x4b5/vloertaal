import type { JSX } from 'react';
import { BUST_SLEEVE, Calendar, Ground, Hand, PAL, SKIN } from '../kit';
import { Child } from '../child';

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
  // "het ouderschapsverlof": the parental leave — the leave calendar, and a toddler that holds its
  // parent's big hand (from off the card): time off to be with your young child.
  'w.ouderschapsverlof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <LeaveCalendar />
      {/* The parent's hand from above (Bram's blue sleeve), fingers down */}
      <Hand pose="side" x={94} y={20} rotate={176} scale={0.66} skin={SKIN.bram} sleeve={BUST_SLEEVE.bram} arm={40} />
      <Ground cx={70} cy={106} rx={22} ry={4} />
      {/* The toddler, its hand up round the parent's fingers */}
      <Child
        x={70} y={105} s={1.4} age="toddler" step={0.2} skin={SKIN.bram} hair="short" tone="brown"
        top={[PAL.yellow, PAL.yellowShade]} sleeves="short" legs={[PAL.blue, PAL.blueShade]} dungarees shoes={PAL.red} expr="joy"
        near={[[11, -29], [15.6, -39]]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
