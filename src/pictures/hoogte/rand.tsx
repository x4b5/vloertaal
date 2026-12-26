import { dakrand } from '../echt/plaatsen';
import type { JSX } from 'react';
import { Pose } from '../poses';

export default {
  // "de rand": the edge — a flat roof seen from the side, its wall going straight down to the ground far
  // below. Bram stands on the roof a step back from where it stops and points at it: the edge itself is
  // marked with a yellow-black hazard stripe and a red line along the drop. No railing (that is "de leuning").
  'w.rand': () => (
    <g>
      {dakrand()}
      {/* Bram, a step back, pointing at the edge */}
      <Pose who="bram" x={57} y={30} s={0.5} lean={8} gaze={[1, 1.6]} expr="neutral"
        near={[[3, 21], [3, 40.5]]} far={[[-3, 21], [-4, 40.5]]}
        nearArm={[[16, -14], [28, -2]]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
