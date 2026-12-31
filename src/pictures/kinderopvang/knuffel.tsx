import { knuffel } from '../echt/huiselijk';
import type { JSX } from 'react';

export default {
  // "de knuffel": the cuddly toy — a soft toy rabbit sitting up: a round grey-lilac body, two long
  // floppy ears with pink insides, black button eyes, a pink nose and a red bow round its neck.
  // (A rabbit, not the teddy bear of "de kinderopvang".)
  'w.knuffel': () => knuffel(),
} as Record<string, () => JSX.Element>;
