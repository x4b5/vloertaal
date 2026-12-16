import type { JSX } from 'react';
import { Ground, Motion, PAL, Shade, Shine, limb } from '../kit';

/**
 * The brown dog of the "Dierverzorging" pictures (dieren/hond.tsx, mank.tsx): a medium short-haired
 * dog with a lighter muzzle, chest and paws, a dark floppy ear, a red collar with a brass tag.
 */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };

/** A paw on the ground at x, toes forward (to the right). */
const paw = (x: number, fill: string) => <path d={`M${x - 4.4} 0Q${x - 4.4} -4.6 ${x} -4.6H${x + 2.6}Q${x + 7} -4.6 ${x + 7} 0Z`} fill={fill} />;

/** The dog's head from the side, facing right: the eye at (5.6, -2), the nose at (22, 2.4). */
function DogHead() {
  return (
    <g>
      <path d="M-10 -1Q-10 -11 0 -11Q9 -11 11 -3L20 0.4Q24.6 2 24 6.6Q23.4 11 17 11H5Q-8.4 10 -10 -1Z" fill={DOG.coat} />
      <path d="M8 4.4L19 3.4Q24.2 4.4 24 6.6Q23.4 11 17 11H6.6Q4.8 7.6 8 4.4Z" fill={DOG.light} />
      <ellipse cx="22.2" cy="2.4" rx="3.3" ry="2.6" fill={PAL.ink} />
      <circle cx="5.6" cy="-2" r="2" fill={PAL.ink} />
      <circle cx="6.2" cy="-2.7" r=".7" fill={PAL.white} />
      <path d="M-6.4 -10.4Q2.4 -11.8 1.4 -5L-1.4 7.4Q-3 10.8 -6.4 8.6Q-11 4 -10.2 -4.4Q-9.6 -9.4 -6.4 -10.4Z" fill={DOG.ear} />
    </g>
  );
}

/**
 * The dog standing, side view, facing right, its head down in the bowl in front of it and its tail
 * high. (x, y) is the ground under the middle of its body; at s = 1 about 100 wide.
 */
function EatingDog({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* The tail, high */}
      <path d={limb([-29, -46], [-36, -59], 6.4, 5)} fill={DOG.coat} />
      <path d={limb([-36, -59], [-35, -72], 5, 3)} fill={DOG.coat} />
      {/* The far legs, a step darker */}
      <path d={limb([-16, -38], [-12, -22], 13, 8)} fill={DOG.shade} />
      <path d={limb([-12, -22], [-20, -12], 7.6, 6.4)} fill={DOG.shade} />
      <path d={limb([-20, -12], [-17, -3], 6.4, 6)} fill={DOG.shade} />
      {paw(-17, DOG.shade)}
      <path d={limb([10, -34], [12, -3], 8.6, 6.6)} fill={DOG.shade} />
      {paw(12, DOG.shade)}
      {/* The body */}
      <Shade color={DOG.shade} opacity={0.8} at={[0, -20, 44, 9]}>
        <path d="M-26 -52H12Q25 -52 27.6 -41Q28.6 -29 19 -25.6Q6 -26 -6 -30L-22 -30Q-32.6 -30.4 -32.6 -41Q-32.6 -52 -26 -52Z" fill={DOG.coat} />
      </Shade>
      {/* The near legs */}
      <path d={limb([-23, -41], [-18, -21], 17, 9)} fill={DOG.coat} />
      <path d={limb([-18, -21], [-27, -12], 8.4, 6.6)} fill={DOG.coat} />
      <path d={limb([-27, -12], [-24, -3], 6.6, 6.2)} fill={DOG.coat} />
      {paw(-24, DOG.light)}
      <path d={limb([18, -36], [20, -3], 10, 7.2)} fill={DOG.coat} />
      {paw(20, DOG.light)}
      {/* The neck down to the bowl, the light chest, the head tipped down */}
      <path d={limb([16, -44], [34, -26], 16, 13)} fill={DOG.coat} />
      <path d="M22 -46Q30 -40 28 -33Q26 -28 22 -28Q25 -36 22 -46Z" fill={DOG.light} />
      <g transform="translate(37 -24) rotate(48)">
        <DogHead />
      </g>
      {/* The collar and its tag */}
      <path d="M20 -48.6L30 -35.6" stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="26.4" cy="-37" r="2.4" fill={PAL.brass} />
      <Shine d="M-27 -45Q-26 -48.6 -20 -48.8" color={PAL.cardLight} width={2.4} opacity={0.9} />
    </g>
  );
}

/** Kibble on the heap, behind the head: [x, y, r, colour]. */
const KIBBLE: [number, number, number, string][] = [
  [90, 87.4, 3.2, PAL.card], [97, 86.4, 3.4, PAL.cardShade], [103, 88.4, 2.8, PAL.card], [84, 89, 2.8, PAL.cardShade],
];

export default {
  // "de eetlust": the appetite — the brown dog of the lesson stands at its red food bowl, full of
  // kibble, and eats with its head right down in it; its tail is high and wags (motion lines). A
  // memory picture ('hook'), a pair with "lusteloos" (the same dog lying flat).
  'w.eetlust': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The bowl's inside and the heap of kibble, behind the head */}
      <ellipse cx="89" cy="91" rx="18" ry="4.4" fill={PAL.redShade} />
      <path d="M73 91Q76 82 91 81Q104 82 106 91Z" fill={PAL.cardDark} />
      {KIBBLE.map(([x, y, r, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={c} />)}
      <EatingDog x={46} y={104} s={0.84} />
      {/* The front of the flared bowl, over the dog's snout */}
      <path d="M66 102L71 91Q89 98 107 91L111 101Q111 104 108 104H69Q65 104 66 102Z" fill={PAL.red} />
      <path d="M103 92.4L107 91L111 101Q111 104 108 104H104Z" fill={PAL.redShade} />
      <Shine d="M72 95Q76 97 82 98" color={PAL.redLight} width={2.2} opacity={0.9} />
      {/* The tail wags */}
      <Motion x={16} y={42} dir={-90} spread={64} n={3} len={7} gap={6} color={PAL.steel} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
