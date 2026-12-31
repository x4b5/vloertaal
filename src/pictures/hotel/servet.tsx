import { gedektServet } from '../echt/zestiende';
import type { JSX } from 'react';

export default {
  // "het servet": the napkin — a table laid for one, seen from above: a white linen napkin with blue stripes,
  // folded in three, big on the plate; the fork on the left, the knife on the right.
  'w.servet': gedektServet,
} as Record<string, () => JSX.Element>;
