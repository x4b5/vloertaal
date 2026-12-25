import { remschijf } from '../echt/dagelijks';
import type { JSX } from 'react';

export default {
  // "de remschijf": the brake disc — a big steel disc standing up in 3/4 view, its thick rim on the right,
  // a shiny friction ring with cross-drilled holes, and the raised dark hub (the hat) with five bolt holes and the centre hole.
  'w.remschijf': remschijf,
} as Record<string, () => JSX.Element>;
