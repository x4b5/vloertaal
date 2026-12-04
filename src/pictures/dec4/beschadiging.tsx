import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de beschadiging": the damage — a closed cardboard box with its top front corner crushed in
  // (creases round the dent) and a torn hole in its front, a flap of cardboard hanging out of it.
  'w.beschadiging': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={46} ry={4.4} />
      {/* The side, the top, the front, each without the corner that was crushed */}
      <path d="M88 45L104 35V86L80 101V66Z" fill={PAL.cardShade} />
      <path d="M16 50L40 35H104L88 45L64 50Z" fill={PAL.cardLight} />
      <path d="M16 50H64L80 66V101H16Z" fill={PAL.card} />
      {/* The packing tape over the top and down the front */}
      <path d="M44 50L68 35H76L52 50Z" fill={PAL.tape} />
      <path d="M44 50H52V66H44Z" fill={PAL.tape} />
      {/* The crushed corner: pushed in to a point, three facets round it */}
      <path d="M64 50L88 45L75 56Z" fill={PAL.cardShade} />
      <path d="M64 50L75 56L80 66Z" fill={PAL.cardDark} />
      <path d="M88 45L80 66L75 56Z" fill={PAL.brown} opacity=".75" />
      {/* The torn hole in the front: the dark inside, its ragged edge, the flap hanging out */}
      <path d="M26 72L31 68L35 72L40 67L45 71L49 69L50 76L47 82L49 88L43 91L38 87L33 92L28 87L24 82Z" fill={PAL.brown} />
      <path d="M33 92L38 87L43 91L41 102L34 99Z" fill={PAL.cardLight} />
      <path d="M34 99L41 102L40.4 98.6Z" fill={PAL.tape} />
      <path d="M18 52.4H62" stroke={PAL.cardLight} strokeWidth="1.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
