import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';
import { Figure } from '../bust';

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
 * The dog sitting, side view, facing right (`flip`: left). (x, y) is the ground under its haunch;
 * at s = 1 about 64 wide and 82 tall. `up` turns the head up a little (looking at someone).
 */
function SitDog({ x, y, s = 1, flip = false, up = false }: { x: number; y: number; s?: number; flip?: boolean; up?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* The tail along the ground behind */}
      <path d={limb([-16, -5], [-32, -3], 6.4, 3.6)} fill={DOG.coat} />
      {/* The far foreleg */}
      <path d={limb([8, -40], [10, -3], 8.6, 6.6)} fill={DOG.shade} />
      {paw(10, DOG.shade)}
      {/* The body sitting up, the haunch, the hind foot flat on the ground */}
      <Shade color={DOG.shade} opacity={0.7} at={[22, -22, 10, 24]}>
        <path d="M-22 -8Q-24 -28 -10 -42Q0 -52 12 -52Q22 -50 22 -38L19 -22Q14 -4 0 -2H-16Q-22 -2 -22 -8Z" fill={DOG.coat} />
      </Shade>
      <path d="M-24 -14A13 13 0 0 1 2 -14V-4Q2 -1 -1 -1H-21Q-24 -1 -24 -4Z" fill={DOG.coat} />
      <path d="M-4 -14Q-2 -6 -8 -2" fill="none" stroke={DOG.shade} strokeWidth="1.6" />
      <path d="M-12 0Q-12 -4.6 -7.6 -4.6H0Q4.4 -4.6 4.4 0Z" fill={DOG.light} />
      {/* The near foreleg, straight */}
      <path d={limb([16, -40], [17, -3], 9.4, 7)} fill={DOG.coat} />
      {paw(17, DOG.light)}
      {/* The neck, the light chest, the head */}
      <path d={limb([10, -46], [20, -64], 17, 13)} fill={DOG.coat} />
      <path d="M17 -54Q24 -48 22 -40Q20 -34 16 -32Q20 -42 17 -54Z" fill={DOG.light} />
      <g transform={up ? 'translate(25 -70) rotate(-16)' : 'translate(24 -69)'}>
        <DogHead />
      </g>
      <path d="M7.6 -60L21.6 -51" stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="16.6" cy="-49.6" r="2.4" fill={PAL.brass} />
      <Shine d="M-18 -22Q-16 -34 -8 -42" color={PAL.cardLight} width={2.4} opacity={0.9} />
    </g>
  );
}

export default {
  // "de eigenaar": the owner (of the pet: the lesson "The owner and the pet") — a man in his own
  // clothes (a dark coat, no work clothes: not one of the workers) stands holding his dog on a short
  // lead; the brown dog sits beside him and looks up at him. Round 7 (5 December 2026): the man a
  // little bigger, and his whole silhouette has a rim in PAL.steel (the same figure drawn once more
  // under itself with a stroke), so the dark coat reads on the dark card.
  'w.eigenaar': () => {
    const owner = <Figure who="stranger" x={40} y={105} s={0.98} step={0.1} near={[[13.6, -58], [19, -47]]} />;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ground cx={60} cy={105} rx={50} ry={4} />
        <g stroke={PAL.steel} strokeWidth="3.2">{owner}</g>
        {owner}
        <SitDog x={84} y={105} s={0.6} up />
        {/* The lead, slack, from his hand to the collar */}
        <path d="M59.5 63Q72 84 92.6 69.6" fill="none" stroke={PAL.red} strokeWidth="2.6" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
