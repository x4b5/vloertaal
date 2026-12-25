import { Blad, Voorkant } from '../zitten';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de afdeling": the department — one team in its own part of the building: three colleagues (Jada,
  // Henk, Amina) side by side behind one long shared desk with their screens, together on one blue floor
  // area (their part of the office).
  'w.afdeling': () => (
    <g strokeLinejoin="round">
      {/* Their floor area */}
      <rect x="6" y="18" width="108" height="90" rx="12" fill={PAL.ice} opacity=".55" />
      <Bust who="jada" x={28} y={82} scale={0.42} expr="pleased" bold />
      <Bust who="amina" x={92} y={82} scale={0.42} expr="pleased" bold />
      <Bust who="henk" x={60} y={80} scale={0.46} expr="pleased" bold />
      {/* The long desk */}
      <Voorkant x0={12} x1={108} y={88} floor={105} />
      <Blad x0={8} x1={112} y={81} h={5.5} />
      {/* Three screens, backs to us */}
      {[28, 60, 92].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="76" width="4" height="5" fill={PAL.slateDark} />
          <rect x={x - 9} y="67" width="18" height="10" rx="2.5" fill={PAL.slate} />
        </g>
      ))}
    </g>
  ),
} as Record<string, () => JSX.Element>;
