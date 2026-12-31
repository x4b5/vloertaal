import type { JSX } from 'react';
import { parkeerplaats } from '../echt/achterkant';

export default {
  // "de parkeerplaats": the parking space — a grey car park seen from behind and a little above: white
  // lines mark the spaces, and a red car stands neatly in the middle one (seen from the back).
  'w.parkeerplaats': parkeerplaats,
} as Record<string, () => JSX.Element>;
