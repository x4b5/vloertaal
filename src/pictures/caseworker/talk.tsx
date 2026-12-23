import type { JSX } from 'react';
import type { CharacterId } from '../../components/Characters';
import { Bust } from '../bust';
import { Bubble, Clock, Dots, Ground, Hand, PAL, SKIN, Shade, Shine, limb } from '../kit';
import { PoseFrame, poseParts } from '../poses';

/** Amina from behind: her headscarf and shoulders, the middle of the bottom edge at (x, y); about 58 wide and 62 tall at s = 1. */
const aminaBack = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-29 0L-27 -14Q-25 -23 -14 -25H14Q25 -23 27 -14L29 0Z" fill={PAL.green} />
    <path d="M14 -25Q25 -23 27 -14L29 0H18Q20 -14 14 -25Z" fill={PAL.greenShade} />
    <path d="M-15 -42C-15 -55 -9 -62 0 -62C9 -62 15 -55 15 -42C15 -34 16 -27 19 -21Q0 -14 -19 -21C-16 -27 -15 -34 -15 -42Z" fill={PAL.purple} />
    <path d="M6 -60.6C12 -57.6 15 -51 15 -42C15 -34 16 -27 19 -21Q14 -18.8 8 -17.8C10.4 -25 10.6 -34 10.4 -42C10.2 -50 9 -56 6 -60.6Z" fill={PAL.purpleShade} />
    <path d="M-9 -50Q-7 -55.6 -2.6 -57" fill="none" stroke={PAL.purpleLight} strokeWidth="2.6" opacity=".7" />
  </g>
);

/** A chair of the waiting room from the front: a blue back and seat on steel legs, the middle of the seat's front edge at (x, y). */
const chair = (x: number, y: number, floor: number) => (
  <g>
    <path d={`M${x - 9} ${y + 2}V${floor}M${x + 9} ${y + 2}V${floor}`} stroke={PAL.steelDark} strokeWidth="2.6" />
    <rect x={x - 11} y={y - 25} width="22" height="19" rx="2" fill={PAL.blue} />
    <path d={`M${x + 6} ${y - 25}H${x + 9}Q${x + 11} ${y - 25} ${x + 11} ${y - 23}V${y - 8}Q${x + 11} ${y - 6} ${x + 9} ${y - 6}H${x + 6}Z`} fill={PAL.blueShade} />
    <rect x={x - 12} y={y - 4} width="24" height="7" rx="1.6" fill={PAL.blueLight} />
    <path d={`M${x - 12} ${y + 1}H${x + 12}V${y + 1.6}Q${x + 12} ${y + 3} ${x + 10.4} ${y + 3}H${x - 10.4}Q${x - 12} ${y + 3} ${x - 12} ${y + 1.6}Z`} fill={PAL.blueShade} />
  </g>
);

/** A cast member sitting on a chair, seen from the front, the hands in the lap: the hip at (x, y), the knees towards us. */
const sitter = (who: CharacterId, x: number, y: number, s: number, legs: [string, string]) => {
  const p = poseParts({ who, x: 0, y: 0, near: [[5, 3], [5.4, 23]], far: [[-5, 3], [-5.4, 23]], nearArm: [[13.4, -13], [6, -4]], farArm: [[-13.4, -13], [-6, -4]], gaze: [0, 0], expr: 'neutral' });
  const leg = (k: number) => (
    <g>
      {/* The shin, in the shade under the knee */}
      <path d={limb([k * 6.4, 8], [k * 6, 22], 8.6, 7)} fill={legs[1]} />
      {/* The shoe from the front */}
      <path d={`M${k * 6.2 - 5} 28Q${k * 6.2 - 5} 21 ${k * 6.2} 21Q${k * 6.2 + 5} 21 ${k * 6.2 + 5} 28Z`} fill={PAL.slate} />
      {/* The thigh, foreshortened: it comes towards us and ends in the knee */}
      <path d={limb([k * 5, 0], [k * 6.4, 7], 10.4, 10.4)} fill={legs[0]} stroke={legs[1]} strokeWidth="1" />
    </g>
  );
  return (
    <PoseFrame x={x} y={y} s={s}>
      {p.farArm}
      {p.body}
      {leg(-1)}
      {leg(1)}
      {p.nearArm}
      <path d={limb([-13.4, -13], [-5, -3.6], 6.2, 5)} fill={who === 'jada' ? SKIN.jada[0] : PAL.green} />
      <circle cx="-3.4" cy="-2.8" r="2.8" fill={SKIN[who][0]} />
    </PoseFrame>
  );
};

