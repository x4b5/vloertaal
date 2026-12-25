import { draaitafel } from '../echt/apparaten';
import type { JSX } from 'react';

export default {
  // "de draaitafel": the turntable — a round steel disc on a short dark pedestal with a blue part on it,
  // and a sky-blue curved arrow round the front of the disc: the table turns, the worker stays put.
  'w.draaitafel': draaitafel,
} as Record<string, () => JSX.Element>;
