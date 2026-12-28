import { Armen, Plaats, Tafelarm } from './echt/tafelmens';
import { tafelvlak } from './echt/aantafel';
import { klokNavy } from './echt/dertigste';
import { formulierTafel } from './echt/vierde';
import { Biljet } from './echt/biljet';
import { slaapkamer, stadhuis } from './echt/gangen';
import { kantoorpand } from './echt/spulletjes';
import { Munt, Telefoon, Zon } from './echt/vast';
import { Huis, PANNEN, WIT } from './echt/huis';
import { JAS, VreemdeKop } from './leven/vreemde';
import { BustBody } from './bustBody';
import type { JSX, ReactNode } from 'react';
import { Kop } from './leven/kop';
import type { CharacterId } from '../components/Characters';
import { Arrow, Calendar } from './kitMeer';
import { Motion, Ground, Hand, Move, PAL, SKIN, Shade, Shine } from './kit';
import { Bubble, Clock } from './kitMeer';
import { HardHat } from './gear';
import { Bust } from './bust';
import { WritingHand } from './handwerk';

/** Word pictures, group 10 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

const r1 = (n: number) => Math.round(n * 10) / 10;
const TINT = '#e3f5ff';
const BURGUNDY = '#9c2b1c';
const BURGUNDY_DARK = '#7a1f13';

/** A sheet of paper: light fill, grey shade on the right, a depth edge underneath. */
function Paper({ x, y, w, h, rot = 0, fill = PAL.paper, children }: {
  x: number; y: number; w: number; h: number; rot?: number; fill?: string; children?: ReactNode;
}) {
  return (
    <g transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined}>
      <rect x={x} y={y + 4} width={w} height={h} rx="5" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[x + w + 4, y + h / 2, 12, h]}>
        <rect x={x} y={y} width={w} height={h} rx="5" fill={fill} />
      </Shade>
      {children}
    </g>
  );
}

/** Grey "text" lines on paper: one per width, starting at x, from y0 down with `gap`. */
function Lines({ x, y0, widths, gap = 8, color = PAL.line, width = 3.2 }: {
  x: number; y0: number; widths: number[]; gap?: number; color?: string; width?: number;
}) {
  return <path d={widths.map((w, i) => `M${x} ${r1(y0 + i * gap)}h${w}`).join('')} stroke={color} strokeWidth={width} strokeLinecap="round" />;
}

/** The euro sign as strokes, centred on (cx, cy), `s` = radius of the C. */
function EuroSign({ cx, cy, s, color, width }: { cx: number; cy: number; s: number; color: string; width?: number }) {
  const w = width ?? Math.max(2.4, s * 0.32);
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
}

/** A little house: clay roof, light wall, wooden door. (x, y) = middle of the bottom; `s` = scale (44 wide at 1). */
const House = ({ x, y, s = 1, door = PAL.wood }: { x: number; y: number; s?: number; door?: string }) => <Huis x={x} y={y} s={s * 0.88} muur={WIT} dak={PANNEN} deur={door} />;

/** A small person icon (head and shoulders, flat). */
function PersonIcon({ x, y, s = 1, color = PAL.navy }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <circle cx="0" cy="-22" r="9" />
      <path d="M-16 0C-16 -8 -9 -12 0 -12C9 -12 16 -8 16 0Z" />
    </g>
  );
}

