import { vrieskist } from '../echt/gebouwtjes';
import type { JSX } from 'react';


export default {
  // "de diepvries": the freezer — a white shop chest freezer seen from above at a slant: two sliding
  // glass lids on top, through them frozen packs (a pizza box, a bag of peas, an ice-cream tub) and white
  // frost along the rim; a blue band on the front. Low and wide, not the upright fridge of "het koelvak".
  // A thing: it stays still.
  'w.diepvries': () => vrieskist(),
} as Record<string, () => JSX.Element>;
