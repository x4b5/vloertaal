import { useId, type JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';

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

/** In the close-up: the fur of the back, its top edge in soft tufts that sweep back (to the right). */
const FUR = 'M40 52C41 44 44 38 51 35C48 41 48 41 48 47C49 39 52 33 59 30C56 36 56 38 56 44C57 36 60 30 67 27C64 33 64 36 64 42C65 34 68 28 75 25C72 31 72 35 72 41C73 33 76 27 83 24C80 30 80 35 80 41C81 33 84 27 91 24C88 30 88 36 88 42C89 34 92 28 99 25C96 31 96 38 96 44C97 36 100 30 107 27C104 33 104 41 104 47C105 39 108 33 115 30C112 36 112 44 112 50L116 56V92H40Z';
/** Strands of hair in the fur, dark and light, each curving up and back like the tufts. */
const STRANDS_DARK = 'M40 54C41 48 44 43 50 40M60 54C61 48 64 43 70 40M80 54C81 48 84 43 90 40M100 54C101 48 104 43 110 40M55 66C56 60 59 55 65 52M75 66C76 60 79 55 85 52M95 66C96 60 99 55 105 52M115 66C116 60 119 55 125 52M40 78C41 72 44 67 50 64M60 78C61 72 64 67 70 64M80 78C81 72 84 67 90 64M100 78C101 72 104 67 110 64M55 90C56 84 59 79 65 76M75 90C76 84 79 79 85 76M95 90C96 84 99 79 105 76M115 90C116 84 119 79 125 76';
const STRANDS_LIGHT = 'M50 54C51 48 54 43 60 40M70 54C71 48 74 43 80 40M90 54C91 48 94 43 100 40M110 54C111 48 114 43 120 40M45 66C46 60 49 55 55 52M65 66C66 60 69 55 75 52M85 66C86 60 89 55 95 52M105 66C106 60 109 55 115 52M50 78C51 72 54 67 60 64M70 78C71 72 74 67 80 64M90 78C91 72 94 67 100 64M110 78C111 72 114 67 120 64M45 90C46 84 49 79 55 76M65 90C66 84 69 79 75 76M85 90C86 84 89 79 95 76M105 90C106 84 109 79 115 76';

export default {
  // "de vacht": the coat, the fur — the brown dog small at the bottom left, a ring on its back; that
  // spot big in a circle at the top right: the fur close up, soft tufts along the top of the back and
  // strands of hair, light and dark, all sweeping the same way.
  'w.vacht': () => {
    const id = `vacht-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ground cx={34} cy={106} rx={24} ry={3} />
        <Dog x={36} y={106} s={0.44} flip />
        {/* The spot on the back, and the lines out to the close-up */}
        <path d="M38 79.4L50 64M45 85.6L66 73.6" stroke={PAL.line} strokeWidth="1.4" />
        <circle cx="41" cy="84" r="5" fill="none" stroke={PAL.steelDark} strokeWidth="1.8" />
        {/* The close-up: the light behind, the fur with its tufts and strands, a rim */}
        <defs>
          <clipPath id={id}><circle cx="76" cy="44" r="30" /></clipPath>
        </defs>
        <circle cx="76" cy="44" r="30" fill={PAL.paper} />
        <g clipPath={`url(#${id})`}>
          <path d={FUR} fill={PAL.wood} />
          <path d={STRANDS_DARK} fill="none" stroke={PAL.woodShade} strokeWidth="1.8" />
          <path d={STRANDS_LIGHT} fill="none" stroke={PAL.cardLight} strokeWidth="1.6" />
        </g>
        <circle cx="76" cy="44" r="30" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
