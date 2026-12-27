import { Strijkt } from '../film';
import { tak, handzaag } from '../echt/werkspul';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de snoeizaag": the pruning saw — a curved steel saw blade with big teeth and an orange pistol grip,
  // its blade across an upright brown branch with leaves at the top.
  // On the intro card the saw saws along its blade through the branch (three rounds: the tool at work).
  'w.snoeizaag': () => (
    <g>
      {tak()}
      <Strijkt dx={24} dy={-4} n={4} ms={3000} zaag>
        {handzaag()}
        <Hand pose="grip" x={110.6} y={68.6} rotate={-115} scale={0.85} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={60} />
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
