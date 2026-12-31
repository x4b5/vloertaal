import type { JSX } from 'react';
import { garderobe } from '../echt/textiel';

export default {
  // "de garderobe": the cloakroom — a steel coat rail on wheels with three coats on hangers (red, navy,
  // green) and one empty hanger.
  'w.garderobe': garderobe,
} as Record<string, () => JSX.Element>;
