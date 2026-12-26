import { rustweek } from '../echt/twintigste';
import type { JSX } from 'react';

export default {
  // "de rustdag": the rest day (the day in the week without work) — a week on the wall with a helmet on six
  // days and the seventh free; below it the garden of that day: a deck chair, a parasol, a cold drink.
  'w.rustdag': () => (
    <g>
      {rustweek()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
