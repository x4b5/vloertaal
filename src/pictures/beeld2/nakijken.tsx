import { nakijken } from '../echt/vierde';
import type { JSX } from 'react';

export default {
  // "nakijken": to check (look at the work again) — the work is done (a packed box), and Henk looks
  // it over once more through a magnifying glass. A memory picture ('hook').
  'w.nakijken': nakijken,
} as Record<string, () => JSX.Element>;
