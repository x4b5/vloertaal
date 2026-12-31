import { luchtraam } from '../echt/klein';
import type { JSX } from 'react';

export default {
  // "het luchtraam": the roof vent — a slanting section of greenhouse glass roof (light blue panes in a
  // grey frame) under the ridge, one pane hinged at the ridge and lifted open, warm air curving out.
  // On the intro card: the vent pane lifts open from flat, then the warm air comes out, once and slowly (a window opens: it happens once).
  'w.luchtraam': luchtraam,
} as Record<string, () => JSX.Element>;
