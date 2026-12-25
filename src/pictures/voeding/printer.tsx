import { printer } from '../echt/leiding';
import type { JSX } from 'react';

export default {
  // "de printer": the printer — a grey label printer with a sloping top, a small blue screen and a green
  // button; a strip of white labels with grey lines comes out of the slot at its right side.
  // On the intro card the strip of labels comes out of the printer (three rounds: the machine at work).
  'w.printer': printer,
} as Record<string, () => JSX.Element>;
