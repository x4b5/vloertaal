import type { JSX } from 'react';
import { zomer } from '../echt/achttiende';
import { appelkist } from '../echt/dagding';
import { appelsInDeBoom } from '../echt/eenentwintigste';

export default {
  // "het seizoen": the season (the weeks with a lot of work in the field): the tree full of apples, full crates.
  'w.seizoen': () => (
    <g>
      {zomer()}
      {appelsInDeBoom()}
      <g transform="translate(4 66) scale(.42)">{appelkist()}</g>
      <g transform="translate(62 66) scale(.46)">{appelkist()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
