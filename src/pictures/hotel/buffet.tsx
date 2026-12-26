import type { JSX } from 'react';
import { ontbijtbuffet } from '../echt/drieentwintigste';

export default {
  // "het buffet": the breakfast buffet — a long table with a white cloth, on it two steel dishes with
  // domed lids, a jug of orange juice, a pile of plates and a basket with rolls and croissants.
  'w.buffet': ontbijtbuffet,
} as Record<string, () => JSX.Element>;
