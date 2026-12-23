import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Figure } from '../bust';
import { Arrow, Ground, PAL } from '../kit';

export default {
  // "de afstand": the distance — Jada, the guard in navy (left), and an angry Bram (right) stand far apart;
  // a big blue double arrow on the floor between them shows the space she keeps.
  'w.afstand': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={54} ry={4} />
      <Figure who="jada" x={22} y={104} s={0.98} step={0.2} expr="neutral" clothes={[PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, PAL.slate, PAL.slateDark]} />
      <Figure who="bram" x={98} y={104} s={0.98} step={0.2} left head={<CastHead who="bram" emotion="angry" gaze={[0, 0]} bold collar />} />
      <Arrow from={[60, 70]} to={[40, 70]} color={PAL.sky} width={7} head={12} />
      <Arrow from={[60, 70]} to={[80, 70]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
