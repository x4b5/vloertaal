import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "de koppen bij elkaar steken" (literally: to put the heads together): to talk it over together —
  // three of the cast close together, Henk at the back between them, Amina and Jada in front each
  // leaning their head in towards the middle, so the three heads nearly touch.
  'w.koppen': () => (
    <g>
      <Bust who="henk" x={60} y={92} scale={0.5} expr="thinking" />
      <Bust who="amina" x={37} y={116} scale={0.56} tilt={14} expr="thinking" />
      <Bust who="jada" x={83} y={116} scale={0.56} tilt={-14} expr="thinking" flip />
    </g>
  ),
} as Record<string, () => JSX.Element>;
