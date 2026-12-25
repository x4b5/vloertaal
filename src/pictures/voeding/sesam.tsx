import { sesambroodje } from '../echt/thuis';
import type { JSX } from 'react';

export default {
  // "de sesam": the sesame (small seeds, for example on bread) — a round golden bread roll whose top is
  // covered with many small pale sesame seeds, and a few loose seeds in front of it.
  'w.sesam': sesambroodje,
} as Record<string, () => JSX.Element>;
