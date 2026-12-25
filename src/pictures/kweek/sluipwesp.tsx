import { luisblad, sluipwesp } from '../echt/groei';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de sluipwesp": the parasitic wasp — a big slender black wasp with clear wings and long antennae
  // bends its long abdomen down and stings its tip into a green aphid on a leaf (it lays its egg in it).
  // On the intro card: the wasp flies in from the top left to the aphid. Once, slowly.
  'w.sluipwesp': () => (
    <g>
      {luisblad()}
      <Move kind="slow" dx={-34} dy={-26} once>{sluipwesp()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
