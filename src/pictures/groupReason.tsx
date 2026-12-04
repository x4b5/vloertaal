/**
 * Word pictures of "Waarom? Een reden geven" (u.reason, 4 December 2026): one file per word in
 * ./reason. The linking words (want, omdat, daarom, zodat) and the abstract words have no picture.
 */
import staking from './reason/staking';
import lekkeband from './reason/lekkeband';
import verslapen from './reason/verslapen';
import wekker from './reason/wekker';
import uitglijden from './reason/uitglijden';
import nat from './reason/nat';
import afzetten from './reason/afzetten';
import opvegen from './reason/opvegen';
import omlopen from './reason/omlopen';
import snappen from './reason/snappen';

export default {
  ...staking,
  ...lekkeband,
  ...verslapen,
  ...wekker,
  ...uitglijden,
  ...nat,
  ...afzetten,
  ...opvegen,
  ...omlopen,
  ...snappen,
};
