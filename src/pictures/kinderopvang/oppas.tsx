import { ArmErbij } from '../handen';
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
      <rect x="78" y="10" width="32" height="30" rx="3" fill={PAL.navy} />
      <path d="M94 10V40M78 25H110" stroke={PAL.mist} strokeWidth="2.6" />
      <path d="M86 14A7 7 0 1 0 93 23A5.4 5.4 0 1 1 86 14Z" fill={PAL.yellow} />
      {/* The back of the sofa */}
      <rect x="8" y="58" width="104" height="40" rx="10" fill={PAL.purple} />
      {/* Amina */}
      <Bust who="amina" x={40} y={106} scale={0.66} expr="pleased" bold />
      {/* The toddler next to her */}
      <ChildBust x={86} y={106} scale={0.5} age="toddler" skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.sky, PAL.skyShade]} expr="joy" />
      {/* The open picture book between them */}
      <path d="M44 84L62 80V100L44 104Z" fill={PAL.white} />
      <path d="M62 80L80 84V104L62 100Z" fill={PAL.paperShade} />
      <circle cx="53" cy="90" r="4" fill={PAL.red} />
      <path d="M66 96L71 88L76 97Z" fill={PAL.green} />
      <path d="M44 104L62 100L80 104V107L62 103L44 107Z" fill={PAL.red} />
      <ArmErbij from={[24, 94]} elbow={[24, 102]} to={[32, 99]} w={11} pose="pinch" rotate={52} scale={0.44} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      {/* The seat of the sofa and its arms */}
      <rect x="8" y="98" width="104" height="10" rx="4" fill={PAL.purpleShade} />
      <rect x="4" y="74" width="12" height="34" rx="5" fill={PAL.purpleLight} />
      <rect x="104" y="74" width="12" height="34" rx="5" fill={PAL.purpleShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
