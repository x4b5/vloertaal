import { noodknopVriezer } from '../echt/werkdingen';
import type { JSX } from 'react';

export default {
  // "de noodknop": the emergency button (inside the cold store: you press it when you need help) — on
  // the frosted inside wall of the freezer (a steel-edged panel, icicles along the top, frost at the
  // foot, a snowflake), a yellow box with a big red mushroom button and a bell sign under it: press it and help comes.
  'w.noodknop': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {noodknopVriezer()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
