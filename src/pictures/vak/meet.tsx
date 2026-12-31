import type { JSX } from 'react';
import { muurDoorsnee } from '../echt/derde';
import { passerding, tekenvel } from '../echt/drieendertigste';
import { boorArt } from '../echt/gereedschap';
import { meetplank, verstekhaakje, winkelhaakje, zwaaiBlad, zwaaiHeft } from '../echt/klusspul';
import { merkR, merkhout, merklijn, merkplank } from '../echt/laatste';
import { nijpAs, nijpL, nijpR } from '../echt/tangen';
import { blok, teken } from '../echt/teken';
import { bovenop } from '../echt/ruimte';
import { waterpasArt, waterpasBel, waterpasLijn, waterpasR } from '../echt/werkvloer';
import { kist } from '../echt/werkplaats';
import { Film } from '../film';
import { WritingHand } from '../handwerk';
import { PAL, SKIN, r1, type Pt } from '../kit';
import { Tick } from '../kitMeer';
import { draai } from '../mens/hand';
import { AMINA, BRAM, HENK, JADA, Tot, Vat, langs, zacht, zet } from './delen';
import { nagelblok } from './hout';

/* Marking out, measuring, fixing and pulling out: what comes before and after the saw. */

const potlood = { pen: [PAL.red, PAL.redShade] as [string, string], tip: PAL.card, end: PAL.card };
/** A pencil line with the slight grain of wood under it. */
const lijn = (d: string, w = 1.6) => <path d={d} fill="none" stroke="#39434a" strokeWidth={w} strokeLinecap="round" />;

/** The beam under the level, seen from the same corner. */
const ligger = teken('vak-ligger', (p) => {
  kist(p, waterpasR, [-20, -16, -66], 500, 88, 64, '#c98f55');
  p.op(bovenop(waterpasR, -1.5), () => p.p('M-6 -12H466V2H-6Z', '#5a3416', { o: 0.4 }));
});
/** One length of the folding rule, from its rivet at (0, 0) to the next one at 80. */
const deel = teken('vak-duimstok', (p) => {
  p.p(blok(-26, -20, 372, 44, 8), '#5a3d03', { o: 0.55, t: 'translate(3 5)' }).p(blok(-26, -22, 372, 44, 8), p.lin(0, -22, 0, 22, [0, '#ffe58a'], [0.4, '#f6c92a'], [1, '#c98f10'])).l('M-20 -20H340', '#fff6cf', 2.4);
  for (let i = 0; i < 29; i++) p.l(`M${20 + i * 10} -22V${i % 5 ? -10 : 0}`, '#3a2a08', i % 5 ? 1.8 : 3);
  for (let i = 1; i < 6; i++) p.text(20 + i * 50, 16, 17, String(i), '#3a2a08');
});
const klinknagel = teken('vak-klinknagel', (p) => p.e(1, 2, 15, 15, '#4d5860').e(0, 0, 14, 14, p.rad(-5, -5, 20, 20, [0, '#ffffff'], [0.5, '#b4c0c7'], [1, '#59656d'])).e(0, 0, 5, 5, '#39434a'));
/** The blocks the beam lies on, and the wedge under its low end. */
const steunen = teken('vak-steunen', (p) => {
  p.gloed(240, 466, 230, 14, '#000000', 0.3);
  p.p(blok(34, 328, 70, 138, 3), p.lin(34, 0, 104, 0, [0, '#b9c2c7'], [1, '#808c94'])).l('M36 331H102', '#ffffff', 3, { o: 0.6 });
  p.p(blok(366, 440, 96, 26, 3), p.lin(366, 0, 462, 0, [0, '#b9c2c7'], [1, '#808c94'])).l('M368 443H460', '#ffffff', 3, { o: 0.6 });
});
const keg = teken('vak-keg', (p) => p.p('M330 440L470 392V440Z', p.lin(0, 392, 0, 440, [0, '#f0cf9c'], [1, '#c08a50'])).l('M334 438L468 393', '#fff0d2', 3));
const [bx, by] = [waterpasBel[0] / 4, waterpasBel[1] / 4];

