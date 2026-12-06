import type { JSX } from 'react';
import { Box, Ground, PAL, Shine } from '../kit';

export default {
  // "de verzegeling": the seal (a sticker or tape that shows the box was never opened) — a closed box
  // with a red seal strip stuck over the seam of its lid and down its front: a silver stripe across it
  // and small cuts along its edges, so it tears when the box is opened.
  'w.verzegeling': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={48} ry={4} />
      <Box x={12} y={46} w={70} h={58} depth={26} tape={false} />
      {/* The seam where the lid flaps meet */}
      <path d="M47 46L73 30" stroke={PAL.cardShade} strokeWidth="1.6" />
      {/* The seal: over the lid and down the front */}
      <path d="M38 46L64 30H82L56 46Z" fill={PAL.red} />
      <rect x="38" y="46" width="18" height="40" fill={PAL.red} />
      <rect x="54" y="46" width="2" height="40" fill={PAL.redShade} />
      <rect x="38" y="60" width="18" height="12" fill={PAL.silver} />
      <path d="M41 63L46 69M47 63L52 69" stroke={PAL.silverShade} strokeWidth="1.6" />
      {/* The tear cuts along its edges */}
      <path d="M38 52H42M38 80H42M52 52H56M52 80H56" stroke={PAL.redLight} strokeWidth="1.8" />
      <Shine d="M42 74V82" width={2} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
