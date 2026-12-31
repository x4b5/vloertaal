import { parlement } from '../echt/zalen';
import type { JSX } from 'react';

export default {
  // "het parlement": the parliament (it makes the laws) — a wide grey stone building with columns and
  // a flat roof (no dome, no flag, no clock), and through its big window the hall: seats in half
  // circles round one desk. Not the orange town hall of "de gemeente" (clock and flag). A memory
  // picture ('hook').
  'w.parlement': () => parlement(),
} as Record<string, () => JSX.Element>;
