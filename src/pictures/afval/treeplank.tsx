import { opstap } from '../echt/magazijnwagens';
import { Vuilnisauto } from '../echt/voertuigen';
import type { JSX } from 'react';
import { Figure } from '../bust';

export default {
  // "de treeplank": the back step — the back of a bin lorry, close up: the green body, the dark loading hopper,
  // and sticking out at the back a yellow step with dark grip lines; Bram, the loader in his hi-vis vest,
  // stands on it, one hand on the grab bar (the kit's Figure).
  'w.treeplank': () => (
    <g>
      <Vuilnisauto x={70} y={102} s={0.86} />
      {opstap()}
      <Figure who="bram" x={15} y={95} s={0.64} step={0.15} expr="pleased" gaze={[1, 0]} near={[[9.4, -57.6], [20, -56]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
