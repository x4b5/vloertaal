import { flesscherven } from '../echt/slotronde3';
import type { JSX } from 'react';

export default {
  // "de scherven": the broken glass (sharp pieces) — a green bottle broken on the ground: the neck with its
  // jagged edge, and big and small sharp shards lying round it, each with a white glint.
  'w.scherven': () => flesscherven(),
} as Record<string, () => JSX.Element>;
