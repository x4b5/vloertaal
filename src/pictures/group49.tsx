import { gevallenBlik, plas, plasStraal } from './echt/vijftiende';
import { poetsdoek } from './echt/tiende';
import { laadpaal, laadkabel } from './echt/negende';
import { benzine } from './echt/apparaten';
import { motor } from './echt/alledag';
import { Verfvlak } from './echt/verf';
import type { JSX } from 'react';
import { Ground, Hand, Motion, Move, PAL, r1, Shade, SKIN, Sparkle } from './kit';
import { Auto } from './echt/voertuigen';
import { motorkap } from './echt/weg';
import { lamp, stoel } from './echt/spullen';
import { Film } from './film';
import { recht, zacht } from './gang';

/**
 * Word pictures, group 49 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Garage (u.garage: l.carparts, l.carsafe).
 *
 * The words of one lesson stand side by side in a picture choice, so each has its own main shape
 * and colour:
 *  - "Parts of the car" (l.carparts): the engine (a grey block under a blue cover, a belt over two
 *    pulleys), the bonnet (a grey car from the side, its green bonnet standing open), the brake (a
 *    round steel disc with a red caliper: no tyre, so it is not "de band"), the light (a workshop
 *    lamp hanging from its cord, green enamel, its bulb lit; "het lampje" is a red signal light,
 *    "het licht" a bike lamp), the windscreen wiper (a pale blue windscreen in the rain, one wiper and
 *    the clean arc it wiped) and the seat (a tan car seat from the side, with a headrest).
 *  - "Petrol, gas and power" (l.carsafe): the jack (a yellow scissor jack lifts one end of a navy
 *    car, the car tilts; "de hefbrug" is a level car high on two posts), the petrol (a green petrol
 *    pump with a golden drop; "de olie" is a red oil can), the electric car (a sky-blue car on a
 *    cable to a charging post, a big lightning bolt above it), orange (the paint splash
 *    of the other colour words, in hi-vis orange), to spill (a blue can on its side, its golden contents running out into a puddle)
 *    and the rag (a crumpled red rag in a puddle of oil, a hand wiping with it).
 */

