import type { JSX } from 'react';
import { vandaagnog } from '../echt/zesde';

export default {
  // "vandaag nog": still today: today on the calendar, the hours that are left coloured on the clock.
  'w.vandaagnog': vandaagnog,
} as Record<string, () => JSX.Element>;
