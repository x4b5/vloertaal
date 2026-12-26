import { beveiligingsknop } from '../echt/negentiende';
import { shirt } from '../echt/textiel';
import type { JSX } from 'react';

export default {
  // "het alarmlabel": the security tag (it makes the gate beep) — a blue T-shirt on a hanger, with a big
  // round grey hard tag clipped onto its hem; small signal arcs beside the tag show that it sends a signal.
  'w.alarmlabel': () => (
    <g>
      {shirt()}
      {beveiligingsknop()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
