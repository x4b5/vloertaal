import { Plaats, Rusthand, Tafelarm } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import { WritingHand } from '../handwerk';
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
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* She writes the last point of her list; the pad lies flat on the table, the bag for tomorrow stands ready */}
      <Plaats who="amina" x={42} y={82} k={0.62}>
        <Bust who="amina" x={42} y={82} scale={0.62} expr="thinking" gaze={[0.2, 1]} bold />
      </Plaats>
      {tafelvlak()}
      <g transform="translate(107 62) scale(1.15)">{rugtasRood()}</g>
      <path d="M36 94H68L74 113H31Z" fill={PAL.brown} opacity=".3" transform="translate(1 1.200)" />
      <path d="M36 94H68L74 113H31Z" fill={PAL.white} />
      <path d="M36 94H68L69 97H35.200Z" fill={PAL.purple} />
      <path d="M38.500 100.500H38.700M37.500 104.800H37.700M36.500 109.500H36.700" stroke={PAL.purple} strokeWidth="2.400" />
      <path d="M42 100.500H58M41.500 104.800H53" stroke={PAL.navy} strokeWidth="1.700" />
      <Move kind="grow" grow={0.1}>
        <path d="M41 109.500H50" stroke={PAL.navy} strokeWidth="1.700" />
      </Move>
      <Rusthand x={22} y={100} s={0.38} rotate={26} skin={SKIN.amina} />
      <Tafelarm who="amina" x={42} y={82} scale={0.62} side="l" elbow={[20, 91]} to={[22.5, 99.500]} sleeve={[PAL.green, PAL.greenShade]} />
      <Move kind="turn" turn={-10} at={[66, 104]}>
        <WritingHand x={51} y={109.500} scale={0.4} rotate={-22} skin={SKIN.amina} arm={0} />
      </Move>
      <Tafelarm who="amina" x={42} y={82} scale={0.62} side="r" elbow={[66, 91]} to={[73, 105.500]} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
