import type { JSX } from 'react';
import { Move, PAL, SKIN, Shade, limb } from '../kit';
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
          <Shade color={PAL.sky} opacity={0.55} at={[98, 92, 7, 26]}>
            <path d="M73.4 80Q73.8 73.4 80 72.8H88Q94.2 73.4 94.6 80L95.8 106Q96 112 90 112H78.2Q72.2 112 72.4 106Z" fill={PAL.ice} />
          </Shade>
          <path d={limb([76, 80], [68.6, 84], 5.4, 4.6)} fill={PAL.ice} />
          <path d={limb([68.6, 84], [65.6, 85.2], 4.2, 3.8)} fill={SKIN.bram[0]} />
          <ChildHead x={84} y={76} s={0.52} age="baby" hair="baby" tone="brown" skin={SKIN.bram} emotion="rest" mouth="o" bold />
        </g>
      ) }]} />
      {/* The burp */}
      <Move kind="show">
        <g fill={PAL.ice}>
          <circle cx="93.4" cy="72" r="3.2" />
          <circle cx="99.4" cy="62" r="4.4" />
          <circle cx="97.4" cy="48.6" r="5.6" />
        </g>
        <g fill="none" stroke={PAL.sky} strokeWidth="1.6">
          <circle cx="93.4" cy="72" r="3.2" />
          <circle cx="99.4" cy="62" r="4.4" />
          <circle cx="97.4" cy="48.6" r="5.6" />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
