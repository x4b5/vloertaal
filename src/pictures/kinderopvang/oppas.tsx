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
      {/* The seat of the sofa, its arms and feet, and their legs over the edge */}
      <path d="M16 106V113M104 106V113" stroke={PAL.wood} strokeWidth="4" />
      <rect x="8" y="98" width="104" height="10" rx="4" fill={PAL.purpleShade} />
      <rect x="4" y="74" width="12" height="34" rx="5" fill={PAL.purpleLight} />
      <rect x="104" y="74" width="12" height="34" rx="5" fill={PAL.purpleShade} />
      {[32, 49].map((x) => (
        <g key={x}>
          <path d={`M${x - 7} 101Q${x - 7} 95 ${x} 95Q${x + 7} 95 ${x + 7} 101V114H${x - 7}Z`} fill={PAL.navyLight} />
          <path d={`M${x - 7} 117Q${x - 7} 112 ${x} 112Q${x + 7} 112 ${x + 7} 117Z`} fill={PAL.slateDark} />
        </g>
      ))}
      {[80, 91].map((x) => (
        <g key={x}>
          <path d={`M${x - 4.4} 100Q${x - 4.4} 96 ${x} 96Q${x + 4.4} 96 ${x + 4.4} 100V107H${x - 4.4}Z`} fill={PAL.orange} />
          <rect x={x - 4.6} y="105" width="9.2" height="6" rx="2.6" fill={PAL.red} />
        </g>
      ))}
      {/* The open picture book between them */}
      <path d="M44 80L62 76V96L44 100Z" fill={PAL.white} />
      <path d="M62 76L80 80V100L62 96Z" fill={PAL.paperShade} />
      <circle cx="53" cy="86" r="4" fill={PAL.red} />
      <path d="M66 92L71 84L76 93Z" fill={PAL.green} />
      <path d="M44 100L62 96L80 100V103L62 99L44 103Z" fill={PAL.red} />
      <ArmErbij from={[24, 92]} elbow={[24, 102]} to={[32, 96]} w={11} pose="pinch" rotate={52} scale={0.44} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
