import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** An empty canteen chair behind the table, seen from the front: its back above the table top, its
 *  legs under it. */
function Chair({ x }: { x: number }) {
  const back = `M${x - 11} 60Q${x} 53 ${x + 11} 60V76H${x - 11}Z`;
  return (
    <g>
      <rect x={x - 9} y="92" width="3.4" height="13" rx="1" fill={PAL.steelDark} />
      <rect x={x + 5.6} y="92" width="3.4" height="13" rx="1" fill={PAL.steelDark} />
      <rect x={x - 8.4} y="74" width="3.4" height="12" fill={PAL.steelDark} />
      <rect x={x + 5} y="74" width="3.4" height="12" fill={PAL.steelDark} />
      <path d={back} fill={PAL.skyShade} transform="translate(0 2.4)" />
      <path d={back} fill={PAL.sky} />
      <Shine d={`M${x - 8} 61Q${x - 4} 58 ${x} 57.6`} width={2.4} opacity={0.5} />
    </g>
  );
}

export default {
  // "alleen": alone — Henk sits by himself at the long canteen table, a mug in front of him; the
  // chairs beside him are empty. Not "de familie" (people close together). A memory picture ('hook').
  'w.alleen': () => (
    <g>
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <Chair x={72} />
      <Chair x={97} />
      <Bust who="henk" x={32} y={91} scale={0.64} expr="neutral" bold />
      {/* The table: legs and top */}
      <rect x="14" y="90" width="6" height="16" rx="1.5" fill={PAL.slate} />
      <rect x="100" y="90" width="6" height="16" rx="1.5" fill={PAL.slateDark} />
      <rect x="6" y="86" width="108" height="8" rx="2" fill={PAL.wood} />
      <rect x="6" y="84" width="108" height="5" rx="2" fill={PAL.card} />
      {/* His mug */}
      <rect x="48" y="71" width="11" height="13" rx="1.5" fill={PAL.paperShade} />
      <rect x="48" y="71" width="8" height="13" rx="1.5" fill={PAL.white} />
      <path d="M59 74.5Q63.5 74.5 63.5 77.5Q63.5 80.5 59 80.5" fill="none" stroke={PAL.paperShade} strokeWidth="2.2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
