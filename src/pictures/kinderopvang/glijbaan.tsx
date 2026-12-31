import { glijbaan } from '../echt/buiten';
import type { JSX } from 'react';

export default {
  // "de glijbaan": the slide — a children's slide seen from the side: a blue ladder up on the left, a
  // small platform with a rail, and the long yellow chute curving down to the ground on the right.
  'w.glijbaan': glijbaan,
} as Record<string, () => JSX.Element>;
