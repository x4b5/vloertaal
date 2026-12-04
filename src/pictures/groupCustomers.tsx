/**
 * Word pictures of "Klanten helpen" (u.customers, 4 December 2026): one file per word in ./customers.
 * The abstract words (aanspreken, verdwalen, een momentje, beloven, vandaag nog, de excuses,
 * ontevreden, vervelend, agressief) have no picture.
 */
import wegwijzen from './customers/wegwijzen';
import rechtdoor from './customers/rechtdoor';
import linksaf from './customers/linksaf';
import rechtsaf from './customers/rechtsaf';
import terugkomen from './customers/terugkomen';
import levertijd from './customers/levertijd';
import prijs from './customers/prijs';
import klagen from './customers/klagen';
import binnenkomen from './customers/binnenkomen';
import overschoen from './customers/overschoen';
import woonkamer from './customers/woonkamer';
import stofzuigen from './customers/stofzuigen';
import reparatie from './customers/reparatie';
import weglopen from './customers/weglopen';
import stof from './customers/stof';

export default {
  ...wegwijzen,
  ...rechtdoor,
  ...linksaf,
  ...rechtsaf,
  ...terugkomen,
  ...levertijd,
  ...prijs,
  ...klagen,
  ...binnenkomen,
  ...overschoen,
  ...woonkamer,
  ...stofzuigen,
  ...reparatie,
  ...weglopen,
  ...stof,
};
