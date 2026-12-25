import { uitbenen } from '../echt/huisraad';
import type { JSX } from 'react';

export default {
  // "uitbenen": to bone (to cut the bones out of meat) — a red piece of meat on a wooden board with its
  // long white bone half cut free and sticking out at the right; a boning knife cuts along the bone.
  // On the intro card the knife cuts along the bone (three rounds: work you do again and again).
  'w.uitbenen': uitbenen,
} as Record<string, () => JSX.Element>;
