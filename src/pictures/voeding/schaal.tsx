import { etensschaal } from '../echt/signaal';
import type { JSX } from 'react';

export default {
  // "de schaal": the dish (a flat steel dish for food in the kitchen) — a light stainless steel dish seen a
  // little from above: a wide flat rim and in its well a portion of food (sliced carrots, green beans and
  // potatoes).
  'w.schaal': () => etensschaal(),
} as Record<string, () => JSX.Element>;
