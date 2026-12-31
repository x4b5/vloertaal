import { poortje } from '../echt/buiten';
import type { JSX } from 'react';
import { Motion, PAL } from '../kit';

export default {
  // "het detectiepoortje": the security gate (it beeps at the door) — the two white panels at a shop's
  // exit, side by side with a passage between them; their red lamps on top light up and beep (short red
  // lines) because something with a tag goes through.
  'w.detectiepoortje': () => (
    <g strokeLinejoin="round">
      <g transform="translate(6 14) scale(0.88)">{poortje()}</g>
      <Motion x={26} y={20} dir={-135} spread={50} n={3} len={7} gap={11} color={PAL.red} width={3.2} />
      <Motion x={80} y={22} dir={-45} spread={50} n={3} len={7} gap={11} color={PAL.red} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
