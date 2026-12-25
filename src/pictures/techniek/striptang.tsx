import { striptang, striptangHuls } from '../echt/werkspul';
import type { JSX } from 'react';
import { Ground, Move } from '../kit';

export default {
  // "de striptang": the wire stripper — lying on a slant, orange handles at the bottom left, big steel jaws at the top right
  // with their row of notches; a blue wire comes in from the top right, a bit of bare copper and the pulled-off insulation below
  'w.striptang': () => (
    <g>
      <Ground cx={58} cy={107} rx={40} ry={4} />
      {striptang()}
      <Move kind="from" dx={-17} dy={-27}>{striptangHuls()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
