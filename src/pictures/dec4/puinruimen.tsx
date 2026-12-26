import type { JSX } from 'react';
import { puinhoop } from '../echt/slotronde4';
import { puinruimen } from '../echt/vijfde';

export default {
  // "puin ruimen" (literally: to clear rubble): to clean up the mess: two hands lift a shovel with broken
  // bricks out of the heap.
  'w.puinruimen': () => puinruimen(puinhoop()),
} as Record<string, () => JSX.Element>;
