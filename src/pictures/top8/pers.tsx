import { persOnder, persBlok, persKop } from '../echt/fabriek';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de pers": the press (a machine that presses clay or powder into a shape) — a heavy tile press: a
  // blue frame of two columns under a thick crown, the hydraulic cylinder in the crown, and the dark
  // steel upper block pressing down onto the mould with its layer of grey powder on the press table;
  // on the right the fresh, pale tile that came out, on the outfeed. On the intro card the upper block
  // comes down onto the mould (three rounds: the press at work, stroke after stroke).
  'w.pers': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {persOnder()}
      <Move kind="from" dy={-14}>{persBlok()}</Move>
      {persKop()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
