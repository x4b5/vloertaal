import type { JSX } from 'react';
import { BUST_SLEEVE, Ground, Hand, PAL, SKIN, Shade, Shine, limb } from '../kit';

/**
 * The brown dog of the "Dierverzorging" pictures (the same shape in each picture that needs it, so
 * they read as a set; see ./hond.tsx): a medium short-haired dog with a lighter muzzle, chest and
 * paws, a dark floppy ear, a red collar with a brass tag.
 */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };

/** A paw on the ground at x, toes forward (to the right). */
const paw = (x: number, fill: string) => <path d={`M${x - 4.4} 0Q${x - 4.4} -4.6 ${x} -4.6H${x + 2.6}Q${x + 7} -4.6 ${x + 7} 0Z`} fill={fill} />;

/**
 * The dog's head from the side, facing right, in its own units: the eye at (5.6, -2), the nose at
 * (22, 2.4), the neck joins under the ear at about (-4, 5). `calm` shuts the eyes (content).
 */
function DogHead({ calm = false }: { calm?: boolean }) {
  return (
    <g>
      <path d="M-10 -1Q-10 -11 0 -11Q9 -11 11 -3L20 0.4Q24.6 2 24 6.6Q23.4 11 17 11H5Q-8.4 10 -10 -1Z" fill={DOG.coat} />
      <path d="M8 4.4L19 3.4Q24.2 4.4 24 6.6Q23.4 11 17 11H6.6Q4.8 7.6 8 4.4Z" fill={DOG.light} />
      <ellipse cx="22.2" cy="2.4" rx="3.3" ry="2.6" fill={PAL.ink} />
      <path d="M21.4 7.6Q18 9.6 14.4 8" fill="none" stroke={DOG.ear} strokeWidth="1.4" />
      {calm ? (
        <path d="M3.4 -2.4Q5.6 -0.4 7.8 -2.4" fill="none" stroke={PAL.ink} strokeWidth="1.4" />
      ) : (
        <>
          <circle cx="5.6" cy="-2" r="2" fill={PAL.ink} />
          <circle cx="6.2" cy="-2.7" r=".7" fill={PAL.white} />
        </>
      )}
      <path d="M-6.4 -10.4Q2.4 -11.8 1.4 -5L-1.4 7.4Q-3 10.8 -6.4 8.6Q-11 4 -10.2 -4.4Q-9.6 -9.4 -6.4 -10.4Z" fill={DOG.ear} />
    </g>
  );
}

/**
 * The dog standing, side view, facing right (`flip`: left). (x, y) is the ground under the middle of
 * its body; at s = 1 about 100 wide and 76 tall. `lame` lifts the near front paw off the ground and
 * lets the head and tail hang; `calm` shuts the eyes.
 */
function Dog({ x, y, s = 1, flip = false, lame = false, calm = false }: { x: number; y: number; s?: number; flip?: boolean; lame?: boolean; calm?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* The tail: up, or hanging when lame */}
      {lame ? (
        <path d={limb([-29, -46], [-38, -32], 6.4, 3.6)} fill={DOG.coat} />
      ) : (
        <>
          <path d={limb([-29, -46], [-38, -55], 6.4, 5)} fill={DOG.coat} />
          <path d={limb([-38, -55], [-41, -66], 5, 3)} fill={DOG.coat} />
        </>
      )}
      {/* The far legs, a step darker */}
      <path d={limb([-16, -38], [-12, -22], 13, 8)} fill={DOG.shade} />
      <path d={limb([-12, -22], [-20, -12], 7.6, 6.4)} fill={DOG.shade} />
      <path d={limb([-20, -12], [-17, -3], 6.4, 6)} fill={DOG.shade} />
      {paw(-17, DOG.shade)}
      <path d={limb([10, -34], [12, -3], 8.6, 6.6)} fill={DOG.shade} />
      {paw(12, DOG.shade)}
      {/* The body, its belly in shade */}
      <Shade color={DOG.shade} opacity={0.8} at={[0, -20, 44, 9]}>
        <path d="M-26 -52H12Q25 -52 27.6 -41Q28.6 -29 19 -25.6Q6 -26 -6 -30L-22 -30Q-32.6 -30.4 -32.6 -41Q-32.6 -52 -26 -52Z" fill={DOG.coat} />
      </Shade>
      {/* The near legs: the hind leg (thigh, hock, foot), the foreleg (lifted when lame) */}
      <path d={limb([-23, -41], [-18, -21], 17, 9)} fill={DOG.coat} />
      <path d={limb([-18, -21], [-27, -12], 8.4, 6.6)} fill={DOG.coat} />
      <path d={limb([-27, -12], [-24, -3], 6.6, 6.2)} fill={DOG.coat} />
      {paw(-24, DOG.light)}
      {lame ? (
        <>
          <path d={limb([18, -36], [22, -20], 10, 7.4)} fill={DOG.coat} />
          <path d={limb([22, -20], [17, -12], 7.4, 6.6)} fill={DOG.coat} />
          <path d="M12.6 -13.6Q13 -8 18 -8.4Q21.6 -8.8 21 -12.4Z" fill={DOG.light} />
        </>
      ) : (
        <>
          <path d={limb([18, -36], [20, -3], 10, 7.2)} fill={DOG.coat} />
          {paw(20, DOG.light)}
        </>
      )}
      {/* The neck, the light chest, the head (lower when lame) */}
      <path d={limb([16, -43], lame ? [30, -56] : [28, -61], 17, 13)} fill={DOG.coat} />
      <path d="M22 -50Q30 -46 27 -37Q25 -31 20 -29Q24 -38 22 -50Z" fill={DOG.light} />
      <g transform={lame ? 'translate(34 -60) rotate(14)' : 'translate(32 -66)'}>
        <DogHead calm={calm} />
      </g>
      {/* The collar and its tag */}
      <path d={lame ? 'M16.6 -54L30.6 -45.4' : 'M15.6 -57L29.4 -47.6'} stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx={lame ? 25.6 : 24.6} cy={lame ? -44.4 : -46.4} r="2.4" fill={PAL.brass} />
      <Shine d="M-27 -45Q-26 -48.6 -20 -48.8" color={PAL.cardLight} width={2.4} opacity={0.9} />
    </g>
  );
}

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
        <Dog x={54} y={103} s={0.9} calm />
        <g transform="translate(54 103) scale(0.9)">
          <Coat />
        </g>
      </g>
      {/* The flat hand on the back, palm down, stroking the fur the way it lies (hands of 5 December
          2026, pose "side"); the arm comes in from the top right */}
      <Hand pose="side" x={58} y={36} rotate={-138} scale={0.74} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={52} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
