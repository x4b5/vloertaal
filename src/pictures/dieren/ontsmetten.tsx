import { laarzen } from '../echt/spullen';
import { voetbadRand } from '../echt/werkplaats';
import { voetbad } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "ontsmetten": to disinfect — a green rubber boot stands in a foot bath (a shallow dark tray
  // with purple disinfectant up over its foot), and a spray bottle sprays a fan of drops onto the boot.
  'w.ontsmetten': () => (
    <g>
      {voetbad()}
      <g transform="translate(32 27) scale(.46)">{laarzen()}</g>
      {voetbadRand()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
