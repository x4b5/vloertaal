import { grasGat, aardhoop } from '../echt/huisspul';
import type { JSX } from 'react';

export default {
  // "het plantgat": the planting hole — a deep round hole dug in the grass, its back wall of brown soil
  // showing, and the heap of dug-out soil beside it.
  'w.plantgat': () => (
    <g>
      {grasGat()}
      {aardhoop()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
