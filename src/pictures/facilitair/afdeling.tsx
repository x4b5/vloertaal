import { tafelvlak } from '../echt/aantafel';
import { Armen, Plaats } from '../echt/tafelmens';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de afdeling": the department — one team in its own part of the building: three colleagues (Jada,
  // Henk, Amina) side by side behind one long shared desk with their screens, together on one blue floor
  // area (their part of the office).
  'w.afdeling': () => (
    <g strokeLinejoin="round">
      {/* The wall of their own part of the building */}
      <rect x="4" y="14" width="112" height="84" rx="10" fill={PAL.ice} opacity=".55" />
      {([['jada', 21], ['henk', 60], ['amina', 99]] as const).map(([who, x]) => (
        <Plaats key={who} who={who} x={x} k={0.46} y={85}>
          <Bust who={who} x={x} y={85} scale={0.46} expr="pleased" bold />
        </Plaats>
      ))}
      {tafelvlak()}
      {/* Each at an open laptop, its back to us */}
      {([['jada', 21], ['henk', 60], ['amina', 99]] as const).map(([who, x]) => (
        <g key={who}>
          <Armen who={who} x={x} k={0.46} y={85} sleeve={who === 'amina' ? [PAL.green, PAL.greenShade] : undefined} />
          <path d={`M${x - 11} 110H${x + 12}L${x + 13} 112H${x - 10}Z`} fill={PAL.brown} opacity=".35" />
          <path d={`M${x - 9.6} 97.6Q${x - 9.4} 96.400 ${x - 8.2} 96.400H${x + 8.2}Q${x + 9.4} 96.400 ${x + 9.6} 97.600L${x + 10.8} 110.400H${x - 10.8}Z`} fill={PAL.slate} />
          <path d={`M${x + 2} 96.400H${x + 8.2}Q${x + 9.4} 96.400 ${x + 9.6} 97.600L${x + 10.8} 110.400H${x - 3}Z`} fill={PAL.slateDark} opacity=".6" />
          <path d={`M${x - 8.6} 97.200H${x + 8.6}`} stroke={PAL.steel} strokeWidth=".7" />
          <circle cx={x} cy="103" r="1.5" fill={PAL.steel} />
        </g>
      ))}
    </g>
  ),
} as Record<string, () => JSX.Element>;
