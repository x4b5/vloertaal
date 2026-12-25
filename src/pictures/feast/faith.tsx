import { bidkleed } from '../echt/figspul';
import { stilleKamer } from '../echt/spulletjes';
import { varkensvlees } from '../echt/huisraad';
import type { JSX } from 'react';
import { Hand, Ground, PAL, SKIN, limb } from '../kit';
import { Bust } from '../bust';
import { Pose } from '../poses';

export default {
  // "bidden": to pray — Jada kneels on a small red prayer mat, her eyes calmly closed, her hands
  // pressed together in front of her chest.
  'w.bidden': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={111} rx={48} ry={3.5} />
      {bidkleed()}
      {/* She sits on her heels, the hands together in front of her */}
      <Pose who="amina" x={46} y={83} s={1.36} lean={4} tilt={10} emotion="rest" thighFront
        near={[[19, 11.6], [-3, 13.4]]} far={[[17, 11.6], [-5, 13.4]]} nearFoot={160} farFoot={160}
        hand={false} nearArm={[[9, -13], [18.500, -24]]} farArm={[[12, -14], [21.500, -25]]} />
      {/* Both hands open in front of her, as in a prayer */}
      <Hand pose="open" x={76} y={48.500} rotate={24} scale={0.36} skin={SKIN.amina} mirror />
      <Hand pose="side" x={71.500} y={50} rotate={22} scale={0.36} skin={SKIN.amina} />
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
