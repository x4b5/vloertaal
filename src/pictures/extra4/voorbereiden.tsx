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
      <path d="M16 82H62L68 98.5H8Z" fill={PAL.paperShade} transform="translate(0 1.400)" />
      <path d="M16 82H62L68 98.5H8Z" fill={PAL.white} />
      <path d="M16 82H62L63.2 85.2H14.5Z" fill={PAL.purple} />
      <path d="M18 88.4H18.2M16.6 91.9H16.8M15.2 95.5H15.4" stroke={PAL.purple} strokeWidth="2.8" />
      <path d="M22.5 88.4H40M21.2 91.9H36" stroke={PAL.navy} strokeWidth="1.900" />
      <Move kind="grow" grow={0.1}>
        <path d="M20 95.500H38" stroke={PAL.navy} strokeWidth="1.900" />
      </Move>
      <Leunmouw c={[PAL.green, PAL.greenShade]} d="M63 69.5C72 69 81.5 74 87 83C90.5 89 89.5 95 84 96.4C78 97.2 72.5 96.2 68 95.6L67.6 86C70 86.4 73 86.6 75 85.8C71 82.6 67 80 63.4 78.4Z" plooi="M75 85.8Q79 86.2 81.8 84.2M76.5 88.4Q81.5 89.4 85 86.8M66 73Q72 75 76 79" />
      <Move kind="turn" turn={-10} at={[70, 92]}>
        <WritingHand x={40} y={95.500} scale={0.45} rotate={-14} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={5} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
