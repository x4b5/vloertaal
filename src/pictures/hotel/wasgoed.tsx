import { wasmand } from '../echt/dertiende';
import type { JSX } from 'react';

export default {
  // "het wasgoed": the laundry — a grey plastic laundry basket with slots and two handle holes, heaped
  // up with white towels and sheets; one towel with a blue stripe hangs over the front rim.
  'w.wasgoed': () => wasmand(),
} as Record<string, () => JSX.Element>;
