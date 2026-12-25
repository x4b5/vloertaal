import type { JSX } from 'react';
import { muilkorf } from '../echt/dieren';

export default {
  // "de muilkorf": the muzzle — the brown dog's head from the side, calm, wearing a basket muzzle: a
  // cage of grey straps round its snout, a strap over the back of its head and one under its jaw.
  'w.muilkorf': muilkorf,
} as Record<string, () => JSX.Element>;
