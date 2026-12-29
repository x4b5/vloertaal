import type { JSX } from 'react';
import { snijplank, mes, zaagBlad, plankAchter, plankVoor, zaagsel } from '../echt/snijden';
import { kruiden } from '../echt/handdingen';
import { wandelpad } from '../echt/figspul2';
import { Kruin } from '../echt/groen';
import { jongplantje } from '../echt/figspul';
import { stofhoop } from '../echt/werkplaats';
import { handzaag, tak } from '../echt/werkspul';
import { flens, momentsleutel } from '../echt/zevende';
import { Film } from '../film';
import { Ground, Motion, Move, PAL, SKIN, r1, type Pt } from '../kit';
import { Arrow, CurveArrow } from '../kitMeer';
import { Onderarm, draai, inHand, omDing, type Greep } from './hand';
import { Gemeten, Lijf, tussen } from './meet';
import clips from './clips.json';
import tweede from './tweede';

/*
 * The first group of pictures made after real people (Xavier, 27 December 2026): the hands of ./hand.tsx, the movement
 * of ./meet.tsx. draw(1) of each film is the still picture. The second group is in ./tweede.tsx.
 */

/** What a hand holds, in the hand's units: `h` turns it over. */
const vast = (v: Greep, c: JSX.Element, h = 0) => {
  const [x, y, a] = inHand(v);
  return <g transform={`translate(${x} ${y}) rotate(${r1(a + h)})`}>{c}</g>;
};
const fles = (
  <>
    <defs><linearGradient id="mens-fles" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9f0fb" /><stop offset=".3" stopColor="#a6d8f2" /><stop offset=".75" stopColor="#5fb0dc" /><stop offset="1" stopColor="#3f8fc0" /></linearGradient></defs>
    <path d="M-26 -4.4C-20 -4.6 -17 -9.3 -9 -9.3H24Q28 -9.3 28 -5.6V5.6Q28 9.3 24 9.3H-9C-17 9.3 -20 4.6 -26 4.4Z" fill="url(#mens-fles)" />
    <path d="M-2 -9.3H14V9.3H-2Z" fill="#f3f8fb" opacity=".85" />
    <path d="M-2 -2.6H14V3H-2Z" fill="#2f86c2" />
    <path d="M-33 -4.6H-26V4.6H-33Z" fill="#e9eef1" />
    <path d="M-26.4 -5H-25V5H-26.4Z" fill="#b9c6ce" />
    <path d="M-12 -6.6H24" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
  </>
);
/** The comb goes out past the thumb, its teeth to the hair. */
const kam = (
  <>
    <path d="M-24 -2.4Q-26 0 -24 2.4H20L62 3.4Q65 0 62 -3.6H20Z" fill={PAL.orange} />
    <path d="M-24 .8H20L62 1.4Q64 2.4 62 3.4L20 2.4H-24Z" fill={PAL.orangeShade} />
    <path d={Array.from({ length: 13 }, (_, i) => `M${24 + i * 3} -3V-13`).join('')} stroke={PAL.orange} strokeWidth="1.5" strokeLinecap="round" />
  </>
);
/** The back of a phone, lying along its axis. */
const mobiel = (
  <>
    <rect x="-21" y="-9.4" width="43" height="19.4" rx="4" fill="#12181c" />
    <rect x="-21" y="-9.4" width="42" height="18" rx="4" fill="#3b464e" />
    <rect x="9" y="-7" width="9" height="9" rx="2.4" fill="#1b2226" />
    <circle cx="13.4" cy="-4.4" r="1.7" fill="#8fa0aa" /><circle cx="13.4" cy="-.4" r="1.7" fill="#8fa0aa" />
  </>
);

/** A measured to and fro of a hand with a tool: how far it is from where it is drawn (0 at the end). */
const heenweer = (clip: number[]) => {
  const c = clip.map((v) => [v]);
  const eind = clip[clip.length - 1];
  return (t: number): number => (t >= 1 ? 0 : eind - tussen(c, t)[0]);
};
const zaag = heenweer(clips.zagen);
const trek = heenweer(clips.sleutel);

/** The knife rocks on its point as the measured hand goes up and down; the forearm turns about an elbow off the card. */
const hak = (t: number) => {
  const eindig = Math.max(0, (t - 0.86) / 0.14);
  const op = eindig * 0.12 + (1 - eindig) * tussen(clips.hakken.map((v) => [v]), Math.min(t, 0.9))[0];
  const h = -4 - op * 19;
  const m = omDing('vuist', [97, 55.4], 0, 1.1);
  const w = draai([m.x - 8, m.y - 74], h);
  const pols: Pt = [15 + w[0], 84 + w[1]];
  return (
    <>
      <g transform={`translate(15 84) rotate(${r1(h)}) translate(-8 -74)`}>{mes()}</g>
      <Onderarm v="vuist" x={pols[0]} y={pols[1]} rotate={m.rotate + h} scale={1.1} el={[pols[0] + 70, pols[1] - 8 + op * 4]} skin={SKIN.henk} />
    </>
  );
};

