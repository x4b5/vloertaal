import { omvormerkast } from '../echt/achttiende';
import type { JSX } from 'react';
import { AtticWall } from './parts';

export default {
  // "de omvormer": the inverter — on the boarded attic wall under a roof beam, a grey-white box with
  // cooling fins down its side, a small sun mark and a green status light on its front, and its cables
  // going in at the bottom through their glands.
  'w.omvormer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <AtticWall />
      {omvormerkast()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
