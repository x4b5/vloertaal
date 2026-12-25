import { ijsblokken } from '../echt/slotronde';
import type { JSX } from 'react';

export default {
  // "het ijs": the ice — two clear blocks of ice, light blue with pale tops and white glints, one on
  // top of the other, on a patch of frost.
  'w.ijs': () => ijsblokken(),
} as Record<string, () => JSX.Element>;
