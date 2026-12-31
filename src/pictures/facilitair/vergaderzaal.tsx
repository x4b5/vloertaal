import { vergaderzaal } from '../echt/ruimtes';
import type { JSX } from 'react';

export default {
  // "de vergaderzaal": the meeting room — one long wooden table in the slanted view with chairs all
  // round it (three along the back, two at the front, seen from behind), a big screen on the wall.
  'w.vergaderzaal': vergaderzaal,
} as Record<string, () => JSX.Element>;
