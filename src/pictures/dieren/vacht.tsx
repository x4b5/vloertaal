import type { JSX } from 'react';
import { BUST_SLEEVE, Ground, Hand, PAL, SKIN, r1, type Pt } from '../kit';
import { Hond } from '../echt/dieren';

/**
 * The brown dog of the "Dierverzorging" pictures (the same shape in each picture that needs it, so
 * they read as a set; see ./hond.tsx): a medium short-haired dog with a lighter muzzle, chest and
 * paws, a dark floppy ear, a red collar with a brass tag.
 */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };

/** One lock of long hair from (x, y): `l` long, `a` its direction (0 = down), a soft wave, thin at the tip. */
const lok = (x: number, y: number, l: number, a: number, w = 3) =>
  `M${r1(x - w / 2)} ${r1(y)}C${r1(x - w * 0.7 + a * l * 0.2)} ${r1(y + l * 0.4)} ${r1(x - w * 0.2 + a * l * 0.7)} ${r1(y + l * 0.6)} ${r1(x + a * l)} ${r1(y + l)}C${r1(x + w * 0.9 + a * l * 0.7)} ${r1(y + l * 0.7)} ${r1(x + w * 0.9 + a * l * 0.2)} ${r1(y + l * 0.4)} ${r1(x + w / 2)} ${r1(y)}Z`;
/** A row of locks side by side, from `van` to `tot`, each a little different (a fixed pattern, not random). */
const rij = (van: Pt, tot: Pt, n: number, l: number, a: number, w = 3) =>
  Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return lok(van[0] + (tot[0] - van[0]) * t, van[1] + (tot[1] - van[1]) * t, l * (1 + 0.16 * Math.sin(i * 2.4)), a + 0.1 * Math.sin(i * 1.7), w);
  }).join('');

/**
 * The long, soft coat over the dog (in the dog's units, facing right; 25 December 2026, the review: the old tufts
 * read as spikes): long locks that hang from the back, the chest, the belly and the tail, light above and
 * darker below, all lying the way hair lies.
 */
function Coat() {
  return (
    <g>
      {/* The plume of the tail */}
      <path d={rij([-31, -45], [-38, -57], 6, 15, -0.5, 5)} fill={DOG.shade} />
      <path d={rij([-32, -48], [-40, -59], 6, 12, -0.6, 4)} fill={DOG.coat} />
      {/* The skirt under the belly */}
      <path d={rij([-22, -32], [17, -30], 14, 13, -0.12, 4.4)} fill={DOG.shade} />
      {/* The coat over the whole side, from the back down */}
      <path d="M22 -58Q12 -50 -2 -50.6Q-18 -51.4 -27 -48.4Q-34 -43 -30 -30Q-20 -24 -4 -25.4Q12 -24 21 -28Q28 -36 27 -48Z" fill={DOG.coat} />
      <path d={rij([-26, -33], [19, -30], 17, 10, -0.16, 4)} fill={DOG.coat} />
      {/* The ruff on the chest */}
      <path d={rij([18, -44], [28, -46], 5, 17, 0.02, 5)} fill={DOG.light} />
      {/* The locks themselves, dark in the lower half and light on the back */}
      <path d={rij([-24, -42], [16, -40], 14, 13, -0.22, 0.9)} fill={DOG.shade} opacity=".75" />
      <path d={rij([-25, -47.6], [12, -49], 15, 11, -0.3, 1)} fill={DOG.light} opacity=".7" />
      <path d={rij([-20, -34], [16, -32], 12, 9, -0.16, 0.8)} fill={DOG.shade} opacity=".6" />
      <path d={rij([14, -52], [22, -56], 5, 13, -0.1, 1)} fill={DOG.shade} opacity=".6" />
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
