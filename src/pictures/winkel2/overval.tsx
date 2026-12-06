import type { JSX } from 'react';
import { ExclaimMark, PAL, Shade } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de overval": the robbery (someone takes money with threats) — round 8, 5 December 2026: on the
  // right Henk at the till, big, both hands up, afraid; on the left the stranger (a man we do not know)
  // with a black balaclava over his head (only an eye slit) holds up a money bag with a coin on it; a red
  // exclamation mark between them. No weapon and no violence shown: the raised hands and the mask tell it.
  'w.overval': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="henk" x={84} y={124} scale={0.74} emotion="afraid" arms="raised" />
      <StrangerBust x={30} y={124} scale={0.62} />
      {/* The balaclava over his head, in the bust's own box */}
      <g transform="translate(30 124) scale(.62) translate(-60 -134)">
        <path d="M32 62Q30 18 60 16Q90 18 88 62Q88 92 74 98H46Q32 92 32 62Z" fill={PAL.ink} stroke={PAL.steel} strokeWidth="2.4" paintOrder="stroke" />
        <rect x="40" y="52" width="40" height="15" rx="2" fill="#ebb590" />
        <circle cx="50" cy="59.5" r="3.2" fill={PAL.ink} />
        <circle cx="70" cy="59.5" r="3.2" fill={PAL.ink} />
      </g>
      {/* The money bag in his hand */}
      <g transform="translate(-8 16)">
        <Shade color={PAL.cardDark} opacity={1} at={[64, 80, 6, 16]}>
          <path d="M48 66Q46 60 54 60Q62 60 60 66Q66 72 64 80Q62 88 54 88Q46 88 44 80Q42 72 48 66Z" fill={PAL.card} />
        </Shade>
        <path d="M48 62Q54 66 60 62" fill="none" stroke={PAL.cardDark} strokeWidth="2.4" />
        <circle cx="54" cy="76" r="5" fill={PAL.yellow} stroke={PAL.yellowShade} strokeWidth="1.4" />
      </g>
      <ExclaimMark x={60} y={22} size={20} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
