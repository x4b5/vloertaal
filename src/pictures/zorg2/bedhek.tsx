import type { JSX } from 'react';
import { bedhek } from '../echt/kamer';

export default {
  // "het bedhek": the bed rail — a care bed from the side, a pillow and a green blanket; along its side the
  // wooden rail is up: two long bars on posts, so the client cannot fall out of bed.
  // On the intro card the rail comes up. Once (it is put up once).
  'w.bedhek': bedhek,
} as Record<string, () => JSX.Element>;
