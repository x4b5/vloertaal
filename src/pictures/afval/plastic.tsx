import type { JSX } from 'react';
import { plasticafval } from '../echt/vierentwintigste';

export default {
  // "het plastic": plastic waste — an empty yoghurt pot with its foil half off and a water bottle.
  'w.plastic': plasticafval,
} as Record<string, () => JSX.Element>;
