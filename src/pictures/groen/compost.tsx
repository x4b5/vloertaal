import { compostbak } from '../echt/werkspul';
import type { JSX } from 'react';

export default {
  // "de compost": the compost — a wooden slatted bin, heaped full of dark crumbly compost, with an old
  // leaf, an apple core and a bit of eggshell on top.
  'w.compost': () => compostbak(),
} as Record<string, () => JSX.Element>;
