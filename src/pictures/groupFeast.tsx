/**
 * Word pictures of "Feestdagen en geloof" (u.feast, 21 December 2026), drawn in the house style
 * (docs/tekenstijl.md): the Dutch public holidays in ./feast/days, your own feast in ./feast/own,
 * faith at work in ./feast/faith, and celebrating with colleagues in ./feast/party.
 */
import days from './feast/days';
import own from './feast/own';
import faith from './feast/faith';
import party from './feast/party';
import type { JSX } from 'react';

export default {
  ...days,
  ...own,
  ...faith,
  ...party,
} as Record<string, () => JSX.Element>;
