import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shade, Shine, limb } from '../kit';
import { Bust } from '../bust';
import { Pose } from '../poses';

/** Raw pork: pale pink meat, its shade, and the creamy fat rim (not white: it must read on the card). */
const MEAT = '#e8a197';
const MEAT_SHADE = '#cf8076';
const FAT = '#f5dccb';
const FAT_SHADE = '#e2c1aa';
/** Pig pink, as w.varken (src/pictures/dieren/varken.tsx). */
const PINK = PAL.redLight;
const PINK_SHADE = '#d99a90';
const SNOUT = '#c97f74';

/** A prayer mat seen from above and in front: a flat rug with a border and short fringes at both ends. */
function Mat({ x, y, w, h, skew = 10 }: { x: number; y: number; w: number; h: number; skew?: number }) {
  const s = skew;
  return (
    <g>
      <path d={`M${x + s} ${y}H${x + w + s}L${x + w} ${y + h}H${x}Z`} fill={PAL.redShade} />
      <path d={`M${x + s + 3} ${y + 2}H${x + w + s - 3}L${x + w - 3} ${y + h - 2}H${x + 3}Z`} fill={PAL.red} />
      <path d={`M${x + s + 7} ${y + 4.2}H${x + w + s - 7}L${x + w - 7} ${y + h - 4.2}H${x + 7}Z`} fill="none" stroke={PAL.yellowShade} strokeWidth="1.4" />
      {/* Fringes */}
      <path d={Array.from({ length: 5 }, (_, i) => {
        const t = (i + 0.5) / 5;
        const lx = x + s * (1 - t) - 0.4;
        const ly = y + h * t;
        return `M${lx} ${ly}h-3.4`;
      }).join('') + Array.from({ length: 5 }, (_, i) => {
        const t = (i + 0.5) / 5;
        const rx = x + w + s * (1 - t) + 0.4;
        const ry = y + h * t;
        return `M${rx} ${ry}h3.4`;
      }).join('')} stroke={PAL.cardShade} strokeWidth="1.3" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "bidden": to pray — Jada kneels on a small red prayer mat, her eyes calmly closed, her hands
  // pressed together in front of her chest.
  'w.bidden': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={111} rx={48} ry={3.5} />
      <Mat x={10} y={92} w={92} h={18} skew={8} />
      {/* She sits on her heels, the hands together in front of her */}
      <Pose who="jada" x={46} y={83} s={1.36} lean={4} tilt={10} emotion="rest" thighFront
        near={[[19, 11.6], [-3, 13.4]]} far={[[17, 11.6], [-5, 13.4]]} nearFoot={160} farFoot={160}
        nearArm={[[9, -13], [18.6, -22]]} farArm={[[11, -13], [19.4, -23]]} />
    </g>
  ),

  // "de stilteruimte": the quiet room — a small calm room in soft light: a door with a round sign
  // (a face with a finger to its lips: "shh"), a chair, a rolled-up mat leaning in the corner, a
  // plant, a wall lamp with a warm glow.
  'w.stilteruimte': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The room: back wall and wooden floor */}
      <rect x="8" y="12" width="104" height="82" rx="2" fill="#e4dcef" />
      <path d="M8 86H112V94H8Z" fill="#d3c8e3" />
      <path d="M8 94H112L112 106Q112 108 110 108H10Q8 108 8 106Z" fill={PAL.wood} />
      <path d="M8 94H112V96.4H8Z" fill={PAL.woodShade} />
      {/* The soft light of the wall lamp */}
      <ellipse cx="66" cy="42" rx="24" ry="20" fill={PAL.yellowShine} opacity=".75" />
      <ellipse cx="66" cy="42" rx="13" ry="11" fill={PAL.yellowLight} opacity=".55" />
      <path d="M60 30H72L70 38H62Z" fill={PAL.yellow} />
      <rect x="64.6" y="26" width="2.8" height="4.6" fill={PAL.steelDark} />
      {/* The door with its "shh" sign: a face with a finger to its lips */}
      <Shade color={PAL.woodShade} opacity={1} at={[44, 60, 5, 40]}>
        <rect x="14" y="24" width="30" height="70" rx="1.5" fill={PAL.wood} />
      </Shade>
      <rect x="18" y="62" width="22" height="28" rx="1" fill="none" stroke={PAL.woodShade} strokeWidth="1.4" />
      <rect x="36" y="56" width="5" height="2.6" rx="1" fill={PAL.steelDark} />
      <circle cx="29" cy="41" r="11" fill={PAL.sky} />
      <circle cx="29" cy="41" r="8.4" fill={SKIN.henk[0]} />
      <path d="M25 38.4Q26.2 37.4 27.4 38.4M30.6 38.4Q31.8 37.4 33 38.4" fill="none" stroke={PAL.ink} strokeWidth="1.2" />
      <path d="M25.6 45H32.4" stroke={PAL.mouth} strokeWidth="1.5" />
      <path d={limb([29.2, 53], [29, 42.6], 3.6, 2.8)} fill={SKIN.henk[1]} />
      {/* The chair */}
      <g fill={PAL.blue}>
        <rect x="52" y="58" width="4.4" height="38" rx="1" fill={PAL.blueShade} />
        <rect x="52" y="74" width="24" height="4.4" rx="1" />
        <rect x="52" y="58" width="4.4" height="20" rx="1" />
        <rect x="54" y="78" width="3.4" height="18" rx="1" fill={PAL.blueShade} />
        <rect x="71.6" y="78" width="3.4" height="18" rx="1" fill={PAL.blueShade} />
      </g>
      {/* The plant on the floor */}
      <g>
        <path d="M86 80Q80 66 84 56Q91 66 88 80Z" fill={PAL.green} />
        <path d="M88 80Q90 64 97 58Q98 72 90 82Z" fill={PAL.greenShade} />
        <path d="M86 82Q77 76 75 68Q84 70 88 80Z" fill={PAL.leaf} />
        <path d="M80 80H95L93 97H82Z" fill={PAL.clay} />
        <path d="M89 80H95L93 97H89Z" fill={PAL.clayShade} />
      </g>
      {/* The rolled-up mat leaning in the corner */}
      <g transform="rotate(-8 106 97)">
        <rect x="100" y="54" width="10" height="43" rx="2" fill={PAL.red} />
        <rect x="106.4" y="54" width="3.6" height="43" rx="1" fill={PAL.redShade} />
        <path d="M100 62H110M100 89H110" stroke={PAL.yellowShade} strokeWidth="1.6" />
        <ellipse cx="105" cy="54" rx="5" ry="2.2" fill={PAL.redShade} />
        <path d="M102.4 54Q105 52.2 107.6 54" fill="none" stroke={PAL.red} strokeWidth="1.2" />
      </g>
    </g>
  ),

  // "de hoofddoek": the headscarf — Amina, friendly, in her purple headscarf, and next to her a
  // second headscarf in the same purple, neatly folded (soft layers, one corner hanging over the front).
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
      {[[80, 88.4], [106, 88.4], [80, 100.4], [106, 100.4], [88.6, 89], [97.4, 89]].map(([x, y]) => <circle key={x * 100 + y} cx={x} cy={y} r="1.1" fill={PAL.purpleLight} />)}
      </g>
    </g>
  ),

  // "het varkensvlees": pork — a raw pork chop (pink meat, a creamy fat rim, the bone) and two
  // rashers of streaky bacon on a wooden board; above them a pink pig's head from the front (the
  // animal it comes from).
  'w.varkensvlees': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={107} rx={50} ry={3.5} />
      {/* The board */}
      <path d="M8 66Q8 62 12 62H108Q112 62 112 66V98H8Z" fill={PAL.wood} />
      <path d="M8 98H112V102Q112 104 110 104H10Q8 104 8 102Z" fill={PAL.woodShade} />
      {/* The chop: fat rim, meat, the bone */}
      <path d="M14 82Q12 68 28 66Q44 64 54 72Q62 80 56 90Q48 100 30 98Q16 96 14 82Z" fill={FAT} />
      <path d="M50 74Q58 82 54 90Q47 99 30 97L32 93Q46 93 51 86Q54 80 50 74Z" fill={FAT_SHADE} />
      <path d="M19 82Q18 72 30 71Q42 70 49 76Q55 82 50 88Q44 94 31 93Q20 91 19 82Z" fill={MEAT} />
      <path d="M44 74Q52 79 50 87Q44 93 32 93Q44 88 44 74Z" fill={MEAT_SHADE} />
      <path d="M22 72L28 69.4L33 80L29.6 83Q26 84 24.6 81Z" fill="#efe2c8" />
      <path d="M28 69.4L33 80L30.6 82Z" fill="#d9c7a4" />
      {/* Two rashers of bacon: stripes of meat and fat */}
      {[0, 9].map((d) => (
        <g key={d} transform={`translate(${d} ${d * 0.6})`}>
          <path d="M64 72Q72 68 80 72T96 72Q102 69 106 71V79Q102 77 96 80T80 80Q72 76 64 80Z" fill={MEAT} />
          <path d="M64 74.6Q72 70.6 80 74.6T96 74.6Q102 71.6 106 73.6" fill="none" stroke={FAT} strokeWidth="2" />
          <path d="M64 78Q72 74 80 78T96 78Q102 75 106 77" fill="none" stroke={MEAT_SHADE} strokeWidth="1.4" />
        </g>
      ))}
      {/* The pig's head from the front */}
      <g transform="translate(60 28)">
        <path d="M-15 -8L-19 -22L-6 -15Z" fill={PINK_SHADE} />
        <path d="M15 -8L19 -22L6 -15Z" fill={PINK_SHADE} />
        <Shade color={PINK_SHADE} opacity={1} at={[20, 6, 8, 20]}>
          <ellipse cx="0" cy="0" rx="17" ry="15" fill={PINK} />
        </Shade>
        <circle cx="-6.6" cy="-3.6" r="1.9" fill={PAL.ink} />
        <circle cx="6.6" cy="-3.6" r="1.9" fill={PAL.ink} />
        <ellipse cx="0" cy="5" rx="8" ry="5.6" fill={SNOUT} />
        <ellipse cx="-2.8" cy="5" rx="1.4" ry="2.2" fill={PAL.clayShade} />
        <ellipse cx="2.8" cy="5" rx="1.4" ry="2.2" fill={PAL.clayShade} />
      </g>
      <Shine d="M14 66Q30 63.4 46 66" width={2.4} opacity={0.5} />
    </g>
  ),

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
