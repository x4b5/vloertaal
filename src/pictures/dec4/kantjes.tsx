import { veegbezem, zwerfvuil } from '../echt/lijfdingen';
import type { JSX } from 'react';
import { Ground, SKIN } from '../kit';
import { Vuist } from '../vuist';
import { Figure, type FigureArm } from '../bust';

/** His far arm, the upper hand on the handle. */
const VER: FigureArm = [[0.500, -59], [6.500, -61.500]];

export default {
  // "de kantjes ervan aflopen" (literally: to walk the little edges off it): to do as little as you
  // can (round 8, 5 December 2026) — Bram leans on the handle of his push broom with both hands, his
  // weight on one leg, and looks on without a hurry; the floor at his feet is swept only a little
  // (a clean strip behind the broom), the rest is still full of crumbs and bits of paper.
  'w.kantjes': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {zwerfvuil()}
      {/* Bram leaning on it: one fist at the top of the handle, the other a hand lower, his elbows down */}
      <Figure who="bram" x={33} y={104} s={0.96} step={0.25} expr="neutral" gaze={[1, 0]} near={[[-2.500, -58.500], [9.400, -54.400]]} far={VER}>
        <g transform="scale(1.042) translate(-33 -104)">{veegbezem()}</g>
        <Vuist arm={VER} skin={SKIN.henk[1]} />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
