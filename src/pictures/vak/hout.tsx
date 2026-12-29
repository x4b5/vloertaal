import type { JSX, ReactNode } from 'react';
import { hamerZelf } from '../echt/dagelijks';
import { boorArt, groeven } from '../echt/gereedschap';
import { houtenhamer } from '../echt/gerei';
import { ijzerzaagArt } from '../echt/huishoud';
import { beitel } from '../echt/klein';
import { schaaf } from '../echt/metaal';
import { kapzaagArt, zaagBlad } from '../echt/snijden';
import { blok, teken, type Teken } from '../echt/teken';
import { Film } from '../film';
import { klap } from '../gang';
import { r1 } from '../kit';
import { AMINA, BRAM, HENK, JADA, Tot, Vat, langs, los, zacht, zet } from './delen';

/* The carpenter: sawing, planing, chiselling, nailing, drilling. */

/** The end of a beam towards us: the rings of the tree, a crack or two. */
const kops = (p: Teken, x: number, y: number, w: number, h: number) => {
  p.v(blok(x, y, w, h, 4), p.lin(x, y, x + w, y + h, [0, '#e9c18c'], [0.6, '#cf9c60'], [1, '#a87340']), () => {
    for (let i = 1; i < 11; i++) p.e(x + w * 0.42, y + h * 1.12, i * w * 0.093, i * h * 0.118, 'none', { stroke: '#8f5f2e', sw: i % 3 ? 1.8 : 3.2, o: 0.5 });
    p.l(`M${x + w * 0.42} ${y + h}L${x + w * 0.3} ${y + h * 0.55}M${x + w * 0.5} ${y + h * 0.95}L${x + w * 0.66} ${y + h * 0.6}`, '#6d451f', 2, { o: 0.45 });
  });
  p.l(`M${x + 2} ${y + 1.5}H${x + w - 2}`, '#fbe6c4', 3);
};
/** What a saw needs: the work over a trestle, its end towards us, so that the blade goes down behind that end. */
const bok = teken('vak-bok', (p) => {
  p.gloed(210, 450, 200, 14, '#000000', 0.3);
  p.p('M96 400L60 452H84L122 400ZM330 400L366 452H342L304 400Z', '#7a4f26').p(blok(30, 384, 400, 34, 4), p.lin(0, 384, 0, 418, [0, '#c08a50'], [1, '#6d451f'])).l('M34 387H426', '#e8bd86', 3);
});
const balk = teken('vak-balk', (p) => {
  p.p('M96 256L118 236H270L248 256Z', p.lin(0, 236, 0, 256, [0, '#f0d2a4'], [1, '#e0b47c'])).p('M248 256L270 236V376L248 394Z', '#8a5c2e');
  kops(p, 96, 256, 152, 138);
});
const lat = teken('vak-lat', (p) => {
  // The bench hook: the batten lies against its far block, the end towards us
  p.gloed(230, 420, 210, 20, '#000000', 0.3);
  p.p(blok(30, 366, 400, 42, 4), p.lin(0, 366, 0, 408, [0, '#d3a066'], [1, '#7a4f26'])).l('M34 369H426', '#f2cf9e', 3);
  p.p(blok(60, 306, 44, 62, 3), p.lin(60, 0, 104, 0, [0, '#c08a50'], [1, '#8f5f2e'])).l('M62 308H102', '#e8bd86', 3);
  p.p('M106 312L122 298H262L246 312Z', '#f0d2a4').p('M246 312L262 298V354L246 366Z', '#8a5c2e');
  kops(p, 106, 312, 140, 54);
});
const buisklem = teken('vak-buisklem', (p) => {
  p.gloed(230, 436, 170, 18, '#000000', 0.3);
  // The vise: the two jaws, the screw under them
  p.p(blok(90, 398, 270, 36, 5), p.lin(0, 398, 0, 434, [0, '#4f7fa6'], [1, '#17344d']));
  for (const x of [112, 268]) p.p(blok(x, 288, 70, 116, 5), p.lin(x, 0, x + 70, 0, [0, '#7fb0d6'], [0.4, '#3f79a8'], [1, '#1b4366'])).p(blok(x === 112 ? 172 : 268, 282, 10, 74, 1), p.buis('#b7c2c9', x === 112 ? 172 : 268, 0, x === 112 ? 182 : 278, 0)).l(`M${x + 3} 291H${x + 66}`, '#cfe4f4', 3);
  p.p(blok(182, 372, 86, 14, 2), p.buis('#b7c2c9', 0, 372, 0, 386)); for (let i = 0; i < 9; i++) p.l(`M${186 + i * 9} 372L${190 + i * 9} 386`, '#59656d', 2);
  // The end of a steel tube between them
  p.e(228, 310, 46, 46, p.rad(210, 288, 70, 70, [0, '#ffffff'], [0.5, '#b4c0c7'], [1, '#59656d'])).e(228, 310, 35, 35, p.rad(236, 322, 50, 50, [0, '#6b767e'], [1, '#1c2226'])).e(228, 310, 46, 46, 'none', { stroke: '#4d5860', sw: 2 });
});
/** Mirrored: a tool drawn with its grip at the left gets it at the right. */
const Om = ({ children }: { children: ReactNode }) => <g transform="translate(120 0) scale(-1 1)">{children}</g>;
/** Grains that fall from `x`, `y`, more of them with every stroke. */
const gruis = (t: number, x: number, y: number, tot: number, kleur: string, br = 7) =>
  Array.from({ length: 16 }, (_, i) => {
    const u = ((t * 5 + los(i)) % 1) ** 1;
    return t > 0.06 && t < 0.95 && <circle key={i} cx={r1(x + (los(i + 9) - 0.5) * br * (0.6 + u))} cy={r1(y + (tot - y) * u * u)} r={r1(0.5 + los(i + 3) * 0.5)} fill={kleur} opacity={r1(1 - u ** 4)} />;
  });
