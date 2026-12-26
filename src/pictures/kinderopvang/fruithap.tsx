import { fruitkom } from '../echt/elfde';
import type { JSX } from 'react';

export default {
  // "de fruithap": the fruit mash — pieces of banana, strawberry, apple and blueberries in a blue
  // child's bowl with a small spoon.
  'w.fruithap': () => fruitkom(),
} as Record<string, () => JSX.Element>;
