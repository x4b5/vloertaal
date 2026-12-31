import { snoeihoop } from '../echt/huisspul';
import type { JSX } from 'react';

export default {
  // "het snoeiafval": the green waste — a messy heap of cut-off branches and leaves on the ground:
  // brown sticks with light cut ends poking out every way, green and wilting yellow-green leaves.
  'w.snoeiafval': () => snoeihoop(),
} as Record<string, () => JSX.Element>;
