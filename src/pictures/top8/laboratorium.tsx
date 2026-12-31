import { labBank, labPotjes, labjas, microscoop } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Kop } from '../leven/kop';

export default {
  // "het laboratorium": the laboratory (the lab: here they test the product) — a white lab bench with a
  // microscope on the left and three small sample pots with red, yellow and blue contents; behind the
  // bench Jada in a white lab coat, looking at the samples.
  'w.laboratorium': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Jada in her lab coat, behind the bench */}
      <g transform="translate(-56 0)">{labjas()}</g>
      <g transform="translate(31 47) rotate(-8) scale(0.36) translate(-60 -96)">
        <Kop who="jada" look="l" expr="thinking" gaze={[-1.4, 1.6]} />
      </g>
      {/* The bench: top, front with doors */}
      {labBank()}
      <g transform="translate(9 23.5) scale(.68)">{microscoop()}</g>
      {labPotjes()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
