import { gasfles, onkruid, brander } from '../echt/straat';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de onkruidbrander": the weed burner (it kills weeds with heat) — a long steel wand with a grip and
  // a lever at the top, a bell-shaped burner at the bottom blowing an orange flame onto a weed, and a
  // black hose from the grip to a red gas bottle.
  // Three rounds on the intro card: the wand sweeps the flame over the ground to the weed (a tool at work).
  'w.onkruidbrander': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {gasfles()}
      {onkruid()}
      <Move kind="turn" turn={25} at={[82, 30]}>{brander()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
