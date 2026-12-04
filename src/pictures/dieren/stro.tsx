import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "het stro": the straw — a pale-yellow rectangular straw bale seen from the front and a little
  // from above and the right: two blue twines round it, the stalks lying lengthwise on the long
  // side and cut off short on the end, a few loose stalks at the edges.
  'w.stro': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* Top, front, end */}
      <path d="M12 52L30 36H108L90 52Z" fill={PAL.yellowShine} />
      <path d="M12 52H90V102H12Z" fill={PAL.yellowLight} />
      <path d="M90 52L108 36V86L90 102Z" fill={PAL.yellowShade} />
      {/* The stalks: lengthwise on the front and top, cut ends on the end */}
      <path d="M18 62H40M50 62H84M16 72H30M40 72H74M22 82H50M60 82H86M16 92H38M48 92H70" stroke={PAL.yellowShade} strokeWidth="1.6" />
      <path d="M30 44H56M66 44H94" stroke={PAL.yellowLight} strokeWidth="1.6" />
      <path d="M95 56l2 -2M101 52l2 -2M95 66l2 -2M101 62l2 -2M95 76l2 -2M101 72l2 -2M95 86l2 -2M101 82l2 -2" stroke={PAL.yellowDark} strokeWidth="1.8" />
      {/* The twines over the top and down the front */}
      <path d="M40 52L58 36M66 52L84 36" stroke={PAL.blue} strokeWidth="2.8" />
      <path d="M40 52V102M66 52V102" stroke={PAL.blue} strokeWidth="2.8" />
      {/* Loose stalks at the edges */}
      <path d="M12 60L6 58M12 84L6 88M30 36L26 30M48 36L50 30M108 50L113 48" stroke={PAL.yellowShade} strokeWidth="1.8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
