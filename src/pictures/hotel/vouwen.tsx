import type { JSX } from 'react';
import { CurveArrow, PAL, Shade } from '../kit';

/** A folded towel on the stack, seen from the front: white, its rounded fold on the left, a blue stripe. */
const folded = (x: number, y: number) => (
  <g>
    <path d={`M${x + 3} ${y}H${x + 30}Q${x + 32} ${y} ${x + 32} ${y + 2}V${y + 8}Q${x + 32} ${y + 10} ${x + 30} ${y + 10}H${x + 3}Q${x} ${y + 10} ${x} ${y + 5}Q${x} ${y} ${x + 3} ${y}Z`} fill={PAL.paper} />
    <path d={`M${x + 22} ${y}H${x + 30}Q${x + 32} ${y} ${x + 32} ${y + 2}V${y + 8}Q${x + 32} ${y + 10} ${x + 30} ${y + 10}H${x + 22}Z`} fill={PAL.paperShade} />
    <path d={`M${x + 25} ${y + 1.4}V${y + 8.6}`} stroke={PAL.sky} strokeWidth="2.4" />
    <path d={`M${x + 3} ${y + 5}H${x + 20}`} stroke={PAL.mist} strokeWidth="1.3" />
  </g>
);

export default {
  // "vouwen": to fold — a white towel with blue stripes lies on a table. Its left half lies flat; the
  // right half is lifted at the middle and comes over onto it (we see its grey underside), and a big
  // curved arrow shows the fold. On the right, the result: a neat stack of folded towels.
  'w.vouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The table top, seen a little from above, and its front edge */}
      <path d="M4 104L12 74H108L116 104Z" fill={PAL.wood} />
      <path d="M100 74H108L116 104H106Z" fill={PAL.woodShade} opacity=".5" />
      <path d="M4 104H116V109H4Z" fill={PAL.woodShade} />
      {/* The flat left half of the towel, its stripes near the end, a depth edge */}
      <path d="M8 99L15 78H48L46 99Z" fill={PAL.paperShade} transform="translate(0 2.4)" />
      <path d="M8 99L15 78H48L46 99Z" fill={PAL.paper} />
      <path d="M17 99L23 78M23 99L28.6 78" stroke={PAL.sky} strokeWidth="2.6" />
      {/* Where the right half lay: a dashed outline on the table */}
      <path d="M46 99H76L75 78H48" fill="none" stroke={PAL.cardLight} strokeWidth="2" strokeDasharray="3 4" />
      {/* The right half, lifted from the fold and coming over to the left: its underside */}
      <Shade color={PAL.mist} opacity={1} at={[56, 70, 12, 40]}>
        <path d="M46 99L48 78Q48 50 30 40L22 58Q42 64 46 99Z" fill={PAL.paperShade} />
      </Shade>
      <path d="M31 42.4L24.6 56.6M35.6 45L29.6 59" stroke={PAL.sky} strokeWidth="2.4" opacity=".75" />
      {/* The fold */}
      <CurveArrow from={[66, 70]} to={[16, 36]} bend={-24} color={PAL.sky} width={5.4} head={10} />
      {/* The result: three folded towels on a stack */}
      {folded(79, 84)}
      {folded(79, 73)}
      {folded(79, 62)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
