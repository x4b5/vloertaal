import { huisvesting } from '../echt/vierde';
import type { JSX } from 'react';

export default {
  // "de huisvesting": the housing (a place to live, arranged by the agency) — a house with a clay roof
  // and, through its big window, two beds ready to sleep in; by the door a small orange tag of the
  // agency that arranged it.
  'w.huisvesting': huisvesting,
} as Record<string, () => JSX.Element>;
