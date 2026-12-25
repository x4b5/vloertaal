import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { PAL } from '../kit';
import { HardHat } from '../gear';

export default {
  // "de proefdag": the trial day (one day of work, to try) — a calendar page with one single day
  // ringed, and a yellow hard hat in front of it: one day at work, to try it out.
  'w.proefdag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Calendar x={12} y={16} w={74} h={72} mark={5} header={PAL.sky} headerShade={PAL.skyShade} />
      {/* The hard hat */}
      <ellipse cx="84" cy="104" rx="26" ry="4" fill="#000" opacity=".14" />
      <HardHat x={84} y={96.6} s={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
