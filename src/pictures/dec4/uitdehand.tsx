import type { JSX } from 'react';
import { Motion, PAL, SKIN, fingerPath, limb } from '../kit';
import { Figure } from '../bust';

const [SK, SKS] = SKIN.bram;

export default {
  // "uit de hand lopen" (literally: to walk out of the hand): to get out of control — a big open
  // hand, palm up, seen from the side, and a small worker walking off the end of its fingers, one
  // foot already in the air.
  'w.uitdehand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(-14 1.5) scale(1.1)">
      {/* The forearm in its sleeve, from the left, and the cuff */}
      <path d={limb([-6, 96], [30, 85], 21, 18)} fill={PAL.blue} />
      <path d={limb([23, 87], [31, 84.6], 19.6, 18.4)} fill={PAL.blueShade} />
      {/* The hand, palm up: the palm, the fingers stretched out to the right */}
      <path d="M30 75Q46 72.6 62 74.6L96 76.6Q100.6 77 100.6 80.2Q100.6 83.4 96.6 83.6L64 86.4Q50 93 32 93Z" fill={SK} />
      <path d="M32 87Q50 88 64 82.6L98 81.6Q100.6 82 100 82.8Q99 83.5 96.6 83.6L64 86.4Q50 93 32 93Z" fill={SKS} />
      <path d="M66 79.8H95" stroke={SKS} strokeWidth="1.3" />
      <path d="M62 75Q60.6 79 62.6 83" fill="none" stroke={SKS} strokeWidth="1.3" />
      {/* The thumb, up at the side of the palm */}
      <path d={fingerPath(0, 0, -17, 8.6, 6.8)} fill={SK} transform="translate(44 78) rotate(34)" />
      <path d="M47 71Q50 74.6 49.6 77" fill="none" stroke={SKS} strokeWidth="1.3" />
      </g>
      {/* The worker walking off the fingertips */}
      <Figure who="jada" x={92} y={85.6} s={0.56} step={1} expr="neutral" />
      <Motion x={79} y={50} dir={180} spread={36} n={3} len={9} gap={4} color={PAL.line} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
