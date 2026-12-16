import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "voorzichtig": careful, gentle — an egg lies on an open hand, held level and still: handle it
  // gently or it breaks.
  'w.voorzichtig': () => (
    <g>
      <Hand pose="side" x={108} y={82} rotate={-90} scale={1.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
      <g transform="translate(12 7) rotate(-6 56 52)">
        <Shade color={PAL.paperShade} opacity={1} at={[70, 58, 8, 22]}>
          <path d="M56 30Q69 30 69 52Q69 68 56 68Q43 68 43 52Q43 30 56 30Z" fill={PAL.paper} />
        </Shade>
        <Shine d="M48 46Q49 38 54 35" width={3} opacity={0.9} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
