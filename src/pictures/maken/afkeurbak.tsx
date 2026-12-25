import { afkeur } from '../echt/gieten';
import { kratRoodAchter, kratRoodVoor } from '../echt/kratten';
import type { JSX } from 'react';
import { PAL } from '../kit';


export default {
  // "de afkeurbak": the reject bin — a big red bin seen from the front and above, a white tag with a
  // red cross on its front, a grip hole in its side; a blue product box, broken in two jagged halves
  // (its white label torn with it), drops into its dark opening.
  'w.afkeurbak': () => (
    <g>
      {kratRoodAchter()}
      {afkeur()}
      {kratRoodVoor()}
      <path d="M37 72L62 76.2V95L37 90.4Z" fill={PAL.white} stroke={PAL.line} strokeWidth=".7" />
      <path d="M43.6 77.6L55.4 89.4M55.4 79.4L43.6 87.4" stroke={PAL.red} strokeWidth="4.4" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
