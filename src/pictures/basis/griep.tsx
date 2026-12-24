import type { JSX } from 'react';
import { Hand, Motion, PAL, SKIN, Shade } from '../kit';
import { Bust } from '../bust';

export default {
  // "de griep": the flu — Bram, tired and pale, sits wrapped in a thick purple blanket and shivers (blue
  // shiver lines on both sides); he holds a mug of hot tea in front of him.
  'w.griep': () => (
    <g strokeLinejoin="round">
      <Bust who="bram" x={56} y={128} scale={0.78} emotion="sick" bold bare />
      {/* The blanket round his shoulders and over his arms, closed at the front (the sloping
          shoulders, 6 December 2026) */}
      <Shade color={PAL.purpleShade} opacity={1} at={[92, 108, 14, 34]}>
        <path d="M22 128L20.4 108Q21 88 36 81Q45 90 56 90Q67 90 76 81Q91 88 91.6 108L90 128Z" fill={PAL.purple} />
      </Shade>
      <path d="M36 81Q43 96 56 104M76 81Q69 96 56 104" fill="none" stroke={PAL.purpleShade} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M56 104V128" stroke={PAL.purpleShade} strokeWidth="2.4" />
      <path d="M26 100H40" stroke={PAL.purpleLight} strokeWidth="3" strokeLinecap="round" opacity=".8" />
      {/* Shivering */}
      <Motion x={20} y={56} dir={180} spread={60} n={3} len={7} gap={6} color={PAL.sky} width={3.2} />
      <Motion x={92} y={56} dir={0} spread={60} n={3} len={7} gap={6} color={PAL.sky} width={3.2} />
      {/* The mug of tea with its steam, in his hand: the forearm comes out of the blanket's front
          opening, the fingers lie round the mug (no mug in the air, 23 December 2026) */}
      <path d="M85 76Q80.5 70.5 85 65M94 76Q89.5 70.5 94 65" fill="none" stroke={PAL.mist} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M73 89Q65 89 65 96Q65 103 73 103" fill="none" stroke={PAL.redShade} strokeWidth="3.6" />
      <Shade color={PAL.redShade} opacity={1} at={[93, 97, 5, 16]}>
        <rect x="72" y="83" width="22" height="27" rx="4" fill={PAL.red} />
      </Shade>
      <ellipse cx="83" cy="84.4" rx="9.6" ry="2.5" fill={PAL.brown} />
      <Hand pose="hold" x={84} y={119} scale={0.6} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
