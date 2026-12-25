import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL, Shade, Shine } from '../kit';
import { DateLabel } from './parts';

export default {
  // "ten minste houdbaar tot": best before (until this date the quality is good) — a dry product, a
  // packet of pasta, with a date label in a calm blue and the blue tick: until that date it is good
  // (unlike the red label and running hourglass of the fresh meat of "te gebruiken tot").
  'w.tht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={104} rx={44} ry={4} />
      {/* The packet: card box with a window showing the pasta */}
      <Shade color={PAL.yellowShade} opacity={1} at={[84, 70, 10, 40]}>
        <rect x="20" y="24" width="64" height="80" rx="2" fill={PAL.yellow} />
      </Shade>
      <path d="M20 26Q20 24 22 24H82Q84 24 84 26V32H20Z" fill={PAL.blue} />
      <rect x="28" y="38" width="44" height="26" rx="3" fill={PAL.yellowShine} />
      <path d="M32 44L68 58M32 50L64 62M38 42L70 54M32 56L50 63" stroke={PAL.yellowShade} strokeWidth="2.4" />
      <Shine d="M24 40V96" color={PAL.yellowShine} width={2.6} opacity={0.8} />
      <DateLabel x={30} y={72} w={44} h={24} band={PAL.blue} />
      <Tick x={88} y={30} r={14} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
