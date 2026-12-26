import { Bust } from '../bust';
import { prullenbrand } from '../echt/veertiende';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "ruiken": to smell ("Ik ruik brand.") — Bram on the right, his face turned to the left, eyes closed,
  // sniffing; grey wisps of smoke rise from a waste bin on fire on the bottom left and drift to his nose.
  // No text. Replaced "de branddriehoek" on 29 November 2026.
  'w.ruiken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={76} y={122} scale={0.86} look="l" emotion="rest" tilt={-6} bold bare trui={[PAL.blue, PAL.blueShade]} />
      {/* The flame, and its smoke that drifts to the nose and stops short of it */}
      {prullenbrand()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
