import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { Bust } from '../bust';

/** The loudspeaker of "het lawaai" (group25), standing still and smaller, facing right; its box
 *  from (x, y), about 44 wide and 80 high at s = 1. */
function Speaker({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-12 -20)`}>
      <Shade color={PAL.slateDark} opacity={1} at={[60, 60, 6, 40]}>
        <path d="M12 46Q12 42 16 42H32L56 20V100L32 78H16Q12 78 12 74Z" fill={PAL.slate} />
      </Shade>
      <rect x="16" y="48" width="12" height="24" rx="3" fill={PAL.slateDark} />
    </g>
  );
}

export default {
  // "de overlast": the nuisance (noise or trouble for others) — on one side of the wall between two
  // homes the loudspeaker of "het lawaai" blasts red sound waves; they go through the wall, and on the
  // other side Henk, the neighbour, holds his hands over his ears. Not "het lawaai" (the speaker
  // alone): the noise lands on someone else. A memory picture ('hook').
  'w.overlast': () => (
    <g strokeLinecap="round">
      {/* The wall between the two homes: bricks */}
      <rect x="42" y="12" width="14" height="96" rx="1.5" fill={PAL.clay} />
      <rect x="51" y="12" width="5" height="96" fill={PAL.clayShade} />
      <path d="M42 24H56M42 36H56M42 48H56M42 60H56M42 72H56M42 84H56M42 96H56M49 12V24M49 36V48M49 60V72M49 84V96" stroke={PAL.clayLight} strokeWidth="1.4" className="pic-fine" />
      {/* The speaker on the left */}
      <Speaker x={8} y={42} s={0.62} />
      {/* The sound waves, on both sides of the wall */}
      <g fill="none" stroke={PAL.red} strokeWidth="5.4">
        <path d="M35 52Q41 62 35 72" />
        <path d="M62 42Q70 62 62 82" />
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
