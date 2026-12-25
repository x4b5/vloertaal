import { KindArm } from '../kindarm';
import type { JSX } from 'react';
import { Move, PAL, SKIN } from '../kit';
import { ChildHead } from '../child';
import { Bust } from '../bust';

export default {
  // "het boertje": the burp — Amina holds a baby upright against her shoulder and pats its back; the
  // baby (child.tsx, age 'baby'), eyes shut, lets out a little burp: a puff of three small bubbles
  // from its round mouth.
  // On the intro card her hand pats the baby's back, then the puff appears (three rounds: pat, pat, pat).
  'w.boertje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Her hand patting the baby's back, her arm from the shoulder (6 December 2026); the baby (the
          style-B baby of child.tsx) against her shoulder, between her body and her hand: its romper,
          its arm over her shoulder, then its head with the eyes shut and the mouth round */}
      <Bust who="amina" x={46} y={128} scale={0.84} expr="pleased" bold reach={[{ side: 'r', pose: 'side', x: 95, y: 104, rotate: -66, scale: 0.5, elbow: [108, 120], move: { kind: 'fast', turn: 14 }, under: (
        <g transform="translate(-6 6)">
          {/* The little body leans on her: the round back, the nappy under the romper, the legs pulled up */}
          <path d="M92 100Q101 101 103.500 107Q104 112 98.500 113.500Q92 114 88 110Z" fill={PAL.blueLight} />
          <path d="M103 107.500Q108.500 106.500 109.500 111.500Q109 115.500 104 115Q100 114.500 100 111Z" fill={PAL.white} />
          <path d="M76 77Q81 72.500 88.500 74Q95.500 78 98 88Q101.500 98 98.500 107Q94 115.500 83 115Q73.500 114 71.500 105Q70 88 76 77Z" fill={PAL.ice} />
          <path d="M95 82Q99.500 92 97.500 104Q94 113 84 114.600Q94.500 115 98.500 107Q101.500 98 98 88Q96.500 84 95 82Z" fill={PAL.sky} opacity=".5" />
          <path className="pic-fine" d="M74 101Q84 106 97.500 101M80 79Q82 84 79 89" fill="none" stroke={PAL.sky} strokeWidth="1.1" opacity=".7" />
          <KindArm van={[79, 82]} elleboog={[70, 87]} pols={[63, 83]} w={6.4} shirt={[PAL.ice, PAL.blueLight]} skin={SKIN.bram} />
          <ChildHead x={83} y={78} s={0.52} age="baby" hair="baby" tone="brown" skin={SKIN.bram} emotion="rest" mouth="o" bold />
        </g>
      ) }]} />
      {/* The burp */}
      <Move kind="show">
        <path d="M99 74Q104 71 108 74M101 66Q107 61 113 65M99 58Q103 51 110 53" fill="none" stroke={PAL.sky} strokeWidth="3" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
