import { gevouwenDoek } from '../echt/tiende';
import { bidkleed } from '../echt/figspul';
import { stilleKamer } from '../echt/spulletjes';
import { bladteken, groentebord, karbonade } from '../echt/zestiende';
import { varken } from '../echt/dieren';
import type { JSX } from 'react';
import { Hand, Ground, PAL, SKIN } from '../kit';
import { Bust } from '../bust';
import { PoseFrame, poseParts } from '../poses';

/** Amina on her heels on the prayer mat, in her socks: the shoes are off (the owner, 25 December 2026). */
function Bidder() {
  const p = poseParts({
    who: 'amina', x: 46, y: 83, lean: 4, tilt: 10, emotion: 'rest', near: [[19, 11.6], [-3, 13.4]], far: [[17, 11.6], [-5, 13.4]],
    hand: false, nearArm: [[7, -10.5], [20, -12.500]], farArm: [[10, -11.5], [26, -16.500]],
  });
  const sok = 'M3 8.6C-3 8 -10 9.8 -16 12.4C-20 14 -20.6 17.4 -17 17.9C-10 18.6 -3 18.2 3 17.8Z';
  return (
    <PoseFrame x={46} y={83} s={1.36}>
      {p.farArm}
      {p.farUpper}
      <path d={sok} fill={PAL.steel} transform="translate(-3 -1.500)" />
      {p.farShin}
      <path d={sok} fill={PAL.silver} />
      <path d="M-15.5 14.2C-13 13.4 -12 15.8 -13.5 17.6M-1 10.2Q-3 13.4 -1 17" fill="none" stroke={PAL.steel} strokeWidth=".9" />
      {p.nearShin}
      {p.nearUpper}
      {p.body}
      {p.nearArm}
    </PoseFrame>
  );
}

export default {
  // "bidden": to pray — Jada kneels on a small red prayer mat, her eyes calmly closed, her hands
  // pressed together in front of her chest.
  'w.bidden': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={111} rx={48} ry={3.5} />
      {bidkleed()}
      <Bidder />
      {/* Both hands open before the chest, the palms up */}
      <Hand pose="open" x={81} y={61} rotate={62} scale={0.34} skin={SKIN.amina} />
      <Hand pose="side" x={73} y={66} rotate={74} scale={0.36} skin={SKIN.amina} />
    </g>
  ),

  // "de stilteruimte": the quiet room — a small calm room in soft light: a door with a round sign
  // (a face with a finger to its lips: "shh"), a chair, a rolled-up mat leaning in the corner, a
  // plant, a wall lamp with a warm glow.
  'w.stilteruimte': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stilleKamer()}
    </g>
  ),
  'w.hoofddoek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="amina" x={42} y={112} scale={0.8} expr="pleased" bold />
      <g transform="translate(70 81) scale(.98)">{gevouwenDoek()}</g>
    </g>
  ),

  // "het varkensvlees": pork — a raw pork chop (pink meat, a creamy fat rim, the rib) on a wooden board;
  // behind it a pink pig (the animal it comes from).
  'w.varkensvlees': () => (
    <g>
      <g transform="translate(2 -9) scale(.5)">{varken()}</g>
      <g transform="translate(12 13) scale(.88)">{karbonade()}</g>
    </g>
  ),

  // "vegetarisch": vegetarian — a plate with only vegetables and rice (broccoli, tomato, carrot, peas)
  // and next to it a round green badge with a white leaf: no meat.
  'w.vegetarisch': () => (
    <g>
      {groentebord()}
      {bladteken()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
