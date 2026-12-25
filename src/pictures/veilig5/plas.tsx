import { waterplas } from '../echt/huisspul';
import type { JSX } from 'react';

export default {
  // "de plas": the puddle — a blue puddle with a light shine on a grey floor, one drop falling into it
  // and the rings it makes. Only the puddle: no warning sign (other pictures have that).
  'w.plas': () => waterplas(),
} as Record<string, () => JSX.Element>;
