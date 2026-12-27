import { gladplas } from '../echt/figspul2';
import type { JSX } from 'react';
import { Motion, PAL, r1 } from '../kit';
import { Figure, type FigureArm } from '../bust';
import { Film } from '../film';
import { loop, pose, recht, zacht } from '../gang';

export default {
  // "uitglijden": to slip — Bram on a wet patch: his front foot shoots forward and up, he tips over
  // backwards, his arms fly up. Motion lines behind the sliding foot, a few splashes.
  // On the intro card he walks onto the wet patch, his foot shoots away and he goes over backwards, his arms flying up.
  'w.uitglijden': () => (
    <Film ms={3000} draw={(t) => {
      const op = zacht(t, 0.46, 0.62);
      // Two steps, then the front foot shoots away: a wobble to the front, over backwards, a little too far and back
      const val = 5 * op * (1 - zacht(t, 0.56, 0.66)) - 32 * zacht(t, 0.6, 0.86) + 6 * zacht(t, 0.86, 1);
      const { x, gang } = loop(recht(t, 0, 0.48), { x: 52, s: 0.86, n: 3 });
      const maai = Math.sin(t * 34) * 9 * op * (1 - zacht(t, 0.8, 0.98));
      const arm = pose(op, [0, { near: [[14.2, -58.6], [16, -46.6]], far: [[-14.4, -59], [-16, -47]] }], [1, { near: [[20, -82], [26, -95]], far: [[-18, -82], [-20, -96]] }]) as Record<'near' | 'far', FigureArm>;
      const zwaai = ([e, h]: FigureArm, d: number): FigureArm => [[e[0], e[1] + d * 0.5], [h[0] + d * 0.4, h[1] + d]];
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* The puddle on the floor */}
          {gladplas()}
          {/* Bram, tipping back from his back foot */}
          <g transform={`translate(13 1) rotate(${r1(val)} 40 100)`}>
            <Figure who="bram" y={100} s={0.86} step={1} expr="disappointed" near={zwaai(arm.near, maai)} far={zwaai(arm.far, -maai)} open x={x} gang={gang} />
          </g>
          {/* The foot slides away; water splashes */}
          <g opacity={recht(t, 0.72, 0.84)}>
            <Motion x={98} y={72} dir={-160} spread={40} n={3} len={9} gap={8} color={PAL.line} width={3.2} />
            <path d="M50 94L46 88M56 92L56 86M62 94L66 88" stroke={PAL.sky} strokeWidth="2.6" />
          </g>
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