/** A signature squiggle starting at (x, y). */
function Signature({ x, y, color = PAL.navy }: { x: number; y: number; color?: string }) {
  return (
    <path
      d={`M${x} ${y}c3 -10 6 -12 7 -6s-4 9 1 6 5 -9 8 -6 2 7 6 3 4 -5 7 -2`}
      fill="none"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** A small job card: paper with a job icon on top and two lines. */
function JobCard({ x, y, icon, rot = 0 }: { x: number; y: number; icon: 'hat' | 'box' | 'leaf'; rot?: number }) {
  return (
    <Paper x={x} y={y} w={28} h={32} rot={rot}>
      {icon === 'hat' && <HardHat x={x + 14} y={y + 16} s={0.22} />}
      {icon === 'box' && (
        <g>
          <rect x={x + 6} y={y + 6} width="16" height="12" rx="1.5" fill={PAL.card} />
          <rect x={x + 6} y={y + 6} width="16" height="3.5" rx="1.5" fill={PAL.cardShade} />
          <rect x={x + 12.5} y={y + 6} width="3" height="6" fill="#f6dcae" />
        </g>
      )}
      {icon === 'leaf' && (
        <g>
          <path d={`M${x + 14} ${y + 19}V${y + 10}`} stroke={PAL.greenShade} strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx={x + 9.5} cy={y + 10} rx="5.5" ry="3.2" fill={PAL.leaf} transform={`rotate(-30 ${x + 9.5} ${y + 10})`} />
          <ellipse cx={x + 18.5} cy={y + 9} rx="5.5" ry="3.2" fill={PAL.green} transform={`rotate(30 ${x + 18.5} ${y + 9})`} />
        </g>
      )}
      <Lines x={x + 6} y0={y + 23} widths={[16, 11]} gap={5} width={2.4} />
    </Paper>
  );
}

/** A CV sheet: photo of a cast member top left, name lines, then two sections. */
function CvSheet({ x, y, w, h, who = 'jada', rot = 0, id }: {
  x: number; y: number; w: number; h: number; who?: CharacterId; rot?: number; id: string;
}) {
  const pw = w * 0.36;
  const ph = pw * 1.18;
  const px = x + w * 0.12;
  const py = y + h * 0.09;
  const s = (pw * 1.05) / 60;
  const lx = px + pw + w * 0.08;
  const lw = x + w - w * 0.12 - lx;
  return (
    <Paper x={x} y={y} w={w} h={h} rot={rot}>
      <clipPath id={id}>
        <rect x={px} y={py} width={pw} height={ph} rx="3" />
      </clipPath>
      <rect x={px} y={py} width={pw} height={ph} rx="3" fill={TINT} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${r1(px + pw / 2 - 60 * s)} ${r1(py + ph - 92 * s)}) scale(${r1(s * 100) / 100})`}>
          <path d="M18 134C18 108 36 96 60 96C84 96 102 108 102 134Z" fill={who === 'henk' ? PAL.navy : who === 'amina' ? PAL.green : who === 'bram' ? PAL.orange : PAL.sky} />
          <Kop who={who} expr="pleased" />
        </g>
      </g>
      <Lines x={lx} y0={py + ph * 0.18} widths={[lw]} color={PAL.navy} width={Math.max(2.6, w * 0.06)} />
      <Lines x={lx} y0={py + ph * 0.5} widths={[lw * 0.85, lw * 0.6]} gap={ph * 0.26} width={Math.max(2.2, w * 0.045)} />
      <rect x={px} y={py + ph + h * 0.08} width={w * 0.26} height={Math.max(3, h * 0.045)} rx="1.5" fill={PAL.sky} />
      <Lines x={px} y0={py + ph + h * 0.2} widths={[w * 0.74, w * 0.6, w * 0.68]} gap={h * 0.1} width={Math.max(2.2, w * 0.045)} />
    </Paper>
  );
}

/** A closed passport booklet (burgundy, gold crest and the chip symbol), centred on (cx, cy). */
function Passport({ cx, cy, s = 1, rot = 0 }: { cx: number; cy: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`}>
      <rect x="-28" y="-38" width="58" height="80" rx="6" fill={PAL.paperShade} />
      <rect x="-30" y="-42" width="58" height="80" rx="6" fill={BURGUNDY_DARK} transform="translate(0 4)" />
      <Shade color={BURGUNDY_DARK} opacity={0.8} at={[36, 0, 14, 60]}>
        <rect x="-30" y="-42" width="58" height="80" rx="6" fill={BURGUNDY} />
      </Shade>
      <rect x="-30" y="-42" width="7" height="80" rx="3" fill={BURGUNDY_DARK} opacity=".6" />
      <path d="M-11 -30H10" stroke={PAL.yellow} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="-0.5" cy="-6" r="13" fill="none" stroke={PAL.yellow} strokeWidth="3.2" />
      <path d="M-7 -12H6V-4Q6 4 -0.5 7Q-7 4 -7 -4Z" fill={PAL.yellow} />
      <rect x="-10" y="18" width="19" height="12" rx="3" fill="none" stroke={PAL.yellow} strokeWidth="2.6" />
      <circle cx="-0.5" cy="24" r="3" fill={PAL.yellow} />
      <Shine d="M-24 -20V-34" width={3} opacity={0.35} />
    </g>
  );
}

