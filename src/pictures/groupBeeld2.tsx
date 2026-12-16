import type { JSX } from 'react';
/**
 * Pictures for words that had none (the owner, 16 December 2026: "voor alle woorden een afbeelding,
 * tenzij het alleen maar verwarrend is"). One file per word in ./beeld2. Most are memory pictures
 * (Word.picture 'hook'); see docs/tekenstijl.md "Geheugenplaatjes".
 */
// Portie 1: gezondheid, ziek zijn en verlof.
import calamiteitenverlof from './beeld2/calamiteitenverlof';
import ouderschapsverlof from './beeld2/ouderschapsverlof';
import zorgverlof from './beeld2/zorgverlof';
import goedkeuren from './beeld2/goedkeuren';
import verlopen from './beeld2/verlopen';
import drukte from './beeld2/drukte';
import aanvraag from './beeld2/aanvraag';
import geboorteverlof from './beeld2/geboorteverlof';
import vrijvragen from './beeld2/vrijvragen';
import herstellen from './beeld2/herstellen';
import nietlekker from './beeld2/nietlekker';
import uitzieken from './beeld2/uitzieken';
import letsel from './beeld2/letsel';
import be_doorbetalen from './beeld2/be-doorbetalen';
import spoed from './beeld2/spoed';
import permaand from './beeld2/permaand';
import somber from './beeld2/somber';
import werkdruk from './beeld2/werkdruk';
import ploegendienst from './beeld2/ploegendienst';
import heimwee from './beeld2/heimwee';
import alleen from './beeld2/alleen';
import verward from './beeld2/verward';
import voorzichtig from './beeld2/voorzichtig';
import wachten from './beeld2/wachten';
import haast from './beeld2/haast';

export default {
  ...calamiteitenverlof,
  ...ouderschapsverlof,
  ...zorgverlof,
  ...goedkeuren,
  ...verlopen,
  ...drukte,
  ...aanvraag,
  ...geboorteverlof,
  ...vrijvragen,
  ...herstellen,
  ...nietlekker,
  ...uitzieken,
  ...letsel,
  ...be_doorbetalen,
  ...spoed,
  ...permaand,
  ...somber,
  ...werkdruk,
  ...ploegendienst,
  ...heimwee,
  ...alleen,
  ...verward,
  ...voorzichtig,
  ...wachten,
  ...haast,
} as Record<string, () => JSX.Element>;
