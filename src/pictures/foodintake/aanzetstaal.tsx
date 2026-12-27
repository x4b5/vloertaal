import { wetstaal, slagersmes } from '../echt/elfde';
import type { JSX } from 'react';
import { PAL, Hand, SKIN } from '../kit';

export default {
  // "de aanzetstaal": the sharpening steel — a thin round steel with fine grooves in one fist, and a
  // knife that is drawn along it with the other hand.
  'w.aanzetstaal': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The steel upright in one fist, the knife drawn along it with the other */}
      <g transform="translate(60 84) rotate(-20)">{wetstaal()}</g>
      <Hand pose="grip" x={57} y={102.5} rotate={62} scale={0.62} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={130} />
      <g transform="translate(78 52) rotate(16)">{slagersmes()}</g>
      <Hand pose="grip" mirror x={97} y={67} rotate={-8} scale={0.62} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={110} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
