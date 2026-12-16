import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';

/**
 * The brown dog of the "Dierverzorging" pictures (dieren/hond.tsx, mank.tsx): a medium short-haired
 * dog with a lighter muzzle, chest and paws, a dark floppy ear, a red collar with a brass tag.
 */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };

/** A paw on the ground at x, toes forward (to the right). */
const paw = (x: number, fill: string) => <path d={`M${x - 4.4} 0Q${x - 4.4} -4.6 ${x} -4.6H${x + 2.6}Q${x + 7} -4.6 ${x + 7} 0Z`} fill={fill} />;

/** The dog's head from the side, facing right, the eye heavy: the upper lid half down (awake, but
 *  without energy; not the shut eye of sleep). */
function DogHead() {
  return (
    <g>
      <path d="M-10 -1Q-10 -11 0 -11Q9 -11 11 -3L20 0.4Q24.6 2 24 6.6Q23.4 11 17 11H5Q-8.4 10 -10 -1Z" fill={DOG.coat} />
      <path d="M8 4.4L19 3.4Q24.2 4.4 24 6.6Q23.4 11 17 11H6.6Q4.8 7.6 8 4.4Z" fill={DOG.light} />
      <ellipse cx="22.2" cy="2.4" rx="3.3" ry="2.6" fill={PAL.ink} />
      <circle cx="5.6" cy="-1.6" r="2.1" fill={PAL.ink} />
      <path d="M2.8 -2.2Q5.6 -5.6 8.4 -2.2Z" fill={DOG.coat} />
      <path d="M3 -2Q5.6 -3.4 8.2 -2" fill="none" stroke={DOG.ear} strokeWidth="1.5" />
      <path d="M-6.4 -10.4Q2.4 -11.8 1.4 -5L-1.4 7.4Q-3 10.8 -6.4 8.6Q-11 4 -10.2 -4.4Q-9.6 -9.4 -6.4 -10.4Z" fill={DOG.ear} />
    </g>
  );
}

/**
 * The dog lying flat on the floor, side view, facing right: the belly on the ground, the hind leg
 * folded, the front legs stretched out, the chin on the front paws, the tail flat behind it.
 * (x, y) is the ground under the middle of its body; at s = 1 about 106 wide and 40 tall.
 */
function LyingDog({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* The tail, flat on the floor */}
      <path d={limb([-28, -8], [-48, -3], 6.4, 3.6)} fill={DOG.coat} />
      {/* The far front leg, a step darker */}
      <path d={limb([12, -12], [38, -8], 8, 6.4)} fill={DOG.shade} />
      {/* The body, low on the floor */}
      <Shade color={DOG.shade} opacity={0.8} at={[0, 2, 40, 9]}>
        <path d="M-32 -6Q-36 -22 -24 -30Q-14 -35 0 -34H10Q22 -33 25 -20Q26 -6 18 -1H-26Q-31 -1 -32 -6Z" fill={DOG.coat} />
      </Shade>
      {/* The folded hind leg: the round thigh and the foot forward */}
      <path d="M-30 -14Q-30 -28 -17 -28Q-6 -28 -5 -16Q-5 -4 -16 -2H-26Q-31 -4 -30 -14Z" fill={DOG.coat} />
      <path d="M-14 -28Q-6 -26 -5 -16Q-5 -6 -12 -3" fill="none" stroke={DOG.shade} strokeWidth="1.6" />
      <path d={limb([-12, -4], [0, -3], 6.4, 6)} fill={DOG.coat} />
      {paw(1, DOG.light)}
      {/* The neck, low and forward */}
      <path d={limb([14, -24], [30, -12], 15, 12)} fill={DOG.coat} />
      {/* The near front leg, stretched out on the floor */}
      <path d={limb([16, -8], [44, -4], 9, 7)} fill={DOG.coat} />
      {paw(46, DOG.light)}
      {/* The head, its chin on the paws */}
      <g transform="translate(36 -15) rotate(4)">
        <DogHead />
      </g>
      {/* The collar and its tag */}
      <path d="M21 -27L23 -8" stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="23.6" cy="-12" r="2.4" fill={PAL.brass} />
      <Shine d="M-24 -26Q-18 -31 -8 -31" color={PAL.cardLight} width={2.4} opacity={0.9} />
    </g>
  );
}

export default {
  // "lusteloos": listless (tired, no energy) — the brown dog of the lesson lies flat on the floor,
  // its chin on its paws and its eyes heavy (open, not asleep), its tail flat; above it the nearly
  // empty battery of "moe": no energy. A memory picture ('hook'), a pair with "de eetlust" (the
  // same dog eating eagerly).
  'w.lusteloos': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={50} ry={4} />
      <LyingDog x={56} y={104} s={0.92} />
      {/* The battery, nearly empty */}
      <g transform="translate(66 14)">
        <rect x="7" y="0" width="10" height="6" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
        <rect x="0" y="4" width="24" height="44" rx="4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
        <rect x="4" y="8" width="16" height="36" rx="2" fill={PAL.paper} />
        <rect x="4" y="35" width="16" height="9" rx="2" fill={PAL.red} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
