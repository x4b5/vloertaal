import type { JSX } from 'react';
import { kaasstuk, rasp } from '../echt/ambacht';
import { Hond } from '../echt/dieren';
import { plukTomaat, tomatenkrat } from '../echt/fabriek';
import { belwand } from '../echt/ruimtes';
import { TafelLeeg } from '../echt/schuur';
import { ring, steek, zeskant } from '../echt/sleutels';
import { doekGeel } from '../echt/streng';
import { aardappel } from '../echt/voedsel';
import { bed, onkruid } from '../echt/werktuig';
import { Bust } from '../bust';
import { bouwVan } from '../leven/lijf';
import { Film } from '../film';
import { Ground, Motion, Move, PAL, QuestionMark, SKIN, Sparkle, r1, type Pt } from '../kit';
import { Arrow, Bubble, CurveArrow, Tick } from '../kitMeer';
import { HandEcht, Onderarm, draai, omDing } from './hand';
import { Gemeten, Lijf, opSteel, tussen } from './meet';
import clips from './clips.json';

/*
 * The second group made after real people (28 December 2026): see ./index.tsx. Here most hands do a measured to and fro:
 * a cloth that wipes as somebody washed a window, a peeler with the strokes of somebody who sliced bread.
 */

/** A measured movement in one direction, 0 to 1, that ends at `eind`. */
const maat = (clip: number[], eind: number) => {
  const c = clip.map((v) => [v]);
  return (t: number): number => {
    const u = Math.max(0, (t - 0.88) / 0.12);
    return u * eind + (1 - u) * tussen(c, Math.min(t / 0.94, 1))[0];
  };
};
const snij = maat(clips.snij, 0);
const zaag = maat(clips.zagen, 0);
const ruk = maat(clips.trekken, 1);
/** How far a wiping hand is from where it ends. */
const veeg = (t: number): Pt => tussen(clips.veeg, Math.min(1, t / 0.96)) as Pt;
const schuif = (p: Pt) => `translate(${r1(p[0])} ${r1(p[1])})`;

/** Smoothly from 0 to 1 while `t` goes from `a` to `b`. */
const glij = (t: number, a: number, b: number) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
/**
 * A spanner that tightens a nut as it is really done: a sixth of a turn clockwise with the nut, then off the nut, back,
 * on it again (a hexagon fits every sixth) and once more. An open jaw slides off (`los` 16), a ring is lifted off (0).
 */
const sleutelaan = (sleutel: JSX.Element, los: number, [mx, my]: Pt, skin: [string, string], kleur: [string, string]) => (
  <Film ms={4200} draw={(t) => {
    const terug = glij(t, 0.46, 0.6);
    const h = 60 * (glij(t, 0.04, 0.38) - terug + glij(t, 0.68, 1) - 1);
    const af = glij(t, 0.39, 0.46) - glij(t, 0.6, 0.67);
    const m = omDing('steel', [mx + 34, my + 34], 225, 1.3, true);
    const p = draai([m.x - mx, m.y - my], h);
    const weg = draai([los * af, 0], 45 + h);
    if (!los) weg[1] -= 7 * af;
    const w: Pt = [mx + p[0] + weg[0], my + p[1] + weg[1]];
    return (
      <>
        <g transform={`translate(${mx} ${my}) rotate(${r1(45 + (terug > 0 ? 60 * (glij(t, 0.68, 1) - 1) : h))})`}>{zeskant()}</g>
        <g transform={`translate(${r1(mx + weg[0])} ${r1(my + weg[1])}) rotate(${r1(45 + h)})`}>{sleutel}</g>
        <Onderarm v="steel" spiegel x={w[0]} y={w[1]} rotate={m.rotate + h} scale={1.3} el={[w[0] - 34 - h * 0.8, 140]} skin={skin} kleur={kleur} />
      </>
    );
  }} />
);

