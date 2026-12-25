import { heelEi } from '../echt/plaatsen';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "voorzichtig": careful, gentle — an egg lies on an open hand, held level and still: handle it
  // gently or it breaks.
    'w.voorzichtig': () => (
    <g>
      {/* Two hands under the egg, one behind it and one in front */}
      <Hand pose="side" x={108} y={92} rotate={-82} scale={1.16} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
      <g transform="translate(18 28) scale(.7)">{heelEi()}</g>
      <Hand pose="side" x={12} y={95} rotate={82} mirror scale={1.16} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