/** `n` strokes: from 0 to 1 pushed with force, back a little quicker and light. The first is short, to start the cut. */
const halen = (t: number, n: number) => {
  const u = Math.min(1, t / 0.94) * n;
  const i = Math.min(n - 1, Math.floor(u));
  const f = u - i;
  const lang = i === 0 ? 0.45 : 1;
  return u >= n ? 0 : lang * (f < 0.58 ? zacht(f, 0, 0.58) : 1 - zacht(f, 0.58, 1));
};

/** A nail straight up at (0, 0), its head on top, `h` of it still out. */
const nagel = (h: number) => (
  <>
    <path d={`M-1.9 0V${r1(-h)}H1.9V0Z`} fill="#8d99a1" /><path d={`M-1.9 0V${r1(-h)}H-.3V0Z`} fill="#e9eef0" />
    <ellipse cy={r1(-h)} rx="7" ry="2.3" fill="#59656d" /><ellipse cy={r1(-h - 1.1)} rx="7" ry="2.3" fill="#d3dbe0" />
  </>
);
export const nagelblok = teken('vak-nagelblok', (p) => {
  p.grond(246, 446, 210, 18, 0.4);
  p.p('M36 368L96 326H452L392 368Z', p.lin(60, 368, 420, 326, [0, '#e6be88'], [1, '#c8945a'])).p('M36 368H392V440H36Z', p.lin(0, 368, 0, 440, [0, '#cf9c60'], [1, '#8f5a2a'])).p('M392 368L452 326V392L392 440Z', p.lin(392, 0, 452, 0, [0, '#8a5729'], [1, '#6b411d']));
  p.l('M76 356H400M100 346C200 340 300 350 416 344M120 336H430', '#a87238', 2, { o: 0.6 }).l('M40 386C140 378 260 394 388 384M40 408C160 400 220 416 388 406M40 426C160 420 260 430 388 424', '#7d4e24', 2.2, { o: 0.45 });
});
const spaan = (x: number, y: number, h: number, s = 1) => <path transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(h)}) scale(${r1(s)})`} d="M-5 1C-3 -4 4 -4 6 0L4 2.4C2 -1 -2 -1 -4 3Z" fill="#efcf9e" stroke="#9c6b38" strokeWidth=".7" />;

/** A plank from the side, cut open: the hole of the chisel gets deeper from the left to the right. */
const eik = teken('vak-eik', (p) => {
  p.gloed(240, 438, 220, 18, '#000000', 0.3);
  p.p(blok(20, 330, 440, 100, 4), p.lin(0, 330, 0, 430, [0, '#ddb27a'], [0.3, '#c8955a'], [1, '#8a5a2a'])).l('M22 332H458', '#fbe6c4', 4);
  for (let i = 0; i < 6; i++) p.l(`M22 ${346 + i * 14}C140 ${340 + i * 14 + los(i) * 10} 300 ${352 + i * 14} 458 ${343 + i * 14}`, '#7d4e24', 1.8, { o: 0.45 });
});
const lang = teken('vak-lang', (p) => {
  p.gloed(240, 424, 230, 20, '#000000', 0.32);
  p.p('M4 344H476V396H4Z', p.lin(0, 344, 0, 396, [0, '#dba96c'], [0.3, '#c08a4c'], [1, '#7d5024'])).l('M8 358C120 352 210 366 320 358S430 356 474 360M8 376C140 382 260 372 474 380', '#7d5024', 2.2, { o: 0.5 });
  p.p('M4 332H476V346H4Z', '#b98a54').l('M8 338H120M140 341H260M290 337H470', '#8f6233', 2.6, { o: 0.7 });
});
const glad = teken('vak-glad', (p) => p.p('M4 333H476V346H4Z', p.lin(0, 333, 0, 346, [0, '#fdebcb'], [1, '#e6bd86'])));

/** A drill that goes into what stands at the left; `x0` is its face. */
function Boor({ art, doel, x0, n, wie, zij: tweede, stof, y = 0 }: { art: () => JSX.Element; doel: () => JSX.Element; x0: number; n: number; wie: typeof HENK; zij?: boolean; stof: string; y?: number }) {
  return (
    <Film ms={4000} draw={(t) => {
      const [x, h] = langs(t, [0, 20, 1.5], [0.14, x0 - 5.6, 0], [0.2, x0 - 6, 0], [0.88, x0 - 25, 0], [1, x0 - 25, 0]);
      const uit = t > 0.12 && t < 0.94;
      const tril = uit ? 0.25 * Math.sin(t * 400) : 0;
      return (
        <g className="echt" transform="translate(120 6) scale(-.9 .9)">
          {doel()}
          {t > 0.2 && <path d={`M${x0} ${39.5 + y}q${r1(-0.4 - 2 * Math.min(1, t * 1.2))} 9 -.4 ${r1(6 + 46 * t)}h1.6Z`} fill={stof} opacity=".75" />}
          {uit && gruis(t, x0 + 2, 40 + y, 104, stof, 10)}
          <g transform={`${zet(x + tril, y, h, [90, 60])}`}>
            {/* The arm of the far hand goes behind the machine */}
            {tweede && <Vat v="zijgreep" op={[55, 66]} as={90} s={0.8} arm={[74, 62]} wie={wie} />}
            <Tot id="boor" x={x0 - x - tril} w={140}>
              {art()}
              <clipPath id="vak-bit"><path d="M9 38.4L11 37H31.5V42H11Z" /></clipPath>
              <g clipPath="url(#vak-bit)"><g transform={zet(uit ? ((t * n) % 1) * 4.25 : 0, 0)}>{groeven()}</g></g>
            </Tot>
            {/* Seen from the right of whoever drills. The left hand, on the far side, comes round the side grip: we see
                its fingers and its thumb, drawn once more over the grip alone. The right hand, on our side, is at the trigger:
                we see its back. */}
            {tweede && <><clipPath id="vak-zijgreep"><rect x="38" y="50" width="35" height="44" /></clipPath>
              <g clipPath="url(#vak-zijgreep)"><Vat v="zijgreep" op={[55, 66]} as={90} s={0.8} arm={[74, 62]} wie={wie} /></g></>}
            <Vat v="sleutel" spiegel op={[91, 66]} as={-97} s={0.98} arm={[60, -30]} wie={wie} />
          </g>
        </g>
      );
    }} />
  );
}
const boorBlauw = boorArt('boormachine', '#2476a8', true);
const boorOranje = boorArt('accuboor-om', '#e8702a', false, true);
const boorGeel = boorArt('boormachine-geel', '#e6ac1c', true);
const steenwand = teken('vak-steenwand', (p) => p.v(blok(4, 20, 84, 440, 3), p.lin(4, 0, 88, 0, [0, '#b9b2a4'], [1, '#d8d2c4']), () => {
  for (let i = 0; i < 9; i++) for (let k = -1; k < 2; k++) p.p(blok(6 + k * 66 + (i % 2) * 34, 24 + i * 49, 60, 42, 2), p.lin(0, 24 + i * 49, 0, 66 + i * 49, [0, ['#c4694c', '#b55a40', '#ca7557'][(i + k + 3) % 3]], [1, '#8a3d29']));
  p.p('M80 0H90V480H80Z', '#5f2516', { o: 0.35 });
}));
const paal = teken('vak-paal', (p) => p.v(blok(4, 20, 84, 440, 3), p.lin(4, 0, 88, 0, [0, '#e6be88'], [0.6, '#d3a066'], [1, '#a87340']), () => {
  for (let i = 0; i < 7; i++) p.l(`M${12 + i * 12} 20C${20 + i * 12 - los(i) * 14} 160 ${8 + i * 12 + los(i + 3) * 12} 320 ${14 + i * 12} 460`, '#8f5f2e', 2, { o: 0.5 });
}));

export default {
  // "de handzaag": the hand saw — it cuts as it is pushed away, at 45 degrees; it sinks into the beam stroke by stroke.
  // The stroke ends well before the handle comes to the beam (the owner, 28 December 2026: "handvat gaat nu ook door hout").
  'w.handzaag': () => (
    <Film ms={4600} draw={(t) => {
      const [d, z] = [halen(t, 5) * 13, langs(t, [0, 0], [0.14, 1.5], [0.94, 15], [1, 15])[0]];
      return (
        <g className="echt">
          {bok()}
          <g transform={zet(-d * 0.891 + 1, d * 0.454 - 24 + z)}>
            <Om><g transform="translate(4 -6) rotate(27 54 88) translate(-2 22)">{zaagBlad()}</g></Om>
            <Vat v="zaag" op={[98.3, 56.2]} as={63} s={0.92} arm={[60, -22]} wie={BRAM} />
          </g>
          {balk()}
          {gruis(t, 34, 97, 106, '#e8c48e', 20)}
        </g>
      );
    }} />
  ),

  // "de kapzaag": the back saw — level, with short strokes, through a thin batten on the bench hook.
  'w.kapzaag': () => (
    <Film ms={4200} draw={(t) => {
      const [d, z] = [halen(t, 6) * 12, langs(t, [0, 0], [0.12, 1], [0.94, 10.6], [1, 10.6])[0]];
      const h = -7 * (1 - zacht(t, 0.12, 0.3));
      return (
        <g className="echt">
          <g transform={zet(-d - 2, z - 6.5, h, [40, 78])}>
            <Om>{kapzaagArt()}</Om>
            <Vat v="zaag" op={[98, 60]} as={88} s={0.9} arm={[66, 8]} wie={HENK} />
          </g>
          {lat()}
          {gruis(t, 45, 92, 95, '#e8c48e', 30)}
        </g>
      );
    }} />
  ),

  // "de ijzerzaag": the hacksaw — long, calm strokes over the full length of the blade; the teeth cut on the way out.
  'w.ijzerzaag': () => (
    <Film ms={4600} draw={(t) => {
      const [d, z] = [halen(t, 5) * 15, langs(t, [0, 0], [0.12, 0.6], [0.94, 8], [1, 8])[0]];
      return (
        <g className="echt">
          <g transform={zet(-d + 6, z - 7)}>
            <Om>{ijzerzaagArt()}</Om>
            <Vat v="zaag" op={[91, 80]} as={76} s={0.86} arm={[60, 16]} wie={JADA} />
          </g>
          {buisklem()}
          {gruis(t, 57, 90, 100, '#8d99a1', 10)}
        </g>
      );
    }} />
  ),

  // "de handschaaf": the plane — pushed along the grain, a long shaving rolls out; lifted off the wood on the way back.
  'w.handschaaf': () => (
    <Film ms={4600} draw={(t) => {
      const [x, y, h] = langs(t, [0, 0, 0, 0], [0.06, 0, 0, 0], [0.36, 52, 0, 0], [0.42, 55, -3, -3], [0.56, 6, -7, -2], [0.62, 0, 0, 0], [0.66, 0, 0, 0], [0.96, 46, 0, 0], [1, 46, 0, 0]);
      const duw = t < 0.4 ? zacht(t, 0.06, 0.36) : t < 0.66 ? 0 : zacht(t, 0.66, 0.96);
      const bek = 38 + x;
      const krul = duw * 26;
      // The shaving: a spiral that gets longer out of the mouth
      const pad = Array.from({ length: 40 }, (_, i) => { const u = (i / 39) * krul; const a = -1.2 + u * 0.42; const r = 7.5 - u * 0.17; return `${i ? 'L' : 'M'}${r1(41 + r * Math.cos(a) - 7 * Math.cos(-1.2) + 0.1 * u)} ${r1(62 + r * Math.sin(a) + 7)}`; }).join('');
      return (
        <g className="echt">
          {lang()}
          <Tot id="glad" w={Math.max(t < 0.4 ? bek : 90, 20) + 20}>{glad()}</Tot>
          {t > 0.42 && [0, 1, 2].map((i) => <g key={i} opacity={r1(zacht(t, 0.42, 0.5))}>{spaan(96 + i * 7, 82 - (i % 2) * 2, i * 50, 1.3)}</g>)}
          <g transform={zet(x, y, h, [40, 80])}>
            <g transform="translate(-4 24.6) scale(.62)">{schaaf()}</g>
            {duw > 0.02 && y > -0.5 && <><path d={pad} fill="none" stroke="#a8763f" strokeWidth="4.6" /><path d={pad} fill="none" stroke="#f2d8ab" strokeWidth="3.5" /></>}
            <g transform="translate(102 0) scale(-1 1)"><Vat v="kam" op={[51, 58]} as={68} s={0.8} arm={[-50, -42]} wie={BRAM} /></g>
            <g transform="translate(27 0) scale(-1 1)"><Vat v="kam" op={[13.5, 60]} as={68} s={0.8} arm={[-60, -26]} wie={BRAM} /></g>
          </g>
        </g>
      );
    }} />
  ),

  // "de houtenhamer": the mallet — it strikes the end of a chisel; every blow drives it deeper and a chip jumps out.
  'w.houtenhamer': () => <Hakt />,

  // "de houtbeitel": the chisel — pushed by hand along the wood, its flat side down: it takes off a thin curl.
  'w.houtbeitel': () => (
    <Film ms={4200} draw={(t) => {
      const [x, y] = langs(t, [0, 0, 0], [0.05, 0, 0], [0.4, 30, 0], [0.48, 32, -4], [0.58, 2, -4], [0.63, 0, 0], [0.95, 26, 0], [1, 26, 0]);
      const duw = t < 0.44 ? zacht(t, 0.05, 0.4) : t < 0.6 ? 0 : zacht(t, 0.63, 0.95);
      const pad = Array.from({ length: 30 }, (_, i) => { const u = (i / 29) * duw * 20; const a = Math.PI / 2 - u * 0.34; const r = 7 - u * 0.12; return `${i ? 'L' : 'M'}${r1(78 + r * Math.cos(a))} ${r1(75 + r * Math.sin(a))}`; }).join('');
      return (
        <g className="echt" transform="translate(0 -14)">
          {eik()}
          <g transform={zet(x, y, 9, [78, 82])}>
            <g transform="translate(-3 38.5) scale(.7)">{beitel()}</g>
            <Vat v="zaag" op={[14, 79.5]} as={180} s={0.86} arm={[-56, -20]} wie={JADA} />
          </g>
          {duw > 0.02 && <g transform={zet(x, y)}><path d={pad} fill="none" stroke="#a8763f" strokeWidth="3.6" /><path d={pad} fill="none" stroke="#f6dfb6" strokeWidth="2.6" /></g>}
        </g>
      );
    }} />
  ),

  // "de timmermanshamer": the claw hammer — held at the end of its handle, face flat on the head: the nail sinks in a few blows.
  'w.timmermanshamer': () => <Spijkert hand />,
  // "de spijker": the nail — a hammer drives it into the wood.
  'w.spijker': () => <Spijkert />,

  // "de boormachine": the hammer drill — both hands, straight into the brick wall, red dust falls out of the hole.
  'w.boormachine': () => <Boor art={boorBlauw} doel={steenwand} x0={22} n={46} wie={HENK} zij stof="#c0694c" />,
  // "de accuboor": the cordless drill — one hand, straight into a wooden post.
  'w.accuboor': () => <Boor art={boorOranje} doel={paal} x0={22} n={30} wie={AMINA} stof="#e8c48e" />,
  // "de boor": the drill.
  'w.boor': () => <Boor art={boorGeel} doel={paal} x0={22} n={38} wie={BRAM} zij stof="#e8c48e" />,
} as Record<string, () => JSX.Element>;

/** How many of the `n` blows of `klap` have landed, and how long ago the last one did (1: as long as a blow takes). */
const raak = (t: number, n: number): [number, number] => {
  const r = 0.64 + t * (n - 0.5);
  return t >= 1 ? [n, 1] : [Math.floor(r), r % 1];
};
/** The mallet and the chisel. */
function Hakt() {
  const n = 4;
  return (
    <Film ms={3800} draw={(t) => {
      const k = klap(t, n);
      const [i, f] = raak(t, n);
      const diep = i * 2.4;
      return (
        <g className="echt" transform="translate(0 14)">
          {eik()}
          <path d={`M30 82.5H58V${r1(83 + diep)}L54 ${r1(84 + diep)}H30Z`} fill="#6d451f" />
          <path d={`M30 ${r1(82.5 + diep)}H56V${r1(84.5 + diep)}H30Z`} fill="#e6be88" />
          {i > 0 && f < 1 && t < 0.97 && spaan(50 - f * 24, 80 - 40 * f + 44 * f * f, f * 300, 1.3)}
          {Array.from({ length: i }, (_, j) => <g key={j}>{spaan(16 + j * 5, 81 - (j % 2), j * 70, 1.2)}</g>)}
          <g transform={zet(0, diep)}>
            <g transform="translate(86.3 25.5) rotate(90) scale(.5)">{beitel()}</g>
            <Vat v="sleutel" op={[57, 40]} as={-90} s={0.74} arm={[60, 26]} wie={AMINA} />
          </g>
          <g transform={zet(0, diep, k * 34, [112, 20])}>
            <g transform="translate(42.6 38.6) rotate(-90) scale(.48)">{houtenhamer()}</g>
            <Vat v="boven" spiegel op={[90, 8.6]} as={180} s={0.8} arm={[40, -60]} wie={AMINA} />
          </g>
        </g>
      );
    }} />
  );
}

/** The hammer on the nail; without `hand` it is the nail that counts: the hammer goes up again at the end. */
function Spijkert({ hand }: { hand?: boolean }) {
  const n = 4;
  return (
    <Film ms={3600} draw={(t) => {
      const k = klap(t, n);
      const [i] = raak(t, n);
      const uit = [44, 36, 26, 17, 9][i];
      const weg = hand ? 0 : 22 * zacht(t, 0.93, 1);
      return (
        <g className="echt" transform="translate(-6 24) scale(.84)">
          {nagelblok()}
          <g transform="translate(40 87)">{nagel(uit)}</g>
          <g transform={zet(40, 86 - uit, k * 46 + weg, [84, 0])}>
            <g transform="scale(.8) translate(-23.5 -86.5) rotate(-142 60 60)">{hamerZelf()}</g>
            <Vat v="vuist" op={[58, -21]} as={0} s={1} arm={[70, -4]} wie={hand ? HENK : BRAM} />
          </g>
        </g>
      );
    }} />
  );
}
