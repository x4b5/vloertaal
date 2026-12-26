import { inlogcode } from '../echt/vierde';
import type { JSX } from 'react';

export default {
  // "de inlogcode": the login code (a code you get by text or in an app) — the log-in window of "het
  // account" (l.login); the secret field is six boxes for a code, in the yellow glow of "what is
  // meant", and the phone beside the window got the code in a text message.
  'w.inlogcode': inlogcode,
} as Record<string, () => JSX.Element>;
