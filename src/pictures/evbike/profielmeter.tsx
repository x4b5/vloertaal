import { profiel } from '../echt/gieten';
import type { JSX } from 'react';

export default {
  // "de profielmeter": the tread depth gauge — a yellow pen-like gauge standing upright with its steel
  // pin pushed down into a groove of a tyre (the top of a big tyre at the bottom of the card, its tread
  // blocks and dark grooves); the slider with its scale lines sticks out of the barrel.
  'w.profielmeter': () => profiel(),
} as Record<string, () => JSX.Element>;
