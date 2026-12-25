import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { bedrijfskleding } from '../echt/textiel';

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
      <g transform="translate(2 1)">{bedrijfskleding()}</g>
      {/* The boots */}
      <RubberBoot x={70} y={102} s={0.96} far />
      <RubberBoot x={78} y={103} s={1} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
