import { pook, pookSpoor, pookvoet } from '../echt/gieten';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "snel schakelen" (literally: to change gear fast): to adapt quickly — the gear lever of a car or
  // a truck on its console: the black knob with the shift pattern, the rubber boot; a faint lever
  // where it just was and a quick arrow from there to here.
  'w.schakelen': () => (
    <g>
      {pookvoet()}
      {pookSpoor()}
      {pook()}
      <CurveArrow from={[38, 13]} to={[72, 12]} bend={8} color={PAL.sky} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
