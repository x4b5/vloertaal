import { pompfles } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Sparkle, Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "desinfecteren": to disinfect (to kill germs) — a white pump bottle of disinfectant with a blue label
  // and a red cross; a drop falls from its nozzle into an open hand held under it, in front of the bottle; sparkles: clean.
  // On the intro card the drop falls into the hand: three rounds (you do it every time you go in).
  'w.desinfecteren': () => (
    <g strokeLinejoin="round">
      <g transform="translate(-8 0)">{pompfles()}</g>
      {/* The flat hand under the nozzle, palm up (the side pose of 5 December 2026, as in "koelen") */}
      <Hand pose="palm" x={76} y={91} rotate={-94} scale={0.8} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} arm={60} />
      {/* The drop */}
      <g transform="translate(-11 2)">
      <Move kind="drop" dy={-24}>
        <path d="M66 52Q66 58 70 64A6 6 0 1 1 62 64Q66 58 66 52Z" fill={PAL.ice} />
        <path d="M66 58Q70 62 70 66" fill="none" stroke={PAL.sky} strokeWidth="2" strokeLinecap="round" />
      </Move>
      </g>
      <Sparkle x={94} y={46} r={7} color={PAL.sky} />
      <Sparkle x={104} y={60} r={4.5} color={PAL.ice} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
