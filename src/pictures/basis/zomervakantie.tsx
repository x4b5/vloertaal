import { strand } from '../echt/buiten';
import type { JSX } from 'react';

export default {
  // "de zomervakantie": the summer holiday — a big yellow summer sun over the blue sea, a beach with a
  // red-and-white sunshade and a towel on the sand. ("de vakantiedagen" is the calendar with a sunshade;
  // this is the holiday itself, in summer.)
  'w.zomervakantie': strand,
} as Record<string, () => JSX.Element>;
