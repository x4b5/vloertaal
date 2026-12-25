import { camerabeelden } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "de camerabeelden": the camera footage (what the camera has filmed) — a security camera on its wall
  // arm at the top, and under it a screen that plays back what it filmed: a corridor seen from above,
  // a person walking in it, a red recording dot, and a play bar with a play button along the bottom.
  'w.camerabeelden': () => (
    <g>
      {camerabeelden()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
