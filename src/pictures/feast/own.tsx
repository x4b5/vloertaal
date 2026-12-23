import type { JSX } from 'react';
import { Clock, Ground, PAL, Shade, Shine, Sparkle } from '../kit';
import { Bust } from '../bust';

/** Word pictures of the lesson "Your own feast" (u.feast). See docs/tekenstijl.md and ../kit.tsx. */

/** A yellow crescent moon around (x, y), radius r, its horns to the right. */
function Moon({ x, y, r = 20, color = PAL.yellow, shade = PAL.yellowShade }: { x: number; y: number; r?: number; color?: string; shade?: string }) {
  const d =
    `M${x + r * 0.15} ${y - r}A${r} ${r} 0 1 0 ${x + r * 0.95} ${y + r * 0.35}` +
    `A${r * 0.82} ${r * 0.82} 0 0 1 ${x + r * 0.15} ${y - r}Z`;
  return (
    <Shade color={shade} opacity={0.9} at={[x + r * 0.5, y + r * 1.1, r * 0.9, r * 0.5]}>
      <path d={d} fill={color} />
    </Shade>
  );
}

/** A small crescent with its horns up, on a rod (the finial of a dome); the horns at y, the rod down to y + r + h. */
function Finial({ x, y, h = 6, r = 5.5 }: { x: number; y: number; h?: number; r?: number }) {
  return (
    <g>
      <path d={`M${x} ${y + r * 0.8}V${y + r + h}`} stroke={PAL.yellowDark} strokeWidth="2" />
      <path d={`M${x - r} ${y}A${r} ${r} 0 0 0 ${x + r} ${y}A${r * 1.25} ${r * 1.25} 0 0 1 ${x - r} ${y}Z`} fill={PAL.brass} />
    </g>
  );
}

