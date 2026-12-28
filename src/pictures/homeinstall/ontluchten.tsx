import { radiatorHoek, opvangdoek, luchtje, sleuteltje } from '../echt/spulletjes';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "ontluchten": to bleed a radiator — close up on the top right corner of a white radiator: a hand turns
  // the small radiator key in the bleed valve at the top of its side; air puffs out of it, and a cloth
  // under the valve catches a drop of water.
  'w.ontluchten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Far enough to the left for both hands to be in sight up to the wrist */}
      <g transform="translate(-20 0)">
      {radiatorHoek()}
      {opvangdoek()}
      <path d="M85 58.6Q88 63 88 65A3 3 0 0 1 82 65Q82 63 85 58.6Z" fill={PAL.sky} />
      {/* The other hand holds the cloth */}
      <Hand pose="grip" x={113} y={88} rotate={-84} scale={0.84} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      {luchtje()}
      {sleuteltje()}
      <Hand pose="pinch" x={141} y={52} rotate={-90} scale={0.86} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
