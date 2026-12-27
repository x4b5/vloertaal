import { Mouwarm, schootNavy, schootRood, zitbank, zitbankLeuningen } from '../echt/aantafel';
import { nachtraam } from '../echt/figspul4';
import { prentenboek } from '../echt/boek';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de oppas": the babysitter — in the evening at the child's home: Amina sits on the sofa next to the
  // toddler and reads it a picture book; the moon is in the window.
  'w.oppas': () => (
    <g strokeLinejoin="round">
      {nachtraam()}
      {zitbank()}
      <Bust who="amina" x={42} y={104} scale={0.62} expr="pleased" bold />
      <ChildBust x={82} y={106} scale={0.5} age="toddler" skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.sky, PAL.skyShade]} expr="joy" />
      {/* Their knees toward us, the book on them */}
      <g transform="translate(42 104)">{schootNavy()}</g>
      <g transform="translate(83 107) scale(.7)">{schootRood()}</g>
      {zitbankLeuningen()}
      <g transform="translate(33 50) scale(.5)">{prentenboek()}</g>
      <Mouwarm from={[24, 86]} elbow={[17, 101]} to={[33, 100]} w={12} pose="velduim" rotate={70} scale={0.4} mirror skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
