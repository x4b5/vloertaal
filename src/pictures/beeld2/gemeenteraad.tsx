import { balievoor } from '../echt/lijfdingen';
import type { JSX } from 'react';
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
      <g transform="translate(0 28)">{balievoor()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
