import { Armen, Plaats } from '../echt/tafelmens';
import { tafelblad, tafelvlak } from '../echt/aantafel';
import { hartkaart } from '../echt/zesentwintigste';
import { Zwangere } from '../leven/zwanger';
import { pindaKlein } from '../echt/thuis';
import { vlekje } from '../echt/achter';
import { weegschaalVoor } from '../echt/zorgding';
import { weegschaalAchter } from '../echt/zorgding';
import { meetlat } from '../echt/zorgding';
import { KindArm } from '../kindarm';
import { kliniek } from '../echt/gebouwen';
import { KrabHand } from '../handen';
import { Onderarm } from '../onderarm';
import { BabyInDoek } from '../baby';
import { BedBust, BedHead, Lap } from '../bed';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { ChildBust } from '../child';
import { Arrow } from '../kitMeer';
import { Ground, PAL, r1, SKIN } from '../kit';
import { CareCross, Envelope, Hurt } from './parts';
import { Film, Strijkt } from '../film';
import { zacht, recht } from '../gang';

/** Red spots of a rash. */
const Spots = ({ at }: { at: [number, number][] }) => <g>{at.map(([x, y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>{vlekje()}</g>)}</g>;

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
  return <g transform={`translate(${x - 41 * s} ${y - 75 * s}) scale(${s * 0.68})`}>{kliniek()}</g>;
}

/** A care worker's light tunic, over the clothes of a bust. */
const TUNIC = <path d="M8 136L11 116Q13 103 28 99L47 93L60 112L73 93L92 99Q107 103 109 116L112 136Z" fill={PAL.ice} />;

export default {
  // "hoesten": to cough — Henk coughs into his elbow, the little drops fly off.
  // On the intro card the drops fly off, three times: he coughs and coughs.
  'w.hoesten': () => (
    <g strokeLinecap="round">
      <Film ms={3200} draw={(t) => {
        // Three coughs: each one shakes him forward, and the drops fly
        const f = (t * 3) % 1;
        const h = t < 1 ? zacht(f, 0.3, 0.4) - zacht(f, 0.45, 0.95) : 0;
        const weg = t < 1 ? recht(f, 0.36, 0.95) : 0.75;
        return <>
      <g transform={`rotate(${r1(5 * h)} 40 114)`}><Bust who="henk" x={52} y={114} scale={0.84} emotion="sick" bold reach={[{ side: 'l', mirror: true, pose: 'rug', x: 56, y: 79, rotate: 14, scale: 0.64, elbow: [19, 108] }]} /></g>
      {weg > 0 && <g transform={`translate(${r1(-20 * (1 - Math.min(1, weg / 0.75)))} 0)`} opacity={t < 1 ? r1(Math.min(1, (1 - weg) * 3)) : 1}>
      <path d="M80 60L88 55M80 76L88 81" stroke={PAL.sky} strokeWidth="2.600" />
      <path d="M88 60h.1M94 63h.1M91 70h.1M99 58h.1M100 72h.1M106 66h.1M96 78h.1M107 76h.1" stroke={PAL.sky} strokeWidth="2.800" />
      </g>}
        </>;
      }} />
    </g>
  ),

  // "de keelpijn": the sore throat — Jada's hand at her throat, which glows red.
  'w.keelpijn': () => (
    <g>
      <Bust who="jada" x={60} y={116} scale={0.88} emotion="pain" bold reach={[{ side: 'r', pose: 'side', x: 84, y: 92, rotate: -72, scale: 0.6, elbow: [99, 114], under: <Hurt x={59} y={79} r={12} /> }]} />
    </g>
  ),

  // "de oorpijn": the earache — Bram holds his hand at his ear, which throbs red.
  'w.oorpijn': () => (
    <g strokeLinecap="round">
      <Bust who="bram" bare look="l" x={52} y={114} scale={0.84} emotion="pain" bold tilt={8} reach={[{ side: 'r', pose: 'side', x: 82, y: 82, rotate: -22, scale: 0.6, elbow: [100, 108] }]} />
      <Hurt x={77} y={55} r={8} />
      <path d="M96 40L104 33M100 50L111 48" stroke={PAL.red} strokeWidth="4.4" />
    </g>
  ),

  // "de jeuk": the itch — a hand scratches a forearm with red spots on it.
  'w.jeuk': () => (
    <g strokeLinecap="round">
      <Onderarm from={[-14, 92]} to={[84, 78]} skin={SKIN.bram} scale={0.86} mirror />
      <Spots at={[[26, 80], [34, 90], [44, 78], [54, 88], [62, 78], [20, 92]]} />
      <Strijkt zaag n={5} ms={2800} dx={11} dy={-1.5}><KrabHand x={52} y={79} s={0.8} rotate={16} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} /></Strijkt>
      <path d="M22 62L28 71M13 68L20 75M86 58L80 66" stroke={PAL.red} strokeWidth="3.6" />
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
      {pindaKlein()}
      <Bust who="henk" x={78} y={114} scale={0.74} emotion="worried" bold />
      <Spots at={[[70, 62], [84, 62], [72, 51.500], [84, 72], [70.500, 73], [74, 87]]} />
      <Arrow from={[22, 78]} to={[42, 92]} color={PAL.red} width={7} head={12} />
    </g>
  ),

  // "de doktersassistente": the doctor's assistant — Amina at the desk with the phone, a care cross on the wall.
  'w.doktersassistente': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <CareCross x={92} y={28} r={14} color={PAL.ok} /><circle cx="92" cy="28" r="14" fill="none" stroke={PAL.ok} strokeWidth="2.4" />
      <Plaats who="amina" x={48} y={82} k={0.62}>
        <Bust who="amina" x={48} y={82} scale={0.62} expr="pleased" talk bold reach={[{ side: 'r', pose: 'bel', x: 66.4, y: 56.7, rotate: 0, scale: 0.54, elbow: [80, 80] }]} />
      </Plaats>
      {tafelvlak()}
      <g transform="translate(84 106) scale(0.9)">{tafelblad()}</g>
      <Armen who="amina" x={48} k={0.62} y={82} wat="l" sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),

  // "de verwijzing": the referral (memory picture) — a letter with the care cross goes to the hospital.
  'w.verwijzing': () => (
    <g>
      <Ground cx={86} cy={106} rx={26} ry={4} />
      <Hospital x={84} y={106} s={0.98} />
      <Envelope x={8} y={52} w={44} h={31} />
      <CareCross x={30} y={74} r={7} color={PAL.sky} />
      <path d="M30 42Q46 16 72 32" fill="none" stroke={PAL.sky} strokeWidth="7" strokeLinecap="round" /><path d="M66 21L82 38L60 40Z" fill={PAL.sky} />
    </g>
  ),

  // "de specialist": the hospital doctor for one part of the body (memory picture) — Jada in a light
  // tunic points at the big heart on the chart.
  'w.specialist': () => (
    <g strokeLinejoin="round">
      {hartkaart()}
      <Bust who="jada" x={38} y={116} scale={0.74} expr="pleased" bold
        wear={TUNIC}
        reach={[{ side: 'r', pose: 'press', x: 80, y: 84, scale: 0.56, elbow: [86, 104] }]} />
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
      <Bust who="bram" x={34} y={122} scale={0.76} expr="neutral" bold bare trui={[PAL.sky, PAL.skyShade]} />
      {/* The doctor listens: the tube runs from her ears to the disc on his chest */}
      <Bust who="jada" x={93} y={122} scale={0.7} expr="neutral" bold bare trui={["#d5dee3", "#9fadb6"]} reach={[{ side: 'l', pose: 'pinch', x: 55.5, y: 107, rotate: -56, scale: 0.52, mirror: true, elbow: [71, 123], hold: (
        <g transform="translate(93 122) scale(1.129) translate(-94 -118)">
          <path d="M92.5 105Q88 116 71 110Q56 104 43 101" fill="none" stroke={PAL.slateDark} strokeWidth="3" /><path d="M81.6 76Q77.5 90 85 98Q89 101.5 92.5 105Q97 101 100.5 98Q107.5 90 104.8 76" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" /><path d="M81.6 76Q77.5 90 85 98Q89 101.5 92.5 105Q97 101 100.5 98Q107.5 90 104.8 76" fill="none" stroke={PAL.mist} strokeWidth="1" />
          <circle cx="40" cy="101" r="7" fill={PAL.steelDark} /><circle cx="39.4" cy="100.4" r="5.2" fill={PAL.silver} />
        </g>
      ), keep: true }]} />
    </g>
  ),

  // "de zwangerschap": the pregnancy — a woman from the side with a round belly, her hand on it.
  'w.zwangerschap': () => (
    <g>
      {/* Three times the same woman, further on each time */}
      <Ground cx={60} cy={108} rx={54} ry={4} />
      <Zwangere x={22} y={106} s={0.92} k={0.22} />
      <Zwangere x={57} y={106} s={0.92} k={0.52} />
      <Zwangere x={92} y={106} s={0.92} expr="joy" />
    </g>
  ),

  // "de verloskundige": the midwife — Jada in a light tunic with the newborn in her arms.
  'w.verloskundige': () => (
    <g strokeLinejoin="round">
      <Bust who="jada" x={58} y={112} scale={0.86} expr="joy" bold gaze={[0.2, 1]} trui={['#d3e6ec', '#9db7c1']}
        wear={(
          <g fill="none" strokeLinecap="round">
            <path d="M47 95L60 111L73 95" stroke="#9db7c1" strokeWidth="2.4" />
            {/* The stethoscope round her neck */}
            <path d="M44 93C40 104 42 112 47 118M76 93C80 104 79 110 74 116" stroke={PAL.slateDark} strokeWidth="3.4" />
            <path d="M43.4 95C40 104 41.4 110 45.4 115.600" stroke={PAL.steel} strokeWidth="1" />
          </g>
        )}
        reach={[
          { side: 'l', pose: 'side', x: 66, y: 113, rotate: 82, scale: 0.54, elbow: [29, 112], under: <BabyInDoek x={62} y={101} s={1.06} cloth={['#fbfcfc', '#cdd8dd']} line="#a9b9c1" rot={-10} /> },
          { side: 'r', pose: 'side', x: 86, y: 104, rotate: -82, scale: 0.5, elbow: [103, 113] },
        ]} />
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
      <CareCross x={102} y={20} r={11} /><circle cx="102" cy="20" r="11" fill="none" stroke={PAL.redLight} strokeWidth="2" />
      <BedHead x={12} w={92} />
      <BedBust who="amina" x={56} y={96} scale={0.68} expr="joy" bold reach={[
        { side: 'l', pose: 'side', x: 63, y: 88, rotate: 84, scale: 0.46, elbow: [36, 91], under: <BabyInDoek x={61} y={72.5} s={0.94} skin={SKIN.amina} cloth={[PAL.yellowLight, PAL.yellow]} line={PAL.yellowShade} rot={-12} /> },
        { side: 'r', pose: 'side', x: 76, y: 76, rotate: -80, scale: 0.44, elbow: [84, 88] },
      ]} />
      <Lap x={12} w={92} />
    </g>
  ),

  // "de kraamzorg": the maternity care (memory picture) — the nurse holds the baby beside the mother in bed.
  'w.kraamzorg': () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(0 -9)">
      <g transform="translate(-4 24) scale(.76)">
        <BedHead x={8} w={92} />
        <BedBust who="amina" x={52} y={96} scale={0.68} expr="pleased" bold />
        <Lap x={8} w={92} />
      </g>
      <Bust who="jada" look="l" x={88} y={118} scale={0.7} expr="joy" gaze={[0.4, 1.8]} bold wear={TUNIC} reach={[
        { side: 'l', pose: 'side', x: 92, y: 109, rotate: 84, scale: 0.46, elbow: [66, 113], under: <BabyInDoek x={90} y={94} s={0.9} skin={SKIN.amina} cloth={[PAL.yellowLight, PAL.yellow]} line={PAL.yellowShade} rot={-12} /> },
        { side: 'r', pose: 'side', x: 104, y: 98, rotate: -80, scale: 0.44, elbow: [113, 110] },
      ]} />
    </g>
  ),

  // "het consultatiebureau": the child health centre (memory picture) — a baby on the scales, a
  // measuring rule with an arrow up beside it: is the baby growing well?
  'w.consultatiebureau': () => (
    <g>
      <g transform="translate(36 34) scale(.64)">{meetlat()}</g>
      {weegschaalAchter()}
      <ChildBust x={47} y={88} scale={0.6} age="baby" skin={SKIN.amina} hair="baby" tone="dark" shirt={[PAL.sky, PAL.skyShade]} expr="joy" bold />
      <KindArm van={[34, 72]} elleboog={[24, 71]} pols={[19, 61]} w={7.4} shirt={[PAL.sky, PAL.skyShade]} skin={SKIN.amina} open />
      <KindArm van={[60, 72]} elleboog={[71, 73]} pols={[77, 64]} w={7.4} shirt={[PAL.sky, PAL.skyShade]} skin={SKIN.amina} open spiegel />
      {weegschaalVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
