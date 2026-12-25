import { remklauw } from '../echt/dagelijks';
import type { JSX } from 'react';

export default {
  // "de remklauw": the brake caliper — a big red caliper clamped over the top-right edge of a steel brake
  // disc (seen in 3/4 view), with its two steel mounting bolts and the bleed nipple on top.
  'w.remklauw': remklauw,
} as Record<string, () => JSX.Element>;
