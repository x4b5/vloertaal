/**
 * Word pictures of "Veiligheid op het werk" (u.safework, a basis unit, 23 November 2026): one file per
 * word in ./veilig2. PLACEHOLDERS for now (./placeholder.tsx); illustrators replace them one by one in
 * the house style. The signs are drawn without text: their colour and shape say what they are.
 * "alleen voor personeel" has no picture: it is only text on a door (29 November 2026).
 */
import verbodentoegang from './veilig2/verbodentoegang';
import oordoppen from './veilig2/oordoppen';
import hoogspanning from './veilig2/hoogspanning';
import pijl from './veilig2/pijl';
import stofmasker from './veilig2/stofmasker';
import giftig from './veilig2/giftig';
import bijtend from './veilig2/bijtend';
import drinkfles from './veilig2/drinkfles';
import opbergen from './veilig2/opbergen';
import dop from './veilig2/dop';
import ruiken from './veilig2/ruiken';
import blussen from './veilig2/blussen';
import blusdeken from './veilig2/blusdeken';
import openvuur from './veilig2/openvuur';
import brandslang from './veilig2/brandslang';
import werkvergunningveilig from './veilig2/werkvergunningveilig';
import beslotenruimte from './veilig2/beslotenruimte';
import gasmeting from './veilig2/gasmeting';
import mangatwacht from './veilig2/mangatwacht';
import signaalgever from './veilig2/signaalgever';
import hijsen from './veilig2/hijsen';

export default {
  ...verbodentoegang,
  ...oordoppen,
  ...hoogspanning,
  ...pijl,
  ...stofmasker,
  ...giftig,
  ...bijtend,
  ...drinkfles,
  ...opbergen,
  ...dop,
  ...ruiken,
  ...blussen,
  ...blusdeken,
  ...openvuur,
  ...brandslang,
  ...werkvergunningveilig,
  ...beslotenruimte,
  ...gasmeting,
  ...mangatwacht,
  ...signaalgever,
  ...hijsen,
};