/** A lightning bolt, `s` tall, centred on (x, y). */
function Bolt({ x, y, s, color = PAL.yellow, shade = PAL.yellowShade }: { x: number; y: number; s: number; color?: string; shade?: string }) {
  const k = s / 104;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(-61 -60)`}>
      <Shade color={shade} opacity={1} at={[96, 60, 22, 70]}>
        <path d="M70 8L28 66H56L44 112L94 46H66L80 8Z" fill={color} stroke={color} strokeWidth="6" strokeLinejoin="round" />
      </Shade>
    </g>
  );
}

/** A drop, its point up at (x, y), `s` tall. */
function Drop({ x, y, s, color = PAL.yellowShade, shine = PAL.yellowShine }: { x: number; y: number; s: number; color?: string; shine?: string }) {
  const k = s / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0 0Q8 12 8 16A8 8 0 0 1 -8 16Q-8 12 0 0Z" fill={color} />
      <path d="M-4 17Q-4 13 -2 10" fill="none" stroke={shine} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

export default {
  /* ---------------------------------------------------------------------------------------
   * l.carparts: parts of the car
   * ------------------------------------------------------------------------------------- */

  // "de motor": the engine — a grey engine block under a blue cover with three plug caps, an oil
  // pan under it, and a black belt over two pulleys on its front.
  'w.motor': motor,

  // "de motorkap": the bonnet (round 8, 5 December 2026) — a red car seen from the front, its red
  // bonnet standing open above it on a prop rod (we see its darker underside), and under it the open
  // engine bay: the grey engine with a yellow cap, a black battery. Headlights, grille and the two
  // front tyres below. Before, a car from the side with a green rod: the bonnet read as a stick.
  // On the intro card the bonnet rises open from the car, once and slowly, then the rod appears.
  'w.motorkap': motorkap,

  // "de lamp": the lamp, the light (round 7, 5 December 2026) — a workshop lamp hanging from its cord:
  // a green enamel shade, white inside, a big bulb under it, lit, and the light coming down from it
  // in a pale cone with rays. Before, a dark car from the front with its headlights, which read as
  // "the car" and was lost on the dark card.
  // On the intro card: the lamp goes on, the bulb's bright centre and the rays appear.
  // On the intro card it plays once and slowly (it happens once: the light goes on).
  'w.lamp': lamp,

  // "de stoel": the seat — a tan car seat from the side: seat, back and headrest, on its rails.
  'w.stoel': stoel,

  /* ---------------------------------------------------------------------------------------
   * l.carsafe: petrol, gas and power
   * ------------------------------------------------------------------------------------- */

  // "de benzine": the petrol — a green petrol pump with its hose and nozzle; a big golden drop on
  // its front.
  'w.benzine': benzine,

  'w.elektrischeauto': () => (
    <g>
      <Ground cx={58} cy={104} rx={50} ry={4} />
      {/* Charging post */}
      {laadpaal()}
      <Move kind="slow" dx={-44} once>
        <g transform="translate(52 93) scale(0.94)">
          <Auto kleur={PAL.sky} x={0} y={11} s={0.82} />
        </g>
      </Move>
      {/* Cable and plug */}
      <Move kind="show">
        {laadkabel()}
      </Move>
      <Bolt x={50} y={30} s={40} />
    </g>
  ),

  // "oranje": orange — a splash of paint in hi-vis orange: the same splash as "rood", "blauw",
  // "geel" and "groen" (group45), only the colour differs.
  'w.oranje': () => <Verfvlak kleur={PAL.orange} />,

  // "morsen": to spill — a blue can lies on its side; its golden contents run out into a puddle
  // that spreads over the floor.
  // On the intro card: the can tips over, then the stream, the puddle and the splashes appear.
  // On the intro card it plays once and slowly (it happens once: something spills).
  'w.morsen': () => (
    <Film ms={3400} draw={(t) => {
      // The can falls over on its side, bounces a little; the oil runs out and spreads
      const om = -78 * (1 - recht(t, 0.06, 0.3) ** 2) + (t < 0.46 ? -9 * Math.sin(Math.PI * recht(t, 0.3, 0.42)) : 0);
      const u = zacht(t, 0.32, 0.96);
      const spat = zacht(t, 0.3, 0.44);
      return (
        <g>
          {u > 0 && <g transform={`translate(68 95) scale(${r1((0.2 + 0.8 * u) * 100) / 100}) translate(-68 -95)`}>{plas()}</g>}
          {t > 0.3 && <g transform={`translate(0 ${r1(74 * (1 - spat))}) scale(1 ${r1(spat * 100) / 100})`}>{plasStraal()}</g>}
          <g transform={`translate(${r1(-0.26 * om)} 0) rotate(${r1(om)} 16 84)`}>{gevallenBlik()}</g>
          {/* Splashes */}
          {t > 0.34 && <g transform={`translate(${r1(-18 * (1 - spat))} ${r1(16 * (1 - spat))})`}>
            <Drop x={98} y={72} s={11} />
            <Drop x={86} y={58} s={8} />
          </g>}
        </g>
      );
    }} />
  ),

  // "de lap": the rag — a yellow cloth spread under a flat hand wipes along a grey worktop towards a
  // brown dirty spot on the right; behind it the top is clean and shines. A clean, folded cloth is "de
  // doek".
  'w.lap': () => (
    <Film ms={3800} draw={(t) => {
      // The rag goes to the right over the dirt, flat under the hand; behind it the top is clean
      const x = -26 * (1 - zacht(t, 0.08, 0.92)) + (t >= 1 ? 0 : 2.5 * Math.sin(t * 40) * (1 - t));
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* The worktop, seen from the front and a little above */}
          <path d="M4 62H116V92H4Z" fill={PAL.mist} />
          <rect x="4" y="92" width="112" height="10" rx="1.6" fill={PAL.steel} />
          {/* The dirty spot ahead of the rag */}
          <clipPath id="lap-vuil"><rect x={r1(58 + x)} y="50" width="90" height="50" /></clipPath>
              <g fill={PAL.brown} opacity=".85">
            {t < 1 && <path clipPath="url(#lap-vuil)" d="M26 72Q40 62 58 67Q74 63 88 68V84Q74 90 60 85Q42 90 30 84Q22 80 26 72Z" />}
                <path d="M84 70Q92 64 102 68Q112 72 108 80Q104 88 94 86Q82 84 84 70Z" />
            <circle cx="80" cy="84" r="2.6" />
            <circle cx="112" cy="66" r="2" />
          </g>
          {/* The clean, shining track behind it */}
          <path d={`M10 70H${r1(40 + x)}`} stroke={PAL.white} strokeWidth="3" />
          <path d={`M12 80H${r1(38 + x)}`} stroke={PAL.white} strokeWidth="3" />
          <Sparkle x={18} y={74} r={6} color={PAL.white} />
          <Motion x={34} y={58} dir={180} spread={40} n={3} len={10} gap={7} color={PAL.line} width={3.2} />
          <g transform={`translate(${r1(x)} 0)`}>{poetsdoek()}
          {/* The hand flat on it, palm down, the arm from the top left */}
          <Hand pose="side" x={40} y={44} rotate={124} scale={0.8} skin={SKIN.amina} sleeve={[PAL.navyLight, PAL.navyShade]} arm={76} /></g>
        </g>
      );
    }} />
  ),

} as Record<string, () => JSX.Element>;
