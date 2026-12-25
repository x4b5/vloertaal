import { veegbezem, zwerfvuil } from '../echt/lijfdingen';
import type { JSX } from 'react';
import { Ground } from '../kit';
import { Figure } from '../bust';

export default {
  // "de kantjes ervan aflopen" (literally: to walk the little edges off it): to do as little as you
  // can (round 8, 5 December 2026) — Bram leans on the handle of his push broom with both hands, his
  // weight on one leg, and looks on without a hurry; the floor at his feet is swept only a little
  // (a clean strip behind the broom), the rest is still full of crumbs and bits of paper.
  'w.kantjes': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {zwerfvuil()}
      {veegbezem()}
      {/* Bram leaning on it, both hands on the top of the handle */}
        <Figure who="bram" x={30} y={104} s={0.96} step={0.25} expr="neutral" gaze={[1, 0]}
          near={[[19, -58], [21, -64]]} far={[[8, -58], [19, -66]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
