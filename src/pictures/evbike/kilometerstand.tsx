import { dashboard } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "de kilometerstand": the mileage — a car's dashboard: the round speedometer (tick marks, an orange
  // needle) and in it the odometer, a row of six white counter wheels in a dark window, with a blue
  // arrow pointing at it. The counter wheels carry no digits (docs/tekenstijl.md: no digits outside the
  // three cases there).
  'w.kilometerstand': dashboard,
} as Record<string, () => JSX.Element>;
