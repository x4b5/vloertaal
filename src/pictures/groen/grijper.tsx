import type { JSX } from 'react';
import { blikje } from '../echt/handdingen';
import { grijperBek, grijperStok } from '../echt/tuin';
import { Ground, Move } from '../kit';

export default {
  // "de grijper": the litter picker (a stick that grabs rubbish) — a long aluminium stick with a pistol grip
  // and a yellow trigger at the top, and at the bottom two black jaws closed round a crushed red can.
  // Three rounds on the intro card: the two jaws close on the can (a tool at work).
  'w.grijper': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={40} cy={104} rx={30} ry={4} />
      {/* The empty can on the ground */}
      <g transform="translate(24.6 97.5) rotate(-72) scale(.46) translate(-60 -58)">{blikje()}</g>
      {grijperStok()}
      {/* The two jaws: they close round the can */}
      <Move kind="turn" turn={28} at={[40, 80]}>{grijperBek()}</Move>
      <Move kind="turn" turn={-28} at={[40, 80]}><g transform="translate(40 80) rotate(-96) scale(1 -1) translate(-40 -80)">{grijperBek()}</g></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
