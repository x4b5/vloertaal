import type { JSX } from 'react';
import { rok } from '../echt/textiel';

export default {
  // "de rok": the skirt — a purple flared A-line skirt with a waistband and a button, on a clip
  // hanger, nothing else.
  'w.kl.rok': rok,
} as Record<string, () => JSX.Element>;
