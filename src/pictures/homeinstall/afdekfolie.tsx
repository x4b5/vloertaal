import { afdekbank } from '../echt/figspul3';
import type { JSX } from 'react';

export default {
  // "de afdekfolie": the protective sheet — a blue sofa under a clear light-blue plastic sheet that covers
  // its back, seat and arm and runs down onto the wooden floor, where it comes from a roll of the same
  // plastic lying on the floor on the left (its cardboard core showing at the end).
  'w.afdekfolie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {afdekbank()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
