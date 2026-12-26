import { draaimolentje } from '../echt/zeventiende';
import type { JSX } from 'react';

export default {
  // "de draaimolen": the merry-go-round, the carousel — a round tent roof in red and white stripes
  // with a scalloped edge and a pennant on top, a gold centre column, and horses with red and
  // blue saddles on gold poles, on a round platform.
  'w.draaimolen': draaimolentje,
} as Record<string, () => JSX.Element>;
