import { vleesbakje, zandloper } from '../echt/fabriek';
import type { JSX } from 'react';
import { DateLabel } from './parts';

export default {
  // "te gebruiken tot": use by (after this date, do not use it any more) — a pack of fresh meat (the
  // steak on its tray under film) with a big date label in alarm red, and an hourglass beside it whose
  // sand has nearly run out: after the date it may not be used.
  'w.tgt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {vleesbakje()}
      <DateLabel x={22} y={78} w={40} h={25} />
      {zandloper()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
