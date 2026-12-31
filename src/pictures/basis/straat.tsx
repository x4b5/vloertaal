import { straat } from '../echt/buiten';
import type { JSX } from 'react';

export default {
  // "de straat": the street — a road running away from you, with a white dashed middle line, a
  // pavement on both sides and rows of house fronts along it, smaller and smaller towards the back.
  'w.straat': straat,
} as Record<string, () => JSX.Element>;
