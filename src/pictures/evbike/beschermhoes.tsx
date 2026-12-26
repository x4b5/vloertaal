import type { JSX } from 'react';
import { beschermhoes } from '../echt/tweede';

export default {
  // "de beschermhoes": the protective cover: clear plastic with folds and a hem, pulled over a car seat.
  'w.beschermhoes': beschermhoes,
} as Record<string, () => JSX.Element>;
