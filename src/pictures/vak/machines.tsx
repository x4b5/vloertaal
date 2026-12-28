import type { JSX } from 'react';
import { persAchter, persKarton, persPlaat, persVoor } from '../echt/apparaten';
import { persBlok, persKop, persOnder, persR } from '../echt/fabriek';
import { pomp, pompR, pompRollen, pompVork } from '../echt/heffen';
import { hendelArm, hendelkast } from '../echt/metaal';
import { doosR, pistool, tapeDoos } from '../echt/plekken';
import { sealKop, sealOnder, sealR, sealRand } from '../echt/restjes';
import { bovenop } from '../echt/ruimte';
import { teken } from '../echt/teken';
import { lasthaak } from '../echt/veertiende';
import { HX, HY, Lopend, kraanArt, kraanlast, machine, potten, tweeDozen } from '../echt/werkvloer';
import { Film } from '../film';
import { PAL, Shade, Shine, r1, type Pt } from '../kit';
import { draai } from '../mens/hand';
import { AMINA, BRAM, HENK, Vat, langs, zet } from './delen';

/* Machines and lifting gear. */

/** A point of a room (480 wide) on the card (120 wide). */
const K = (q: readonly number[]): Pt => [q[0] / 4, q[1] / 4];
const D = (...q: Pt[]) => q.map((a, i) => `${i ? 'L' : 'M'}${r1(a[0])} ${r1(a[1])}`).join('');
/** A round bar through some points: dark edge, colour, light. */
const Stang = ({ q, w, kleur, licht }: { q: Pt[]; w: number; kleur: string; licht: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={D(...q)} stroke={PAL.slateDark} strokeWidth={w} />
    <path d={D(...q)} stroke={kleur} strokeWidth={r1(w * 0.7)} transform="translate(-.3 -.3)" />
    <path d={D(...q)} stroke={licht} strokeWidth={r1(w * 0.24)} transform="translate(-.6 -.6)" />
  </g>
);

/** What the press leaves: a smooth tile with a relief. */
const tegel = teken('vak-tegel', (p) => p.op(bovenop(persR, 144), () => {
  p.p('M78 48H252V152H78Z', '#e9dcc4', { stroke: '#8a8272', sw: 3 }).p('M90 58H240V142H90Z', 'none', { stroke: '#a2957c', sw: 3 });
  for (const x of [140, 190]) p.l(`M${x} 58V142`, '#a2957c', 3).l(`M${x + 3} 58V142`, '#fff8ea', 2);
}));
const persZak = K([0, persR(165, 100, 145)[1] - persR(165, 100, 172)[1]])[1];
const sealZak = K([0, sealR(105, 75, 70)[1] - sealR(105, 75, 120)[1]])[1];

/** The chain of the hoist, link by link, from under the hoist to the hook at `y1`. */
const ketting = (y1: number) => Array.from({ length: 9 }, (_, i) => y1 - 6 * (i + 1)).filter((y) => y > 54).map((y, i) => (i % 2 ? <rect key={i} x="51.800" y={r1(y)} width="6.4" height="8" rx="3.2" fill="none" stroke={PAL.slate} strokeWidth="2.2" /> : <rect key={i} x="53.800" y={r1(y)} width="2.4" height="8" rx="1.2" fill={PAL.slateDark} />));

export default {
  // "de pers": the press — the block goes right down onto the mould, holds, goes up: the powder has become a tile.
  'w.pers': () => (
    <Film ms={4400} draw={(t) => {
      const z = langs(t, [0, -0.35], [0.1, -0.35], [0.36, 1], [0.56, 1], [0.86, 0], [1, 0])[0];
      return (
        <g className="echt">
          {persOnder()}
          {t > 0.45 && tegel()}
          <g transform={zet(0, z * persZak)}>{persBlok()}</g>
          {persKop()}
        </g>
      );
    }} />
  ),

  // "de sealmachine": the tray sealer — the hot head goes down until it lies on the rim of the tray, holds, goes up: sealed.
  'w.sealmachine': () => (
    <Film ms={4400} draw={(t) => {
      const z = langs(t, [0, 0], [0.08, 0], [0.34, 1], [0.6, 1], [0.86, 0], [1, 0])[0];
      return (
        <g className="echt">
          {sealOnder()}
          {t > 0.45 && sealRand()}
          <g transform={zet(0, z * sealZak)}>{sealKop()}</g>
        </g>
      );
    }} />
  ),

  // "de balenpers": the baler — the plate comes down on the loose cardboard and presses it flat.
  'w.balenpers': () => (
    <Film ms={4000} draw={(t) => {
      const y = langs(t, [0, -20], [0.08, -20], [0.34, -9], [0.4, -9], [0.8, 3], [1, 3])[0];
      const hoog = Math.min(1.55, (70 - (57.4 + y)) / 13.4);
      return (
        <g className="echt">
          <clipPath id="vak-baal"><path d="M28 39H77V70H28Z" /></clipPath>
          {persAchter()}
          <g clipPath="url(#vak-baal)">
            <g transform={`translate(0 ${r1(70 * (1 - hoog))}) scale(1 ${hoog.toFixed(2)})`}>{persKarton()}</g>
            <g transform={zet(0, y)}>{persPlaat()}</g>
          </g>
          {persVoor()}
        </g>
      );
    }} />
  ),

  // "het tapepistool": the tape gun — pulled back over the seam: the roll turns and gives tape; a tip of the hand and the knife cuts it.
  'w.tapepistool': () => (
    <Film ms={4200} draw={(t) => {
      const [x, h] = langs(t, [0, 45, 0], [0.12, 45, 0], [0.7, 200, 0], [0.76, 200, 0], [0.84, 202, -16], [0.92, 200, 0], [1, 200, 0]);
      const O = K(doosR(x, 115, 150));
      const [N, P0] = [K(doosR(45, 115, 150)), K(doosR(232, 115, 150))];
      const rol = (-(O[0] - N[0]) / 21.5) * 57.3;
      const s = (a: number, b: number) => K(doosR(a, b, 151));
      const [g, c]: Pt[] = [[36, -20], [1.5, -30]];
      return (
        <g className="echt">
          {tapeDoos()}
          <path d={`${D(s(0, 94), s(x, 94), s(x, 138), s(0, 138))}Z`} fill="#b8803f" />
          <path d={D(s(0, 98), s(x, 98))} stroke="#e9c48f" strokeWidth="1" />
          <g transform={zet(O[0], O[1], h, [-4, -2])}>
            <g transform={zet(-P0[0], -P0[1])}>{pistool()}</g>
            <g transform={`${zet(c[0], c[1])} rotate(${r1(rol)})`}>
              {[0, 120, 240].map((a) => <path key={a} d="M0 -4.500V-8" stroke="#dfe5e8" strokeWidth="1.6" strokeLinecap="round" transform={`rotate(${a})`} />)}
              <path d="M12 0H20.500" stroke="#6d431c" strokeWidth=".9" />
            </g>
            <g transform={`${zet(-4, -4)} rotate(${r1(-rol * 5)})`}><path d="M0 1V3.200" stroke="#dfe5e8" strokeWidth=".9" /></g>
            <Vat v="mes" op={g} as={62} s={0.95} arm={[60, -6]} wie={AMINA} />
          </g>
        </g>
      );
    }} />
  ),

  // "de hendel": the lever — a hand takes it under the ball and pulls it down.
  'w.hendel': () => {
    const P: Pt = [28, 76];
    return (
      <Film ms={3400} draw={(t) => {
        const h = langs(t, [0, -21], [0.16, -21], [0.72, 17], [0.8, 15], [1, 15])[0];
        const [gx, gy] = draai([49, 0], -40.5 + h);
        return (
          <g className="echt">
            {hendelkast()}
            <g transform={zet(0, 0, h, P)}>{hendelArm()}</g>
            <Vat v="sleutel" op={[P[0] + gx, P[1] + gy]} as={-40.5 + h} s={0.95} arm={[42, 60]} wie={HENK} />
          </g>
        );
      }} />
    );
  },

  // "de lopende band": the conveyor belt — belt, end rollers and boxes go at one and the same speed.
  'w.lopendeband': () => (
    <Film ms={4600} draw={(t) => {
      const d = langs(t, [0, -50], [0.1, -40], [0.9, 70], [1, 80])[0];
      return <g className="echt"><Lopend d={d}>{tweeDozen()}</Lopend></g>;
    }} />
  ),

  // "stilstaan": to stand still — the belt runs, slows down, stops, and the boxes on it with it.
  'w.stilstaan': () => (
    <Film ms={3400} draw={(t) => {
      const d = langs(t, [0, -52], [0.42, -13], [0.62, 0], [1, 0])[0];
      const uit = t < 0.66 ? 0 : Math.min(1, (t - 0.66) * 6);
      return (
        <g className="echt">
          <Lopend d={d}>{tweeDozen()}</Lopend>
          {uit > 0 && (
            <g opacity={r1(uit)}>
              <circle cx="86" cy="23" r="19" fill="#1c6fae" /><circle cx="86" cy="21.600" r="19" fill={PAL.sky} />
              <rect x="77" y="12" width="6.4" height="19.600" rx="1.6" fill={PAL.white} /><rect x="88.600" y="12" width="6.4" height="19.600" rx="1.6" fill={PAL.white} />
            </g>
          )}
        </g>
      );
    }} />
  ),

  // "de productie": the production — jar after jar comes out of the machine, as fast as the belt runs.
  'w.productie': () => (
    <Film ms={4200} draw={(t) => <g className="echt"><Lopend d={langs(t, [0, -156], [0.08, -148], [0.9, -6], [1, 0])[0]}>{potten()}</Lopend>{machine()}</g>} />
  ),

  // "de pompwagen": the pallet truck — the handle goes up and down like a pump; with every stroke the pallet comes up a bit.
  'w.pompwagen': () => (
    <Film ms={4600} draw={(t) => {
      const [h, z] = langs(t, [0, 0, 7], [0.06, 0, 7], [0.18, 26, 4.6], [0.3, 0, 4.6], [0.42, 26, 2.3], [0.54, 0, 2.3], [0.66, 26, 0], [0.8, 0, 0], [1, 0, 0]);
      const om = (x: number, y: number, q: number): Pt => { const [a, b] = draai([x - 56, -(q - 96)], -h); return K(pompR(56 + a, y, 96 - b)); };
      const greep = om(-14, 75, 330);
      const [l, m] = [om(-14, 106, 330), om(-14, 44, 330)];
      return (
        <g className="echt" transform="translate(17 15) scale(.86)">
          {pomp()}
          {pompRollen()}
          <g transform={zet(0, z)}>{pompVork()}</g>
          <Stang q={[K(pompR(60, 75, 40)), K(pompR(60, 75, 108))]} w={8.5} kleur="#59656d" licht="#aab5bc" />
          <Stang q={[K(pompR(60, 75, 104)), K(pompR(66, 75, 122))]} w={4.5} kleur="#dfe5e8" licht="#ffffff" />
          <Stang q={[om(56, 75, 96), om(4, 75, 270)]} w={3.4} kleur="#4c575e" licht="#9aa6ad" />
          <Stang q={[om(4, 75, 270), om(-2, 108, 294), l, m, om(-2, 42, 294), om(4, 75, 270)]} w={3.4} kleur="#2c353a" licht="#6b777f" />
          <Vat v="mes" op={greep} as={(Math.atan2(l[1] - m[1], l[0] - m[0]) * 180) / Math.PI} s={0.42} arm={[-60, -20]} wie={BRAM} />
        </g>
      );
    }} />
  ),

  // "de kraan": the crane — the load comes off the ground, the cable stays tight from trolley to hook, the load sways a little.
  'w.kraan': () => (
    <Film ms={4600} draw={(t) => {
      const [z, h] = langs(t, [0, 22, 0], [0.1, 22, 0], [0.3, 15, 1.2], [0.5, 9, -1.2], [0.7, 3, 0.9], [0.86, 0, -0.5], [1, 0, 0]);
      const [x, y] = [HX / 4, HY / 4];
      return (
        <g className="echt">
          {kraanArt()}
          <g transform={zet(0, 0, h, [x, y])}>
            <path d={`M${r1(x - 1.2)} ${r1(y)}V${r1(57.5 + z)}M${r1(x + 1.2)} ${r1(y)}V${r1(57.5 + z)}`} stroke="#39434a" strokeWidth=".7" />
            <g transform={zet(0, z)}>{kraanlast()}</g>
          </g>
        </g>
      );
    }} />
  ),

  // "de takel": the chain hoist — the green button is in, link by link the chain goes up into the hoist and the hook with it.
  'w.takel': () => (
    <Film ms={4000} draw={(t) => {
      const z = langs(t, [0, 15], [0.1, 15], [0.88, 0], [1, 0])[0];
      const aan = t > 0.06 && t < 0.9;
      return (
        <g strokeLinejoin="round" transform="translate(10 3) scale(.84)">
          <path d="M10 16H102L108 8H16Z" fill={PAL.steel} /><path d="M102 16L108 8V17L102 25Z" fill={PAL.slateDark} /><path d="M10 16H102V25H10Z" fill={PAL.slate} />
          <rect x="40" y="25" width="28" height="6" rx="2" fill={PAL.steel} />
          <circle cx="45" cy="24" r="4" fill={PAL.slateDark} /><circle cx="63" cy="24" r="4" fill={PAL.slateDark} />
          <path d="M72 50C84 52 87 58 87 66" fill="none" stroke={PAL.slateDark} strokeWidth="2.2" strokeLinecap="round" />
          {ketting(82 + z)}
          <Shade color={PAL.yellowShade} opacity={1} at={[80, 50, 12, 30]}><rect x="30" y="30" width="46" height="28" rx="7" fill={PAL.yellow} /></Shade>
          <rect x="24" y="33" width="10" height="22" rx="4" fill={PAL.orange} /><rect x="28" y="33" width="6" height="22" rx="2" fill={PAL.orangeShade} />
          <path d="M41 38V50M47 38V50" stroke={PAL.yellowShade} strokeWidth="1.6" strokeLinecap="round" />
          <Shine d="M38 34H54" color={PAL.yellowShine} width={3} opacity={0.8} />
          <rect x="49" y="57" width="12" height="5" rx="2" fill={PAL.slate} />
          <g className="echt" transform={zet(0, z)}>{lasthaak()}</g>
          <rect x="79" y="64" width="16" height="32" rx="4" fill={PAL.slate} /><rect x="90" y="64" width="5" height="32" rx="2.500" fill={PAL.slateDark} />
          {aan && <circle cx="87" cy="73" r="6.600" fill="#8ff0a4" opacity=".55" />}
          <path d="M87 69.500L91.600 76H82.400Z" fill={PAL.ok} stroke={PAL.ok} strokeWidth="1.5" /><path d="M87 90.500L91.600 84H82.400Z" fill={PAL.red} stroke={PAL.red} strokeWidth="1.5" />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
