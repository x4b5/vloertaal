import { gehaktmolen } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "de gehaktmolen": the mincer (a machine that grinds meat) — a steel mincer seen from the side: the
  // motor body, the feed tray on top, the barrel with its round perforated plate where the mince comes
  // out in strands into a tray. The safe way: a hand pushes the meat down with the white pusher in the
  // throat, never with fingers.
  'w.gehaktmolen': () => (
    <g>
      {gehaktmolen()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
