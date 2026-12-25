import { puinschep } from '../echt/figspul3';
import type { JSX } from 'react';

export default {
  // "puin ruimen" (literally: to clear rubble): to clean up the mess — a heap of broken bricks with
  // grey bits of mortar, and a shovel pushed in under it, a few pieces already on its blade.
  'w.puinruimen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {puinschep()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
