import { tak, handzaag } from '../echt/werkspul';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "de snoeizaag": the pruning saw — a curved steel saw blade with big teeth and an orange pistol grip,
  // its blade across an upright brown branch with leaves at the top.
  // On the intro card the saw saws along its blade through the branch (three rounds: the tool at work).
  'w.snoeizaag': () => (
    <g>
      {tak()}
      <Move kind="from" dx={24} dy={-4}>
        {handzaag()}
        <Hand pose="grip" x={110.6} y={68.6} rotate={-115} scale={0.85} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={60} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
