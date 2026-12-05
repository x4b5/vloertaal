import type { JSX } from 'react';
import { Hand, Motion, PAL, SKIN } from '../kit';
import { Figure } from '../bust';

export default {
  // "uit de hand lopen" (literally: to walk out of the hand): to get out of control — a big open
  // hand, palm up, seen from the side, and a small worker walking off the end of its fingers, one
  // foot already in the air.
  'w.uitdehand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The kit's flat hand seen from the side, palm up (5 December 2026, pose "side"), in its sleeve from the left */}
      <Hand pose="side" x={28} y={97} rotate={90} scale={1.48} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} mirror />
      {/* The worker walking off the fingertips */}
      <Figure who="jada" x={92} y={85.6} s={0.56} step={1} expr="neutral" />
      <Motion x={79} y={50} dir={180} spread={36} n={3} len={9} gap={4} color={PAL.line} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
