import { portemonnee } from '../echt/huiselijk';
import type { JSX } from 'react';

export default {
  // "de portemonnee": the wallet — a brown leather wallet, its top a little open: a blue bank card and a
  // green banknote stick out of it; a strap with a brass press stud on the front.
  'w.portemonnee': () => portemonnee(),
} as Record<string, () => JSX.Element>;
