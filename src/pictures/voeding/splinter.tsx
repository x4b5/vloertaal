import { JADA } from '../vak/delen';
import { Vat } from '../vak/delen';
import { vingerSplinter, pincet } from '../echt/huisspul';
import type { JSX } from 'react';
import { Langs } from '../film';

export default {
  // "de splinter": the splinter — a fingertip seen from the pad side, a thin dark sliver of wood stuck in it
  // at a slant with a small red rim round where it went in; the steel tweezers come from the top right and
  // take hold of its end to pull it out.
  'w.splinter': () => (
    <g transform="translate(-20 24)">
      <g transform="translate(60 37) scale(.6) translate(-60 -37)">{vingerSplinter()}</g>
      <Langs ms={2600} at={[110, 6]} weg={[[0, 12, -14, 10], [0.12, 12, -14, 10], [0.6, 3, -3, 3]]}>{pincet()}<Vat v="pincet" op={[84, 27]} as={-33} s={1.8} arm={[60, -40]} wie={JADA} /></Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
