import { fabriek } from '../echt/plekken';
import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "het uitzendbeding": the agency clause (your work can stop when the hirer no longer needs you) —
  // round 8, 5 December 2026: Bram walks out of the hirer's factory with his things in a box, while
  // above him his contract is struck through with a big red line: when the hirer stops, your work stops.
  // Before, a contract with a small factory and a cross in it: abstract.
  'w.uitzendbeding': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={105} rx={52} ry={4} />
      <g transform="translate(58 42) scale(.57)">{fabriek()}</g>
      {/* The contract, struck through */}
      <g transform="rotate(-6 30 30)">
        <rect x="10" y="10" width="40" height="48" rx="2" fill={PAL.paperShade} transform="translate(2 2)" />
        <rect x="10" y="10" width="40" height="48" rx="2" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" />
        <path d="M16 18H36M16 26H44M16 32H40M16 38H44M16 44H34" stroke={PAL.line} strokeWidth="2.4" />
        <path d="M18 52Q24 46 30 52T40 50" fill="none" stroke={PAL.navy} strokeWidth="2" />
      </g>
      <path d="M4 62L58 6" stroke={PAL.red} strokeWidth="6" />
      {/* Bram walking out, to the left, his box in his arms */}
      <Figure who="bram" x={62} y={104} s={0.78} step={0.6} left expr="disappointed" near={[[6, -58], [18, -50]]} far={[[12, -58], [20, -49]]}>
        <Box x={6} y={-64} w={20} h={15} depth={7} tape={false} open />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
