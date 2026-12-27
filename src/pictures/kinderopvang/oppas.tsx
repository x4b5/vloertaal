import { nachtraam } from '../echt/figspul4';
import { ArmErbij } from '../handen';
import { prentenboek } from '../echt/boek';
import { plaid } from '../echt/zesentwintigste';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de oppas": the babysitter — in the evening at the child's home: Amina sits on the sofa next to the
  // toddler and reads it a picture book; the moon is in the window.
  'w.oppas': () => (
    <g strokeLinejoin="round">
      {/* The window with the moon */}
      {nachtraam()}
      {/* The back of the sofa */}
      <rect x="8" y="58" width="104" height="66" rx="10" fill={PAL.purple} />
      {/* Amina */}
      <Bust who="amina" x={40} y={106} scale={0.66} expr="pleased" bold />
      {/* The toddler next to her */}
      <ChildBust x={86} y={106} scale={0.5} age="toddler" skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.sky, PAL.skyShade]} expr="joy" />
      {/* The arms of the sofa, and one blanket over both their laps, out of the picture at the bottom */}
      <rect x="2" y="76" width="15" height="50" rx="6" fill={PAL.purpleLight} />
      <rect x="103" y="76" width="15" height="50" rx="6" fill={PAL.purpleShade} />
      {plaid()}
      {/* The open picture book between them */}
      <g transform="translate(32 43) scale(.52)">{prentenboek()}</g>
      <ArmErbij from={[24, 92]} elbow={[24, 102]} to={[32, 96]} w={11} pose="pinch" rotate={52} scale={0.44} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
