import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "voorzichtig": careful, gentle — an egg lies on an open hand, held level and still: handle it
  // gently or it breaks.
    'w.voorzichtig': () => (
    <g>
      {/* Two hands under the egg, one behind it and one in front (24 December 2026) */}
      <Hand pose="side" x={104} y={84} rotate={-84} scale={1.3} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
      <g transform="translate(-12.2 -4) scale(1.29)">
        <Shade color="#a5683a" opacity={0.8} at={[70, 58, 8, 22]}>
          <path d="M56 30Q69 30 69 52Q69 68 56 68Q43 68 43 52Q43 30 56 30Z" fill="#e6b688" />
        </Shade>
        <Shine d="M48 46Q49 38 54 35" width={3} opacity={0.9} />
      </g>
      <Hand pose="side" x={16} y={88} rotate={84} mirror scale={1.3} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
