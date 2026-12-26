import { dakrand } from '../echt/plaatsen';
import type { JSX } from 'react';
import { Pose } from '../poses';

export default {
  // "de rand": the edge — a flat roof seen from the side; the edge itself is lit up in red. Bram stands just
  // behind it, by the yellow-black stripe, and points at it. No railing (that is "de leuning").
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
