import { geldlade, kasbonnen } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "het kasverschil": the cash difference (more or less money in the till than there should be) — a
  // balance that does not stay level: on the low left pan a stack of gold coins and a banknote, on the
  // high right pan the till's receipt (the total it should be). Money that does not match the count.
  // Money as a noun: it stays still.
  'w.kasverschil': () => (
    <g>
      {geldlade()}
      {kasbonnen()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
