import { tak, handzaag } from '../echt/werkspul';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de snoeizaag": the pruning saw — a curved steel saw blade with big teeth and an orange pistol grip,
  // its blade across an upright brown branch with leaves at the top.
  // On the intro card the saw saws along its blade through the branch (three rounds: the tool at work).
  'w.snoeizaag': () => (
    <g>
      {tak()}
      <Move kind="from" dx={24} dy={-4}>{handzaag()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
