import { WritingHand } from '../handwerk';
import { Leunmouw } from '../samen';
import { rugtasRood } from '../echt/bijmensen';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Move, PAL, SKIN } from '../kit';

export default {
  // "voorbereiden": to prepare (to get ready for something) — Amina at home at a small table writes a
  // short list on a notepad before the talk: three points, each a dot and a line (no text).
  // On the intro card her hand writes the third point of the list from left to right (three rounds:
  // writing).
  'w.voorbereiden': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* She writes the last point of her list; the pad lies flat on the table, the bag for tomorrow stands ready */}
      <Bust who="amina" x={42} y={94} scale={0.72} expr="thinking" gaze={[-0.2, 1]} bold />
      <rect x="4" y="84" width="112" height="20" rx="2.500" fill={PAL.card} />
      <rect x="4" y="99" width="112" height="7" rx="1.600" fill={PAL.cardShade} />
      <g transform="translate(112 54) scale(1.3)">{rugtasRood()}</g>
      <path d="M16 82H62L68 98.500H8Z" fill={PAL.paperShade} transform="translate(0 1.400)" />
      <path d="M16 82H62L68 98.500H8Z" fill={PAL.white} />
      <path d="M16 82H62L63.200 85.200H14.500Z" fill={PAL.purple} />
      <path d="M18 88.400H18.200M16.600 91.900H16.800M15.200 95.500H15.400" stroke={PAL.purple} strokeWidth="2.8" />
      <path d="M22.500 88.400H40M21.200 91.900H36" stroke={PAL.navy} strokeWidth="1.900" />
      <Move kind="grow" grow={0.1}>
        <path d="M20 95.500H38" stroke={PAL.navy} strokeWidth="1.900" />
      </Move>
      <Leunmouw c={[PAL.green, PAL.greenShade]} d="M63 69.500C72 69 81.500 74 87 83C90.500 89 89.500 95 84 96.400C78 97.200 72.500 96.200 68 95.600L67.600 86C70 86.400 73 86.600 75 85.800C71 82.600 67 80 63.400 78.400Z" plooi="M75 85.800Q79 86.200 81.800 84.200M76.500 88.400Q81.500 89.400 85 86.800M66 73Q72 75 76 79" />
      <Move kind="turn" turn={-10} at={[70, 92]}>
        <WritingHand x={40} y={95.500} scale={0.45} rotate={-14} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={5} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
