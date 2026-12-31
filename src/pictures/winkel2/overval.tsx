import { ArmErbij } from '../handen';
import type { JSX } from 'react';
import { Bivakmuts, JAS } from '../leven/vreemde';
import { ExclaimMark } from '../kitMeer';
import { PAL, Shade } from '../kit';
import { handenOp } from '../reiken';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de overval": the robbery (someone takes money with threats) — round 8, 5 December 2026: on the
  // right Henk at the till, big, both hands up, afraid; on the left the stranger (a man we do not know)
  // with a black balaclava over his head (only an eye slit) holds up a money bag with a coin on it; a red
  // exclamation mark between them. No weapon and no violence shown: the raised hands and the mask tell it.
  'w.overval': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="henk" x={87} y={124} scale={0.53} emotion="afraid" reach={handenOp(87, 124, 0.53)} />
      <StrangerBust x={31} y={124} scale={0.62} trui={JAS} head={<Bivakmuts />} />
      {/* The money bag, his fist round its neck */}
      <g transform="translate(-15 31)">
        <Shade color={PAL.cardDark} opacity={1} at={[64, 80, 6, 16]}>
          <path d="M48 66Q46 60 54 60Q62 60 60 66Q66 72 64 80Q62 88 54 88Q46 88 44 80Q42 72 48 66Z" fill={PAL.card} />
        </Shade>
        <path d="M48 62Q54 66 60 62" fill="none" stroke={PAL.cardDark} strokeWidth="2.4" />
        <circle cx="54" cy="76" r="5" fill={PAL.yellow} stroke={PAL.yellowShade} strokeWidth="1.4" />
      </g>
      <ArmErbij from={[12, 109]} elbow={[16, 117]} to={[33, 97]} w={13} pose="grip" rotate={56} scale={0.46} sleeve={JAS} />
      <ExclaimMark x={60} y={22} size={20} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
