import { bidkleed } from '../echt/figspul';
import { stilleKamer } from '../echt/spulletjes';
import { varkensvlees } from '../echt/huisraad';
import type { JSX } from 'react';
import { Hand, Ground, PAL, SKIN, limb } from '../kit';
import { Bust } from '../bust';
import { PoseFrame, poseParts } from '../poses';

/** Amina on her heels on the prayer mat, in her socks: the shoes are off (the owner, 25 December 2026). */
function Bidder() {
  const p = poseParts({
    who: 'amina', x: 46, y: 83, lean: 4, tilt: 10, emotion: 'rest', near: [[19, 11.6], [-3, 13.4]], far: [[17, 11.6], [-5, 13.4]],
    hand: false, nearArm: [[7, -10.5], [20, -12.500]], farArm: [[10, -11.5], [26, -16.500]],
  });
  const sok = 'M3 8.600C-3 8 -10 9.800 -16 12.400C-20 14 -20.600 17.400 -17 17.900C-10 18.600 -3 18.200 3 17.800Z';
  return (
    <PoseFrame x={46} y={83} s={1.36}>
      {p.farArm}
      {p.farUpper}
      <path d={sok} fill={PAL.steel} transform="translate(-3 -1.500)" />
      {p.farShin}
      <path d={sok} fill={PAL.silver} />
      <path d="M-15.500 14.200C-13 13.400 -12 15.800 -13.500 17.600M-1 10.200Q-3 13.400 -1 17" fill="none" stroke={PAL.steel} strokeWidth=".9" />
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
      <Ground cx={93} cy={104.6} rx={23} ry={3} />
      {/* The folded scarf: soft layers of purple cloth, one corner hanging over the front */}
      <g transform="translate(93 104) scale(1.18) translate(-93 -104)">
      <path d="M74 88Q74 83 79 83.4Q93 82 107 83.4Q112 83 112 88L111.4 99Q111 104 106 104H80Q75 104 74.6 99Z" fill={PAL.purple} />
      <path d="M96 83L107 83.4Q112 83 112 88L111.4 99Q111 104 106 104H98Z" fill={PAL.purpleShade} opacity=".6" />
      <path d="M74.4 92Q93 94.6 111.8 92M74.6 97.6Q93 100.2 111.6 97.6" fill="none" stroke={PAL.purpleShade} strokeWidth="1.3" />
      <path d="M76 83.6Q93 81 110 83.6" fill="none" stroke={PAL.purpleLight} strokeWidth="1.6" />
      <path d="M83 84Q93 86 103 84L95 100Q93 102.4 91 100Z" fill={PAL.purpleLight} />
      <path d="M93 85.6L93.6 99" fill="none" stroke={PAL.purple} strokeWidth="1" opacity=".7" />
      </g>
    </g>
  ),

  // "het varkensvlees": pork — a raw pork chop (pink meat, a creamy fat rim, the bone) and two
  // rashers of streaky bacon on a wooden board; above them a pink pig's head from the front (the
  // animal it comes from).
  'w.varkensvlees': varkensvlees,

  // "vegetarisch": vegetarian — a plate with only vegetables (broccoli, tomato, carrot sticks, peas)
  // and next to it a round green badge with a white leaf: no meat.
  'w.vegetarisch': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={54} cy={102} rx={46} ry={4} />
      {/* The plate, a little from above */}
      <ellipse cx="54" cy="80" rx="46" ry="20" fill={PAL.paperShade} />
      <ellipse cx="54" cy="78" rx="46" ry="20" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.4" />
      <ellipse cx="54" cy="78" rx="32" ry="13" fill={PAL.paper} />
      {/* Carrot sticks */}
      <path d={limb([26, 84], [44, 74], 5, 3.4)} fill={PAL.orange} />
      <path d={limb([30, 89], [48, 80], 5, 3.4)} fill={PAL.orangeShade} />
      {/* Tomato halves */}
      <circle cx="70" cy="84" r="8" fill={PAL.red} />
      <circle cx="70" cy="84" r="5.6" fill="#e86a5e" />
      {[[67.6, 82.4], [72.4, 82.4], [67.6, 85.8], [72.4, 85.8]].map(([x, y]) => <ellipse key={x * 100 + y} cx={x} cy={y} rx="1" ry="1.4" fill={PAL.yellowLight} />)}
      {/* Broccoli */}
      <path d="M54 80L52 70H60L58 80Z" fill={PAL.lime} />
      <circle cx="48" cy="66" r="7" fill={PAL.green} />
      <circle cx="62" cy="65" r="7.4" fill={PAL.greenShade} />
      <circle cx="55" cy="60" r="8" fill={PAL.green} />
      <circle cx="52" cy="58" r="2.4" fill={PAL.leaf} opacity=".8" />
      {/* Peas */}
      {[[80, 72], [85, 75], [79, 77]].map(([x, y]) => <circle key={x * 100 + y} cx={x} cy={y} r="2.6" fill={PAL.leaf} />)}
      {/* The green leaf badge */}
      <g transform="translate(94 30)">
        <circle r="18" fill={PAL.green} />
        <path d="M-9 9Q-10 -8 9 -10Q10 9 -9 9Z" fill={PAL.white} />
        <path d="M-9 9L4 -4" stroke={PAL.green} strokeWidth="1.8" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
