import { knieen, pleister } from '../echt/achter';
import type { JSX } from 'react';

export default {
  // "de schaafwond": the graze (the skin is scraped) — round 8, 5 December 2026: a toddler's two legs
  // seen from the front, blue shorts at the top, red shoes; on the left knee a pink scraped patch with
  // short red scratches, and a plaster ready beside the legs. Before, one bent leg from the side: it
  // read as an arm.
  'w.schaafwond': () => <g>{knieen()}{pleister()}</g>,
} as Record<string, () => JSX.Element>;
