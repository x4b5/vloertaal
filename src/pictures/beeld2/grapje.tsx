import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "het grapje": the joke — Jada tells Bram something funny (her bubble), and Bram laughs out loud;
  // Jada grins too. A plain joke between two colleagues, the layout of
  // "de opmerking" (one talks on the left, one listens on the right): here the listener laughs.
  'w.grapje': () => (
    <g>
      <Bust who="jada" x={24} y={134} scale={0.73} expr="pleased" talk bold />
      <Bust who="bram" x={92} y={134} scale={0.66} expr="joy" squint tilt={-10} flip bold />
      <g transform="translate(4 0) scale(0.85)">
        <Bubble x={8} y={8} w={58} h={36} naar={[39.1, 105.6, 54.2]} zak={14.5}>
          <Dots cx={37} cy={26} gap={13} r={4.4} />
        </Bubble>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
