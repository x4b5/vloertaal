import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { PAL, SKIN, Shine } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "het vierogenprincipe": the four-eyes rule — Amina sits with a toddler (child.tsx); behind the glass of the
  // door a second worker (Jada) can always look in and see them. Two adults, four eyes.
  'w.vierogenprincipe': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The door with its big window, Jada looking in */}
      <rect x="66" y="8" width="46" height="102" rx="3" fill={PAL.card} />
      <rect x="104" y="8" width="8" height="102" fill={PAL.cardShade} />
      <rect x="72" y="16" width="32" height="44" rx="2" fill="#e3f5ff" />
      <g transform="translate(88 60) scale(0.36) translate(-60 -96)">
        <CastHead who="jada" expr="pleased" gaze={[0, 0]} />
      </g>
      <rect x="72" y="52" width="32" height="8" fill="#f0bb22" />
      <rect x="72" y="16" width="32" height="44" rx="2" fill={PAL.white} opacity=".18" />
      <Shine d="M76 22L84 18" width={2.6} opacity={0.8} />
      <rect x="70" y="72" width="5" height="14" rx="2.5" fill={PAL.slate} />
      {/* Amina with the toddler */}
      <Bust who="amina" x={41.8} y={116} scale={0.68} expr="pleased" bold />
      <ChildBust x={64} y={122} scale={0.48} age="toddler" skin={SKIN.jada} hair="curls" tone="dark" shirt={[PAL.red, PAL.redShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
