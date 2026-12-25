import { lasklem } from '../echt/werktuig';
import type { JSX } from 'react';

export default {
  // "de lasklem": the lever wire connector — a small clear grey block with two orange levers on top, a blue and a
  // brown wire pushed in from the front, their copper cores visible inside
  'w.lasklem': lasklem,
} as Record<string, () => JSX.Element>;
