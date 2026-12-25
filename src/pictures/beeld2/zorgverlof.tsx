import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { BUST_SLEEVE, Hand, PAL, SKIN } from '../kit';
import { Bust } from '../bust';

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
  // "het zorgverlof": the care leave — the leave calendar, and Henk, ill (heavy eyes, the red lines of
  // a fever), with someone's hand (from off the card, Amina's green sleeve) laid on his hot forehead:
  // you stay home to care for a sick family member.
  'w.zorgverlof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <LeaveCalendar />
      <Bust who="henk" x={68} y={128} scale={0.72} emotion="sick" bold />
      {/* A drop of sweat: he has a fever */}
      <path d="M90 76Q95 84 95 87.6A5 5 0 0 1 85 87.6Q85 84 90 76Z" fill={PAL.ice} />
      <path d="M90 76Q95 84 95 87.6A5 5 0 0 1 90 92.6Q93 88 90 76Z" fill={PAL.sky} opacity=".5" />
      {/* The caring hand on his forehead */}
      <Hand pose="side" x={100} y={66} rotate={-84} mirror scale={0.6} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={70} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