export default {
  // "de ramadan": Ramadan — an evening sky (a navy disc) with a crescent moon and stars, and a lit
  // lantern (a fanous: brass frame, glowing panes) hanging in front of it.
  'w.ramadan': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx="58" cy="60" r="47" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      <Shade color={PAL.navyShade} opacity={1} at={[104, 78, 30, 60]}>
        <circle cx="58" cy="60" r="47" fill={PAL.navy} />
      </Shade>
      <Moon x={36} y={48} r={19} />
      <Sparkle x={58} y={28} r={6} color={PAL.yellowLight} />
      <Sparkle x={30} y={84} r={4.4} color={PAL.yellowLight} />
      {/* The chain and the ring */}
      <path d="M80 6V27" stroke={PAL.steel} strokeWidth="2" strokeDasharray="3 2.4" strokeLinecap="butt" />
      <circle cx="80" cy="30" r="3.6" fill="none" stroke={PAL.brass} strokeWidth="2.4" />
      {/* The domed cap with a knob */}
      <Shade color={PAL.yellowDark} opacity={1} at={[92, 44, 8, 14]}>
        <path d="M67 47Q67 35 80 34Q93 35 93 47Z" fill={PAL.brass} />
      </Shade>
      <rect x="64" y="46" width="32" height="5" rx="1.2" fill={PAL.yellowDark} />
      {/* The body: a brass frame with three glowing panes */}
      <path d="M66 51H94L96.5 67L92 84H68L63.5 67Z" fill={PAL.brass} />
      <path d="M73.5 54H86.5L88.5 67L85.5 81H74.5L71.5 67Z" fill={PAL.yellowShine} />
      <path d="M67.8 54H70.6L68.4 67L70.8 81H68.8L66 67Z" fill={PAL.yellowLight} />
      <path d="M89.4 54H92.2L94 67L91.2 81H89.2L91.6 67Z" fill={PAL.yellow} />
      {/* A pointed-arch window in the middle pane */}
      <path d="M76.5 78V66Q76.5 60 80 57Q83.5 60 83.5 66V78Z" fill={PAL.yellow} opacity=".7" />
      <path d="M92 51L96.5 67L92 84" fill="none" stroke={PAL.yellowDark} strokeWidth="2" />
      <rect x="66" y="83" width="28" height="5" rx="1.2" fill={PAL.yellowDark} />
      {/* The pointed foot */}
      <path d="M68 88H92L80 101Z" fill={PAL.brass} />
      <path d="M80 88H92L80 101Z" fill={PAL.yellowDark} />
      <circle cx="80" cy="102.5" r="2.4" fill={PAL.yellowDark} />
      <Shine d="M70.5 40Q73 36.5 77 35.6" color={PAL.yellowShine} width={2.4} opacity={0.8} />
    </g>
  ),

  // "vasten": fasting — an empty plate with knife and fork and an empty glass on the table, while the
  // sun stands high in the sky and the clock says noon: eating waits until the evening.
  'w.vasten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sun, high up */}
      <g stroke={PAL.yellow} strokeWidth="3.4">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * 2 * Math.PI;
          return <path key={i} d={`M${30 + Math.cos(a) * 17} ${28 + Math.sin(a) * 17}L${30 + Math.cos(a) * 23} ${28 + Math.sin(a) * 23}`} />;
        })}
      </g>
      <Shade color={PAL.yellowShade} opacity={1} at={[44, 36, 8, 14]}>
        <circle cx="30" cy="28" r="12.5" fill={PAL.yellow} />
      </Shade>
      <Shine d="M22.5 26A8 8 0 0 1 27 20.5" color={PAL.yellowShine} width={2.6} opacity={0.9} />
      {/* The clock at noon */}
      <Clock cx={86} cy={28} r={18} hour={12} minute={0} />
      {/* The table top and its edge */}
      <path d="M18 56H102L112 96H8Z" fill={PAL.wood} />
      <rect x="8" y="95" width="104" height="9" rx="1.5" fill={PAL.woodShade} />
      {/* The empty plate */}
      <ellipse cx="54" cy="79" rx="26" ry="11.5" fill={PAL.mist} />
      <ellipse cx="54" cy="77" rx="26" ry="11" fill={PAL.white} />
      <ellipse cx="54" cy="77.5" rx="16" ry="6.2" fill={PAL.paperShade} />
      <ellipse cx="54" cy="76.6" rx="15" ry="5.4" fill={PAL.paper} />
      {/* The fork (left) */}
      <g stroke={PAL.steelDark} fill="none">
        <path d="M20.5 61V68M24 61V68M27.5 61V68" strokeWidth="2" />
        <path d="M20.5 67Q20.5 72 24 72.5Q27.5 72 27.5 67" strokeWidth="2.4" />
        <path d="M24 72.5L23.2 92" strokeWidth="4.4" />
      </g>
      {/* The knife (right) */}
      <path d="M84 60Q90.5 62 90.4 76H84Z" fill={PAL.silver} />
      <path d="M84 60Q90.5 62 90.4 76" fill="none" stroke={PAL.steel} strokeWidth="1.4" />
      <path d="M87 76L87.6 92" stroke={PAL.steelDark} strokeWidth="5" />
      {/* The empty glass */}
      <path d="M94 50H110L108 86H96Z" fill="#e3f5ff" />
      <path d="M104 50H110L108 86H103Z" fill={PAL.ice} opacity=".55" />
      <path d="M94 50H110" stroke={PAL.steel} strokeWidth="1.6" />
      <path d="M96 86H108" stroke={PAL.steel} strokeWidth="2.4" />
      <path d="M97.5 55L98.6 80" stroke={PAL.white} strokeWidth="2.2" opacity=".9" />
    </g>
  ),

  // "het suikerfeest": the Sugar Feast (Eid al-Fitr) — Amina and Jada smile behind a festive table
  // with a dish of dates and sugared biscuits and a wrapped gift; a small crescent hangs above them.
  'w.suikerfeest': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The decoration: a crescent and a star on threads */}
      <path d="M60 4V17M75 4V13" stroke={PAL.line} strokeWidth="1.4" />
      <Moon x={58} y={25} r={8.5} />
      <g transform="translate(-10.8 -19.08) scale(1.18)">
        <Bust who="amina" x={34} y={99} scale={0.56} expr="joy" bold />
        <Bust who="jada" x={84} y={99} scale={0.56} expr="joy" flip bold />
        {/* The table */}
        <rect x="6" y="90" width="108" height="16" rx="2" fill={PAL.redLight} />
        <rect x="6" y="100" width="108" height="6" rx="1.5" fill={PAL.red} opacity=".55" />
        {/* The dish on a low foot */}
        <path d="M44 96H62L60 91H46Z" fill={PAL.paperShade} />
        <ellipse cx="53" cy="89" rx="24" ry="5" fill={PAL.paperShade} />
        <ellipse cx="53" cy="88" rx="24" ry="4.4" fill={PAL.white} />
        {/* Sugared biscuits (round, domed) and dates (brown ovals) */}
        {[[38, 84], [66, 84], [52, 76]].map(([x, y]) => (
          <g key={`b${x}`}>
            <path d={`M${x - 8} ${y + 3}Q${x - 8} ${y - 6} ${x} ${y - 6}Q${x + 8} ${y - 6} ${x + 8} ${y + 3}Z`} fill={PAL.cardLight} />
            <path d={`M${x + 2} ${y + 3}Q${x + 8} ${y + 3} ${x + 8} ${y + 3}Q${x + 8} ${y - 4} ${x + 3} ${y - 5.5}Q${x + 5} ${y - 1} ${x + 2} ${y + 3}Z`} fill={PAL.card} />
            <path d={`M${x - 4.5} ${y - 2}Q${x - 2} ${y - 4.5} ${x + 1} ${y - 4.5}`} stroke={PAL.white} strokeWidth="2" fill="none" opacity=".9" />
          </g>
        ))}
        {[[46, 86, -20], [59, 86, 15], [43, 78, 25], [62, 78, -25]].map(([x, y, a]) => (
          <g key={`d${x}${y}`} transform={`rotate(${a} ${x} ${y})`}>
            <ellipse cx={x} cy={y} rx="6.2" ry="3.6" fill={PAL.brown} />
            <path d={`M${x - 3.5} ${y - 1.4}Q${x} ${y - 2.8} ${x + 3} ${y - 1.6}`} stroke={PAL.clayShade} strokeWidth="1.3" fill="none" />
          </g>
        ))}
        {/* The gift */}
        <rect x="88" y="78" width="22" height="16" rx="1.5" fill={PAL.purple} />
        <rect x="101" y="78" width="9" height="16" rx="1.5" fill={PAL.purpleShade} />
        <path d="M99 78V94M88 85H110" stroke={PAL.yellow} strokeWidth="3.4" strokeLinecap="butt" />
        <path d="M99 78Q91 70 93 69Q98 70 99 78Q102 69 106 70Q107 73 99 78Z" fill={PAL.yellow} />
      </g>
    </g>
  ),

  // "het offerfeest": the Feast of the Sacrifice (Eid al-Adha) — a calm white sheep stands in the grass;
  // behind it, a family table laid with a big pot and bowls, and a small crescent in the sky.
  'w.offerfeest': () => {
    const fleece = (
      <>
        <ellipse cx="62" cy="80" rx="29" ry="16" />
        {[[40, 70, 8], [52, 65, 8.5], [65, 64, 8.5], [78, 66, 8], [88, 74, 7], [86, 87, 7], [40, 88, 7]].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </>
    );
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Moon x={22} y={22} r={9} />
        {/* The grass */}
        <path d="M8 104Q8 66 60 62Q112 60 112 104Z" fill={PAL.leaf} />
        <path d="M84 61.6Q112 64 112 104H96Q100 78 84 61.6Z" fill={PAL.leafShade} opacity=".7" />
        {/* The family table in the background, with a pot and bowls */}
        <rect x="68" y="38" width="38" height="12" rx="1.5" fill={PAL.redLight} />
        <path d="M68 46H106V50H68Z" fill={PAL.red} opacity=".5" />
        <path d="M72 50V64M102 50V64" stroke={PAL.woodShade} strokeWidth="3" />
        <path d="M80 38V31Q80 27 87 27Q94 27 94 31V38Z" fill={PAL.clay} />
        <path d="M89 27.4Q94 28 94 31V38H89Z" fill={PAL.clayShade} />
        <path d="M84 26.5H90" stroke={PAL.clayShade} strokeWidth="2.6" />
        <path d="M71 38Q71 33.5 75 33.5Q79 33.5 79 38Z" fill={PAL.sky} />
        <path d="M95 38Q95 33.5 99 33.5Q103 33.5 103 38Z" fill={PAL.sky} />
        <Ground cx={60} cy={104} rx={34} ry={4} />
        {/* The legs */}
        <g stroke={PAL.steelDark} strokeWidth="5.4">
          <path d="M45 92V102M55 94V103M73 94V103M82 92V102" />
        </g>
        {/* The fleece: white with a grey rim, so it reads on both cards */}
        <g fill={PAL.mist} stroke={PAL.mist} strokeWidth="3">{fleece}</g>
        <Shade color={PAL.paperShade} opacity={1} at={[84, 94, 30, 16]}>
          <g fill={PAL.white}>{fleece}</g>
        </Shade>
        {/* The head (dark face, facing left), with an ear and a tuft of fleece */}
        <path d="M37 69L44 64L46 70L39 74Z" fill={PAL.slate} />
        <ellipse cx="30" cy="76" rx="9" ry="12.5" transform="rotate(32 30 76)" fill={PAL.steelDark} />
        <ellipse cx="24" cy="84" rx="5" ry="3.6" transform="rotate(32 24 84)" fill={PAL.slate} />
        <circle cx="35" cy="64" r="5.4" fill={PAL.white} stroke={PAL.mist} strokeWidth="2" paintOrder="stroke" />
        <path d="M27 73.5Q29.5 75.5 32 73.8" fill="none" stroke={PAL.ink} strokeWidth="1.8" />
        <Shine d="M46 64Q52 59 58 59.5" width={3} opacity={0.9} />
      </g>
    );
  },

  // "de moskee": the mosque — a building with a green dome crowned by a small crescent, two slender
  // minarets with a balcony and a pointed cap, and a pointed-arch door.
  'w.moskee': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The minarets */}
      {[19, 101].map((x) => (
        <g key={x}>
          <Shade color={PAL.cardShade} opacity={1} at={[x + 8, 70, 4.5, 50]}>
            <rect x={x - 5} y="30" width="10" height="74" fill={PAL.cardLight} />
          </Shade>
          <rect x={x - 7.5} y="46" width="15" height="4" rx="1" fill={PAL.cardShade} />
          <path d={`M${x - 6} 30L${x} 16L${x + 6} 30Z`} fill={PAL.green} />
          <path d={`M${x} 16L${x + 6} 30H${x + 1}Z`} fill={PAL.greenShade} />
          <path d={`M${x} 16V11`} stroke={PAL.yellowDark} strokeWidth="1.8" />
          <path d={`M${x - 2} 42V36.5Q${x} 34 ${x + 2} 36.5V42Z`} fill={PAL.slate} />
        </g>
      ))}
      {/* The main hall */}
      <Shade color={PAL.cardShade} opacity={1} at={[92, 84, 12, 30]}>
        <rect x="28" y="64" width="64" height="40" fill={PAL.cardLight} />
      </Shade>
      <rect x="26" y="62" width="68" height="4" rx="1" fill={PAL.cardShade} />
      {/* The dome on its drum */}
      <rect x="38" y="55" width="44" height="8" fill={PAL.cardLight} />
      <rect x="72" y="55" width="10" height="8" fill={PAL.cardShade} />
      <Shade color={PAL.greenShade} opacity={1} at={[82, 48, 12, 30]}>
        <path d="M37 56Q36 38 52 31Q58 28 60 20Q62 28 68 31Q84 38 83 56Z" fill={PAL.green} />
      </Shade>
      <Shine d="M42.5 47Q44 39 51 35" width={3} opacity={0.5} />
      <Finial x={60} y={9} />
      {/* The pointed-arch door and two windows */}
      <path d="M51 104V86Q51 78 60 73Q69 78 69 86V104Z" fill={PAL.green} />
      <path d="M54 104V87Q54 81 60 77Q66 81 66 87V104Z" fill={PAL.greenShade} />
      {[37, 83].map((x) => (
        <path key={x} d={`M${x - 4} 90V80Q${x - 4} 75 ${x} 72.5Q${x + 4} 75 ${x + 4} 80V90Z`} fill={PAL.slate} />
      ))}
    </g>
  ),

  // "de kerk": the church — a brick church with a tall pointed slate spire and a cross on top, an
  // arched door in the tower and a round window in the gable of the nave.
  'w.kerk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={105} rx={48} ry={4} />
      {/* The nave: a brick gable with a slate roof edge */}
      <Shade color={PAL.clayShade} opacity={1} at={[104, 86, 12, 30]}>
        <path d="M56 104V66L80 42L104 66V104Z" fill={PAL.clay} />
      </Shade>
      <path d="M53 68L80 41L107 68" fill="none" stroke={PAL.slate} strokeWidth="5.5" />
      {/* The round window */}
      <circle cx="80" cy="66" r="9" fill={PAL.clayShade} />
      <circle cx="80" cy="66" r="7" fill={PAL.blueLight} />
      <path d="M80 59V73M73 66H87" stroke={PAL.clayShade} strokeWidth="1.8" />
      {/* Two tall windows in the nave */}
      {[69, 91].map((x) => (
        <path key={x} d={`M${x - 3.2} 96V85Q${x - 3.2} 81 ${x} 81Q${x + 3.2} 81 ${x + 3.2} 85V96Z`} fill={PAL.blueLight} />
      ))}
      {/* The tower */}
      <Shade color={PAL.clayShade} opacity={1} at={[58, 76, 6, 40]}>
        <rect x="24" y="46" width="32" height="58" fill={PAL.clay} />
      </Shade>
      <rect x="22" y="44" width="36" height="5" rx="1" fill={PAL.clayShade} />
      {/* The spire, with a rim so it reads on the dark card */}
      <path d="M23 45L40 20L57 45Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M40 20L57 45H46Z" fill={PAL.slateDark} />
      {/* The cross */}
      <path d="M40 21V9M35 13.5H45" stroke={PAL.brass} strokeWidth="3" strokeLinecap="butt" />
      {/* The sound openings and the arched door */}
      <path d="M35 64V57Q35 53.5 40 53.5Q45 53.5 45 57V64Z" fill={PAL.slate} />
      <path d="M31 104V88Q31 79 40 79Q49 79 49 88V104Z" fill={PAL.brown} />
      <path d="M40 79.5V104" stroke={PAL.ink} strokeWidth="1.4" opacity=".5" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