/** The angle of the line from `a` to `b`. */
const hoek = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

export default {
  ...tweede,
  // "drinken": to drink — Amina brings a bottle of water to her lips, her hand round it. As a man who drank from a bottle.
  'w.drinken': () => <Gemeten clip={clips.drinken} traag={1.35} k={7} eind={[92.6, 67.4]} grip="fles" rot={-42} draaiMee={0.55} begin={26} hoofd={0.35} lijf={0.3} ding={vast('fles', fles)} who="amina" x={49.9} y={120} scale={0.84} />,

  // "kammen": to comb — Henk combs his own grey hair, the comb in his fist. As somebody who combed.
  'w.kammen': () => <Gemeten clip={clips.kammen} van={1} tot={20} traag={1.7} k={8} eind={[91.4, 72]} grip="kam" rot={-106} draaiMee={0.3} hoofd={0.45} rustig ding={vast('kam', kam, 180)} who="henk" x={46} y={148} scale={0.95} expr="pleased" />,

  // "hakken": to chop (very small) — a cook's knife, its point on the board, rocks over green herbs.
  'w.hakken': () => <g strokeLinejoin="round" transform="translate(-4 20) scale(.86)">{snijplank()}{kruiden()}<Film ms={3000} draw={hak} /></g>,

  // "tillen": to lift — the safe way (5 November 2026): Bram squats with his back straight and lifts the box with his legs.
  'w.tillen': () => (
    <g>
      <Ground cx={52} cy={106} rx={36} ry={3.6} />
      <Lijf clip={clips.tillen} who="bram" x={38} y={71} s={1} traag={2.3} stand="til" hiel={0.35} hand="draag" handRot={(h) => 90 + (h - 40) * 0.25} thighFront expr="neutral"
        ding={(n, f, grond) => (
          <g transform={`translate(${r1((n[0] + f[0]) / 2 + 13)} ${r1(Math.min(n[1] - 1.2, grond))})`}>
            <rect x="-14" y="-26" width="28" height="26" rx="1" fill={PAL.card} />
            <rect x="7" y="-26" width="7" height="26" fill={PAL.cardShade} />
            <rect x="-5" y="-26" width="6" height="9" fill={PAL.tape} />
          </g>
        )} />
      <Move kind="from" dy={22} once><Arrow from={[108, 74]} to={[108, 36]} color={PAL.sky} width={6.4} head={10} /></Move>
    </g>
  ),

  // "wandelen": Henk walks on a path in the green.
  'w.wandelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {wandelpad()}
      <g transform="translate(-27 -19) scale(1.24)"><path d="M94 86V64" stroke={PAL.brown} strokeWidth="6" /><Kruin bollen={[[86, 52, 12], [102, 52, 12], [94, 41, 13], [94, 57, 11]]} /></g>
      <Lijf clip={clips.wandelen} who="henk" x={40} y={66.6} s={0.8} traag={1.25} stand="loop" hand="rust" handRot={(h) => h + 90} />
    </g>
  ),

  // "zwaaien": to wave — Amina raises her open hand and waves it to and fro (short marks beside it).
  'w.zwaaien': () => (
    <g>
      <Gemeten clip={clips.zwaaien} tot={20} traag={1.7} k={6} eind={[95, 64]} grip="open" rot={4} draaiMee={0.6} hoofd={0.5} lijf={0.25} who="amina" x={44} y={122} scale={0.7} expr="pleased" />
      <Motion x={86} y={18} dir={-150} spread={40} n={2} len={7} gap={8} color={PAL.sky} width={3.6} />
      <Motion x={106} y={24} dir={-30} spread={40} n={2} len={7} gap={8} color={PAL.sky} width={3.6} />
    </g>
  ),

  // "je hand opsteken": to raise your hand — Jada's arm goes straight up from her shoulder.
  'w.handopsteken': () => <Gemeten clip={clips.opsteken} traag={2} k={5.6} eind={[91, 52]} grip="open" rot={2} draaiMee={0.4} hoofd={0.4} lijf={0.25} who="jada" x={52} y={122} scale={0.7} expr="pleased" />,

  // "zagen": to saw — a hand saws a wooden plank; sawdust falls from the cut. The rhythm of somebody with a hand saw.
  'w.zagen': () => (
    <g>
      {plankAchter()}
      <Film ms={3400} draw={(t) => {
        const d = zaag(t) * 18;
        const m = omDing('zaag', [98.3, 56.2], 63, 0.92);
        return (
          <g transform={`translate(${r1(d * 0.891)} ${r1(-d * 0.454)})`}>
            <g transform="translate(120 0) scale(-1 1) translate(4 -6) rotate(27 54 88) translate(-2 22)">{zaagBlad()}</g>
            <Onderarm v="zaag" {...m} scale={0.92} el={[m.x + 60, m.y - 22 - d * 0.3]} skin={SKIN.bram} kleur={[PAL.blueLight, PAL.blue]} />
          </g>
        );
      }} />
      {plankVoor()}
      <Move kind="show">{zaagsel()}</Move>
    </g>
  ),

  // "bellen": to phone — Henk brings his phone to his ear and talks. As somebody who answered a phone.
  'w.bellen': () => (
    <g>
      <Gemeten clip={clips.bellen} traag={1.4} k={6.6} eind={[82, 88]} grip="bel" rot={-38} draaiMee={0.35} hoofd={0.5} lijf={0.25} ding={vast('bel', mobiel, 180)} who="henk" look="l" x={50} y={124} scale={0.8} expr="pleased" talk />
      <Move kind="show"><Motion x={94} y={44} dir={-40} spread={70} n={3} len={8} gap={8} color={PAL.sky} width={3.8} /></Move>
    </g>
  ),

  // "de momentsleutel": the torque wrench — a hand pulls the long wrench round on a wheel nut; the lines are its click.
  'w.momentsleutel': () => (
    <g strokeLinejoin="round">
      {flens()}
      <CurveArrow from={[101, 72]} to={[84, 104]} bend={-10} color={PAL.sky} width={6} head={10} />
      <Film ms={3600} draw={(t) => {
        const h = -trek(t) * 23;
        const m = omDing('steel', [97, 38], 146, 0.94, true);
        const p = draai([m.x - 31, m.y - 82.5], h);
        const w: Pt = [31 + p[0], 82.5 + p[1]];
        return (
          <>
            <g transform={`rotate(${r1(h)} 31 82.5)`}>{momentsleutel()}</g>
            <Onderarm v="steel" spiegel x={w[0]} y={w[1]} rotate={m.rotate + h} scale={0.94} el={[m.x + 30, m.y + 62]} skin={SKIN.bram} kleur={[PAL.blueLight, PAL.blue]} />
          </>
        );
      }} />
      <Move kind="show"><Motion x={62} y={44} dir={-110} spread={70} n={3} len={7} gap={9} color={PAL.line} width={3} /></Move>
    </g>
  ),

  // "de snoeizaag": the pruning saw — its curved blade saws through a branch, a hand round the orange grip.
  'w.snoeizaag': () => (
    <g>
      {tak()}
      <Film ms={3400} draw={(t) => {
        const d = zaag(t);
        const m = omDing('zaag', [100, 74.5], 62, 0.92);
        return (
          <g transform={`translate(${r1(d * 18 - 5)} ${r1(-d * 3)})`}>
            {handzaag()}
            <Onderarm v="zaag" {...m} scale={0.92} el={[m.x + 60, m.y + 8 - d * 5]} skin={SKIN.jada} kleur={[PAL.yellow, PAL.yellowShade]} />
          </g>
        );
      }} />
    </g>
  ),

  // "vegen": to sweep — Bram sweeps dust off the floor, both hands on the broom.
  'w.vegen': () => (
    <g>
      <Ground cx={56} cy={106} rx={40} ry={3.6} />
      <g transform="translate(84 24.500) scale(.76)">{stofhoop()}</g>
      <Lijf clip={clips.vegen} who="bram" x={26} y={62} s={1} traag={1.5} recht={-8} hand="sleutel" handRot={(_, n, f) => hoek(n, f) - inHand('sleutel')[2]} ver={(n, f) => hoek(n, f) - inHand('sleutel')[2]} expr="neutral"
        samen={(n, f) => { const h = 50 + (hoek(n, f) - 50) * 0.4; const [x, y] = draai([Math.max(13, Math.hypot(f[0] - n[0], f[1] - n[1])), 0], h); return [n[0] + x, n[1] + y]; }}
        ding={bezem} />
    </g>
  ),

  // "stofzuigen": to vacuum — Amina pushes the head of the vacuum cleaner to and fro over the floor, her other hand along.
  'w.stofzuigen': () => (
    <g>
      <Ground cx={60} cy={107} rx={46} ry={3.6} />
      <Lijf clip={clips.stofzuigen} who="amina" x={34} y={63} s={1} recht={-8} hand="sleutel" handRot={(_, n) => stang(n).h - inHand('sleutel')[2]} expr="neutral" ding={zuiger} />
    </g>
  ),

  // "opstaan": to get up — Henk leans forward and comes off the chair, his hands by his knees; a green arrow up.
  'w.opstaan': () => (
    <g>
      <Ground cx={52} cy={106} rx={42} ry={3.6} />
      <g transform="translate(-9 0)"><Stoel /></g>
      <Lijf clip={clips.opstaan} who="henk" x={51} y={68} s={1.1} traag={2} hand="rust" handRot={(h) => h + 90} thighFront expr="neutral" />
      <Arrow from={[108, 96]} to={[108, 34]} color={PAL.leafShade} width={8} head={14} />
    </g>
  ),

  // "bukken": to bend down — the safe way: Amina squats with her back straight and her hand reaches the low plant.
  'w.bukken': () => (
    <g>
      <Ground cx={64} cy={105} rx={40} ry={3.5} />
      {jongplantje()}
      <Move kind="show" once><Arrow from={[18, 30]} to={[18, 62]} color={PAL.sky} width={5} head={9} /></Move>
      <Lijf clip={clips.bukken} who="amina" x={45} y={83} s={1.05} traag={1.7} hand="rust" handRot={(h) => h + 90} thighFront expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;

/** A broom through both hands, its head on the floor. */
const bezem = (n: Pt, f: Pt, grond: number) => {
  const h = hoek(n, f);
  const l = (grond - 7 - n[1]) / Math.sin((h * Math.PI) / 180);
  const kop: Pt = [n[0] + Math.cos((h * Math.PI) / 180) * l, grond - 7];
  const van = draai([-14, 0], h);
  return (
    <>
      <path d={`M${r1(n[0] + van[0])} ${r1(n[1] + van[1])}L${r1(kop[0])} ${r1(kop[1])}`} stroke={PAL.wood} strokeWidth="2.6" strokeLinecap="round" />
      <g transform={`translate(${r1(kop[0])} ${r1(kop[1])}) rotate(${r1((h - 60) * 0.3)})`}>
        <path d="M-7 1H9L12 7.4H-9Z" fill="#c98f25" />
        <path d="M-5 2L-6 7M-1 2L-1.4 7M3 2L4 7M7 2L9 7" stroke="#8a5b12" strokeWidth=".8" />
        <rect x="-8" y="-2.4" width="18" height="4.4" rx="1.4" fill={PAL.redShade} />
      </g>
    </>
  );
};

/** The tube of the vacuum cleaner from the hand `n` to the floor: its turn and its foot. */
const stang = (n: Pt, grond = 41) => {
  const [lang, hoog] = [62, grond - 5 - n[1]];
  const voet: Pt = [n[0] + Math.sqrt(Math.max(0, lang * lang - hoog * hoog)), grond - 5];
  return { voet, h: hoek(n, voet) };
};
const zuiger = (n: Pt, _f: Pt, grond: number) => {
  const { voet, h } = stang(n, grond);
  return (
    <>
      <g transform={`translate(${r1(n[0])} ${r1(n[1])}) rotate(${r1(h)})`}>
        <path d="M-10 -1.6Q-10 -3.6 -6 -3.4L10 -1.8H62V1.8H8L-6 1.6Q-10 1.6 -10 -1.6Z" fill="#39434a" />
        <path d="M10 -1.8H62V0H10Z" fill="#aeb9c0" />
        <path d="M20 -7Q20 -9 23 -9H45Q50 -9 51 -4V4Q50 8 45 8H23Q20 8 20 6Z" fill="#6a479c" />
        <path d="M20 -7Q20 -9 23 -9H45Q50 -9 51 -4H20Z" fill="#a78bd0" />
        <path d="M25 -4H40V4H25Z" fill="#22143e" opacity=".7" />
      </g>
      <path d={`M${r1(voet[0] - 9)} ${r1(voet[1] + 4.6)}Q${r1(voet[0] - 8)} ${r1(voet[1] - 1)} ${r1(voet[0])} ${r1(voet[1] - 2)}H${r1(voet[0] + 9)}Q${r1(voet[0] + 14)} ${r1(voet[1] - 1)} ${r1(voet[0] + 15)} ${r1(voet[1] + 4.6)}Z`} fill="#2b343a" />
    </>
  );
};

/** A wooden chair seen from the side, its back on the left: the seat's top at y 83. */
const Stoel = () => (
  <g>
    <rect x="23" y="84" width="5.6" height="21" rx="1.2" fill={PAL.woodShade} />
    <rect x="53" y="84" width="5.6" height="21" rx="1.2" fill={PAL.woodShade} />
    <rect x="21.4" y="38" width="7.6" height="50" rx="1.6" fill={PAL.wood} />
    <rect x="21.4" y="38" width="7.6" height="5" rx="1.6" fill={PAL.woodShade} />
    <rect x="21.4" y="83" width="39" height="6.4" rx="1.6" fill={PAL.card} />
    <rect x="21.4" y="87" width="39" height="2.4" rx="1" fill={PAL.cardDark} />
  </g>
);
