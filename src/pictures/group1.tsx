import type { JSX } from 'react';
import { Kop } from './leven/kop';
import { Bubble, CalPage, Cross, CurveArrow, Ground, Hand, Motion, Move, PAL, SKIN, Shade, Shine, Sparkle, Tick } from './kit';
import { HardHat } from './gear';
import { Bust } from './bust';
import { SittingLegs } from './zitten';

/** Word pictures, group 1 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

/** The brown leather of the boss's chair, and the top of his desk with a sheet of paper on it. */
const LEATHER = ['#8a5632', PAL.brown];
const DESK = (
  <g>
    <path d="M9 68H111L115 75H5Z" fill={PAL.cardLight} />
    <rect x="4" y="75" width="112" height="7" rx="1.4" fill={PAL.wood} />
    <rect x="4" y="79.6" width="112" height="2.4" rx="1" fill={PAL.woodShade} />
  </g>
);

/** A round sun with short rays, centred on (cx, cy). */
function Sun({ cx = 60, cy = 60, r = 16 }: { cx?: number; cy?: number; r?: number }) {
  const rays = Array.from({ length: 8 }, (_, k) => {
    const a = (k * Math.PI) / 4;
    return `M${cx + Math.cos(a) * (r + 5)} ${cy + Math.sin(a) * (r + 5)}L${cx + Math.cos(a) * (r + 12)} ${cy + Math.sin(a) * (r + 12)}`;
  });
  return (
    <g>
      <path d={rays.join('')} stroke={PAL.orangeLight} strokeWidth="5" strokeLinecap="round" />
      <Shade color={PAL.orange} opacity={0.5} at={[cx + r * 1.1, cy, r * 0.55, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
      <Shine d={`M${cx - r * 0.62} ${cy - r * 0.1}A${r * 0.66} ${r * 0.66} 0 0 1 ${cx - r * 0.1} ${cy - r * 0.62}`} color={PAL.yellowShine} width={3.5} opacity={0.9} />
    </g>
  );
}


export default {
  // "hallo": Bram smiles and waves. On the intro card his hand waves to and fro around the wrist,
  // as a real wave (the owner, 30 November 2026: it used to snap back to the side between rounds).
  'w.hallo': () => (
    <g>
      <Bust who="bram" x={44} y={112} scale={0.72} expr="joy" reach={[{ side: 'r', x: 97, y: 60, rotate: 6, scale: 0.74, fore: 27, move: { kind: 'wave', turn: -14 } }]} />
      <Motion x={101} y={22} dir={-40} spread={70} len={8} gap={8} color={PAL.sky} width={3.8} />
    </g>
  ),

  // "goedemorgen": Amina waves hello while the morning sun comes up behind her. On the intro card
  // the sun comes up from behind her, once and slowly (a sunrise happens once: the owner).
  'w.goedemorgen': () => (
    <g>
      <Move kind="slow" dy={30} once>
        <Sun cx={30} cy={36} r={15} />
      </Move>
      {/* She waves, her arm raised from the shoulder (6 December 2026, as "hallo") */}
      <Bust who="amina" x={48} y={116} scale={0.7} expr="joy" reach={[{ side: 'r', x: 98, y: 58, rotate: 6, scale: 0.72, fore: 26 }]} />
      <Motion x={103} y={22} dir={-40} spread={70} len={7} gap={7} color={PAL.sky} width={3.6} />
    </g>
  ),

  // "dank je wel": Jada says thank you — she is the subject, big: a warm smile, her head a little bowed,
  // her hand on her heart. What she was given is small at the side: a hot coffee held out to her by
  // Bram's hand from the bottom right edge.
  // On the intro card: the steam comes up from behind the cup and dissolves as it rises, two wisps
  // one after the other, so it keeps steaming (the owner, 30 November 2026: "de damp moet oplossen").
  // Round 8 (5 December 2026): Jada bigger and the cup half the size, so it no longer reads as "de koffie".
  'w.dankjewel': () => (
    <g>
      {/* Jada's hand on her heart, her arm from the shoulder (6 December 2026) */}
      <Bust who="jada" x={46} y={124} scale={0.8} expr="joy" squint tilt={-5} reach={[{ side: 'l', pose: 'side', x: 33, y: 113, rotate: 58, mirror: true, scale: 0.64, elbow: [13, 127] }]} />
      {/* The coffee, small, held out by Bram's hand */}
      <g transform="translate(96 62) scale(0.56) translate(-86 -66)">
        <Move kind="rise" dy={12}>
          <path d="M80 40Q76 34 80 28Q84 22 80 16" fill="none" stroke={PAL.mist} strokeWidth="4.6" strokeLinecap="round" />
        </Move>
        <Move kind="rise" dy={12} late>
          <path d="M92 40Q88 34 92 28Q96 22 92 18" fill="none" stroke={PAL.mist} strokeWidth="4.6" strokeLinecap="round" />
        </Move>
        <path d="M74 58Q66 58 66 66Q66 74 74 74" fill="none" stroke={PAL.skyShade} strokeWidth="5" strokeLinecap="round" />
        <Shade color={PAL.skyShade} opacity={1} at={[102, 66, 9, 30]}>
          <path d="M72 46H100L97 84Q96 88 92 88H80Q76 88 75 84Z" fill={PAL.sky} />
        </Shade>
        <ellipse cx="86" cy="47" rx="13" ry="3" fill={PAL.brown} />
        {/* Bram's fingers round the cup (the hold pose), his arm from the bottom right edge */}
        <Hand pose="hold" x={95} y={96} rotate={-24} scale={0.6} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={140} mirror />
      </g>
    </g>
  ),


  // "ja": yes — Jada answers with a tick in her speech bubble, nodding (no thumbs-up: that
  // gesture is rude in some of the learners' cultures).
  'w.ja': () => (
    <g>
      <Bust who="jada" x={44} y={124} scale={0.74} expr="pleased" bold />
      <path d="M14 40Q10 48 14 56M14 64Q10 72 14 80" fill="none" stroke={PAL.line} strokeWidth="3.4" strokeLinecap="round" />
      <Bubble x={64} y={10} w={48} h={42} tail="left">
        <Tick x={88} y={31} r={15} />
      </Bubble>
    </g>
  ),

  // "nee": a flat hand says stop, with a red cross.
  'w.nee': () => (
    <g>
      <Hand pose="open" x={46} y={108} scale={1.3} skin={SKIN.jada} sleeve={[PAL.purple, PAL.purpleShade]} />
      <Cross x={86} y={36} r={22} />
    </g>
  ),

  // "tot morgen": see you tomorrow — Bram, at the end of his day, waves goodbye; beside him the
  // calendar of "morgen" (the same in the whole app): today's day ringed, an arrow to tomorrow's,
  // filled. The sun of before read as "goedemorgen" (drawing review, 20 December 2026). On the intro
  // card the hand waves to and fro around the wrist (the owner, 30 November 2026).
  'w.totmorgen': () => (
    <g>
      {/* The picture of "morgen", smaller, top left: today ringed, the arrow, tomorrow filled */}
      <g transform="translate(-4 2) scale(0.62)">
        <CalPage
          cell={(i, cx, cy, r) =>
            i === 5 ? <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.line} strokeWidth="3" /> : i === 6 ? <circle cx={cx} cy={cy} r={r} fill={PAL.sky} /> : null
          }
        />
        <CurveArrow from={[47, 58]} to={[74, 58]} bend={18} color={PAL.orange} width={7} head={12} />
      </g>
      {/* He waves goodbye, his arm from the shoulder (6 December 2026) */}
      <Bust who="bram" x={68} y={124} scale={0.66} expr="pleased" reach={[{ side: 'r', x: 102, y: 74, rotate: 6, scale: 0.62, fore: 24, move: { kind: 'wave', turn: 14 } }]} />
      <Motion x={104} y={44} dir={-40} spread={70} len={7} gap={7} color={PAL.sky} width={3.4} />
    </g>
  ),

  // "de collega": two co-workers side by side, both in work clothes.
  'w.collega': () => (
    <g>
      <Bust who="jada" x={93} y={125} scale={0.76} expr="pleased" flip />
      <Bust who="bram" x={27} y={125} scale={0.76} expr="pleased" />
    </g>
  ),

  // "de baas": the boss in his office (drawing review, 20 December 2026: "de baas" and "de
  // leidinggevende" were both Henk above his team, so in "which picture?" both were right). Henk in
  // his tie sits behind a wooden desk with a screen, a window behind him; no workers, no work gear: the
  // one who runs the firm from his office. Since 24 December 2026 he really sits (the owner: the grey
  // slab behind him read as a television): a leather office chair with a back below his head and two
  // arm rests, his hands on the desk, and under the open desk the seat, his legs and the wheels.
  'w.baas': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={111} rx={54} ry={4} />
      {/* The window behind him, with its blinds half down */}
      <rect x="4" y="8" width="25" height="32" rx="2" fill={PAL.ice} opacity=".7" />
      <path d="M6 14H27M6 19.6H27M6 25.2H27" stroke={PAL.white} strokeWidth="2.6" />
      <rect x="4" y="8" width="25" height="32" rx="2" fill="none" stroke={PAL.wood} strokeWidth="3" />
      {/* The chair: the star base with its wheels, the gas lift, the seat */}
      <path d="M60 99L35 107M60 99L85 107M60 99V108" stroke={PAL.slate} strokeWidth="4.4" strokeLinecap="round" />
      {[34, 60, 86].map((x) => <circle key={x} cx={x} cy="108.4" r="3.6" fill={PAL.slateDark} />)}
      <rect x="56.6" y="86" width="6.8" height="14" fill={PAL.steel} />
      <rect x="34" y="80" width="52" height="10" rx="3" fill={LEATHER[1]} />
      {/* Its back: narrower at the top, a seam round the padding, and the arm rests */}
      <path d="M39 28Q40 22 46 21.4Q60 19.4 74 21.4Q80 22 81 28L87 58V80H33V58Z" fill={LEATHER[0]} />
      <path d="M72 21.2L74 21.4Q80 22 81 28L87 58V80H79V58Z" fill={LEATHER[1]} />
      <path d="M44.6 30Q45 26.6 48.6 26.2Q60 24.8 71.4 26.2Q75 26.6 75.4 30L80 58V78H40V58Z" fill="none" stroke={LEATHER[1]} strokeWidth="1.6" />
      <path d="M30 78V62M90 78V62" stroke={PAL.slate} strokeWidth="4" />
      <rect x="24.6" y="56" width="11" height="6.4" rx="2.4" fill={LEATHER[1]} />
      <rect x="84.4" y="56" width="11" height="6.4" rx="2.4" fill={LEATHER[1]} />
      {/* His legs under the desk */}
      <SittingLegs x={60} y={88} floor={110} s={0.86} cloth={[PAL.steelDark, PAL.slate]} />
      {/* The desk: open underneath, so the chair and the legs show */}
      <rect x="8" y="78" width="7" height="33" rx="1.4" fill={PAL.woodShade} />
      <rect x="105" y="78" width="7" height="33" rx="1.4" fill={PAL.woodShade} />
      {/* The screen on the desk */}
      <path d="M103 74V62" stroke={PAL.steelDark} strokeWidth="3" />
      <rect x="90" y="42" width="26" height="21" rx="2" fill={PAL.slateDark} />
      <rect x="92.6" y="44.6" width="20.8" height="15.8" rx="1" fill={PAL.sky} opacity=".55" />
      <Bust who="henk" x={60} y={76} scale={0.54} expr="pleased" bold
        wear={<>
          {/* His tie */}
          <path d="M57 96H63L64.7 100.7L63.4 134H56.6L55.3 100.7Z" fill={PAL.red} />
          <rect x="56.2" y="93.8" width="7.6" height="6.3" rx="2" fill={PAL.redShade} />
        </>}
        reach={[
          { side: 'l', pose: 'side', x: 47, y: 69.6, rotate: 88, scale: 0.44, elbow: [35, 69], under: DESK },
          { side: 'r', pose: 'side', x: 73, y: 69.6, rotate: -88, scale: 0.44, elbow: [85, 69], mirror: true },
        ]} />
    </g>
  ),

  // "de leidinggevende": the team leader on the work floor, among his team (drawing review,
  // 20 December 2026: before it was Henk alone, and "de baas" was Henk above his team). Henk in a
  // white leader's helmet and a hi-vis vest stands behind two workers in their hard hats, his radio
  // in his hand (unlike "de baas", Henk in his tie at his desk).
  'w.leidinggevende': () => (
    <g>
      <g transform="translate(18 -12) scale(0.8)">
        {/* Hi-vis vest over the jacket; his fingers round the lower end of the radio (the hold pose),
            his arm from the shoulder (6 December 2026) */}
        <Bust who="henk" x={50} y={120} scale={0.7} expr="neutral"
          wear={<>
            <path d="M22 134C22 112 30 100 44 96L54 134Z M98 134C98 112 90 100 76 96L66 134Z" fill={PAL.orange} />
            <path d="M24 118H51M69 118H96" stroke={PAL.silver} strokeWidth="7" />
            <path d="M24 121H51M69 121H96" stroke={PAL.silverShade} strokeWidth="1.6" />
            <path d="M86 102C94 108 98 120 98 134H86Z" fill={PAL.orangeShade} opacity=".7" />
          </>}
          reach={[{ side: 'r', pose: 'hold', x: 95, y: 93, rotate: -6, scale: 0.6, elbow: [96, 119], hold: <>
            <path d="M96 50V36" stroke={PAL.slateDark} strokeWidth="4" strokeLinecap="round" />
            <rect x="86" y="48" width="18" height="34" rx="5" fill={PAL.slate} />
            <rect x="90" y="54" width="10" height="9" rx="2" fill={PAL.ice} />
            <path d="M91 69H99M91 74H99" stroke={PAL.slateDark} strokeWidth="2" strokeLinecap="round" />
          </> }]} />
        {/* White leader's helmet */}
        <HardHat x={50} y={60.5} s={0.42} worn color="white" />
      </g>
      <Motion x={96} y={16} dir={-50} spread={60} n={2} len={6} gap={7} color={PAL.sky} width={3.2} />
      {/* His team on the floor, in front of him */}
      <Bust who="bram" x={26} y={124} scale={0.44} expr="neutral" />
      <Bust who="jada" x={94} y={124} scale={0.44} expr="neutral" flip />
    </g>
  ),

  // "het werk": Bram at work, swinging a hammer. On the intro card the hammer swings once, from
  // further back to where it is drawn.
  'w.werk': () => (
    <g>
      {/* He hammers a nail into a block of wood beside him, the hammer away from his body (23 December
          2026, the owner: with the hammer over his shoulder he seemed to hit his own head). His fist
          round the end of the handle (pose "grip"), the forearm turns about the elbow. */}
      <Ground cx={92} cy={112} rx={24} ry={3.4} />
      <rect x={74} y={100} width={36} height={12} rx="1.4" fill={PAL.wood} />
      <rect x={74} y={107} width={36} height={5} rx="1.4" fill={PAL.woodShade} />
      <path d="M97.4 88.4H104.6" stroke={PAL.steelDark} strokeWidth="3" strokeLinecap="round" />
      <path d="M101 89V101" stroke={PAL.steelDark} strokeWidth="3" />
      <Bust who="bram" x={30} y={116} scale={0.62} expr="neutral" reach={[{ side: 'r', pose: 'grip', x: 70, y: 88, rotate: -10, scale: 0.52, elbow: [70, 109], move: { kind: 'turn', turn: -34 }, keep: true, hold: (
        <g transform="translate(68.6 80.2) rotate(-6)">
          <path d="M-8 0H30" stroke={PAL.wood} strokeWidth="6" strokeLinecap="round" />
          <path d="M-8 1.8H30" stroke={PAL.woodShade} strokeWidth="2" strokeLinecap="round" />
          <g transform="rotate(6 34 0)">
            <rect x="28" y="-12" width="12" height="20" rx="2" fill={PAL.slate} />
            <rect x="26.6" y="7" width="14.8" height="8" rx="2" fill={PAL.steel} />
          </g>
        </g>
      ) }]} />
      <Motion x={106} y={58} dir={-60} spread={60} len={7} gap={7} color={PAL.sky} width={3.4} />
    </g>
  ),

  // "de naam": a name badge on a lanyard, with a photo and a name line.
  'w.naam': () => (
    <g>
      <path d="M40 12L54 34M80 12L66 34" stroke={PAL.sky} strokeWidth="5" strokeLinecap="round" />
      <rect x="54" y="28" width="12" height="12" rx="3" fill={PAL.steel} />
      <rect x="20" y="40" width="80" height="62" rx="9" fill={PAL.paperShade} transform="translate(0 4)" />
      <rect x="20" y="40" width="80" height="62" rx="9" fill={PAL.white} />
      <path d="M20 49A9 9 0 0 1 29 40H91A9 9 0 0 1 100 49V52H20Z" fill={PAL.sky} />
      <rect x="51" y="44" width="18" height="4" rx="2" fill={PAL.white} opacity=".9" />
      <rect x="28" y="58" width="32" height="36" rx="5" fill="#e3f5ff" />
      <g transform="translate(28 58) scale(0.3) translate(7 2)">
        <Kop who="amina" expr="pleased" />
      </g>
      <path d="M66 66H92M66 78H86M66 88H90" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  ),
  'w.nieuw': () => (
    <g>
      <Ground cy={104} rx={36} />
      <HardHat x={56} y={83.2} s={0.8} />
      {/* Tag on a string */}
      <path d="M86 86Q96 88 98 76" fill="none" stroke={PAL.line} strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(18 100 66)">
        <path d="M92 58L100 52L108 58V80Q108 82 106 82H94Q92 82 92 80Z" fill={PAL.okShade} transform="translate(0 3)" />
        <path d="M92 58L100 52L108 58V80Q108 82 106 82H94Q92 82 92 80Z" fill={PAL.ok} />
        <circle cx={100} cy={59} r="2.4" fill={PAL.white} />
        <path d="M96 68H104M96 74H102" stroke={PAL.lime} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <Sparkle x={20} y={34} r={12} />
      <Sparkle x={58} y={18} r={8} />
      <Sparkle x={86} y={28} r={6} color={PAL.yellowShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
