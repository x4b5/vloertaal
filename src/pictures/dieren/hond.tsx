import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';

/**
 * The friendly brown dog of the "Dierverzorging" pictures (one shape, copied into each picture that
 * needs it, so they read as a set): side view, facing right, a medium short-haired dog with a lighter
 * muzzle, chest and paws, a dark floppy ear, a red collar with a brass tag and the tail up.
 * In its own units: the ground at y 0 under the middle of the body, about 100 wide and 76 tall.
 */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };

/** A paw on the ground at x, toes forward (to the right). */
const paw = (x: number, fill: string) => <path d={`M${x - 4.4} 0Q${x - 4.4} -4.6 ${x} -4.6H${x + 2.6}Q${x + 7} -4.6 ${x + 7} 0Z`} fill={fill} />;

function Dog({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* The tail, up and a little forward */}
      <path d={limb([-29, -46], [-38, -55], 6.4, 5)} fill={DOG.coat} />
      <path d={limb([-38, -55], [-41, -66], 5, 3)} fill={DOG.coat} />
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
      {/* The near legs: the hind leg (thigh, hock, foot) behind, the straight foreleg in front */}
      <path d={limb([-23, -41], [-18, -21], 17, 9)} fill={DOG.coat} />
      <path d={limb([-18, -21], [-27, -12], 8.4, 6.6)} fill={DOG.coat} />
      <path d={limb([-27, -12], [-24, -3], 6.6, 6.2)} fill={DOG.coat} />
      {paw(-24, DOG.light)}
      <path d={limb([18, -36], [20, -3], 10, 7.2)} fill={DOG.coat} />
      {paw(20, DOG.light)}
      {/* The neck and the light chest */}
      <path d={limb([16, -43], [28, -61], 17, 13)} fill={DOG.coat} />
      <path d="M22 -50Q30 -46 27 -37Q25 -31 20 -29Q24 -38 22 -50Z" fill={DOG.light} />
      {/* The head: the skull and the snout, the light muzzle, the black nose */}
      <path d="M22 -67Q22 -77 32 -77Q41 -77 43 -69L52 -65.6Q56.6 -64 56 -59.4Q55.4 -55 49 -55H37Q23.6 -56 22 -67Z" fill={DOG.coat} />
      <path d="M40 -61.6L51 -62.6Q56.2 -61.6 56 -59.4Q55.4 -55 49 -55H38.6Q36.8 -58.6 40 -61.6Z" fill={DOG.light} />
      <ellipse cx="54.2" cy="-63.6" rx="3.3" ry="2.6" fill={PAL.ink} />
      <path d="M53.4 -58.4Q50 -56.4 46.4 -58" fill="none" stroke={DOG.ear} strokeWidth="1.4" />
      {/* The eye, with a glint */}
      <circle cx="37.6" cy="-68" r="2" fill={PAL.ink} />
      <circle cx="38.2" cy="-68.7" r=".7" fill={PAL.white} />
      {/* The floppy ear */}
      <path d="M25.6 -76.4Q34.4 -77.8 33.4 -71L30.6 -58.6Q29 -55.2 25.6 -57.4Q21 -62 21.8 -70.4Q22.4 -75.4 25.6 -76.4Z" fill={DOG.ear} />
      {/* The collar and its tag */}
      <path d="M15.6 -57L29.4 -47.6" stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="24.6" cy="-46.4" r="2.4" fill={PAL.brass} />
      <Shine d="M-27 -45Q-26 -48.6 -20 -48.8" color={PAL.cardLight} width={2.4} opacity={0.9} />
    </g>
  );
}

export default {
  // "de hond": the dog — the friendly brown dog of these pictures, standing, side view: a lighter
  // muzzle, chest and paws, a dark floppy ear, a red collar, the tail up.
  'w.hond': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={103} rx={40} ry={4} />
      <Dog x={52} y={103} s={0.94} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
