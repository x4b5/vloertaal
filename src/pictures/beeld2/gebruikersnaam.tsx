import type { JSX } from 'react';
import { LoginWindow } from './account';

export default {
  // "de gebruikersnaam": the user name — the log-in window of "het account" (l.login); the yellow glow
  // of "what is meant" is on the first field: a small person and the name written in it.
  'w.gebruikersnaam': () => <LoginWindow focus="name" />,
} as Record<string, () => JSX.Element>;
