import { basisschool } from '../echt/gebouwtjes';
import type { JSX } from 'react';

export default {
  // "de basisschool": the primary school — a low, friendly school building with a flat roof, big
  // windows with children's drawings (a sun, a flower) and a fence of coloured pencils in front.
  // Not the tall brick "school" with its clock.
  'w.basisschool': () => basisschool(),
} as Record<string, () => JSX.Element>;
