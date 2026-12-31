import { glasbreuk } from '../echt/klein';
import type { JSX } from 'react';

export default {
  // "de glasbreuk": the glass breakage (glass that broke) — a jar of red jam broken off with a jagged
  // top, ice-blue glass with its dark sky side on the right, its yellow lid fallen beside it and sharp
  // shards lying around on the floor; a red exclamation mark above warns.
  'w.glasbreuk': glasbreuk,
} as Record<string, () => JSX.Element>;
