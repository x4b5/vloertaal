import type { JSX } from 'react';
import { Box, Ground, PAL, Shade } from '../kit';
import { Figure } from '../bust';

export default {
  // "het uitzendbeding": the agency clause (your work can stop when the hirer no longer needs you) —
  // round 8, 5 December 2026: Bram walks out of the hirer's factory with his things in a box, while
  // above him his contract is struck through with a big red line: when the hirer stops, your work stops.
  // Before, a contract with a small factory and a cross in it: abstract.
  'w.uitzendbeding': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={105} rx={52} ry={4} />
      {/* The factory on the right, its door open */}
      <rect x="100" y="34" width="8" height="20" rx="1.6" fill={PAL.slate} />
      <Shade color={PAL.blueShade} opacity={1} at={[118, 80, 8, 50]}>
        <path d="M70 104V58L86 48V58L102 48V58L118 48V104Z" fill={PAL.blue} stroke={PAL.blue} strokeWidth="2" />
      </Shade>
      <rect x="88" y="76" width="18" height="28" rx="1.6" fill={PAL.slateDark} />
      {/* The contract, struck through */}
      <g transform="rotate(-6 30 30)">
        <rect x="10" y="10" width="40" height="48" rx="2" fill={PAL.paperShade} transform="translate(2 2)" />
        <rect x="10" y="10" width="40" height="48" rx="2" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" />
        <path d="M16 18H36M16 26H44M16 32H40M16 38H44M16 44H34" stroke={PAL.line} strokeWidth="2.4" />
        <path d="M18 52Q24 46 30 52T40 50" fill="none" stroke={PAL.navy} strokeWidth="2" />
      </g>
      <path d="M4 62L58 6" stroke={PAL.red} strokeWidth="6" />
      {/* Bram walking out, to the left, his box in his arms */}
      <Figure who="bram" x={62} y={104} s={0.78} step={0.6} left expr="disappointed" near={[[14, -58], [20, -54]]} far={[[-4, -58], [8, -56]]}>
        <Box x={4} y={-70} w={22} h={17} depth={7} tape={false} open />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
