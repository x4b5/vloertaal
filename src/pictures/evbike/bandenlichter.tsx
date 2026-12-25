import { SKIN, PAL, Hand } from '../kit';
import { bandlichten, lichter } from '../echt/streng';
import type { JSX } from 'react';

export default {
  // "de bandenlichter": the tyre lever — a bike wheel (spokes, silver rim, dark tyre) and two blue plastic
  // tyre levers hooked under the tyre's edge at the top, pulled down along the spokes; between them the
  // tyre's edge stands lifted off the rim.
  'w.bandenlichter': () => (
    <g>
      {bandlichten()}
      {lichter()}
      <Hand pose="hold" x={79} y={117} rotate={-13} scale={0.86} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