export default {
  // "de winkelhaak": the try square — its stock against the edge, the pencil along the blade: the line is square.
  'w.winkelhaak': () => (
    <Film ms={3600} draw={(t) => {
      const [x, y] = langs(t, [0, 70, 86], [0.18, 45.4, 75], [0.24, 45.4, 75], [0.8, 45.4, 30], [0.86, 48, 28], [1, 58, 40]);
      const s = langs(t, [0, -12], [0.14, 0], [1, 0])[0];
      return (
        <g className="echt">
          {meetplank()}
          {t > 0.24 && lijn(`M44.6 77V${r1(Math.max(28, Math.min(77, t < 0.8 ? y : 28)))}`)}
          <g transform={zet(s, 0)}>{winkelhaakje()}</g>
          <WritingHand x={x} y={y} scale={0.72} skin={SKIN.henk} sleeve={[PAL.paper, PAL.paperShade]} arm={80} {...potlood} />
        </g>
      );
    }} />
  ),

  // "de verstekhaak": the mitre square — the same, at 45 degrees.
  'w.verstekhaak': () => (
    <Film ms={3600} draw={(t) => {
      const u = langs(t, [0, 0], [0.24, 0], [0.8, 1], [1, 1])[0];
      const s = langs(t, [0, 12], [0.14, 0], [1, 0])[0];
      const p: Pt = [77 - 45 * u, 76.5 - 45 * u];
      const [ox, oy] = langs(t, [0, 26, 14], [0.18, 0, 0], [0.8, 0, 0], [0.86, 4, -3], [1, 20, 6]);
      return (
        <g className="echt">
          {meetplank()}
          {u > 0 && lijn(`M78 77.5L${r1(p[0])} ${r1(p[1])}`)}
          <g transform={zet(s, 0)}>{verstekhaakje()}</g>
          <WritingHand x={r1(p[0] + ox)} y={r1(p[1] + oy)} scale={0.72} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={80} {...potlood} />
        </g>
      );
    }} />
  ),

  // "aftekenen": to mark out — a tick where it has to come, the square up to the tick, the line, a cross on the waste.
  'w.aftekenen': () => (
    <Film ms={4600} draw={(t) => {
      const [x, y] = langs(t, [0, 72, 60], [0.06, 41, 67], [0.1, 45, 74], [0.12, 45, 74], [0.17, 49, 67], [0.22, 60, 60], [0.42, 60, 82], [0.47, 45.4, 75], [0.5, 45.4, 75], [0.7, 45.4, 30], [0.75, 62, 38], [0.78, 66, 40], [0.83, 78, 52], [0.86, 78, 40], [0.88, 78, 40], [0.93, 66, 52], [1, 82, 60]);
      const s = langs(t, [0, -60], [0.24, -60], [0.42, 0], [1, 0])[0];
      return (
        <g className="echt">
          {meetplank()}
          {t > 0.06 && lijn(t < 0.12 ? `M41 67L${r1(x)} ${r1(y)}` : `M41 67L45 74L${t < 0.17 ? `${r1(x)} ${r1(y)}` : '49 67'}`)}
          {t > 0.5 && lijn(`M44.9 77V${r1(t < 0.7 ? Math.min(77, y) : 30)}`)}
          {t > 0.78 && lijn(`M66 40L${t < 0.83 ? `${r1(x)} ${r1(y)}` : '78 52'}`, 2)}
          {t > 0.88 && lijn(`M78 40L${t < 0.93 ? `${r1(x)} ${r1(y)}` : '66 52'}`, 2)}
          <g transform={zet(s, 0)}>{winkelhaakje()}</g>
          <WritingHand x={r1(x)} y={r1(y)} scale={0.72} skin={SKIN.bram} sleeve={[PAL.blueLight, PAL.blue]} arm={90} {...potlood} />
        </g>
      );
    }} />
  ),

  // "de zwaaihaak": the sliding bevel — the blade swings until it lies along the slanting line; so the angle is copied.
  'w.zwaaihaak': () => (
    <Film ms={3400} draw={(t) => {
      const h = langs(t, [0, 52], [0.1, 52], [0.62, -3], [0.74, 1], [0.84, 0], [1, 0])[0];
      const [px, py] = draai([0, -52], 28 + h);
      return (
        <g className="echt">
          {meetplank()}
          {lijn('M38.6 77.5L65.4 27', 1.8)}
          <g transform={zet(0, 0, h, [26, 86])}>{zwaaiBlad()}</g>
          {zwaaiHeft()}
          <Vat v="kam" op={[26 + px, 86 + py]} as={118 + h} s={0.72} arm={[70, 20]} wie={AMINA} />
        </g>
      );
    }} />
  ),

  // "het kruishout": the marking gauge — its block pressed along the edge, the pin scratches a line parallel to it.
  'w.kruishout': () => (
    <Film ms={3400} draw={(t) => {
      const [a, b] = [merkR(0, 0, 26), merkR(268, 0, 26)];
      const u = -0.8 * (1 - langs(t, [0, 0], [0.12, 0], [0.92, 1], [1, 1])[0]);
      const [dx, dy] = [((b[0] - a[0]) / 4) * u, ((b[1] - a[1]) / 4) * u];
      return (
        <g className="echt">
          {merkplank()}
          <Tot id="kras" w={merkR(268, 76, 26)[0] / 4 + dx + 20}>{merklijn()}</Tot>
          <g transform={zet(dx, dy)}>
            {merkhout()}
            <Vat v="reling" spiegel op={[70, 74]} as={120} s={0.8} arm={[50, 40]} wie={HENK} />
          </g>
        </g>
      );
    }} />
  ),

  // "de passer": the compasses — the needle stays where it is, the lead goes round it.
  'w.passer': () => {
    const c: Pt = [52, 88];
    const om = (g: number): Pt => { const a = (g * Math.PI) / 180; return [c[0] + 24 * Math.cos(a) + 7 * Math.sin(a), c[1] - 9.5 * Math.sin(a)]; };
    return (
      <g className="echt" transform="translate(22 46) scale(.6)">
        {tekenvel()}
        <Film ms={4200} draw={(t) => {
          const g = 385 - 360 * langs(t, [0, 0], [0.08, 0], [0.92, 1], [1, 1])[0];
          const p = om(g);
          // The picture of the compasses is laid over the needle, the lead and the upright
          const [m, n] = [(p[0] - c[0]) / 24.75, (p[1] - c[1] + 4) / 24.75];
          const top = c[0] + 11.5 * m;
          const boog = Array.from({ length: 61 }, (_, i) => om(385 - ((385 - g) * i) / 60));
          return (
            <g>
              {g < 384 && <polyline points={boog.map((q) => q.map(r1).join(' ')).join(' ')} fill="none" stroke="#39434a" strokeWidth="1.1" strokeLinejoin="round" />}
              <g transform={`matrix(${m.toFixed(3)} ${n.toFixed(3)} 0 1 ${r1(c[0] - c[0] * m)} ${r1(-c[0] * n)})`}>{passerding()}</g>
              <rect x={r1(top - 2.8)} y={r1(3.5 + 11.5 * n)} width="5.6" height="15" rx="1.4" fill="#59656d" /><rect x={r1(top - 1.6)} y={r1(4 + 11.5 * n)} width="1.4" height="14" fill="#dfe5e8" />
              <Vat v="pincet" op={[top + 1, 17 + 11.5 * n]} as={-90 + 10 * m} s={2.55} arm={[60, 10]} wie={JADA} />
            </g>
          );
        }} />
      </g>
    );
  },

  // "de duimstok": the folding rule — it opens length by length, each one about its own rivet.
  'w.duimstok': () => (
    <Film ms={3400} draw={(t) => {
      const [a, b] = [36 * langs(t, [0, 0], [0.08, 0], [0.46, 1.04], [0.54, 1], [1, 1])[0], 36 * langs(t, [0, 0], [0.44, 0], [0.86, 1.05], [0.94, 1], [1, 1])[0]];
      return (
        <g className="echt">
          <ellipse cx="60" cy="101" rx="50" ry="4" fill="#000" opacity=".16" />
          <g transform="translate(20 91)">
            {deel()}{klinknagel()}
            <g transform={zet(80, 0, 180 + a)}>
              {deel()}{klinknagel()}
              <g transform={zet(80, 0, 180 - b)}>{deel()}{klinknagel()}</g>
            </g>
          </g>
        </g>
      );
    }} />
  ),

  // "de waterpas": the spirit level — one end of the beam is too low; a wedge lifts it until the bubble is in the middle.
  'w.waterpas': () => (
    <Film ms={4200} draw={(t) => {
      const h = 6 * (1 - langs(t, [0, 0], [0.12, 0], [0.4, 0.55], [0.5, 0.55], [0.72, 1.06], [0.82, 1], [1, 1])[0]);
      // The bubble goes to the high end, a little later than the beam
      const na = 6 * (1 - langs(t, [0, 0], [0.18, 0], [0.46, 0.55], [0.56, 0.55], [0.8, 1.12], [0.9, 1], [1, 1])[0]);
      return (
        <g className="echt" transform="translate(0 -14)">
          {steunen()}
          <g transform={`translate(${r1(-16 * (6 - h) / 6 + 16)} 0)`}>
            {keg()}
            <Vat v="kam" op={[111, 108.5]} as={188} s={1} arm={[60, 14]} wie={HENK} />
          </g>
          <g transform={zet(0, 0, h, [14, 86])}>
            {ligger()}
            {waterpasArt()}
            <ellipse cx={r1(bx - Math.max(-2, Math.min(10, na * 2)))} cy={r1(by - na * 0.25)} rx="4.2" ry="3.4" fill="#fbffe4" stroke="#8fb02a" strokeWidth=".7" />
            {waterpasLijn()}
          </g>
        </g>
      );
    }} />
  ),

  // "de nijptang": the pincers — they bite the nail close to the wood and roll over their round jaw: out it comes.
  'w.nijptang': () => {
    const H: Pt = [50, 85];
    const P: Pt = [64, 85];
    return (
      <Film ms={4600} draw={(t) => {
        const [th, op, lift] = langs(t, [0, 0, 0.6, 12], [0.1, 0, 0.6, 0], [0.16, 0, 0, 0], [0.36, 58, 0, 0], [0.4, 56, 0.5, 0], [0.5, 0, 0.6, 0], [0.56, 0, 0, 0], [0.8, 64, 0, 0], [0.86, 54, 0, 10], [1, 36, 0, 14]);
        const om = (q: Pt, h: number): Pt => { const [a, b] = draai([q[0] - P[0], q[1] - P[1]], h); return [P[0] + a, P[1] + b]; };
        const G = om([H[0], H[1] - 1], th);
        const pivot = om([H[0], H[1] - 1 - 27], th);
        const eruit = t < 0.16 ? 9 : t < 0.4 ? 9 + Math.hypot(G[0] - H[0], G[1] - H[1]) : t < 0.56 ? 24 : 0;
        const vast = t >= 0.16 && t < 0.38;
        const los = t >= 0.82;
        const as = draai([0, -1], th);
        const kop: Pt = vast || t >= 0.56 ? [G[0] + as[0] * (t < 0.5 ? 8 : 20), G[1] + as[1] * (t < 0.5 ? 8 : 20)] : t < 0.16 ? [H[0], H[1] - 9] : [H[0] + 7, H[1] - 22];
        const punt: Pt = los ? [G[0] - as[0] * 14 - 3, G[1] - as[1] * 14] : H;
        const buig: Pt = vast || t >= 0.56 ? G : [H[0] + 1, H[1] - eruit * 0.6];
        const hand = om([H[0], H[1] - 57], th);
        return (
          <g className="echt" transform="translate(-2 16) scale(.88)">
            {nagelblok()}
            <ellipse cx={H[0]} cy={H[1] + 0.4} rx="2.4" ry="1" fill="#3a210c" />
            <g transform={zet(0, -lift)}>
              <g transform={`translate(${r1(pivot[0])} ${r1(pivot[1])}) rotate(${r1(192 + th)}) scale(.72) translate(-60 -44)`}>
                <g transform={zet(0, 0, op * 13, [60, 44])}>{nijpL()}</g>
              </g>
              <g transform={zet(0, t < 0.16 ? lift : 0)}>
                <path d={`M${punt.map(r1).join(' ')}Q${buig.map(r1).join(' ')} ${kop.map(r1).join(' ')}`} fill="none" stroke="#7d8a92" strokeWidth="3" /><path d={`M${punt.map(r1).join(' ')}Q${buig.map(r1).join(' ')} ${kop.map(r1).join(' ')}`} fill="none" stroke="#dfe5e8" strokeWidth="1.2" />
                <ellipse cx={r1(kop[0])} cy={r1(kop[1])} rx="5" ry="1.8" fill="#b9c5cb" stroke="#59656d" strokeWidth=".7" transform={`rotate(${r1(vast || t >= 0.56 ? th : t < 0.16 ? 0 : 24)} ${r1(kop[0])} ${r1(kop[1])})`} />
              </g>
              <g transform={`translate(${r1(pivot[0])} ${r1(pivot[1])}) rotate(${r1(192 + th)}) scale(.72) translate(-60 -44)`}>
                <g transform={zet(0, 0, -op * 13, [60, 44])}>{nijpR()}</g>
                {nijpAs()}
              </g>
              <Vat v="knijp" spiegel op={hand} as={th + 180} s={1.4} arm={[60, 10 - th * 0.3]} wie={BRAM} />
            </g>
          </g>
        );
      }} />
    );
  },

  // "bevestigen": to fix — a board against the wall: the second screw goes in, straight, until its head is flush.
  'w.bevestigen': () => (
    <g className="echt">
      <g transform="translate(120 0) scale(-1 1)">{muurDoorsnee()}</g>
      <Film ms={3800} draw={(t) => {
        const x = langs(t, [0, 34], [0.12, 17], [0.2, 17], [0.84, 1], [0.9, 1], [1, 1])[0];
        const u = t > 0.18 && t < 0.85 ? ((t * 40) % 1) * 2.2 : 0;
        return (
          <g>
            <Tot id="schroef" x={39.5}>
              <g transform={zet(39.5 + x, 65)}>
                <path d="M-17 0L-13.5 -1.8H-3L0 -4.5V4.5L-3 1.8H-13.5Z" fill="#a9b5bc" />
                {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${r1(-13 + i * 2.2 + u)} -2.6L${r1(-14 + i * 2.2 + u)} 2.6`} stroke="#59656d" strokeWidth=".9" />)}
                <path d="M0 -2H9V2H0Z" fill="#8d99a1" /><path d="M0 -2H9V-.6H0Z" fill="#eef2f4" />
                <g transform="translate(-14 -29.6) scale(.75)">
                  <Tot id="kop" x={30.5}>{schroefmachine()}</Tot>
                  <Vat v="zaag" op={[90.5, 66]} as={83} s={0.9} arm={[70, 34]} wie={AMINA} />
                </g>
              </g>
            </Tot>
            {t > 0.88 && <g transform={`translate(78 27) scale(${r1(zacht(t, 0.88, 0.97))})`}><Tick x={0} y={0} r={13} /></g>}
          </g>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
const schroefmachine = boorArt('accuboor', '#e8702a', false);
