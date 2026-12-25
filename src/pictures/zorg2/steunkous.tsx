import { steunbeen } from '../echt/plaatsen';
import { type JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de steunkous": the support stocking — a bare lower leg from the side; a beige support stocking covers the
  // foot and the lower calf, with darker rings that show how tight it is; two hands hold its ribbed top band
  // and pull it up the leg (an arrow up).
  'w.steunkous': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {steunbeen()}
      {/* The hands pulling it up */}
      <Hand pose="pinch" x={13} y={51} rotate={90} scale={0.7} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={44} />
      <Hand pose="pinch" x={98} y={51} rotate={-90} mirror scale={0.7} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={44} />
      <Arrow from={[100, 34]} to={[100, 10]} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
