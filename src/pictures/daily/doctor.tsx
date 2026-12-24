import { BedBust } from '../bed';
import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { ChildBust } from '../child';
import { Arrow, Ground, Hand, PAL, SKIN } from '../kit';
import { CareCross, Desk, Envelope, Forearm, Hurt } from './parts';

/** Red spots of a rash. */
const Spots = ({ at }: { at: [number, number][] }) => <g fill={PAL.red} opacity=".85">{at.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" />)}</g>;

/** The fan of an ultrasound scan with the baby in it, its top at (x, y). */
function Scan({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-7 0H7L32 44Q0 62 -32 44Z" fill={PAL.steelDark} />
      <ellipse cx="0" cy="31" rx="20" ry="14" fill={PAL.slateDark} />
      <circle cx="-9" cy="29" r="7" fill={PAL.paper} />
      <path d="M-4 35Q6 42 13 34Q15 27 6 26Q0 24 -4 27Z" fill={PAL.paper} />
      <path d="M2 28L-3 22M11 35L5 41" stroke={PAL.paper} strokeWidth="3.4" />
    </g>
  );
}

/** A hospital front with the red cross. */
function Hospital({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-20" y="-50" width="40" height="50" fill={PAL.paper} /><rect x="12" y="-50" width="8" height="50" fill={PAL.paperShade} />
      <rect x="-22" y="-54" width="44" height="5" fill={PAL.sky} />
      <CareCross x={0} y={-39} r={8} />
      {[-15, -4, 7].map((wx) => <rect key={wx} x={wx} y="-26" width="8" height="8" fill={PAL.blueLight} />)}
      <rect x="-6" y="-13" width="12" height="13" fill={PAL.slate} />
    </g>
  );
}

/** A care worker's light tunic, over the clothes of a bust. */
const TUNIC = <path d="M8 136L11 116Q13 103 28 99L47 93L60 112L73 93L92 99Q107 103 109 116L112 136Z" fill={PAL.ice} />;

export default {
  // "hoesten": to cough — Henk coughs into his elbow, the little drops fly off.
  'w.hoesten': () => (
    <g strokeLinecap="round">
      <Bust who="henk" x={52} y={114} scale={0.84} emotion="sick" bold reach={[{ side: 'l', mirror: true, pose: 'fist', x: 58, y: 81, rotate: 14, scale: 0.6, elbow: [24, 106] }]} />
      <path d="M82 58L96 50M84 66H102M82 74L96 82" stroke={PAL.sky} strokeWidth="4.6" />
      <circle cx="104" cy="46" r="3" fill={PAL.sky} /><circle cx="109" cy="60" r="2.6" fill={PAL.sky} /><circle cx="104" cy="88" r="3" fill={PAL.sky} />
    </g>
  ),

  // "de keelpijn": the sore throat — Jada's hand at her throat, which glows red.
  'w.keelpijn': () => (
    <g>
      <Bust who="jada" x={60} y={116} scale={0.88} emotion="pain" bold reach={[{ side: 'r', pose: 'side', x: 84, y: 97, rotate: -72, scale: 0.6, elbow: [99, 114], under: <Hurt x={58} y={85} r={13} /> }]} />
    </g>
  ),

  // "de oorpijn": the earache — Bram holds his hand at his ear, which throbs red.
  'w.oorpijn': () => (
    <g strokeLinecap="round">
      <Bust who="bram" x={52} y={114} scale={0.84} emotion="pain" bold tilt={8} reach={[{ side: 'r', pose: 'side', x: 88, y: 82, rotate: -26, scale: 0.62, elbow: [100, 108] }]} />
      <Hurt x={82} y={50} r={10} />
      <path d="M96 40L104 33M100 50L111 48" stroke={PAL.red} strokeWidth="4.4" />
    </g>
  ),

  // "de jeuk": the itch — a hand scratches a forearm with red spots on it.
  'w.jeuk': () => (
    <g strokeLinecap="round">
      <Forearm from={[4, 88]} to={[84, 76]} skin={SKIN.bram} />
      <Hand pose="side" x={82} y={76} rotate={82} scale={0.72} skin={SKIN.bram} mirror />
      <Spots at={[[26, 80], [34, 90], [44, 78], [54, 88], [62, 78], [20, 92]]} />
      <Hand pose="hold" x={64} y={41} rotate={196} scale={0.86} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={34} />
      <path d="M22 60L28 70M34 56L38 67M90 54L84 63" stroke={PAL.red} strokeWidth="3.6" />
    </g>
  ),

  // "de pijnstiller": the painkiller — a strip of tablets with one pressed out, and a glass of water.
  'w.pijnstiller': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={48} ry={4} />
      <path d="M74 36H110L105 104H79Z" fill={PAL.ice} opacity=".7" stroke={PAL.blueLight} strokeWidth="1.8" />
      <path d="M76.4 56H107.6L104.4 101H79.6Z" fill={PAL.blueLight} />
      <g transform="rotate(-12 40 54)">
        <rect x="16" y="16" width="44" height="72" rx="4" fill={PAL.silverShade} /><rect x="16" y="14" width="44" height="72" rx="4" fill={PAL.silver} />
        {[0, 1, 2].map((r) => [0, 1].map((c) => (
          <g key={`${r}${c}`}>
            <circle cx={28 + c * 20} cy={27 + r * 22} r="8" fill={PAL.steel} opacity=".55" />
            {!(r === 2 && c === 1) && <circle cx={27.4 + c * 20} cy={26.4 + r * 22} r="6.4" fill={PAL.white} />}
          </g>
        )))}
      </g>
      <ellipse cx="60" cy="99" rx="10" ry="6" fill={PAL.paperShade} stroke={PAL.steel} strokeWidth="1.2" /><ellipse cx="60" cy="97" rx="10" ry="5.4" fill={PAL.white} /><path d="M53 97H67" stroke={PAL.line} strokeWidth="1.6" />
    </g>
  ),

  // "allergisch": allergic (memory picture) — a peanut on the left, and what it does: a face with red
  // spots and swollen lips.
  'w.allergisch': () => (
    <g>
      <g strokeLinecap="round">
        <path d="M14 36C8 24 20 12 30 18C40 24 36 34 44 40C56 46 54 62 42 64C30 66 26 54 24 48C20 42 16 42 14 36Z" fill={PAL.card} />
        <path d="M30 18C40 24 36 34 44 40C56 46 54 62 42 64Q46 52 38 46T30 18Z" fill={PAL.cardShade} />
        <path d="M20 26L26 36M26 23L31 32M34 46L42 56M40 45L47 53" stroke={PAL.cardDark} strokeWidth="2.2" />
      </g>
      <Bust who="henk" x={78} y={114} scale={0.74} emotion="worried" bold />
      <Spots at={[[66, 60], [70, 68], [90, 58], [88, 67], [76, 48], [83, 78], [71, 77], [79, 92]]} />
      <Arrow from={[22, 78]} to={[42, 92]} color={PAL.red} width={7} head={12} />
    </g>
  ),

  // "de doktersassistente": the doctor's assistant — Amina at the desk with the phone, a care cross on the wall.
  'w.doktersassistente': () => (
    <g>
      <CareCross x={92} y={28} r={14} color={PAL.ok} /><circle cx="92" cy="28" r="14" fill="none" stroke={PAL.ok} strokeWidth="2.4" />
      <Bust who="amina" x={50} y={104} scale={0.76} expr="pleased" talk bold reach={[{ side: 'r', pose: 'hold', x: 82, y: 78, rotate: -10, scale: 0.56, elbow: [92, 100], hold: <rect x="68" y="42" width="9" height="32" rx="4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.2" transform="rotate(-8 72 58)" /> }]} />
      <Desk y={94} />
      <rect x="14" y="80" width="26" height="16" rx="2" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.4" /><path d="M18 85H36M18 90H30" stroke={PAL.line} strokeWidth="2" />
    </g>
  ),

  // "de verwijzing": the referral (memory picture) — a letter with the care cross goes to the hospital.
  'w.verwijzing': () => (
    <g>
      <Ground cx={86} cy={106} rx={26} ry={4} />
      <Hospital x={86} y={106} s={1.16} />
      <Envelope x={8} y={52} w={44} h={31} />
      <CareCross x={30} y={74} r={7} color={PAL.sky} />
      <path d="M30 42Q46 16 72 32" fill="none" stroke={PAL.sky} strokeWidth="7" strokeLinecap="round" /><path d="M66 21L82 38L60 40Z" fill={PAL.sky} />
    </g>
  ),

  // "de specialist": the hospital doctor for one part of the body (memory picture) — Jada in a light
  // tunic points at the big heart on the chart.
  'w.specialist': () => (
    <g strokeLinejoin="round">
      <rect x="58" y="10" width="52" height="60" rx="3" fill={PAL.mist} /><rect x="61" y="13" width="46" height="54" fill={PAL.white} />
      <path d="M84 60C70 50 66 42 68 33C71 24 80 25 84 31C89 24 99 26 100 35C101 45 94 53 84 60Z" fill={PAL.red} />
      <path d="M92 28C99 27 101 34 100 38C99 47 92 55 84 60C92 48 96 40 92 28Z" fill={PAL.redShade} />
      <path d="M80 28V18M88 28Q88 18 95 18" stroke={PAL.sky} strokeWidth="5" fill="none" strokeLinecap="round" />
      <Bust who="jada" x={38} y={116} scale={0.74} expr="pleased" bold
        wear={TUNIC}
        reach={[{ side: 'r', pose: 'press', x: 80, y: 84, scale: 0.56, elbow: [86, 104] }]} />
    </g>
  ),

  // "bloed prikken": to take blood — a bare arm with a tight band, the needle in the elbow and the tube filling red.
  'w.bloedprikken': () => (
    <g strokeLinecap="round">
      <Forearm from={[4, 72]} to={[92, 90]} skin={SKIN.amina} />
      <Hand pose="side" x={90} y={90} rotate={98} scale={0.68} skin={SKIN.amina} />
      <path d="M20 60L16 90" stroke={PAL.blue} strokeWidth="8" />
      <circle cx="46" cy="78" r="3" fill={PAL.redShade} />
      <path d="M46 78L58 60" stroke={PAL.steel} strokeWidth="2.6" />
      <g transform="rotate(34 58 60)">
        <rect x="50" y="18" width="16" height="42" rx="3" fill={PAL.ice} stroke={PAL.steel} strokeWidth="1.6" />
        <rect x="52" y="34" width="12" height="24" rx="1.4" fill={PAL.red} /><rect x="60" y="34" width="4" height="24" fill={PAL.redShade} />
        <rect x="49" y="12" width="18" height="9" rx="2" fill={PAL.purple} />
      </g>
      <Hand pose="pinch" x={104} y={52} rotate={-68} scale={0.72} skin={SKIN.bram} sleeve={[PAL.white, PAL.paperShade]} arm={24} />
    </g>
  ),

  // "de bijsluiter": the leaflet — the thin folded paper that comes out of a box of medicine.
  'w.bijsluiter': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={54} cy={106} rx={46} ry={4} />
      <path d="M50 12H106V82L92 76L78 82L64 76L50 82Z" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.6" />
      <path d="M64 12H78V82L64 76ZM92 12H106V82L92 76Z" fill={PAL.paperShade} />
      <path d="M54 21H61M54 29H61M54 37H61M54 45H61M54 53H61M68 21H75M68 29H75M68 37H75M68 45H75M82 21H89M82 29H89M82 37H89M82 45H89M82 53H89M96 21H103M96 29H103M96 37H103M96 45H103" stroke={PAL.steel} strokeWidth="1.8" />
      <path d="M12 64L22 56H78L68 64Z" fill={PAL.paperShade} /><rect x="12" y="64" width="56" height="42" fill={PAL.white} /><path d="M68 64L78 56V98L68 106Z" fill={PAL.greenShade} />
      <rect x="12" y="78" width="56" height="28" fill={PAL.green} /><rect x="12" y="64" width="56" height="42" fill="none" stroke={PAL.greenShade} strokeWidth="1.4" />
      <rect x="22" y="86" width="26" height="12" rx="6" fill={PAL.white} /><path d="M35 86H42A6 6 0 0 1 42 98H35Z" fill={PAL.red} />
    </g>
  ),

  // "het onderzoek": the examination — the stethoscope on Bram's chest: the doctor listens.
  'w.onderzoek': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="bram" x={34} y={118} scale={0.72} expr="neutral" bold bare trui={[PAL.sky, PAL.skyShade]} />
      {/* The doctor listens: the tube runs from her ears to the disc on his chest */}
      <Bust who="jada" x={94} y={118} scale={0.62} expr="neutral" bold bare trui={[PAL.white, PAL.paperShade]} reach={[{ side: 'l', pose: 'pinch', x: 63, y: 107, rotate: -62, scale: 0.5, mirror: true, elbow: [78, 116], hold: (
        <g>
          <path d="M84 78Q82 96 92 97Q102 96 103 78M92 97Q90 112 72 108Q58 104 48 102" fill="none" stroke={PAL.slate} strokeWidth="3.4" />
          <circle cx="45" cy="102" r="7" fill={PAL.steelDark} /><circle cx="44.4" cy="101.4" r="5.2" fill={PAL.silver} />
        </g>
      ), keep: true }]} />
    </g>
  ),

  // "de zwangerschap": the pregnancy — a woman from the side with a round belly, her hand on it.
  'w.zwangerschap': () => (
    <g>
      <Ground cx={56} cy={108} rx={26} ry={4} />
      <Figure who="amina" x={56} y={108} s={1.06} step={0.1} expr="joy" near={[[11, -62], [17.4, -52]]}>
        <path d="M5 -68C10.4 -66.4 14 -63.6 17 -59.5C21.6 -54 23 -48.6 19.4 -44.6C16.8 -41.8 10 -41.6 0 -42.4L0 -60Z" fill={PAL.green} />
        <path d="M12.2 -64.6C14 -63.2 15.6 -61.4 17 -59.5C21.6 -54 23 -48.6 19.4 -44.6C16.8 -41.8 10 -41.6 2 -41.7C11 -43.4 16.6 -46.4 17 -51C17.2 -56 14.4 -60.4 12.2 -64.6Z" fill={PAL.greenShade} opacity=".8" />
      </Figure>
    </g>
  ),

  // "de verloskundige": the midwife — Jada in a light tunic with the newborn in her arms.
  'w.verloskundige': () => (
    <g strokeLinejoin="round">
      <Bust who="jada" x={56} y={116} scale={0.88} expr="joy" bold
        wear={TUNIC}
        reach={[{ side: 'r', pose: 'side', x: 100, y: 108, rotate: -70, scale: 0.56, elbow: [106, 126], under: (
      <g transform="rotate(-14 62 98)">
        <path d="M30 92Q30 82 44 82H86Q100 84 98 98Q96 110 82 110H42Q30 108 30 92Z" fill={PAL.yellowLight} />
        <path d="M42 110Q32 108 30 98Q60 106 98 98Q96 110 82 110Z" fill={PAL.yellowShade} />
        <g transform="translate(43 97) scale(.92)"><circle cx="0" cy="0" r="12" fill={SKIN.bram[0]} /><path d="M-12 -2A12 12 0 0 1 12 -2Q0 -8 -12 -2Z" fill={PAL.ice} /><path d="M-6 3Q-4 5 -2 3M2 3Q4 5 6 3" stroke={PAL.ink} strokeWidth="1.8" fill="none" strokeLinecap="round" /><path d="M-2 7.4Q0 8.8 2 7.4" stroke="#9a5a48" strokeWidth="1.6" fill="none" strokeLinecap="round" /></g>
      </g>
      ) }]} />
    </g>
  ),

  // "de echo": the ultrasound — the screen with the baby in the grey fan, the probe on its cord beside it.
  'w.echo': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={106} rx={38} ry={4} />
      <rect x="44" y="84" width="16" height="16" fill={PAL.steelDark} /><rect x="28" y="98" width="48" height="8" rx="2" fill={PAL.steel} />
      <rect x="10" y="12" width="84" height="74" rx="5" fill={PAL.mist} /><rect x="16" y="18" width="72" height="62" rx="2" fill={PAL.slateDark} />
      <Scan x={52} y={22} s={1.02} />
      <path d="M92 70Q106 70 102 88T96 102" fill="none" stroke={PAL.steelDark} strokeWidth="3.6" />
      <path d="M96 40H110L107 62H99Z" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" /><path d="M95 40Q103 32 111 40Z" fill={PAL.steelDark} /><path d="M103 62V72" stroke={PAL.steelDark} strokeWidth="3.6" />
    </g>
  ),

  // "bevallen": to give birth (memory picture) — the mother in the hospital bed with her newborn on her arm.
  'w.bevallen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={108} rx={50} ry={3.5} />
      <CareCross x={92} y={26} r={13} /><circle cx="92" cy="26" r="13" fill="none" stroke={PAL.redLight} strokeWidth="2" />
      <path d="M12 42V106M108 74V106" stroke={PAL.steel} strokeWidth="6" />
      <path d="M16 46Q34 38 58 46V84H16Z" fill={PAL.paperShade} />
      <BedBust who="amina" x={42} y={98} scale={0.58} expr="joy" bold />
      <g transform="translate(66 78)"><ellipse cx="8" cy="7" rx="19" ry="10" fill={PAL.yellowLight} /><circle cx="-2" cy="0" r="9.4" fill={SKIN.amina[0]} /><path d="M-6 1Q-4.4 2.6 -3 1M0 1Q1.6 2.6 3 1" stroke={PAL.ink} strokeWidth="1.6" fill="none" /><path d="M-9 -4Q-2 -12 6 -4Q-2 -7 -9 -4Z" fill={PAL.brown} /></g>
      <path d="M14 86Q36 82 62 90Q86 82 108 86V100H14Z" fill={PAL.sky} /><path d="M14 94H108V100H14Z" fill={PAL.skyShade} />
    </g>
  ),

  // "de kraamzorg": the maternity care (memory picture) — the nurse at home by the cradle, a house round them.
  'w.kraamzorg': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 46L60 10L112 46" fill="none" stroke={PAL.clay} strokeWidth="8" />
      <path d="M16 46V106H104V46L60 16Z" fill="#fbf1e2" />
      <Bust who="henk" x={42} y={106} scale={0.6} expr="joy" bold wear={TUNIC} />
      <path d="M62 72Q62 56 80 58L80 78H62Z" fill={PAL.purpleLight} />
      <circle cx="78" cy="76" r="8" fill={SKIN.jada[0]} /><path d="M74 77Q75.6 78.6 77 77M80 77Q81.6 78.6 83 77" stroke={PAL.ink} strokeWidth="1.5" fill="none" />
      <path d="M62 78H104L98 98H68Z" fill={PAL.card} /><path d="M94 78H104L98 98H90Z" fill={PAL.cardShade} /><path d="M66 84H102" stroke={PAL.white} strokeWidth="4" />
      <path d="M64 100Q83 110 102 100" fill="none" stroke={PAL.woodShade} strokeWidth="4.4" />
    </g>
  ),

  // "het consultatiebureau": the child health centre (memory picture) — a baby on the scales, a
  // measuring rule with an arrow up beside it: is the baby growing well?
  'w.consultatiebureau': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={106} rx={44} ry={4} />
      <ChildBust x={50} y={86} scale={0.62} age="baby" skin={SKIN.amina} hair="baby" tone="dark" shirt={[PAL.white, PAL.paperShade]} expr="joy" bold />
      <path d="M10 70Q50 100 90 70L86 86Q50 98 14 86Z" fill={PAL.ice} /><path d="M10 70Q50 100 90 70" fill="none" stroke={PAL.blueLight} strokeWidth="3" />
      <path d="M22 88H78L84 106H16Z" fill={PAL.mist} /><path d="M70 88H78L84 106H74Z" fill={PAL.steel} opacity=".5" />
      <circle cx="50" cy="98" r="7" fill={PAL.white} stroke={PAL.steelDark} strokeWidth="1.8" /><path d="M50 98L53.6 94.4" stroke={PAL.red} strokeWidth="2.4" />
      <rect x="96" y="12" width="14" height="94" rx="2" fill={PAL.yellow} /><path d="M96 24H103M96 36H101M96 48H103M96 60H101M96 72H103M96 84H101M96 96H103" stroke={PAL.yellowDark} strokeWidth="2.2" />
      <Arrow from={[86, 54]} to={[86, 18]} color={PAL.ok} width={6} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
