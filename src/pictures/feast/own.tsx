import { Armen, Plaats } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import { feestweide } from '../echt/zeventiende';
import { schaap } from '../echt/slotronde2';
import { moskee } from '../echt/zalen';
import { kerk } from '../echt/kratten';
import { legeTafel } from '../echt/fabriek';
import { Zon } from '../echt/vast';
import { Maan } from '../echt/vast';
import type { JSX } from 'react';
import { Sparkle, PAL, Shade, Shine } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';

/** Word pictures of the lesson "Your own feast" (u.feast). See docs/tekenstijl.md and ../kit.tsx. */

export default {
  // "de ramadan": Ramadan — an evening sky (a navy disc) with a crescent moon and stars, and a lit
  // lantern (a fanous: brass frame, glowing panes) hanging in front of it.
  'w.ramadan': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx="58" cy="60" r="47" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      <Shade color={PAL.navyShade} opacity={1} at={[104, 78, 30, 60]}>
        <circle cx="58" cy="60" r="47" fill={PAL.navy} />
      </Shade>
      <Maan x={36} y={48} r={19} />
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
      <Zon x={29} y={27} r={14.5} />
      <Clock cx={86} cy={28} r={18} hour={12} minute={0} />
      {legeTafel()}
    </g>
  ),
  'w.suikerfeest': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The decoration: a crescent on a thread */}
      <path d="M60 4V17" stroke={PAL.line} strokeWidth="1.4" />
      <Maan x={58} y={20} r={8} />
      <Plaats who="amina" x={31} k={0.56}>
        <Bust who="amina" x={31} y={84} scale={0.56} expr="joy" bold />
      </Plaats>
      <Plaats who="jada" x={89} k={0.56}>
        <Bust who="jada" x={89} y={84} scale={0.56} expr="joy" flip bold />
      </Plaats>
      {tafelvlak()}
      <Armen who="amina" x={31} k={0.56} sleeve={[PAL.green, PAL.greenShade]} />
      <Armen who="jada" x={89} k={0.56} />
      <g transform="translate(26.600 48) scale(.63)">
        <ellipse cx="53" cy="93" rx="25" ry="8" fill={PAL.brown} opacity=".3" />
        <ellipse cx="53" cy="91" rx="24" ry="7" fill={PAL.paperShade} />
        <ellipse cx="53" cy="89.500" rx="24" ry="6.6" fill={PAL.white} />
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
      </g>
    </g>
  ),

  // "het offerfeest": the Feast of the Sacrifice (Eid al-Adha) — a calm white sheep stands in the grass;
  // behind it, a family table laid with a big pot and bowls, and a small crescent in the sky.
  'w.offerfeest': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Maan x={22} y={22} r={9} />
        {feestweide()}
        {schaap()}
      </g>
    );
  },

  // "de moskee": the mosque — a building with a green dome crowned by a small crescent, two slender
  // minarets with a balcony and a pointed cap, and a pointed-arch door.
  'w.moskee': () => moskee(),

  // "de kerk": the church — a brick church with a tall pointed slate spire and a cross on top, an
  // arched door in the tower and a round window in the gable of the nave.
  'w.kerk': () => <g transform="translate(5 9) scale(.92)">{kerk()}</g>,
} as Record<string, () => JSX.Element>;
