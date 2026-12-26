import { autodeur } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "de kras": the scratch — the side of a blue car: a long bright scratch through the paint, over both
  // doors.
  'w.kras': () => autodeur(),
} as Record<string, () => JSX.Element>;
