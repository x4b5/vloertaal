import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de ondernemingsraad": the works council (the OR: colleagues chosen to talk with the director) — three
  // colleagues (Amina, Bram, Jada) side by side at one end of a table; across the table, on the right, the
  // director in a dark suit and tie (no face: not one of the cast), a little apart from them.
  'w.ondernemingsraad': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="amina" x={15} y={90} scale={0.52} expr="neutral" bold />
      <Bust who="jada" x={57} y={90} scale={0.52} expr="neutral" bold />
      <Bust who="bram" x={36} y={94} scale={0.52} expr="neutral" bold />
      <StrangerBust x={99} y={92} scale={0.56} flip />
      {/* The table: its top, then its front */}
      <path d="M4 92L10 84H116L110 92Z" fill={PAL.card} />
      <rect x="4" y="92" width="106" height="8" rx="1.6" fill={PAL.cardShade} />
      <path d="M12 100V108M102 100V108" stroke={PAL.cardDark} strokeWidth="5" />
      {/* Papers on the table */}
      <path d="M26 90.5L30 86.5H46L42 90.5Z" fill={PAL.white} />
      <path d="M84 90.5L88 86.5H104L100 90.5Z" fill={PAL.white} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