/** The ladder of "klimmen", at 75 degrees as it must stand (4 up, 1 out): its near rail, the far one 14 to the right. */
const rail = (y: number) => 43 + (104 - y) * 0.268;
const RAIL = 105;
/** The hands on the ladder's rails: the near one over its rail, the far one with its palm to us. */
const KLIM_HS = 0.235 * bouwVan('bram').arm;
const [KLIM_N, KLIM_V] = [opSteel('reling', RAIL, KLIM_HS, false), opSteel('zijgreep', RAIL + 180, KLIM_HS, false)];
/**
 * How far each hand sits across its rail, towards the wall: the near fist lies over its rail, so the rail runs under it
 * and the hand is seen to hold it; the far hand's fingers lie on the rail's face. A hand beside its rail seems to sink into it.
 */
const KLIM_OP = [4.5, -2];
const KLIM_D = draai([0, -1], RAIL);
/**
 * The far rail in the far hand: the palm is behind the rail and the fingers come round it towards us. So over the hand
 * a piece of the rail, and over that the hand once more, only its part on the wall's side of the rail.
 */
const omStijl = (f: Pt) => {
  const c: Pt = [f[0] + KLIM_V.uit[0] - KLIM_OP[1] * KLIM_D[0], f[1] + KLIM_V.uit[1] - KLIM_OP[1] * KLIM_D[1]];
  const rand = r1((KLIM_OP[1] / 9 + 0.04) * 100) / 100;
  const [langs, dwars] = [draai([7, 0], RAIL), draai([0, -9], RAIL)];
  const p = (a: number, b: number) => `${r1(c[0] + langs[0] * a + dwars[0] * b)} ${r1(c[1] + langs[1] * a + dwars[1] * b)}`;
  return (
    <>
      <path d={`M${p(-0.5, 0)}L${p(0.45, 0)}`} stroke={PAL.orangeShade} strokeWidth={r1(5 / 0.86)} />
      <clipPath id="klim-vingers"><path d={`M${p(-1, rand)}L${p(1, rand)}L${p(1, 1)}L${p(-1, 1)}Z`} /></clipPath>
      <g clipPath="url(#klim-vingers)"><HandEcht v="zijgreep" x={f[0]} y={f[1]} rotate={KLIM_V.rot} scale={KLIM_HS} skin={SKIN.bram} /></g>
    </>
  );
};

