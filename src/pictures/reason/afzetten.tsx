import type { JSX } from 'react';
import { afzetlint } from '../echt/zesentwintigste';

export default {
  // "afzetten": to close off — two red and white posts on rubber feet with barrier tape between them.
  'w.afzetten': afzetlint,
} as Record<string, () => JSX.Element>;
