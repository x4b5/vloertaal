import type { JSX } from 'react';
import { PAL } from '../kit';
import { Figure } from '../bust';
import { Hond } from '../echt/dieren';

export default {
  // "de dierenarts": the vet — Amina in her green top with a stethoscope round her neck stands at a
  // steel examination table; the brown dog stands on it and she lays a hand on its back.
  'w.dierenarts': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="60" cy="105" rx="52" ry="3.6" fill="#000" opacity=".14" />
      {/* The table: its legs and its steel top */}
      <path d="M60 78V104M104 78V104" stroke={PAL.steelDark} strokeWidth="3.6" />
      <path d="M56 100H108" stroke={PAL.steel} strokeWidth="2.4" />
      <rect x="52" y="72" width="58" height="6" rx="1.4" fill={PAL.steel} />
      <rect x="52" y="76" width="58" height="2" fill={PAL.steelDark} />
      <Hond x={88} y={72} s={0.5} flip />
      <Figure who="amina" x={36} y={104} s={0.9} step={0.05} near={[[20, -55], [31, -58]]}>
        {/* The stethoscope round her neck: the tubes, the chest piece */}
        <path d="M-5.6 -77Q-8.4 -67 -3 -61M5.6 -77Q7.4 -67 2 -61" fill="none" stroke={PAL.slate} strokeWidth="2" />
        <path d="M0 -61V-56" stroke={PAL.slate} strokeWidth="2" />
        <circle cx="0" cy="-53.4" r="3.2" fill={PAL.silver} />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
