import { luchtunit } from '../echt/zeventiende';
import type { JSX } from 'react';

export default {
  // "de ventilatiebox": the ventilation unit — on the attic wall, a white box with a round grille on its
  // front, and out of its top four round silver ducts (flexible hoses) bending away up into the roof.
  'w.ventilatiebox': luchtunit,
} as Record<string, () => JSX.Element>;
