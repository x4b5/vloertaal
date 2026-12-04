import type { JSX } from 'react';
import { PAL, Shade, Shine, limb } from '../kit';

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

/**
 * The grey tabby cat of the "Dierverzorging" pictures (the same shape as in ./kat.tsx): sitting,
 * seen from the front, upright pointed ears, dark tabby stripes, a light chest, whiskers, the tail
 * along the ground and curled up. (x, y) is the ground under the middle; at s = 1 about 64 wide with
 * the tail and 72 tall.
 */
const CAT = { fur: PAL.steel, shade: PAL.steelDark, light: PAL.paper, stripe: PAL.slate };

function Cat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* The tail, along the ground to the right and curled up at its tip, with rings */}
      <path d="M10 -6Q26 -2 30 -10Q32.6 -16 28.6 -22" fill="none" stroke={CAT.fur} strokeWidth="6.4" />
      <path d="M21.2 -6.8L22.2 -3.4M29.6 -14.6L32.8 -13.8" stroke={CAT.stripe} strokeWidth="2" />
      {/* The body: a pear, shaded on the right, its tabby stripes */}
      <Shade color={CAT.shade} opacity={0.75} at={[22, -14, 10, 30]}>
        <path d="M-17 0Q-22 -20 -12 -33Q-7 -39 0 -39Q7 -39 12 -33Q22 -20 17 0Z" fill={CAT.fur} />
      </Shade>
      <path d="M-18.6 -12Q-14 -14 -12.6 -19M-17.6 -21Q-13.6 -23 -12 -27.4M17.8 -12Q13.4 -14 12.4 -19M17 -21Q13 -23 11.6 -27.4" fill="none" stroke={CAT.stripe} strokeWidth="2" />
      {/* The light chest and the front legs */}
      <path d="M-7 -35Q0 -31 7 -35L5 -14Q0 -10 -5 -14Z" fill={CAT.light} />
      <path d={limb([-5.4, -18], [-5.6, -3], 6.6, 6)} fill={CAT.fur} />
      <path d={limb([5.4, -18], [5.6, -3], 6.6, 6)} fill={CAT.fur} />
      <path d="M-10 0Q-10 -4.4 -5.6 -4.4Q-1.2 -4.4 -1.2 0ZM1.2 0Q1.2 -4.4 5.6 -4.4Q10 -4.4 10 0Z" fill={CAT.light} />
      {/* The ears: upright, pointed, pink inside */}
      <path d="M-15.6 -52L-14.4 -71L-3.6 -61.6Z" fill={CAT.fur} />
      <path d="M15.6 -52L14.4 -71L3.6 -61.6Z" fill={CAT.shade} />
      <path d="M-13 -56L-12.6 -66L-7 -61Z" fill={PAL.redLight} />
      <path d="M13 -56L12.6 -66L7 -61Z" fill={PAL.redLight} />
      {/* The head: broad cheeks, the stripes on the forehead */}
      <Shade color={CAT.shade} opacity={0.6} at={[20, -50, 7, 14]}>
        <path d="M-17 -49Q-17 -63 0 -63Q17 -63 17 -49Q17 -38 0 -36.6Q-17 -38 -17 -49Z" fill={CAT.fur} />
      </Shade>
      <path d="M-4.4 -62L-3.6 -56.4M0 -63V-56M4.4 -62L3.6 -56.4" stroke={CAT.stripe} strokeWidth="1.8" />
      <path d="M-7 -44.6Q0 -38 7 -44.6Q6 -38.6 0 -38.2Q-6 -38.6 -7 -44.6Z" fill={CAT.light} />
      {/* The eyes (yellow-green, slit pupils), the pink nose, the mouth, the whiskers */}
      <ellipse cx="-6.4" cy="-50" rx="3.2" ry="2.6" fill={PAL.lime} />
      <ellipse cx="6.4" cy="-50" rx="3.2" ry="2.6" fill={PAL.lime} />
      <path d="M-6.4 -52V-48M6.4 -52V-48" stroke={PAL.ink} strokeWidth="1.6" />
      <path d="M-2.2 -45.4H2.2L0 -43Z" fill={PAL.blush} />
      <path d="M0 -43V-41.4M-2.6 -40.4Q-1 -40 0 -41.4Q1 -40 2.6 -40.4" fill="none" stroke={PAL.ink} strokeWidth="1.2" />
      <path d="M-9 -43.6L-24 -46M-9 -41.4L-23.6 -40M9 -43.6L24 -46M9 -41.4L23.6 -40" stroke={PAL.steelDark} strokeWidth="1.2" />
      <Shine d="M-12 -57Q-9 -61 -4 -62" color={PAL.paper} width={2} opacity={0.7} />
    </g>
  );
}

export default {
  // "het huisdier": the pet — the brown dog and the grey cat sit side by side on a soft pet cushion,
  // a red heart above them.
  'w.huisdier': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The cushion: the raised rim and the soft bed */}
      <ellipse cx="60" cy="98" rx="52" ry="11" fill={PAL.purpleShade} />
      <ellipse cx="60" cy="95" rx="50" ry="9.6" fill={PAL.purple} />
      <ellipse cx="60" cy="96" rx="40" ry="6" fill={PAL.purpleLight} />
      <SitDog x={40} y={98} s={0.58} />
      <Cat x={86} y={98} s={0.66} />
      {/* The heart */}
      <path d="M60 30C55 25 47 22 47 15.6C47 11.6 50 9 53.4 9C56.4 9 58.6 10.8 60 13C61.4 10.8 63.6 9 66.6 9C70 9 73 11.6 73 15.6C73 22 65 25 60 30Z" fill={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
