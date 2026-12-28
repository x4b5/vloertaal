import { KindArm } from '../kindarm';
import type { JSX } from 'react';
import { Move, PAL, SKIN } from '../kit';
import { ChildHead } from '../child';
import { Reikt } from '../reikt';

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
      <Reikt ms={3200} momenten={[[0, {}], [0.12, { zwenk: 16 }], [0.22, {}], [0.34, { zwenk: 16 }], [0.44, {}], [0.56, { zwenk: 16 }], [0.66, {}], [0.78, { zwenk: 14 }], [0.88, {}]]} who="amina" x={46} y={128} scale={0.84} expr="pleased" bold reach={[{ side: 'r', pose: 'side', x: 95, y: 104, rotate: -66, scale: 0.5, elbow: [108, 120], under: (
        <g transform="translate(-6 6)">
          {/* The little body leans on her: the round back, the nappy under the romper, the legs pulled up */}
          <path d="M92 100Q101 101 103.5 107Q104 112 98.5 113.5Q92 114 88 110Z" fill={PAL.blueLight} />
          <path d="M103 107.5Q108.5 106.5 109.5 111.5Q109 115.5 104 115Q100 114.5 100 111Z" fill={PAL.white} />
          <path d="M76 77Q81 72.5 88.5 74Q95.5 78 98 88Q101.5 98 98.5 107Q94 115.5 83 115Q73.5 114 71.5 105Q70 88 76 77Z" fill={PAL.ice} />
          <path d="M95 82Q99.5 92 97.5 104Q94 113 84 114.6Q94.5 115 98.5 107Q101.5 98 98 88Q96.5 84 95 82Z" fill={PAL.sky} opacity=".5" />
          <path className="pic-fine" d="M74 101Q84 106 97.5 101M80 79Q82 84 79 89" fill="none" stroke={PAL.sky} strokeWidth="1.1" opacity=".7" />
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
