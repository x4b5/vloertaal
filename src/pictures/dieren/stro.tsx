import { strobaal } from '../echt/veertiende';
import type { JSX } from 'react';

export default {
  // "het stro": the straw — a pale-yellow rectangular straw bale seen from the front and a little
  // from above and the right: two blue twines round it, the stalks lying lengthwise on the long
  // side and cut off short on the end, a few loose stalks at the edges.
  'w.stro': () => strobaal(),
} as Record<string, () => JSX.Element>;
