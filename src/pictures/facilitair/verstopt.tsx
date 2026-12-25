import { verstopt } from '../echt/leiding';
import type { JSX } from 'react';

export default {
  // "verstopt": blocked (nothing goes through) — a sink cut through: the basin is full of grey water up to
  // the rim and does not run away, because the drain pipe under it is stopped by a brown clog; the pipe
  // after the clog is empty.
  'w.verstopt': verstopt,
} as Record<string, () => JSX.Element>;
