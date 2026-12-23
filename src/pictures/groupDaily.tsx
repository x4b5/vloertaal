/**
 * Word pictures of the eight units about daily life (23 December 2026, docs/dagelijks-leven.md), drawn
 * in the house style (docs/tekenstijl.md): yourself and your family, food and clothes, the clock,
 * months and numbers, the doctor, the home, DigiD, a safe home, and emergencies. The parts they share
 * (a house, a phone, a coin) are in ./daily/parts.
 */
import family from './daily/family';
import groceries from './daily/groceries';
import clock from './daily/clock';
import doctor from './daily/doctor';
import home from './daily/home';
import digid from './daily/digid';
import safe from './daily/safe';
import alert from './daily/alert';
import type { JSX } from 'react';

export default {
  ...family,
  ...groceries,
  ...clock,
  ...doctor,
  ...home,
  ...digid,
  ...safe,
  ...alert,
} as Record<string, () => JSX.Element>;
