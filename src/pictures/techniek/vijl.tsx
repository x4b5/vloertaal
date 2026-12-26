import { vijl } from '../echt/zevende';
import type { JSX } from 'react';

export default {
  // "de vijl": the file — a flat steel file with its crossed teeth and a slim wooden handle.
  'w.vijl': vijl,
} as Record<string, () => JSX.Element>;