/** The page of "de kopie": a red heading, a photo and lines, 40 wide and 50 tall, its top left at (x, y). */
const page = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="0" width="40" height="50" rx="1.6" fill={PAL.mist} transform="translate(1.8 2.4)" />
    <rect x="0" y="0" width="40" height="50" rx="1.6" fill={PAL.white} />
    <rect x="5" y="5.6" width="30" height="6" rx="1" fill={PAL.red} />
    <rect x="5" y="16" width="13" height="14" rx="1" fill={PAL.ice} />
    <circle cx="11.5" cy="21" r="3" fill={PAL.navy} />
    <path d="M6.4 30Q6.4 25 11.5 25Q16.6 25 16.6 30Z" fill={PAL.navy} />
    <path d="M23 18H34M23 23.4H34M23 28.8H31M6 36.4H34M6 42.4H27" stroke={PAL.steel} strokeWidth="2.4" />
  </g>
);

export default {
  // "de klantmanager": the caseworker — Henk behind his desk with your open file in front of him,
  // talking; the visitor (Amina, from behind) sits across the desk. (Not "de receptie" with its bell,
  // not the job interview side by side on a bench.)
  'w.klantmanager': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="henk" x={39} y={88} scale={0.68} expr="pleased" talk bold />
      <Bubble x={68} y={12} w={42} h={24} tail="left"><Dots cx={89} cy={24} gap={10.5} r={3.4} color={PAL.sky} /></Bubble>
      {/* The desk: the top, seen a little from above, and the closed front */}
      <path d="M12 78H108L114 94H6Z" fill={PAL.card} />
      <rect x="6" y="94" width="108" height="5" rx="1" fill={PAL.cardShade} />
      <rect x="10" y="99" width="100" height="15" fill={PAL.cardDark} />
      {/* The open file with the papers */}
      <path d="M17 77H40L41 74H52L53 77H64L68 92.6H13Z" fill={PAL.yellowShade} transform="translate(0 1.2)" />
      <path d="M17 77H40V92.6H13Z" fill={PAL.yellow} />
      <path d="M40 77L41 74H52L53 77H64L68 92.6H40Z" fill={PAL.yellowLight} />
      <path d="M40 77V92.6" stroke={PAL.yellowShade} strokeWidth="1.6" />
      <path d="M20 78.6L37 77.6L37.6 90L17 90.8Z" fill={PAL.white} />
      <path d="M43 78.6H60L62.6 90.6H43.6Z" fill={PAL.white} />
      <path d="M23 82H34M22 86.4H31M53 82H58M53.4 86.4H59.4" stroke={PAL.steel} strokeWidth="2" />
      <rect x="45.4" y="80.6" width="5.4" height="7" rx=".6" fill={PAL.sky} />
      {/* The visitor on our side of the desk */}
      {aminaBack(84, 118, 1.02)}
    </g>
  ),

  // "de uitnodiging": the invitation — a letter coming out of a blue envelope; on the letter a
  // calendar page with one day ringed and a clock: the day and the time you must come. (Not "de
  // brief": a white envelope, a letter with only lines.)
  'w.uitnodiging': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={108} rx={46} ry={3.5} />
      {/* The envelope's inside and its open flap */}
      <path d="M12 60L56 34Q60 32 64 34L108 60Z" fill={PAL.skyShade} />
      {/* The letter */}
      <rect x="20" y="10" width="80" height="80" rx="2" fill={PAL.mist} transform="translate(2 1)" />
      <rect x="20" y="10" width="80" height="80" rx="2" fill={PAL.white} />
      {/* The calendar page with the ringed day */}
      <rect x="27" y="19" width="42" height="42" rx="2" fill={PAL.paperShade} />
      <path d="M27 21Q27 19 29 19H67Q69 19 69 21V30H27Z" fill={PAL.red} />
      <path d="M37 15.4V22M59 15.4V22" stroke={PAL.slate} strokeWidth="3.4" />
      {[[35, 37], [48, 37], [61, 37], [35, 49]].map(([x, y]) => <rect key={`${x}-${y}`} x={x - 3.4} y={y - 2.6} width="6.8" height="5.2" rx="1" fill={PAL.line} />)}
      <circle cx="51" cy="50" r="7" fill={PAL.white} stroke={PAL.red} strokeWidth="3.2" />
      <circle cx="51" cy="50" r="2.4" fill={PAL.red} />
      {/* The time */}
      <Clock cx={79} cy={45} r={17} hour={10} minute={0} />
      {/* The envelope's front */}
      <path d="M12 60L60 88L108 60V104Q108 107 105 107H15Q12 107 12 104Z" fill={PAL.blueLight} />
      <path d="M108 60V104Q108 107 105 107H92Q101 86 97 66.4Z" fill={PAL.sky} opacity=".6" />
      <path d="M14 105.6L50 82M106 105.6L70 82" stroke={PAL.sky} strokeWidth="2.4" />
      <Shine d="M17 70V88" width={2.8} opacity={0.6} />
    </g>
  ),

  // "de wachtkamer": the waiting room — a row of blue chairs against the wall, two people sit and
  // wait, one chair is free; the clock above it and the closed door of the talk room.
  'w.wachtkamer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The wall and the floor */}
      <rect x="4" y="8" width="112" height="90" rx="3" fill="#dcebe6" />
      <path d="M4 90H116V104Q116 107 113 107H7Q4 107 4 104Z" fill={PAL.silverShade} />
      {/* The door */}
      <rect x="87" y="28" width="25" height="64" rx="1.4" fill={PAL.woodShade} />
      <rect x="89.6" y="30.6" width="19.8" height="61.4" fill={PAL.wood} />
      <rect x="93" y="36" width="13" height="16" rx="1" fill={PAL.ice} />
      <path d="M92.6 64H97.4" stroke={PAL.slateDark} strokeWidth="3" />
      {/* The clock over the free chair */}
      <Clock cx={46} cy={27} r={14} hour={10} minute={10} rim={PAL.slate} rimShade={PAL.slateDark} />
      {/* The chairs, and the two who wait */}
      {chair(19, 76, 97)}
      {chair(46, 76, 97)}
      {chair(73, 76, 97)}
      {sitter('amina', 19, 73, 0.94, [PAL.navyRim, PAL.navy])}
      {sitter('jada', 73, 73, 0.94, [PAL.blue, PAL.blueShade])}
    </g>
  ),

  // "meenemen": to take with you — a hand puts a folder with papers into an open shoulder bag, its
  // long strap up in a loop. A hook picture for the intro card. (Not "inpakken": two hands and a
  // cardboard box; not "de tas", the shopping bag.)
  'w.meenemen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={107} rx={46} ry={4} />
      {/* The strap and the dark inside of the open bag */}
      <path d="M19 66C12 26 32 10 58 10C86 10 108 26 101 66" fill="none" stroke={PAL.clayShade} strokeWidth="5.4" />
      <path d="M16 62L22 53H98L104 62V72H16Z" fill={PAL.slateDark} />
      {/* The folder with the papers */}
      <g transform="rotate(-6 56 50)">
        <rect x="36" y="25" width="42" height="54" rx="1.6" fill={PAL.white} />
        <path d="M41 30.6H60" stroke={PAL.steel} strokeWidth="2.4" />
        <path d="M32 38Q32 36 34 36H48L52 40H78Q80 40 80 42V84H32Z" fill={PAL.yellow} />
        <path d="M72 40H78Q80 40 80 42V84H72Z" fill={PAL.yellowShade} />
      </g>
      <Hand pose="hold" x={92} y={16} rotate={-128} scale={0.86} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={40} />
      {/* The bag's front with its zipped pocket and the rings of the strap */}
      <Shade color={PAL.clayShade} opacity={1} at={[110, 88, 14, 40]}>
        <path d="M14 62H106L109 101Q109 106 104 106H16Q11 106 11 101Z" fill={PAL.clay} />
      </Shade>
      <path d="M14 62H106L106.6 69H13.4Z" fill={PAL.clayShade} />
      <rect x="26" y="78" width="68" height="20" rx="2" fill={PAL.clayShade} />
      <path d="M30 83.4H88" stroke={PAL.silver} strokeWidth="2.4" />
      <rect x="84" y="82" width="4" height="8" rx="1" fill={PAL.silver} />
      <circle cx="19" cy="65.6" r="4" fill="none" stroke={PAL.brass} strokeWidth="2.4" />
      <circle cx="101" cy="65.6" r="4" fill="none" stroke={PAL.brass} strokeWidth="2.4" />
      <Shine d="M17.6 75L16.6 90" width={2.8} opacity={0.45} />
    </g>
  ),

  // "de kopie": the copy — a copier; the page lies in the feeder on top and exactly the same page
  // comes out at the bottom. (Not "de printer", which prints labels.)
  'w.kopie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={107} rx={46} ry={3.5} />
      {/* The page in the feeder, at the back on the left */}
      {page(20, 8)}
      {/* The copier: the slanted top with the slot, the body with its keys */}
      <path d="M12 50L18 42H102L108 50Z" fill={PAL.steelDark} />
      <Shade color={PAL.steel} opacity={1} at={[112, 76, 14, 44]}>
        <rect x="10" y="50" width="100" height="42" rx="3" fill={PAL.mist} />
      </Shade>
      <rect x="10" y="50" width="100" height="6" rx="2" fill={PAL.paper} />
      <path d="M16 92H104V102Q104 105 101 105H19Q16 105 16 102Z" fill={PAL.slate} />
      <rect x="18" y="62" width="20" height="12" rx="1.6" fill={PAL.slate} />
      <rect x="20.4" y="64.4" width="15.2" height="7.2" rx="1" fill={PAL.ice} />
      <circle cx="28" cy="82" r="4.6" fill={PAL.leaf} />
      {/* The slot at the front, and the same page coming out of it */}
      <rect x="50" y="56" width="50" height="6" rx="1.4" fill={PAL.slateDark} />
      {page(55, 59)}
    </g>
  ),

  // "afzeggen": to cancel — Jada on the phone, and the calendar with the appointment crossed out.
  // A hook picture for the intro card. (Not "verzetten": there the ring moves to another day.)
  'w.afzeggen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g>
        <rect x="58" y="16" width="54" height="56" rx="2" fill={PAL.paperShade} transform="translate(0 3)" />
        <rect x="58" y="16" width="54" height="56" rx="2" fill={PAL.white} />
        <path d="M58 18Q58 16 60 16H110Q112 16 112 18V30H58Z" fill={PAL.blue} />
        <path d="M96 16H110Q112 16 112 18V30H96Z" fill={PAL.blueShade} />
        <path d="M71 11V20M99 11V20" stroke={PAL.slate} strokeWidth="4.4" />
        {[[67, 39], [103, 39], [67, 63], [103, 63]].map(([x, y]) => <rect key={`${x}-${y}`} x={x - 4} y={y - 3} width="8" height="6" rx="1" fill={PAL.mist} />)}
        <Clock cx={85} cy={51} r={16} hour={3} minute={0} />
        <path d="M70 36L100 66M100 36L70 66" stroke={PAL.red} strokeWidth="5" />
      </g>
      <Bust who="jada" look="l" x={36} y={118} scale={0.72} expr="neutral" talk bold reach={[{ side: 'r', pose: 'hold', x: 65, y: 90, rotate: 2, scale: 0.6, mirror: true, elbow: [76, 114], hold: (
        <g transform="rotate(6 60 62)">
          <rect x="53" y="44" width="14" height="34" rx="2.4" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2" />
          <rect x="55.4" y="48" width="9.2" height="25" rx="1.2" fill={PAL.skyShade} />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
