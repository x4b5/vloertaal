import { BRAM, Vat } from '../vak/delen';
import { Strijkt } from '../film';
import type { JSX } from 'react';
import { snoeihoop } from '../echt/huisspul';
import { hark } from '../echt/tuin';

export default {
  // "de hark": the rake — a fan rake for leaves and clippings: a long wooden handle down from the top
  // right, a wide fan of steel tines at the bottom with a cross bar, a little heap of cut grass and
  // leaves next to it.
  // On the intro card the rake pulls along the ground to the heap (three rounds: the tool at work).
  'w.hark': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The heap the rake has pulled together */}
      <g transform="translate(66 69) scale(.32)">{snoeihoop()}</g>
      <ellipse cx="42" cy="105" rx="34" ry="3.4" fill="#000" opacity=".14" />
      <Strijkt dx={-24} n={3} ms={3200} op={[0, -7]}>{hark()}<Vat op={[88, 31]} as={-58} s={0.62} arm={[40, 40]} wie={BRAM} /></Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
