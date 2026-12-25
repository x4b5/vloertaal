import { blokjes } from '../echt/thuis';
import type { JSX } from 'react';

export default {
  // "de blokjes": the cubes (small square pieces) — a neat heap of orange carrot cubes on a wooden board, each a
  // little block with a light top and a darker right side; no knife (that is "hakken" and "snijden").
  'w.blokjes': blokjes,
} as Record<string, () => JSX.Element>;
