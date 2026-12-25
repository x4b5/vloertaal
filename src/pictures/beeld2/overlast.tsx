import { geluidmuur } from '../echt/figspul4';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de overlast": the nuisance (noise or trouble for others) — on one side of the wall between two
  // homes the loudspeaker of "het lawaai" blasts red sound waves; they go through the wall, and on the
  // other side Henk, the neighbour, holds his hands over his ears. Not "het lawaai" (the speaker
  // alone): the noise lands on someone else. A memory picture ('hook').
  'w.overlast': () => (
    <g strokeLinecap="round">
      {/* The wall between the two homes: bricks */}
      {geluidmuur()}
      {/* The sound waves, on both sides of the wall */}
      <g fill="none" stroke={PAL.red} strokeWidth="5.4">
        <path d="M34 52Q40 62 34 72" />
        <path d="M64 42Q72 62 64 82" />
        <path d="M71 34Q82 62 71 90" opacity=".55" />
      </g>
      {/* Henk on the other side, his hands over his ears */}
      <Bust who="henk" x={90} y={126} scale={0.6} emotion="pain" bold reach={[
        { side: 'l', pose: 'side', x: 75.5, y: 90, rotate: 10, scale: 0.4, elbow: [70, 108] },
        { side: 'r', pose: 'side', x: 104.5, y: 90, rotate: -10, scale: 0.4, mirror: true, elbow: [111, 108] },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
