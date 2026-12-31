import { rauwVlees } from '../echt/voedsel';
import type { JSX } from 'react';

export default {
  // "rauw": raw (not cooked) — a raw red steak with a white fat rim and pale marbling on a white plate; no
  // steam and no grill marks (the same steak cooked is "gaar").
  'w.rauw': () => rauwVlees(),
} as Record<string, () => JSX.Element>;
