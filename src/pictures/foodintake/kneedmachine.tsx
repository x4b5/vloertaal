import { kneedmachine } from '../echt/apparaten';
import type { JSX } from 'react';

export default {
  // "de kneedmachine": the dough mixer (a machine that kneads the dough) — a spiral mixer seen from
  // the side: the steel bowl full of dough on the base, the column with its start and stop buttons,
  // the head over the bowl with the spiral hook turning down into the dough, and the wire safety guard
  // closed over the bowl.
  'w.kneedmachine': kneedmachine,
} as Record<string, () => JSX.Element>;
