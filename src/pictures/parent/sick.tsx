import type { JSX } from 'react';
import { Bust } from '../bust';
import { ChildBust } from '../child';
import { Ground, PAL, SKIN, Shade, Shine } from '../kit';

/** A heart with its point at the bottom, (x, y) the dip at the top, w wide. */
function heartPath(x: number, y: number, w: number) {
  const h = w * 0.9;
  return `M${x} ${y + h}C${x - w * 0.12} ${y + h * 0.82} ${x - w / 2} ${y + h * 0.55} ${x - w / 2} ${y + h * 0.22}C${x - w / 2} ${y - h * 0.06} ${x - w * 0.2} ${y - h * 0.14} ${x} ${y + h * 0.06}C${x + w * 0.2} ${y - h * 0.14} ${x + w / 2} ${y - h * 0.06} ${x + w / 2} ${y + h * 0.22}C${x + w / 2} ${y + h * 0.55} ${x + w * 0.12} ${y + h * 0.82} ${x} ${y + h}Z`;
}

/** A germ: a green blob with short round-tipped spikes. */
function Germ({ x, y, r }: { x: number; y: number; r: number }) {
  const n = 7;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n + 0.3;
        return <path key={i} d={`M${x + Math.cos(a) * r * 0.6} ${y + Math.sin(a) * r * 0.6}L${x + Math.cos(a) * r * 1.45} ${y + Math.sin(a) * r * 1.45}`} stroke={PAL.greenShade} strokeWidth={r * 0.42} strokeLinecap="round" />;
      })}
      <circle cx={x} cy={y} r={r} fill={PAL.green} />
      <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.28} fill={PAL.lime} opacity=".8" />
    </g>
  );
}

/** A louse, enlarged: an oval body with a segmented back, a small head, six legs and two feelers. */
function Louse({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const leg = '#4a2a16';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-4 -3L-10 -7M-4.6 1L-11 1M-4 4.6L-9.6 9.4M4 -3L10 -7M4.6 1L11 1M4 4.6L9.6 9.4" stroke={leg} strokeWidth="2" fill="none" />
      <path d="M-1.6 -10.6L-4.4 -15M1.6 -10.6L4.4 -15" stroke={leg} strokeWidth="1.6" fill="none" />
      <ellipse cx="0" cy="-8.4" rx="3.2" ry="3" fill={PAL.brown} />
      <ellipse cx="0" cy="2" rx="6" ry="8.6" fill={PAL.cardDark} />
      <path d="M-4.4 1H4.4M-3.8 5.4H3.8" stroke={PAL.brown} strokeWidth="1.4" />
    </g>
  );
}

