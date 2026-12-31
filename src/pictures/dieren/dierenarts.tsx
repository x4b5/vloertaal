import { behandeltafel } from '../echt/figspul';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Figure } from '../bust';
import { Hond } from '../echt/dieren';

export default {
  // "de dierenarts": the vet — Amina in her green top with a stethoscope round her neck stands behind a
  // steel examination table; the brown dog stands on it, and she has one hand on its shoulder and one on its back.
  'w.dierenarts': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="72" cy="105" rx="46" ry="3.6" fill="#000" opacity=".14" />
      <Figure who="amina" x={99} y={102} s={0.92} step={0.05} left gaze={[1, 1]} near={[[1, -57.500], [11, -57]]} far={[[12, -61], [22, -61]]} open>
        {/* The stethoscope round her neck: the tubes, the chest piece */}
        <path d="M-5.6 -77Q-8.4 -67 -3 -61M5.6 -77Q7.4 -67 2 -61" fill="none" stroke={PAL.slate} strokeWidth="2" />
        <path d="M0 -61V-56" stroke={PAL.slate} strokeWidth="2" />
        <circle cx="0" cy="-53.4" r="3.2" fill={PAL.silver} />
        {/* The dog on the table, in front of her */}
        <g transform="scale(-1.087 1.087) translate(-99 -102)">
          {behandeltafel()}
          <Hond x={80} y={72} s={0.54} flip />
        </g>
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
