import type { JSX } from 'react';
import { bedje } from '../echt/kamer';

export default {
  // "het bedje": the cot — a small wooden baby bed with bars, seen from the front and a little from
  // above: the higher end posts, the top and bottom rails with the row of bars between, and behind the
  // bars a white mattress with a lilac blanket and a pillow.
  'w.bedje': bedje,
} as Record<string, () => JSX.Element>;
