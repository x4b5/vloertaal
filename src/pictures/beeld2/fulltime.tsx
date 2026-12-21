import type { JSX } from 'react';
import { WorkWeek } from './parttime';

export default {
  // "fulltime": full-time (a whole working week) — the week strip of "parttime": all five working
  // days orange with a hard hat, only the weekend empty. A memory picture ('hook').
  'w.fulltime': () => <WorkWeek work={[0, 1, 2, 3, 4]} />,
} as Record<string, () => JSX.Element>;
