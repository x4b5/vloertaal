import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';
import { TownHall } from './burgemeester';

export default {
  // "de gemeenteraad": the municipal council (it decides about your town) — the template of the town
  // (see burgemeester.tsx): the town hall of "de gemeente", and in front of it three people of the
  // town side by side at one long table. A memory picture ('hook'): "de burgemeester" is the same
  // town hall with one man on his own.
  'w.gemeenteraad': () => (
    <g>
      <TownHall />
      <Bust who="amina" x={28} y={114} scale={0.48} expr="neutral" bold />
      <Bust who="jada" x={92} y={114} scale={0.48} expr="neutral" bold />
      <Bust who="henk" x={60} y={114} scale={0.5} expr="neutral" bold />
      {/* The long table in front of them */}
      <rect x="8" y="98" width="104" height="24" rx="2" fill={PAL.cardShade} />
      <rect x="92" y="98" width="20" height="24" rx="2" fill={PAL.cardDark} />
      <rect x="8" y="96" width="104" height="5" rx="2" fill={PAL.card} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
