/**
 * Word pictures of the second Techniek unit "Elektra, leidingen en metaal" (21 November 2026):
 * four lessons (Elektra aanleggen, Meten en veilig werken, Leidingen en water, Metaal bewerken),
 * one file per word in ./techniek. The lessons themselves are not in the course yet; the pictures
 * wait for them.
 */
import draad from './techniek/draad';
import stopcontact from './techniek/stopcontact';
import schakelaar from './techniek/schakelaar';
import kabelgoot from './techniek/kabelgoot';
import multimeter from './techniek/multimeter';
import spanningzoeker from './techniek/spanningzoeker';
import meterkast from './techniek/meterkast';
import zekering from './techniek/zekering';
import hangslot from './techniek/hangslot';
import aardedraad from './techniek/aardedraad';
import buis from './techniek/buis';
import koppeling from './techniek/koppeling';
import teflontape from './techniek/teflontape';
import vijl from './techniek/vijl';
import braam from './techniek/braam';

export default {
  ...draad,
  ...stopcontact,
  ...schakelaar,
  ...kabelgoot,
  ...multimeter,
  ...spanningzoeker,
  ...meterkast,
  ...zekering,
  ...hangslot,
  ...aardedraad,
  ...buis,
  ...koppeling,
  ...teflontape,
  ...vijl,
  ...braam,
};
