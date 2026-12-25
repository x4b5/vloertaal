import { glazuurGlans } from '../echt/werkplaats';
import { glazuur } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het glazuur": the glaze (a shiny, glassy layer on a tile or a cup) — one big square tile of baked clay
  // seen from the front: its left half still bare, dull terracotta with pores; its right half glazed, a
  // glossy blue with a wide white glint across it and a sparkle, the glaze ending in a wavy edge.
  // On the intro card the glint slides across the glaze.
  'w.glazuur': () => (
    <g>
      {glazuur()}
      <Move kind="from" dx={-14} dy={-6}>
        {glazuurGlans()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
