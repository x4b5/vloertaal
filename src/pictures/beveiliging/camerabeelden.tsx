import { Figure } from '../bust';
import { JAS } from '../leven/vreemde';
import { camerabeelden } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "de camerabeelden": the camera footage (what the camera has filmed) — a security camera on its wall
  // arm at the top, and under it a screen that plays back what it filmed: a corridor seen from above,
  // a person walking in it, a red recording dot, and a play bar with a play button along the bottom.
  'w.camerabeelden': () => (
    <g>
      {camerabeelden()}
      {/* The visitor who walks through the hall */}
      <g transform="rotate(2 56 60)"><Figure who="stranger" x={57} y={76.5} s={0.48} step={0.6} trui={JAS} /></g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
