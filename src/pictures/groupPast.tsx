/**
 * Word pictures of "Wat is er gebeurd?" (u.past, 4 December 2026): one file per word in ./past.
 * PLACEHOLDERS for now (./placeholder.tsx); illustrators replace them one by one in the house style
 * (docs/tekenstijl.md). A done form is drawn as the state after the work: the tidy place, the clean
 * floor, the broken glass. The time words and "was", "geweest", "ging" have no picture.
 */
import opgeruimd from './past/opgeruimd';
import schoongemaakt from './past/schoongemaakt';
import gecontroleerd from './past/gecontroleerd';
import gebroken from './past/gebroken';
import gestopt from './past/gestopt';
import gebeld from './past/gebeld';
import gestuurd from './past/gestuurd';
import gewerkt from './past/gewerkt';
import geholpen from './past/geholpen';
import gewacht from './past/gewacht';

export default {
  ...opgeruimd,
  ...schoongemaakt,
  ...gecontroleerd,
  ...gebroken,
  ...gestopt,
  ...gebeld,
  ...gestuurd,
  ...gewerkt,
  ...geholpen,
  ...gewacht,
};
