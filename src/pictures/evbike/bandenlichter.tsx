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
      {/* His fist round it, the arm from below on the right */}
      <Hand pose="grip" x={88} y={105} rotate={-66} scale={0.9} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
