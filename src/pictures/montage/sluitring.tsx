import { ringEnBout } from '../echt/maten';
import type { JSX } from 'react';

export default {
  // "de sluitring": the washer — a big flat zinc washer lying flat, seen from a little above, with its dark hole; a steel
  // hex bolt stands above it, its threaded end just going into the hole.
  'w.sluitring': () => ringEnBout(),
} as Record<string, () => JSX.Element>;
