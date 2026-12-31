import { CurveArrow } from '../kitMeer';
import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "het dak": the roof — a house seen from the side whose big sloping roof of red tiles (rows of tiles,
  // the ridge on top) fills most of the card, with a brick chimney; below it the low white wall with a
  // window and the door.
  'w.dak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={108} rx={48} ry={4} />
      <Huis x={57} y={109} s={1.42} muur={WIT} dak={PANNEN} deur={PAL.blue} />
      <CurveArrow from={[8, 14]} to={[34, 34]} bend={-10} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