export default {
  // "de juf": the (female) primary-school teacher — Jada in front of a small green school board on
  // the right, pointing at the chalk dots on it (cf. de leraar: Henk, the board on the left).
  'w.juf': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The school board on its wooden frame, on the right */}
      <rect x="46" y="14" width="66" height="52" rx="4" fill={PAL.cardDark} />
      <rect x="50" y="18" width="58" height="44" rx="2" fill={PAL.ok} />
      <path d="M86 18H108V62H80Z" fill={PAL.okShade} opacity=".5" />
      <rect x="46" y="64" width="66" height="5" rx="2" fill={PAL.card} />
      {/* Chalk: three dots and two dots, and a wavy line under them */}
      {[64, 74, 84].map((cx) => <circle key={cx} cx={cx} cy="32" r="3.6" fill={PAL.white} opacity=".9" />)}
      {[69, 79].map((cx) => <circle key={cx} cx={cx} cy="44" r="3.6" fill={PAL.white} opacity=".9" />)}
      <path d="M60 54Q65 50 70 54T80 54T90 54T100 54" fill="none" stroke={PAL.white} strokeWidth="2.4" opacity=".75" />
      {/* Jada, pointing at the dots */}
      <Bust who="jada" x={38} y={120} scale={0.74} expr="pleased" bold reach={[{ side: 'r', pose: 'press', x: 76, y: 76, scale: 0.6, mirror: true, elbow: [88, 102] }]} />
    </g>
  ),

  // "de meester": the (male) primary-school teacher — Henk holds up an open picture book for the
  // class, reading aloud; a school counting frame (rekenrek, red and white beads) on the wall.
  'w.meester': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The counting frame on the wall, top left */}
      <rect x="10" y="12" width="40" height="30" rx="2.4" fill={PAL.wood} />
      <rect x="14" y="16" width="32" height="22" rx="1" fill={PAL.paper} />
      <path d="M14 22H46M14 32H46" stroke={PAL.steel} strokeWidth="1.6" />
      {[0, 1].map((row) => [0, 1, 2, 3, 4].map((i) => (
        <circle key={`${row}-${i}`} cx={18 + i * 4.6} cy={22 + row * 10} r="2.6" fill={i < 3 ? PAL.red : PAL.white} />
      )))}
      {/* Henk with the open book held up */}
      <Bust who="henk" x={50} y={120} scale={0.76} expr="pleased" bold reach={[{ side: 'r', pose: 'hold', x: 92, y: 88, scale: 0.6, elbow: [96, 112], hold: (
        <g>
          {/* The open book, its pages towards us */}
          <path d="M70 52L90 56V86L70 82Z" fill={PAL.white} />
          <path d="M90 56L110 52V82L90 86Z" fill={PAL.paperShade} />
          <path d="M68 50L90 54.6L112 50V84L90 88.6L68 84Z" fill={PAL.red} transform="translate(0 1.6)" opacity="1" />
          <path d="M70 52L90 56V86L70 82Z" fill={PAL.white} />
          <path d="M90 56L110 52V82L90 86Z" fill={PAL.paperShade} />
          <circle cx="80" cy="64" r="4.6" fill={PAL.yellow} />
          <path d="M74 78L80 70L86 79Z" fill={PAL.green} />
          <path d="M94 64H106M94 69H104M94 74H106" stroke={PAL.steel} strokeWidth="1.6" />
        </g>
      ) }]} />
    </g>
  ),

  // "thuisblijven": to stay at home — the child lies on the sofa under a blanket by the window; the
  // school bag stays by the closed front door.
  'w.thuisblijven': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={107} rx={52} ry={3.5} />
      {/* The closed front door on the left */}
      <rect x="8" y="16" width="30" height="90" rx="2" fill={PAL.woodShade} />
      <rect x="11" y="19" width="24" height="87" rx="1.4" fill={PAL.wood} />
      <rect x="15" y="25" width="16" height="22" rx="1.4" fill={PAL.woodShade} opacity=".55" />
      <circle cx="31" cy="66" r="2.4" fill={PAL.brass} />
      {/* The school bag left at the door */}
      <rect x="15" y="78" width="26" height="28" rx="4" fill={PAL.redShade} />
      <rect x="15" y="78" width="22" height="28" rx="4" fill={PAL.red} />
      <path d="M21 78Q21 71 28 71Q35 71 35 78" fill="none" stroke={PAL.redShade} strokeWidth="3" />
      <rect x="19" y="90" width="16" height="11" rx="2" fill={PAL.redShade} />
      <path d="M19 93H35" stroke={PAL.yellow} strokeWidth="2" />
      {/* The window with the sky */}
      <rect x="62" y="12" width="44" height="32" rx="2.4" fill={PAL.mist} />
      <rect x="65" y="15" width="38" height="26" rx="1" fill={PAL.ice} />
      <path d="M84 15V41M65 28H103" stroke={PAL.mist} strokeWidth="2.6" />
      {/* The sofa: back */}
      <rect x="46" y="56" width="70" height="32" rx="6" fill={PAL.blue} />
      {/* The child, lying with the head on a cushion */}
      <rect x="52" y="64" width="24" height="18" rx="4" fill={PAL.yellow} />
      <ChildBust x={66} y={98} scale={0.46} skin={SKIN.jada} hair="curls" tone="dark" shirt={[PAL.sky, PAL.skyShade]} emotion="rest" />
      {/* The blanket over the child */}
      <path d="M52 84Q58 78 70 80Q90 78 111 82V98H52Z" fill={PAL.orange} />
      <path d="M92 79Q102 80 111 82V98H92Z" fill={PAL.orangeShade} />
      <path d="M58 88Q74 85 90 88" fill="none" stroke={PAL.orangeLight} strokeWidth="2" />
      {/* The seat and the arms */}
      <rect x="46" y="94" width="70" height="12" rx="3" fill={PAL.blueShade} />
      <rect x="42" y="74" width="10" height="32" rx="3" fill={PAL.blueLight} />
      <rect x="110" y="74" width="8" height="32" rx="3" fill={PAL.blueShade} />
    </g>
  ),

  // "besmettelijk": contagious — a child sneezes; little green germs fly across to a second child.
  'w.besmettelijk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={30} y={114} scale={0.62} skin={SKIN.henk} hair="short" tone="red" shirt={[PAL.yellow, PAL.yellowShade]} emotion="sick" mouth="open" />
      <ChildBust x={92} y={114} scale={0.58} skin={SKIN.amina} hair="tails" tone="dark" lash shirt={[PAL.purple, PAL.purpleShade]} emotion="worried" look={[-1, 0]} />
      {/* The sneeze: spray lines from the mouth, the germs flying over */}
      <path d="M44 74L50 72M44 78L51 79M43 82L49 86" stroke={PAL.sky} strokeWidth="2.6" />
      <Germ x={56} y={66} r={4} />
      <Germ x={64} y={80} r={3.6} />
      <Germ x={72} y={58} r={4.6} />
      <Germ x={78} y={72} r={3.4} />
    </g>
  ),

  // "de luizen": head lice — the back of a child's head, fair hair; a fine metal lice comb drawn
  // through it, and three lice, enlarged, on the hair and the comb.
  'w.luizen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The shoulders and the neck */}
      <path d="M14 116Q16 96 40 92H80Q104 96 106 116Z" fill={PAL.sky} />
      <path d="M86 93Q104 97 106 116H90Z" fill={PAL.skyShade} />
      <rect x="50" y="80" width="20" height="16" rx="4" fill={SKIN.bram[1]} />
      {/* The ears */}
      <ellipse cx="22" cy="62" rx="6" ry="9" fill={SKIN.bram[0]} />
      <ellipse cx="98" cy="62" rx="6" ry="9" fill={SKIN.bram[1]} />
      {/* The hair from behind */}
      <Shade color="#b8872c" opacity={1} at={[98, 60, 16, 44]}>
        <path d="M24 56C24 30 40 16 60 16C80 16 96 30 96 56C96 72 90 84 76 88H44C30 84 24 72 24 56Z" fill="#d6a548" />
      </Shade>
      <path d="M60 18C56 36 58 60 52 86M44 24C38 44 38 66 42 86M76 24C82 44 82 66 78 86" fill="none" stroke="#b8872c" strokeWidth="1.6" />
      <Shine d="M34 36Q38 26 48 22" color={PAL.yellowShine} width={3} opacity={0.6} />
      {/* Two lice on the hair */}
      <Louse x={44} y={58} s={1} rot={-20} />
      <Louse x={70} y={72} s={0.9} rot={15} />
      {/* The lice comb across the top: a handle and long fine teeth */}
      <g transform="rotate(-24 84 32)">
        <rect x="60" y="22" width="52" height="10" rx="2" fill={PAL.sky} />
        <rect x="60" y="28" width="52" height="4" rx="1" fill={PAL.skyShade} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${63 + i * 3.6} 32V48`} stroke={PAL.steelDark} strokeWidth="1.6" />)}
      </g>
      <Louse x={96} y={22} s={0.9} rot={40} />
    </g>
  ),

  // "beterschap": get well soon — a get-well card with a red heart on its front, and a bunch of
  // flowers in paper next to it.
  'w.beterschap': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={104} rx={48} ry={4} />
      {/* The card, standing, a little open */}
      <path d="M62 34L100 26V102L62 104Z" fill={PAL.paperShade} />
      <Shade color={PAL.paperShade} opacity={1} at={[110, 66, 10, 40]}>
        <path d="M58 32L96 38V104L58 100Z" fill={PAL.white} />
      </Shade>
      <path d={heartPath(77, 54, 28)} fill={PAL.redShade} transform="translate(1 2)" />
      <path d={heartPath(77, 54, 28)} fill={PAL.red} />
      <Shine d="M68 60Q68 56 72 55" width={2.6} opacity={0.6} />
      {/* The bunch of flowers */}
      <path d="M30 70L22 50M34 68L34 44M38 70L48 52" stroke={PAL.greenShade} strokeWidth="2.6" />
      <path d="M26 62Q18 60 16 52Q24 52 28 60Z" fill={PAL.green} />
      <path d="M42 62Q50 62 54 56Q46 54 40 60Z" fill={PAL.green} />
      {[[22, 46, PAL.red], [34, 38, PAL.yellow], [48, 48, PAL.purple]].map(([cx, cy, c]) => (
        <g key={String(cx)}>
          {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={(cx as number) + Math.cos((a * Math.PI) / 180) * 4.6} cy={(cy as number) + Math.sin((a * Math.PI) / 180) * 4.6} r="4" fill={c as string} />)}
          <circle cx={cx as number} cy={cy as number} r="3" fill={c === PAL.yellow ? PAL.orange : PAL.yellow} />
        </g>
      ))}
      {/* The paper round the stems */}
      <path d="M18 64H52L40 104H30Z" fill={PAL.ice} />
      <path d="M40 64H52L40 104H36Z" fill={PAL.sky} opacity=".45" />
      <path d="M26.6 80H43.4L42.2 85H27.8Z" fill={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
