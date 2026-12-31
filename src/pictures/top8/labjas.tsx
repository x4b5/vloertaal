import { labjas } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "de labjas": the lab coat — a white lab coat on a wooden hanger: lapels, folds in the sleeves, a row
  // of buttons and three pockets, in the breast pocket safety glasses and a pen.
  'w.labjas': () => labjas(),
} as Record<string, () => JSX.Element>;
