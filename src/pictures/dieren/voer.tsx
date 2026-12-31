import { voerschep } from '../echt/veertiende';
import type { JSX } from 'react';


export default {
  // "het voer": the feed — a metal grain scoop, open at the front (to the left) like a shovel, heaped with brown feed pellets
  // (short sticks with round ends), a few pellets spilled on the floor in front of it.
  'w.voer': voerschep,
} as Record<string, () => JSX.Element>;
