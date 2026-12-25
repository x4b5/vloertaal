import type { JSX } from 'react';
import { BUST_SLEEVE, Ground, Hand, PAL, SKIN } from '../kit';
import { Hond } from '../echt/dieren';

/**
 * The brown dog of the "Dierverzorging" pictures (the same shape in each picture that needs it, so
 * they read as a set; see ./hond.tsx): a medium short-haired dog with a lighter muzzle, chest and
 * paws, a dark floppy ear, a red collar with a brass tag.
 */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };

/** One tuft of hair, its base on (0, 0) across 7 units, its tip 10 up and leaning back (to the left):
 *  a flame shape with a hollow back edge. `TUFT_DOWN` hangs down, still leaning back. */
const TUFT = 'M-3.6 0.6Q-3 -5 -6.4 -10.4Q1.4 -7.4 3.6 0.6Z';
const TUFT_DOWN = 'M-3.6 -0.6Q-3 5 -6.4 10.4Q1.4 7.4 3.6 -0.6Z';

/** A row of tufts in the dog's units: [x, y, rotate, scale] each. */
const tufts = (d: string, list: [number, number, number, number][], fill: string) =>
  list.map(([x, y, r, k]) => <path key={`${x},${y}`} d={d} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} fill={fill} />);

/**
 * The long coat over the dog (in the dog's units, facing right): tufts along the top of the neck and
 * back, a ruff on the chest, a fringe hanging under the belly, a plume under the tail, and strands of
 * hair on the body, dark and light, all lying back towards the tail.
 */
function Coat() {
  return (
    <g>
      {/* The plume under the tail and the fringe under the belly, in the coat colour */}
      {tufts(TUFT_DOWN, [[-31.4, -46, 30, 1.1], [-34.6, -51.6, 40, 1.1], [-37.6, -57.6, 46, 1]], DOG.coat)}
      {tufts(TUFT_DOWN, [[17, -27.6, 0, 1.2], [10.6, -27.4, 0, 1.3], [4.2, -28.6, 0, 1.3], [-2.2, -29.6, 0, 1.3], [-8.6, -29.8, 0, 1.3], [-15, -29.8, 0, 1.3], [-21.4, -30, 0, 1.2]], DOG.coat)}
      {/* The ruff on the chest, hanging down and forward */}
      {tufts(TUFT_DOWN, [[26, -40, 0, -1.1], [24, -33, 0, -1.2]], DOG.light)}
      {/* Tufts along the top of the neck and the back, the rump */}
      {tufts(TUFT, [[18.6, -60.6, -38, 1.1], [14.6, -55.6, -32, 1.2], [9.8, -51.4, -14, 1.3], [3.4, -50.8, -4, 1.4], [-3.4, -50.8, -2, 1.4], [-10.2, -50.8, -2, 1.4], [-17, -50.8, -4, 1.4], [-23.4, -50.2, -14, 1.3], [-29.4, -47.4, -40, 1.2]], DOG.coat)}
      {/* Strands of hair on the body: dark, and light on the top */}
      <path d="M12 -44Q6 -41 0 -42M-4 -44Q-10 -41 -16 -42M-20 -40Q-25 -38 -29 -40M6 -36Q0 -33 -6 -34M-10 -36Q-16 -33 -22 -34M18 -36Q14 -32 10 -32" fill="none" stroke={DOG.shade} strokeWidth="1.8" />
      <path d="M8 -48.6Q3 -46.4 -2 -47.4M-8 -48.6Q-13 -46.4 -18 -47.4" fill="none" stroke={DOG.light} strokeWidth="1.6" />
    </g>
  );
}

export default {
  // "de vacht": the coat, the fur of an animal — the brown dog of these pictures, large, with a long
  // coat: tufts along its neck and back, a ruff, a fringe under the belly, a plume under the tail,
  // strands of hair lying back. A hand from above strokes the fur on its back; the dog shuts its eyes.
  'w.vacht': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={54} cy={104} rx={44} ry={4} />
      <g>
        <Hond x={54} y={103} s={0.9} rustig />
        <g transform="translate(54 103) scale(0.9)">
          <Coat />
        </g>
      </g>
      {/* The flat hand on the back, palm down, stroking the fur the way it lies (hands of 5 December
          2026, pose "side"); the arm comes in from the top right */}
      <Hand pose="side" x={58} y={36} rotate={-138} scale={0.74} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={82} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
