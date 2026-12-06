import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "de druppelaar": the dripper (round 8, 5 December 2026) — a young tomato plant in a terracotta pot;
  // a black drip line comes in over the top from the right, a thin tube runs down from it to a dark
  // dripper peg stuck into the soil, and a big blue drop falls from the peg onto the soil. Before, the
  // line over a white block: no plant, no pot.
  // On the intro card the drop falls, then the wet spot on the soil shows.
  'w.druppelaar': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={105} rx={40} ry={4} />
      {/* The plant: a stem and leaves */}
      <path d="M44 74V16" stroke={PAL.leafShade} strokeWidth="4" />
      <g fill={PAL.leaf}>
        <path d="M44 60Q30 60 22 48Q36 44 44 56Z" />
        <path d="M44 46Q58 46 64 34Q50 30 44 42Z" />
        <path d="M44 32Q32 30 28 18Q40 16 44 28Z" />
        <path d="M44 22Q52 14 58 8Q60 18 46 24Z" />
      </g>
      <path d="M44 60Q34 58 26 50M44 46Q54 44 60 36" fill="none" stroke={PAL.leafShade} strokeWidth="1.6" />
      {/* The pot and its soil */}
      <Shade color={PAL.clayShade} opacity={1} at={[78, 88, 12, 36]}>
        <path d="M14 70H76L70 104H20Z" fill={PAL.clay} />
      </Shade>
      <rect x="11" y="66" width="68" height="9" rx="1.6" fill={PAL.clay} />
      <rect x="11" y="72" width="68" height="3" fill={PAL.clayShade} />
      <ellipse cx="45" cy="67" rx="30" ry="3.4" fill={PAL.brown} />
      <Move kind="show">
        <ellipse cx="60" cy="67" rx="9" ry="2.4" fill={PAL.slateDark} opacity=".6" />
      </Move>
      {/* The black drip line over the top, a tube down to the peg in the soil */}
      <path d="M116 30H94Q86 30 86 38" fill="none" stroke={PAL.slateDark} strokeWidth="7" />
      <rect x="80" y="36" width="12" height="9" rx="2" fill={PAL.slate} />
      <path d="M86 45Q86 54 74 52Q66 50 66 58" fill="none" stroke={PAL.slateDark} strokeWidth="3" />
      <path d="M66 56L62 68" stroke={PAL.slate} strokeWidth="4.4" />
      {/* The big drop, falling from the peg onto the soil */}
      <Move kind="drop" dy={-16}>
        <path d="M58 40Q67 52 67 57A9 9 0 0 1 49 57Q49 52 58 40Z" fill={PAL.sky} />
        <Shine d="M53 57Q53 53 55 51" color={PAL.ice} width={1.8} opacity={1} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
