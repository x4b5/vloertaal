import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de peen": the carrot — one big orange carrot lying diagonally, thick end at the top left with a
  // bunch of green leaves, tapering to a point at the bottom right, with ridges across it.
  'w.kl.peen': () => (
    <g>
      <ellipse cx="74" cy="100" rx="30" ry="4" fill="#000" opacity=".14" />
      <g transform="translate(4 4) rotate(38 60 60)">
        {/* The leaves: a bunch of feathery stalks fanning out from the top */}
        <path d="M30 58Q20 38 8 34Q8 46 30 60Z" fill={PAL.green} />
        <path d="M30 62Q22 80 12 84Q12 72 30 60Z" fill={PAL.green} />
        <path d="M30 59Q12 46 -4 48Q4 58 30 61Z" fill={PAL.leaf} />
        <path d="M30 61Q14 74 2 72Q6 62 30 59Z" fill={PAL.leaf} />
        <path d="M30 59L10 38M30 60L-2 50M30 60L4 70M30 61L14 81" stroke={PAL.leafShade} strokeWidth="2" strokeLinecap="round" />
        {/* The root, thick at the top, a point at the end */}
        <Shade color={PAL.orangeShade} opacity={1} at={[64, 76, 50, 10]}>
          <path d="M34 46Q26 46 26 60Q26 74 34 74L102 62.5Q106 60 102 57.5Z" fill={PAL.orange} />
        </Shade>
        {/* Ridges across it */}
        <path d="M44 49Q46 54 44 58M56 66Q58 70 56 72M66 52Q68 56 66 59M80 63Q82 66 80 67M88 56Q89 58 88 60" fill="none" stroke={PAL.orangeShade} strokeWidth="2" strokeLinecap="round" />
        <Shine d="M32 52Q40 49 50 49" color={PAL.orangeLight} width={3.4} opacity={0.9} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