/** A ring with two brass keys hanging from it; ring centre (x, y). */
function Keys({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const key = (rot: number) => (
    <g transform={`rotate(${rot})`}>
      <path d="M0 8V30M0 22H5M0 27H4" stroke={PAL.yellowShade} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="0" cy="7" r="7" fill={PAL.yellow} />
      <circle cx="0" cy="5" r="2.4" fill={PAL.yellowShade} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="7" fill="none" stroke={PAL.steel} strokeWidth="2.8" />
      <g transform="translate(0 6)">
        {key(28)}
        {key(-18)}
      </g>
    </g>
  );
}

/** A banknote, top-left (x, y), with a euro sign in a round window. */
function Note({ x, y, w = 64, h = 36, color, rot = 0 }: { x: number; y: number; w?: number; h?: number; color: string; shade?: string; rot?: number }) {
  return <Biljet cx={x + w / 2} cy={y + h / 2} w={w} rot={rot} kleur={color === PAL.orange ? 'oranje' : color === PAL.green ? 'groen' : 'blauw'} />;
}

const pt = (cx: number, cy: number, r: number, t: number): [number, number] => {
  const a = (t * Math.PI) / 180;
  return [r1(cx + Math.sin(a) * r), r1(cy - Math.cos(a) * r)];
};

export default {
  // "het sollicitatiegesprek": the job interview — Amina and Henk face each other across a
  // table; Henk has her CV in front of him.
  'w.sollicitatiegesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="amina" x={31} k={0.56}>
        <Bust who="amina" x={31} y={84} scale={0.56} expr="pleased" />
      </Plaats>
      <Plaats who="henk" x={89} k={0.56}>
        <Bust who="henk" x={89} y={84} scale={0.56} expr="neutral" flip reach={[{ side: 'l', pose: 'vel', x: 70, y: 74, rotate: -8, scale: 0.42, mirror: true, elbow: [69, 90], keep: true, hold: (
          <CvSheet x={46} y={40} w={27} h={33} who="amina" rot={-6} id="g10-gesprek-cv" />
        ) }]} />
      </Plaats>
      {tafelvlak()}
      <Armen who="amina" x={31} k={0.56} sleeve={[PAL.green, PAL.greenShade]} />
      <Armen who="henk" x={89} k={0.56} wat="r" />
    </g>
  ),

  // "het cv": a CV sheet — a photo of the applicant, the name and two short sections.
  'w.cv': () => (
    <g>
      <CvSheet x={24} y={10} w={70} h={94} who="jada" id="g10-cv-photo" />
    </g>
  ),

  // "vertellen": to tell — Bram tells his story (a bubble full of lines), Jada listens.
  // On the intro card the lines of his story fill the bubble from left to right.
  'w.vertellen': () => (
    <g>
      <Bust who="bram" x={33} y={122} scale={0.6} expr="pleased" talk />
      <Bust who="jada" x={92} y={122} scale={0.54} expr="pleased" flip />
      <Bubble x={50} y={10} w={60} h={42} naar={[44.6, 85.5, 60]} zak={6}>
        <Move kind="grow" grow={0.1}>
          <Lines x={60} y0={22} widths={[40, 32, 22]} gap={9} color={PAL.skyShade} width={4} />
        </Move>
      </Bubble>
    </g>
  ),

  // "de vacature": the job opening — a "help wanted" poster pinned up: a person with a plus.
  'w.vacature': () => (
    <g transform="rotate(-3 60 60)">
      <Paper x={20} y={14} w={80} h={90}>
        <path d="M20 19A5 5 0 0 1 25 14H95A5 5 0 0 1 100 19V30H20Z" fill={PAL.yellow} />
        <PersonIcon x={54} y={74} s={1.25} />
        <circle cx="78" cy="62" r="13" fill={PAL.okShade} transform="translate(0 2)" />
        <circle cx="78" cy="62" r="13" fill={PAL.ok} />
        <path d="M78 55V69M71 62H85" stroke={PAL.white} strokeWidth="4.4" strokeLinecap="round" />
        <Lines x={32} y0={86} widths={[56, 40]} gap={9} />
      </Paper>
      <circle cx="30" cy="22" r="4.5" fill={PAL.red} />
      <circle cx="90" cy="22" r="4.5" fill={PAL.red} />
    </g>
  ),

  // "het uitzendbureau": the temp agency — an agent at her desk, job cards on the wall behind.
  'w.uitzendbureau': () => (
    <g>
      <g transform="translate(40 -1) scale(.72)">
        <JobCard x={14} y={10} icon="hat" rot={-4} />
        <JobCard x={46} y={8} icon="box" />
        <JobCard x={78} y={10} icon="leaf" rot={4} />
      </g>
      <Plaats who="amina" x={30} k={0.5} y={84}>
        <Bust who="amina" x={30} y={84} scale={0.5} expr="pleased" />
      </Plaats>
      {tafelvlak()}
      <Armen who="amina" x={30} k={0.5} y={84} sleeve={[PAL.green, PAL.greenShade]} />
      {/* Her screen, its back to us */}
      <path d="M58 60L84 57V80L58 82Z" fill={PAL.slate} /><path d="M58 60L56.500 61.500V82.500L58 82Z" fill={PAL.slateDark} /><path d="M69 81H76V86H69ZM64 85H81V87H64Z" fill={PAL.slateDark} /><circle cx="71" cy="69" r="2.4" fill={PAL.steel} />
      {/* The one who looks for work, before the desk */}
      <Bust who="bram" bare x={97} y={122} scale={0.56} expr="pleased" />
    </g>
  ),

  // "solliciteren": to apply — Jada hands her CV across the desk to Henk, who sits behind it and
  // reaches for it with an open hand.
  // On the intro card her hand brings the CV over to Henk, once and slowly (it happens once).
  'w.solliciteren': () => (
    <g transform="translate(-7 -14) scale(1.12)">
      {/* Henk behind his desk */}
      {/* He takes the other edge of the sheet (6 December 2026) */}
      <Plaats who="henk" x={88} k={0.54} y={86}>
        <Bust who="henk" x={88} y={86} scale={0.54} expr="pleased" flip />
      </Plaats>
      <g transform="translate(6.250 12.500) scale(.893)">{tafelvlak()}</g>
      <Armen who="henk" x={88} k={0.54} y={86} />
      {/* Jada, handing over her CV, her arm from the shoulder brings it */}
      <Bust who="jada" x={26} y={124} scale={0.54} expr="pleased" reach={[{ side: 'r', pose: 'vel', x: 50, y: 108, rotate: 10, scale: 0.62, elbow: [52, 130], move: { kind: 'turn', turn: -25, once: true }, keep: true, hold: (
        <CvSheet x={46} y={55} w={24} h={32} who="jada" rot={6} id="g10-sol-cv" />
      ) }]} />
    </g>
  ),

  // "het contract": a contract — two pages clipped together, lines of text, signed on the lines; no
  // pen ("tekenen" is the hand that signs).
  'w.contract': () => (
    <g>
      {/* Style B (2 December 2026): two pages clipped together, signed by both (two signatures on
          their lines) and no pen, so it is not "tekenen" (the hand signing) of the same lesson */}
      <Paper x={28} y={8} w={66} h={92} rot={4} fill={PAL.mist} />
      <Paper x={20} y={12} w={66} h={94} rot={-3}>
        <path d="M30 26H60" stroke={PAL.navy} strokeWidth="5" strokeLinecap="round" />
        <Lines x={30} y0={38} widths={[46, 42, 46, 36]} gap={8} />
        <Signature x={28} y={84} />
        <Signature x={58} y={86} color={PAL.blueShade} />
        <path d="M28 92H48M58 93H78" stroke={PAL.steel} strokeWidth="2.2" strokeLinecap="round" />
      </Paper>
      <path d="M38 6V20Q38 24 42 24Q46 24 46 20V9" fill="none" stroke={PAL.steel} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ),

  // "de werkgever": the employer — Henk in front of his company building.
  'w.werkgever': () => (
    <g>
      {kantoorpand()}
      <Bust who="henk" x={39.8} y={120} scale={0.64} expr="pleased" />
    </g>
  ),

  // "de uren": the hours — a big clock with the working hours (eight to four) marked orange ("het
  // urenbriefje" is the time sheet).
  'w.uren': () => (
    <g>
      {/* Style B (2 December 2026): the hours of the working day marked on a big clock (eight to
          four, in orange), so it is not "het urenbriefje" (the timesheet) of the same unit */}
      <Ground cy={108} rx={32} ry={3.5} />
      <Clock cx={60} cy={58} r={46} hour={4} minute={0} face={<path d="M60 58L29.7 75.5A35 35 0 1 1 90.3 75.5Z" fill={PAL.orangeLight} opacity=".55" />} />
    </g>
  ),

  // "de oproepkracht": the on-call worker — Bram gets a call: come to work (the day on the calendar).
  // On the intro card the phone in his hand rocks: it buzzes (three rounds).
  'w.oproepkracht': () => (
    <g>
      {/* His hand round the lower half of the ringing phone (the hold pose, the phone over its gap),
          his arm from the shoulder, the elbow down (6 December 2026) */}
      <Bust who="bram" x={36} y={122} scale={0.66} expr="pleased" reach={[{ side: 'r', pose: 'vel', x: 81, y: 104, rotate: 4, scale: 0.6, elbow: [84, 122], keep: true, hold: (
        <Move kind="turn" turn={-25} at={[75, 96]}>
          <g transform="rotate(4 78 78)">
            <Telefoon x={68.5} y={56} w={20} h={38} />
          </g>
        </Move>
      ) }]} />
      <Bubble x={66} y={3} w={46} h={38} naar={[48.3, 81.9, 74]} zak={7.5}>
        <Calendar x={76} y={12} w={26} h={24} mark={6} />
      </Bubble>
    </g>
  ),

  // "de gemeente": the town hall — a stately building with a clock tower and the Dutch flag.
  // On the intro card the wind blows the flag out from the pole (three rounds).
  'w.gemeente': () => (
    <g>
      <path d="M58 26V3" stroke={PAL.steel} strokeWidth="2" strokeLinecap="round" />
      <Move kind="grow" grow={0.4}>
        <path d="M58 3.4Q64 1.6 69 3.6T80 3.4V7.4Q74 9.4 69 7.6T58 7.4Z" fill={PAL.red} />
        <path d="M58 7.4Q64 5.6 69 7.6T80 7.4V11.4Q74 13.4 69 11.6T58 11.4Z" fill={PAL.white} />
        <path d="M58 11.4Q64 9.6 69 11.6T80 11.4V15.4Q74 17.4 69 15.6T58 15.4Z" fill={PAL.blue} />
      </Move>
      {stadhuis()}
    </g>
  ),

  // "inschrijven": to register — filling in a form at the counter, pen in hand.
  // On the intro card the hand with the pen comes down the form from the rows above.
  // On the intro card it plays once and slowly (it happens once: you sign up once).
  'w.inschrijven': () => (
    <g>
      {formulierTafel()}
      <Move kind="from" dx={-6} dy={-24} once>
        <WritingHand x={58} y={74} scale={0.72} skin={SKIN.jada} sleeve={['#f0bb22', PAL.yellowShade]} arm={90} />
      </Move>
    </g>
  ),

  // "het adres": the address — one house, with the location pin on it and a number plate.
  'w.adres': () => (
    <g>
      <Ground cx={60} cy={106} rx={40} ry={4.5} />
      <Huis x={58} y={105} s={1.3} muur={WIT} dak={PANNEN} deur={PAL.blue} />
      <g>
        <path d="M60 52C52 42 45 34 45 26A15 15 0 0 1 75 26C75 34 68 42 60 52Z" fill={PAL.redShade} transform="translate(1.5 2)" />
        <path d="M60 52C52 42 45 34 45 26A15 15 0 0 1 75 26C75 34 68 42 60 52Z" fill={PAL.red} />
        <circle cx="60" cy="26" r="6" fill={PAL.white} />
        <Shine d="M50 22A10 10 0 0 1 55 15" width={3} opacity={0.5} />
      </g>
    </g>
  ),

  // "de kamer": the (rented) room — a bed, a window and a small table, in one room.
  'w.kamer': () => slaapkamer(),

  // "het huurcontract": the rental contract — a contract with a house on top, signed.
  'w.huurcontract': () => (
    <g>
      <Paper x={24} y={10} w={68} h={94} rot={-3}>
        <circle cx="58" cy="32" r="16" fill={TINT} />
        <House x={58} y={42} s={0.48} />
        <Lines x={34} y0={58} widths={[48, 42, 46]} gap={8} />
        <Signature x={38} y={88} />
        <path d="M34 92H82" stroke={PAL.steel} strokeWidth="2.4" strokeLinecap="round" />
      </Paper>
    </g>
  ),

  // "de huisbaas": the landlord — Henk holds up the house keys, in front of the house.
  'w.huisbaas': () => (
    <g>
      <Ground cx={88} cy={104} rx={30} ry={4} />
      <House x={87} y={104} s={1.06} />
      {/* He holds the ring up between thumb and finger; the keys hang behind his hand; his arm from
          the shoulder (6 December 2026) */}
      <Bust who="henk" x={34} y={122} scale={0.66} expr="pleased" reach={[{ side: 'r', pose: 'pinch', x: 63, y: 66, rotate: 4, scale: 0.56, elbow: [70, 98], keep: true, hold: <Keys x={72} y={45} s={0.5} /> }]} />
    </g>
  ),

  // "het paspoort": the passport — the burgundy booklet with the crest and the chip symbol.
  'w.paspoort': () => (
    <g>
      <Passport cx={60} cy={60} s={1.1} rot={-6} />
    </g>
  ),

  // "afpakken": to take away — two people: a man in a dark jumper (the stranger) has taken
  // Amina's passport out of her hand and holds it up, away from her; her empty hand still reaches for
  // it, and one red arrow says where it went. On the intro card (docs/tekenstijl.md "Beweging", the
  // last round) the passport goes from her hand away to his, at an even pace, once and slowly.
  'w.afpakken': () => (
    <g>
      <g transform="translate(-15 -28) scale(1.25)">
        {/* Her empty hand, reaching after it, the arm from her shoulder (6 December 2026) */}
        <Bust who="amina" x={28} y={124} scale={0.54} emotion="worried" reach={[{ side: 'r', x: 56, y: 99, rotate: 22, scale: 0.46, elbow: [53, 115] }]} />
        {/* His arm from his shoulder, his fingers behind the passport, his thumb on it; the passport comes to his hand */}
        <BustBody who="henk" trui={JAS} x={96} y={124} scale={0.54} kop={(look) => <VreemdeKop look={look} emotion="angry" />} reach={[{ side: 'l', pose: 'vel', mirror: true, x: 74, y: 95, rotate: 4, scale: 0.5, elbow: [70.500, 114.500], keep: true, hold: (
          <Move kind="from" dx={-30} dy={20} once>
            <Passport cx={76} cy={66} s={0.38} rot={8} />
          </Move>
        ) }]} />
        <Move kind="show">
          <Motion x={56} y={64} dir={180} spread={50} n={3} len={7} gap={4} color={PAL.line} width={3.2} />
        </Move>
      </g>
      <g transform="translate(0 -14)">
        <Arrow from={[34, 26]} to={[70, 26]} color={PAL.red} width={6} head={10} />
      </g>
    </g>
  ),

  // "de loonstrook": the payslip — a slip with the euro sign, the amounts and the total in green. 
  'w.loonstrook': () => (
    <g>
      <Paper x={28} y={10} w={64} h={94}>
        <circle cx="44" cy="27" r="9" fill={PAL.yellow} />
        <EuroSign cx={44} cy={27} s={4.2} color={PAL.yellowShade} />
        <Lines x={60} y0={23} widths={[24, 16]} gap={8} color={PAL.navy} width={3.4} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M36 ${46 + i * 10}H${[54, 50, 56, 48][i]}`} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
            <path d={`M${[70, 74, 68, 72][i]} ${46 + i * 10}H84`} stroke={PAL.steel} strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        <rect x="34" y="84" width="52" height="12" rx="4" fill={PAL.lime} />
        <path d="M40 90H52M68 90H82" stroke={PAL.okShade} strokeWidth="3.4" strokeLinecap="round" />
      </Paper>
    </g>
  ),

  // "het uurloon": pay per hour — a clock with a euro coin: so much money for each hour.
  'w.uurloon': () => (
    <g>
      <Clock cx={50} cy={50} r={36} hour={1} minute={0} />
      <Munt cx={84} cy={82} r={24} />
    </g>
  ),

  // "het vakantiegeld": holiday pay — money (notes and a coin) with the holiday sun.
  'w.vakantiegeld': () => (
    <g>
      <Zon cx={92} cy={26} r={12} />
      <Note x={10} y={42} w={70} h={40} color={PAL.sky} shade={PAL.skyShade} rot={-14} />
      <Note x={18} y={56} w={70} h={40} color={PAL.orange} shade={PAL.orangeShade} rot={-4} />
      <Munt cx={92} cy={88} r={16} />
    </g>
  ),

  // "de overuren": overtime hours — the clock runs past the end of the shift (the orange
  // wedge), with a plus badge: extra hours.
  'w.overuren': () => {
    const cx = 54;
    const cy = 62;
    const r = 40;
    const f = r * 0.8;
    const [ax, ay] = pt(cx, cy, f, 150);
    const [bx, by] = pt(cx, cy, f, 210);
    const [hx, hy] = pt(cx, cy, r * 0.42, 210);
    const [mx, my] = pt(cx, cy, r * 0.6, 0);
    return (
      <g>
        <g transform="translate(54 62) scale(1.6)">{klokNavy()}</g>
        <path d={`M${cx} ${cy}L${ax} ${ay}A${f} ${f} 0 0 1 ${bx} ${by}Z`} fill={PAL.orangeLight} />
        <path d={`M${cx} ${cy}L${hx} ${hy}`} stroke={PAL.ink} strokeWidth="5" strokeLinecap="round" />
        <path d={`M${cx} ${cy}L${mx} ${my}`} stroke={PAL.ink} strokeWidth="3.4" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="3.6" fill={PAL.red} />
        <circle cx="96" cy="26" r="15" fill={PAL.orangeShade} transform="translate(0 2)" />
        <circle cx="96" cy="26" r="15" fill={PAL.orange} />
        <path d="M96 18V34M88 26H104" stroke={PAL.white} strokeWidth="5" strokeLinecap="round" />
      </g>
    );
  },

  // "de bankrekening": the bank account — the bank card, with euro coins.
  'w.bankrekening': () => (
    <g>
      <g transform="rotate(-10 56 54)">
        <rect x="12" y="30" width="86" height="54" rx="8" fill={PAL.navyShade} transform="translate(0 4)" />
        <Shade color={PAL.navyShade} opacity={1} at={[106, 56, 16, 40]}>
          <rect x="12" y="30" width="86" height="54" rx="8" fill={PAL.navy} />
        </Shade>
        <rect x="12" y="40" width="86" height="9" fill={PAL.blue} />
        <rect x="22" y="55" width="16" height="12" rx="2.5" fill={PAL.yellow} />
        <path d="M22 61H38M30 55V67" stroke={PAL.yellowShade} strokeWidth="1.4" />
        <path d="M22 75h12M38 75h12M54 75h12" stroke={PAL.blueLight} strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <Munt cx={88} cy={94} r={14} />
      <Munt cx={94} cy={80} r={14} />
    </g>
  ),

  // "de werkzoekende": the job seeker — Amina at a laptop with job ads on its screen (a card with a
  // hard hat, one with a box), holding a big magnifier over them: she is looking for work.
  'w.werkzoekende': () => (
    <g>
      {/* The laptop, its screen turned a little to us */}
      <path d="M52 92H116L112 100H48Z" fill={PAL.steel} />
      <rect x="58" y="34" width="54" height="58" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" />
      <rect x="62" y="38" width="46" height="50" rx="1" fill={TINT} />
      <JobCard x={64} y={42} icon="hat" rot={-3} />
      <JobCard x={80} y={52} icon="box" rot={4} />
      {/* The magnifier, big over the ads, its handle along her forearm (the hold pose); her arm from
          the shoulder, the elbow down (6 December 2026) */}
      <Bust who="amina" x={30} y={124} scale={0.6} expr="thinking" reach={[{ side: 'r', pose: 'hold', x: 61.5, y: 99.6, scale: 0.5, elbow: [51, 117], hold: <>
        <path d="M66 92L78 72" stroke={PAL.slate} strokeWidth="7" strokeLinecap="round" />
        <circle cx="86" cy="58" r="17" fill={TINT} opacity=".45" />
        <circle cx="86" cy="58" r="17" fill="none" stroke={PAL.slate} strokeWidth="5" />
        <Shine d="M76 52A11 11 0 0 1 82 46" width={3} opacity={0.8} />
      </> }]} />
    </g>
  ),

  // "de training": the training (practice on the job, not the classroom of "de cursus") — Henk and Bram
  // at the control panel of a machine, each with a finger on a button: Henk shows how it goes and Bram
  // does it with him: he learns by doing it.
  'w.training': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="henk" x={21} k={0.52}>
        <Bust who="henk" x={21} y={84} scale={0.52} expr="pleased" gaze={[1.2, 1.4]} bold />
      </Plaats>
      <Plaats who="bram" x={99} k={0.52}>
        <Bust who="bram" x={99} y={84} scale={0.52} expr="thinking" gaze={[1.2, 1.4]} flip bold />
      </Plaats>
      {tafelvlak()}
      {/* The practice panel lies between them: Henk's finger on the green button, Bram's on the red one */}
      <path d="M41 93H79L85 111H35Z" fill={PAL.brown} opacity=".35" transform="translate(1.500 2.500)" />
      <path d="M35 108H85V112.500H35Z" fill={PAL.steelDark} />
      <path d="M41 90H79L85 108H35Z" fill={PAL.steel} />
      <path d="M43.500 92H76.500L81 106H39Z" fill={PAL.mist} />
      <ellipse cx="61.500" cy="96" rx="5" ry="2.800" fill={PAL.greenShade} /><ellipse cx="61.500" cy="95" rx="5" ry="2.800" fill={PAL.ok} />
      <ellipse cx="60" cy="103.500" rx="5.600" ry="3.100" fill={PAL.redShade} /><ellipse cx="60" cy="102.400" rx="5.600" ry="3.100" fill={PAL.red} />
      <Hand pose="press" x={43.500} y={95} rotate={92} scale={0.38} skin={SKIN.henk} />
      <Tafelarm who="henk" x={21} y={84} scale={0.52} side="r" elbow={[39.500, 90]} to={[44, 94.500]} />
      <Hand pose="press" x={78.500} y={102} rotate={-90} scale={0.38} skin={SKIN.bram} mirror />
      <Tafelarm who="bram" x={99} y={84} scale={0.52} side="l" elbow={[80.500, 92]} to={[78, 101.500]} />
      <Armen who="henk" x={21} k={0.52} wat="l" />
      <Armen who="bram" x={99} k={0.52} wat="r" />
    </g>
  ),
} as Record<string, () => JSX.Element>;

