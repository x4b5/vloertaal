import { sluitringen } from '../echt/dertiende';
import type { JSX } from 'react';

export default {
  // "de sluitring": the washer — a big flat zinc washer lying flat, seen from a little above, with its dark hole; a steel
  // hex bolt stands above it, its threaded end just going into the hole.
  'w.sluitring': () => sluitringen(),
} as Record<string, () => JSX.Element>;
