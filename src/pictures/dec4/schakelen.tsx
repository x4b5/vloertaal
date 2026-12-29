import { HENK, Vat } from '../vak/delen';
import { pookBalg, pookKnop, pookSteel, pookSpoor, pookvoet } from '../echt/gieten';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "snel schakelen" (literally: to change gear fast): to adapt quickly — the gear lever of a car or
  // a truck on its console: the black knob with the shift pattern, the rubber boot; a faint lever
  // where it just was and a quick arrow from there to here.
  'w.schakelen': () => (
    <g transform="translate(6 27) scale(.76)">
      {pookvoet()}
      {pookSpoor()}
      <Film ms={2800} draw={(t) => {
        // The stick turns about its foot under the boot; the leather boot goes with it at the top
        const u = 1 - zacht(t, 0.2, 0.8);
        const om = `rotate(${r1(-49 * u)} 60 92)`;
        return <><g transform={om}>{pookSteel()}</g><g transform={`matrix(1 0 ${(0.97 * u).toFixed(3)} 1 ${(-88.300 * u).toFixed(2)} 0)`}>{pookBalg()}</g><g transform={om}><g transform={`rotate(${r1(49 * u)} 84.500 34.500)`}>{pookKnop()}<g transform="translate(169 0) scale(-1 1)"><Vat v="knop" spiegel op={[84.5, 34.5]} as={-108} s={1.5} arm={[-40, -30]} wie={HENK} /></g></g></g></>;
      }} />
      <CurveArrow from={[38, 13]} to={[72, 12]} bend={8} color={PAL.sky} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
