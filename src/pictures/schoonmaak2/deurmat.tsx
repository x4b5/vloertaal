import { deurmat } from '../echt/thuis';
import type { JSX } from 'react';

export default {
  // "de deurmat": the doormat — a brown bristly mat lying on the floor in front of a closed door: the mat
  // seen from above at a slant, with a dark rim and rows of bristle ridges; the bottom of the door behind it.
  'w.deurmat': deurmat,
} as Record<string, () => JSX.Element>;