export default {
  // "schillen": to peel — one hand holds the potato, the other pulls the peeler down along it, a ribbon of peel at the blade.
  'w.schillen': () => (
    <g strokeLinejoin="round">
      <Onderarm v="bol" x={24} y={94} rotate={10} scale={1.05} spiegel el={[20, 150]} skin={SKIN.amina} onder={<g transform="translate(-15 -33) rotate(10) scale(-.62 .62) translate(-60 -56)">{aardappel()}</g>} />
      <Film ms={3400} draw={(t) => {
        const d = snij(t);
        const m = omDing('steel', [89, 76], 166, 0.86, true);
        return (
          <g transform={schuif([-5 - d * 7, -15 - d * 23])}>
            <path d={`M64 79Q${r1(74 - d * 6)} ${r1(85 - d * 3)} 70 ${r1(92 - d * 7)}Q66 ${r1(97 - d * 9)} ${r1(74 - d * 4)} ${r1(100 - d * 12)}`} fill="none" stroke={PAL.cardShade} strokeWidth="5.4" strokeLinecap="round" />
            <g transform="translate(89 76) rotate(-14)">
              <path d="M-28 -4H-12V4H-28Q-30 4 -30 2V-2Q-30 -4 -28 -4Z" fill={PAL.steel} />
              <path d="M-28 -4H-12V-1.200H-30V-2Q-30 -4 -28 -4Z" fill={PAL.mist} />
              <path d="M-13 -4.600H22Q25 -4.600 25 -1.600V1.600Q25 4.600 22 4.600H-13Z" fill={PAL.orange} />
              <path d="M-13 1.400H25V1.600Q25 4.600 22 4.600H-13Z" fill={PAL.orangeShade} />
            </g>
            <Onderarm v="steel" spiegel {...m} scale={0.86} el={[m.x + 20, 200]} skin={SKIN.amina} />
          </g>
        );
      }} />
    </g>
  ),

  // "raspen": to grate — a hand pushes the block of cheese down along the grater.
  'w.raspen': () => (
    <g strokeLinejoin="round" transform="translate(4 26) scale(.78)">
      {rasp()}
      <Film ms={3400} draw={(t) => (
        <g transform={schuif([snij(t) * 2, -snij(t) * 22])}>
          {kaasstuk()}
          <Onderarm v="bol" x={108} y={59} rotate={-84} scale={1.3} spiegel el={[160, 64]} skin={SKIN.jada} kleur={[PAL.white, PAL.paperShade]} />
        </g>
      )} />
    </g>
  ),

  // "pakken": to take — a hand comes down on a tomato in the crate and lifts it. As somebody who picked something up.
  'w.pakken': () => (
    <g>
      {tomatenkrat()}
      <Film ms={2800} draw={(t) => {
        const h = tussen(clips.pak.map((v) => [v]), Math.min(1, t / 0.96))[0];
        const y = (1 - h) * 15;
        const vast = t > 0.3;
        const m = omDing('bol', [56, 50], 200.5, 1.2);
        return (
          <>
            <g transform={`translate(0 ${r1(vast ? y : 15)}) translate(56 52) scale(.88) translate(-56 -53)`}>{plukTomaat()}</g>
            <g transform={schuif([0, y])}><Onderarm v="bol" {...m} scale={1.2} el={[m.x + 26, m.y - 60]} skin={SKIN.amina} kleur={[PAL.blue, PAL.blueShade]} /></g>
          </>
        );
      }} />
    </g>
  ),

  // "stoffen": to dust — a flat hand wipes the table with a cloth, dust flies up. As somebody who washed a window.
  'w.stoffen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {TafelLeeg()}
      <path d="M66 50L98 56L88 66L62 61Z" fill="#cfd2cf" opacity=".85" />
      <Move kind="show">
        <g fill="#a9b0b0" opacity=".45"><circle cx="74" cy="46" r="2.8" /><circle cx="82" cy="38" r="2" /><circle cx="76" cy="30" r="1.500" /><circle cx="90" cy="47" r="1.800" /><circle cx="92" cy="33" r="1.200" /></g>
      </Move>
      <Film ms={3400} draw={(t) => {
        const [a, b] = veeg(t);
        return (
          <g transform={schuif([-a * 20, -b * 7])}>
            <g transform="translate(16 12) scale(.62)">{doekGeel()}</g>
            <Onderarm v="plat" x={41} y={33} rotate={112} scale={0.8} el={[-20, -16]} skin={SKIN.jada} kleur={[PAL.sky, PAL.skyShade]} />
          </g>
        );
      }} />
    </g>
  ),

  // "schoonmaken": to clean — a hand wipes a dirty worktop with a sponge; behind it the top is white and shines.
  'w.schoonmaken': () => (
    <g>
      <rect x="6" y="62" width="108" height="46" rx="6" fill={PAL.steel} />
      <rect x="6" y="58" width="108" height="46" rx="6" fill={PAL.mist} />
      <Move kind="grow" grow={0.3}><rect x="10" y="68" width="52" height="26" rx="13" fill={PAL.white} /></Move>
      <path d="M84 68C86 62 94 66 99 63C106 64 104 70 108 73C106 79 98 75 94 79C88 80 90 73 84 68ZM98 86C102 82 109 84 110 89C107 95 100 95 97 91ZM80 92C84 87 90 91 94 94C94 100 86 99 82 98Z" fill="#8f7355" opacity=".85" />
      <Film ms={3600} draw={(t) => {
        const [a, b] = veeg(t);
        return (
          <g transform={schuif([-a * 30, b * 9])}>
            <rect x="42" y="70" width="36" height="22" rx="5" fill={PAL.yellowShade} />
            <rect x="42" y="66" width="36" height="21" rx="4" fill={PAL.yellow} />
            <rect x="42" y="84" width="36" height="7" rx="3" fill={PAL.greenShade} />
            <path d="M46 81h.1M51 78h.1M56 82h.1M64 80h.1M69 82h.1M74 78h.1M48 74h.1M73 73h.1" stroke={PAL.yellowShade} strokeWidth="2" strokeLinecap="round" />
            <Onderarm v="plat" x={86} y={66} rotate={-86} scale={0.92} el={[150, 38]} skin={SKIN.amina} kleur={[PAL.purple, PAL.purpleShade]} />
          </g>
        );
      }} />
      <Move kind="show"><Sparkle x={22} y={44} r={9} /><Sparkle x={28} y={81} r={6} color={PAL.sky} /></Move>
    </g>
  ),

  // "schuren": to sand — a flat hand rubs a block with sandpaper to and fro over a board. The rhythm of somebody who sawed.
  'w.schuren': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={102} rx={50} ry={4} />
      <polygon points="10,90 88,90 88,98 10,98" fill={PAL.line} />
      <polygon points="88,90 110,74 110,82 88,98" fill={PAL.steel} />
      <polygon points="10,90 88,90 110,74 32,74" fill={PAL.mist} />
      <Move kind="show"><path d="M18 88Q19 81 25 82Q29 79 32 84L33 88Z" fill={PAL.paper} /><path d="M86 81Q87 75 92 76Q96 74 98 79L98 81Z" fill={PAL.paper} /></Move>
      <Film ms={3400} draw={(t) => (
        <g transform={schuif([-zaag(t) * 18, 0])}>
          <polygon points="34,78 80,78 92,69 92,76 80,86 34,86" fill={PAL.clayShade} />
          <polygon points="34,78 80,78 80,86 34,86" fill={PAL.clay} />
          <path d="M37 80.500h.1M42 83.500h.1M46 80.600h.1M51 84h.1M55 81h.1M60 83.600h.1M64 80.500h.1M69 83.800h.1M73 81h.1M77 84h.1" stroke="#a8471f" strokeWidth="2" strokeLinecap="round" />
          <polygon points="80,78 92,69 92,57 80,66" fill={PAL.slateDark} />
          <rect x="36" y="66" width="44" height="12" fill={PAL.slate} />
          <polygon points="36,66 80,66 92,57 48,57" fill={PAL.steel} />
          <Onderarm v="vlak" x={95} y={57} rotate={-94} scale={0.95} el={[150, 32]} skin={SKIN.amina} kleur={[PAL.orange, PAL.orangeShade]} />
        </g>
      )} />
      <Arrow from={[52, 20]} to={[14, 20]} color={PAL.sky} width={7} head={12} />
      <Arrow from={[48, 20]} to={[86, 20]} color={PAL.sky} width={7} head={12} />
    </g>
  ),

  // "aanbellen": to ring the bell — a finger comes to the bell button and presses it. As somebody who pressed a number.
  'w.aanbellen': () => (
    <g>
      {belwand()}
      <Move kind="show"><Motion x={81} y={39} dir={-60} spread={60} n={3} len={8} gap={14} color={PAL.sky} width={3.4} /></Move>
      <Film ms={2000} draw={(t) => {
        const d = 1 - tussen(clips.druk.map((v) => [v]), Math.min(1, t / 0.96))[0];
        const p = draai([-7.7 * 0.92, -48 * 0.92], -14);
        return <g transform={schuif([d * 22, d * 34])}><Onderarm v="wijs" x={72.4 - p[0]} y={40.6 - p[1]} rotate={-14} scale={0.92} el={[104, 150]} skin={SKIN.amina} kleur={[PAL.orange, PAL.orangeShade]} /></g>;
      }} />
    </g>
  ),

  // "repareren": to repair — a hand turns a big nut tight with an open spanner.
  'w.repareren': () => (
    <g>
      <rect x="10" y="22" width="56" height="50" rx="8" fill={PAL.mist} />
      <rect x="10" y="66" width="56" height="8" rx="4" fill={PAL.steel} />
      <CurveArrow from={[72, 12]} to={[106, 48]} bend={12} color={PAL.sky} width={6} head={10} />
      {sleutelaan(steek(), 16, [38, 46], SKIN.jada, [PAL.orange, PAL.orangeShade])}
    </g>
  ),

  // "vastzetten": to fasten — a ring spanner turns the nut on a steel plate tight, and a tick: now it is tight.
  'w.vastzetten': () => (
    <g>
      <rect x="10" y="22" width="68" height="72" rx="2" fill={PAL.navy} transform="translate(4 4)" />
      <rect x="10" y="22" width="68" height="72" rx="2" fill={PAL.blue} />
      <circle cx="20" cy="84" r="3" fill={PAL.blueShade} />
      <circle cx="68" cy="32" r="3" fill={PAL.blueShade} />
      <CurveArrow from={[16, 40]} to={[50, 22]} bend={14} color={PAL.sky} width={6} head={11} />
      {sleutelaan(ring(), 0, [42, 52], SKIN.bram, [PAL.blueLight, PAL.blue])}
      <Move kind="show"><Tick x={98} y={24} r={13} /></Move>
    </g>
  ),

  // "borstelen": to brush — a hand brushes the brown dog's back towards its tail, and lifts the brush on the way back.
  'w.borstelen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={36} ry={4} />
      <Hond x={58} y={104} s={0.82} flip rustig />
      <Film ms={3600} draw={(t) => {
        const d = snij(t);
        // On the way back to the neck the brush is off the coat; along the back it goes with the hairs
        const op = Math.max(0, Math.min(1, (snij(Math.min(1, t + 0.02)) - d) * 9)) * 4 * (t < 0.9 ? 1 : 0);
        const m = omDing('mes', [84, 46.200], -11, 0.62);
        return (
          <g transform={schuif([-d * 9, -op])}>
            <path d="M47 55V61.6M51 55V62M55 55V62.2M59 55V62.2M63 55V62M67 55V61.6" stroke={PAL.steelDark} strokeWidth="1.6" />
            <rect x="43" y="45" width="28" height="11" rx="1.6" fill={PAL.sky} />
            <rect x="43" y="53" width="28" height="3" rx="1" fill={PAL.skyShade} />
            <path d="M69 49L96 43.8" stroke={PAL.skyShade} strokeWidth="6" />
            <Onderarm v="mes" {...m} scale={0.62} el={[m.x + 14, m.y - 60]} skin={SKIN.jada} kleur={[PAL.blue, PAL.blueShade]} />
          </g>
        );
      }} />
    </g>
  ),

  // "wieden": to weed — a hand has a weed by its stem; it gives, and comes out of the soil with its root.
  'w.wieden': () => (
    <g strokeLinejoin="round">
      {bed()}
      <Arrow from={[14, 84]} to={[14, 34]} color={PAL.sky} width={8} head={13} />
      <Film ms={3000} draw={(t) => {
        const d = 1 - ruk(t);
        const m = omDing('mes', [59, 60], 90, 0.82);
        return (
          <g transform={`translate(0 ${r1(d * 24)}) rotate(${r1(-Math.sin(d * 9) * 4 * d)} 60 92)`}>
            {onkruid()}
            <Onderarm v="mes" {...m} scale={0.82} el={[m.x + 60, m.y + 8 - d * 6]} skin={['#b47b55', '#976244']} kleur={['#357646', '#2a5e38']} />
          </g>
        );
      }} />
    </g>
  ),

  // "een vraag stellen": to ask a question — Jada raises her hand, then the bubble with the question mark comes.
  'w.vraagstellen': () => (
    <g>
      <Gemeten clip={clips.opsteken} traag={1.8} k={5} eind={[84, 62]} grip="open" rot={2} draaiMee={0.4} hoofd={0.4} lijf={0.25} who="jada" x={46} y={124} scale={0.62} expr="pleased" />
      <Move kind="show">
        <Bubble x={26} y={4} w={42} h={34} naar={[55.8, 86.3, 62]} zak={11.5}><QuestionMark x={47} y={21} size={26} color={PAL.sky} /></Bubble>
      </Move>
    </g>
  ),

  // "tandenpoetsen": to brush your teeth — Bram brushes with foam at his mouth, the small quick strokes of somebody who did.
  'w.tandenpoetsen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Film ms={3200} draw={(t) => {
        const d = tussen(clips.poets.map((v) => [v]), t)[0] * Math.min(1, (1 - t) * 12);
        const m = omDing('zaag', [92 + d * 5, 95 + d], 177, 0.86, true);
        return (
          <Bust who="bram" bare trui={[PAL.sky, PAL.skyShade]} x={57.2} y={150} scale={1.05} expr="joy" bold tilt={d * 0.6} reach={[{
            side: 'r', x: m.x, y: m.y, elbow: [104 + d * 2, 138], rotate: 0, scale: 0.86,
            ownHand: (
              <>
                <g transform={schuif([d * 5, d])}>
                  <rect x="55.6" y="89" width="13" height="5.2" rx="1.2" fill="#f7fbfd" stroke={PAL.line} strokeWidth=".7" />
                  <path d="M58.4 89.4V94M61.2 89.4V94M64 89.4V94M66.6 89.4V94" stroke={PAL.sky} strokeWidth="1" opacity=".7" />
                  <path d="M56 96H72Q80 96 104 94.4" stroke={PAL.skyShade} strokeWidth="4" fill="none" />
                  <path d="M56 95.4H72Q80 95.400 104 93.800" stroke={PAL.sky} strokeWidth="2.8" fill="none" />
                </g>
                <HandEcht v="zaag" {...m} scale={0.86} spiegel skin={SKIN.bram} />
                {[[55.4, 95.4, 1.9], [68.6, 95, 2], [58.6, 97.6, 1.5]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={PAL.white} stroke={PAL.ice} strokeWidth="1" />)}
              </>
            ),
          }]} />
        );
      }} />
    </g>
  ),

  // "klimmen": to climb — Bram goes up a ladder against a wall, a rung at a time, both hands on the rails.
  'w.klimmen': () => (
    <g>
      <Ground cx={64} cy={105} rx={40} ry={3.5} />
      <rect x="83" y="10" width="26" height="96" rx="1.5" fill={PAL.mist} />
      <rect x="102" y="10" width="7" height="96" fill={PAL.paperShade} />
      <path d="M83 30H109M83 54H109M83 78H109M98 10V30M95 54V78M98 78V106M102 30V54" stroke={PAL.line} strokeWidth="1.4" />
      <path d={`M${r1(rail(104) + 14)} 104L${r1(rail(8) + 14)} 8`} stroke={PAL.orangeShade} strokeWidth="5" strokeLinecap="round" />
      {[95, 83.6, 72.2, 60.8, 49.4, 38, 26.6, 15.2].map((y) => <path key={y} d={`M${r1(rail(y))} ${y}H${r1(rail(y) + 14)}`} stroke={PAL.steel} strokeWidth="4" strokeLinecap="round" />)}
      <rect x="52" y="101" width="10" height="5" rx="1.2" fill={PAL.slate} />
      <Lijf clip={clips.klimmen} who="bram" x={42} y={45} s={0.86} traag={1.6} recht={4} hand="reling" handVer="zijgreep" expr="neutral"
        pak={([, y], i) => { const g = i ? KLIM_V : KLIM_N; const op = KLIM_OP[i] * 0.86; return [rail(y - 9) + 14 * i - g.uit[0] * 0.86 + op * KLIM_D[0], y - 9 - g.uit[1] * 0.86 + op * KLIM_D[1]]; }}
        handRot={() => KLIM_N.rot} ver={() => KLIM_V.rot} voor={(_n, f) => omStijl(f)}
        ding={(_n, _f, _g, h) => (
          <g transform={`scale(${r1(1 / 0.86 * 1000) / 1000}) translate(${-h[0]} ${-h[1]})`}>
            <path d={`M${r1(rail(104))} 104L${r1(rail(8))} 8`} stroke={PAL.orange} strokeWidth="5" strokeLinecap="round" />
          </g>
        )} />
      <rect x="38" y="101" width="10" height="5" rx="1.2" fill={PAL.slate} />
      <Arrow from={[13, 84]} to={[13, 36]} color={PAL.sky} width={6} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
