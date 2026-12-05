import type { JSX } from 'react';
import { Ground, PAL, Shine, limb } from '../kit';

/**
 * A green rubber boot, side view, toe to the right: the tall shaft with its top band, the foot, the
 * thick dark sole with a heel. (x, y) is the back of the heel on the ground; `s` scales it (36 tall
 * at 1); `far` is the second boot of a pair, a step darker.
 */
function RubberBoot({ x, y, s = 1, far = false }: { x: number; y: number; s?: number; far?: boolean }) {
  const [base, shade] = far ? [PAL.greenShade, '#2a5e38'] : [PAL.green, PAL.greenShade];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -36H15L16 -14Q16 -10 20 -9L28 -7Q32 -6 32 -2V-1H0Z" fill={base} />
      <path d="M11 -36H15L16 -14Q16 -10 20 -9L28 -7Q32 -6 32 -2V-1H11Z" fill={shade} opacity=".55" />
      <path d="M-0.6 -37.6H15.6V-32.6H-0.6Z" fill={shade} />
      <path d="M-0.6 -2H32.6V1.4Q32.6 2 32 2H0Q-0.6 2 -0.6 1.4Z" fill={PAL.slateDark} />
      {!far && <Shine d="M3.6 -29V-12" width={2.4} opacity={0.5} />}
    </g>
  );
}

export default {
  // "de bedrijfskleding": the farm's work clothes — a navy overall (coverall) hanging on a hook by
  // its hanger: collar, zip, chest pocket, elastic at the waist, the arms and legs hanging down;
  // beside it on the floor a pair of green rubber boots.
  'w.bedrijfskleding': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={86} cy={104} rx={24} ry={3.4} />
      {/* The hook and the hanger */}
      <path d="M44 9V12Q44 16 40 16" fill="none" stroke={PAL.steelDark} strokeWidth="3" />
      <path d="M28 24L40 16L52 24" fill="none" stroke={PAL.wood} strokeWidth="3" />
      {/* The overall: the far arm, the legs, the body, the near arm, with a lighter rim for the dark card */}
      <g stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke">
        <path d={limb([60, 26], [66, 72], 11, 9)} fill={PAL.navyShade} />
        <path d="M27 60H43L42 100H28Z" fill={PAL.navy} />
        <path d="M45 60H61L60 100H46Z" fill={PAL.navyShade} />
        <path d="M30 20L39 18H49L58 20Q62 21 62 26L60 64H28L26 26Q26 21 30 20Z" fill={PAL.navy} />
        <path d={limb([28, 26], [22, 72], 11, 9)} fill={PAL.navy} />
      </g>
      <path d="M28 64H43L42 100H28Z" fill={PAL.navy} />
      {/* Collar, zip and its pull, chest pocket, the waist elastic, cuffs */}
      <path d="M37 18L44 25L51 18" fill={PAL.navyLight} />
      <path d="M44 25V62" stroke={PAL.navyShade} strokeWidth="1.6" />
      <rect x="42.6" y="27" width="2.8" height="4.4" rx=".8" fill={PAL.silver} />
      <path d="M31 32H39V38H31Z" fill="none" stroke={PAL.navyShade} strokeWidth="1.6" />
      <path d="M28 54H60" stroke={PAL.navyShade} strokeWidth="2" />
      <path d="M44 62V68" stroke={PAL.navyShade} strokeWidth="1.6" />
      <path d="M17.6 70.4L26.4 71.6M61.6 70.6L70.4 71.4M28 96H42M46 96H60" stroke={PAL.navyShade} strokeWidth="2.2" />
      <Shine d="M31 24Q29 32 30 42" width={2.4} opacity={0.35} />
      {/* The boots */}
      <RubberBoot x={70} y={102} s={0.96} far />
      <RubberBoot x={78} y={103} s={1} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
