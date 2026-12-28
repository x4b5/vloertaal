import { vingerstripDeur } from '../echt/zeventiende';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL, SKIN } from '../kit';
import { HandRug } from '../handrug';

export default {
  // "de vingerstrip": the finger guard — round 8, 5 December 2026: a close-up of the hinge side of an
  // open door: the white wall and frame on the left, the blue door on the right, and over the gap
  // between them a wide orange rubber strip with ribs, top to bottom, so small fingers cannot get in.
  // A child's open hand lies flat on the door beside it, safe; a green tick. Before, a whole door with
  // a thin blue strip: the strip was too small to see.
  'w.vingerstrip': () => (
    <g>
      {vingerstripDeur()}
      <HandRug x={88} y={96} rotate={-10} scale={0.62} skin={SKIN.jada} sleeve={[PAL.sky, PAL.skyShade]} arm={70} />
      <Tick x={102} y={20} r={13} color={PAL.green} shade={PAL.greenShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
