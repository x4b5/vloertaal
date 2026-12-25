import { mest } from '../echt/gewas';
import type { JSX } from 'react';

export default {
  // "de mest": the dung, the manure — a heap of brown stable manure with bits of straw in it, and
  // wavy lines of the smell rising from it.
  'w.mest': () => mest(),
} as Record<string, () => JSX.Element>;
