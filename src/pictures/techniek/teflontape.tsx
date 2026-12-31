import { teflon } from '../echt/gieten';
import type { JSX } from 'react';

export default {
  // "de teflontape": the PTFE thread tape — a big roll of white tape seen slanted (light blue-white face,
  // grey side, a cardboard core round the hole), its band running to a small brass pipe end beside it
  // with a few turns of tape round its thread.
  'w.teflontape': () => teflon(),
} as Record<string, () => JSX.Element>;
