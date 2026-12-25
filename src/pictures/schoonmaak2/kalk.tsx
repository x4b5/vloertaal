import { kalkkraan } from '../echt/klusspul';
import type { JSX } from 'react';

export default {
  // "de kalk": the limescale — close up, a chrome tap over a white sink: its spout and arm thick with a
  // lumpy grey-white crust, and a folded yellow cleaning cloth lying ready on the sink's rim.
  'w.kalk': () => kalkkraan(),
} as Record<string, () => JSX.Element>;
