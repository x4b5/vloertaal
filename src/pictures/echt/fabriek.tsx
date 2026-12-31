import { doos } from './doos';
import { trostomaat } from './gewas';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { bord } from './stoffen';
import { teken, type Teken } from './teken';
import { grond, kist } from './werkplaats';
import { Film } from '../film';
import { zacht } from '../gang';
import { r1 } from '../kit';

/** Machines and goods of the factory, the kitchen and the street in "Echt licht". */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;
const STAAL = '#a9b5bc';

/** A standing round bar in space: from (x, y, z0) up to z1. */
const paal = (p: Teken, r: Plek, x: number, y: number, z0: number, z1: number, w: number, kleur: string) => {
  const [a, b] = [r(x, y, z0), r(x, y, z1)];
  p.p(`M${a[0] - w} ${a[1]}L${b[0] - w} ${b[1]}Q${b[0]} ${b[1] - w * 0.6} ${b[0] + w} ${b[1]}L${a[0] + w} ${a[1]}Q${a[0]} ${a[1] + w * 0.6} ${a[0] - w} ${a[1]}Z`, p.buis(kleur, a[0] - w, 0, a[0] + w, 0));
};

// ── The tile press ──
export const persR = kijk(330, 200, 430, { hoek: 28, neer: 13, ver: 1700 }, [20, 440, 440]);
export const persOnder = teken('pers-onder', (p) => {
  const r = persR;
  grond(p, r, 330, 200, 210, 44);
  kist(p, r, [0, 0, 0], 330, 200, 120, '#4b5a66');
  p.op(zij(r, 120, 0), () => {
    p.p('M20 18H170V104H20Z', '#2b343a', { o: 0.55 }); for (let i = 0; i < 6; i++) p.l(`M32 ${32 + i * 12}H158`, '#8d9aa3', 3, { o: 0.6 });
    p.p('M200 20H306V70H200Z', '#1c2429').p('M210 28H262V62H210Z', '#8fd0a0').l('M216 38H250M216 48H240', '#1f5a2c', 3); p.e(278, 38, 7, 7, '#3fae5a').e(294, 38, 7, 7, '#d8301f').e(286, 56, 7, 7, '#f0b52e');
    p.p('M0 108H330V120H0Z', '#f0b52e'); for (let x = -10; x < 330; x += 36) p.p(`M${Math.max(0, x)} 120L${Math.max(0, x + 12)} 108H${Math.min(330, x + 28)}L${Math.min(330, x + 16)} 120Z`, '#1c2429');
  });
  paal(p, r, 40, 160, 120, 372, 11, '#dfe6ea'); paal(p, r, 290, 160, 120, 372, 11, '#dfe6ea');
  kist(p, r, [60, 30, 120], 210, 140, 22, '#59656d');
  p.op(bovenop(r, 143), () => p.p('M78 48H252V152H78Z', '#cfc6b6', { stroke: '#8a8272', sw: 3 }));
});
export const persBlok = teken('pers-blok', (p) => {
  const r = persR;
  const [a, b] = [r(165, 100, 240), r(165, 100, 414)];
  p.p(`M${a[0] - 27} ${a[1]}L${b[0] - 27} ${b[1]}H${b[0] + 27}L${a[0] + 27} ${a[1]}Z`, p.buis('#e3e9ec', a[0] - 27, 0, a[0] + 27, 0));
  kist(p, r, [30, 14, 210], 270, 172, 34, '#2f7fc0');
  kist(p, r, [66, 36, 172], 198, 128, 38, STAAL);
});
export const persKop = teken('pers-kop', (p) => {
  const r = persR;
  paal(p, r, 40, 34, 120, 372, 13, '#dfe6ea'); paal(p, r, 290, 34, 120, 372, 13, '#dfe6ea');
  kist(p, r, [0, 0, 368], 330, 200, 62, '#2f7fc0');
  p.op(zij(r, 430, 0), () => { p.p('M118 14H212V48H118Z', '#ffffff', { o: 0.92 }).l('M132 26H198M132 37H180', '#2f7fc0', 5); for (const x of [22, 308]) for (const y of [16, 46]) p.e(x, y, 5, 5, '#123a5c').e(x - 1, y - 1, 3, 3, '#a9d6f5'); });
});

// ── A belt with a box and a sensor ──
const bandR = kijk(470, 150, 250, { hoek: 22, neer: 16, ver: 1700 }, [8, 472, 436]);
export const sensorBand = teken('sensorband', (p) => {
  const r = bandR;
  grond(p, r, 470, 150, 230, 40);
  for (const [x, y] of [[40, 138], [420, 138], [40, 12], [420, 12]]) kist(p, r, [x - 8, y - 8, 0], 16, 16, 84, '#8d9aa3');
  kist(p, r, [0, 0, 80], 470, 150, 30, STAAL);
  p.op(bovenop(r, 111), () => { p.p('M4 12H466V138H4Z', p.lin(0, 12, 0, 138, [0, '#39434a'], [1, '#22292e'])); for (let x = 20; x < 466; x += 34) p.l(`M${x} 14L${x} 136`, '#4b565e', 2); });
  p.op(zij(r, 110, 0), () => { for (let x = 24; x < 470; x += 47) p.e(x, 15, 7, 7, '#59656d').e(x - 1, 14, 4, 4, '#e9eef0'); });
});
export const sensorDoos = teken('sensordoos', (p) => { const r = bandR; const [x, y] = r(130, 75, 111); p.gloed(x + 8, y + 10, 100, 20, '#000000', 0.45); doos(p, r, 58, 18, 111, 150, 112, 112); });
export const sensorKop = teken('sensorkop', (p) => {
  const r = bandR;
  kist(p, r, [396, -34, 0], 18, 18, 232, '#7f8c95'); kist(p, r, [342, -44, 172], 84, 38, 58, '#f0b52e');
  p.op(zij(r, 230, -44), () => { p.p('M350 10H380V48H350Z', '#1c2429').e(365, 29, 11, 15, '#0d1215').e(365, 29, 8, 11, p.rad(362, 24, 12, 14, [0, '#ff9a86'], [0.5, '#c8332a'], [1, '#54100b'])).l('M392 20H416M392 32H410', '#7a5208', 4); });
  const [a, b] = [r(404, -26, 172), r(418, -10, 20)]; p.l(`M${a.join(' ')}C${a[0] + 30} ${a[1] + 40} ${b[0] + 26} ${b[1] - 60} ${b.join(' ')}`, '#1c2429', 6);
});
/** The red beam and the green lamp that goes on. */
export const sensorLicht = teken('sensorlicht', (p) => {
  const r = bandR; const [a, b] = [r(364, -44, 201), r(208, 20, 170)];
  p.l(`M${a.join(' ')}L${b.join(' ')}`, '#ff4a36', 9, { o: 0.3 }).l(`M${a.join(' ')}L${b.join(' ')}`, '#ff4a36', 3.4).gloed(b[0], b[1], 16, 16, '#ff4a36', 0.9);
  const [x, y] = r(404, -26, 236); p.gloed(x, y - 8, 34, 30, '#5fe07a', 0.8).p(`M${x - 11} ${y}V${y - 12}C${x - 11} ${y - 26} ${x + 11} ${y - 26} ${x + 11} ${y - 12}V${y}Z`, p.lin(x - 11, 0, x + 11, 0, [0, '#d9ffe0'], [0.5, '#3fc45e'], [1, '#1f7a36']));
});

// ── The band saw for meat ──
const [zaagOp, zaagNeer] = [270, 163].map((z) => kijk(250, 170, 420, { hoek: 30, neer: 12, ver: 1700 }, [96, 420, 444])(70, 40, z).map((v) => r1(v / 4)));
const ZAAGBAND = `M${zaagOp[0] - 1.3} ${zaagOp[1] + 9}L${zaagNeer[0] - 1.3} ${zaagNeer[1]}`;
const zaagVoet = teken('lintzaagvoet', (p) => {
  const r = kijk(250, 170, 420, { hoek: 30, neer: 12, ver: 1700 }, [96, 420, 444]);
  grond(p, r, 250, 170, 170, 34);
  const k = '#cfd8dd';
  kist(p, r, [0, 0, 0], 250, 170, 150, k);
  kist(p, r, [196, 20, 150], 54, 130, 120, k);
  p.op(zij(r, 150, 0), () => { p.p('M16 14H176V136H16Z', 'none', { stroke: '#8d9aa3', sw: 3 }).p('M160 66H168V86H160Z', '#39434a').e(214, 40, 14, 14, '#1f7a36').e(212, 38, 10, 10, p.rad(208, 34, 14, 14, [0, '#b9f5c4'], [1, '#2f9a48'])).e(214, 84, 17, 17, '#f0b52e').e(212, 82, 12, 12, p.rad(207, 77, 17, 17, [0, '#ff9a86'], [1, '#c8261a'])); });
  // Table
  const t = kijk(250, 170, 420, { hoek: 30, neer: 12, ver: 1700 }, [96, 420, 444]);
  kist(p, t, [-90, -40, 150], 330, 210, 12, '#e3e9ec');
});
const zaagVlees = teken('lintzaagvlees', (p) => {
  const r = kijk(250, 170, 420, { hoek: 30, neer: 12, ver: 1700 }, [96, 420, 444]);
  const [bx, by] = r(70, 40, 163);
  p.gloed(bx - 30, by + 12, 74, 14, '#2b343a', 0.5);
  const m = `M${bx - 104} ${by - 8}C${bx - 112} ${by - 60} ${bx - 60} ${by - 78} ${bx - 14} ${by - 74}C${bx + 34} ${by - 76} ${bx + 58} ${by - 50} ${bx + 54} ${by - 16}C${bx + 50} ${by + 16} ${bx + 10} ${by + 16} ${bx - 26} ${by + 12}C${bx - 64} ${by + 18} ${bx - 100} ${by + 16} ${bx - 104} ${by - 8}Z`;
  p.p(m, '#5c100c', { t: 'translate(3 6)' }).p(m, '#f3ddcf').p(m, p.rad(bx - 40, by - 40, 110, 70, [0, '#e0483c'], [0.6, '#b82a24'], [1, '#7d1511']), { t: `translate(${bx} ${by}) scale(.9) translate(${-bx} ${-by + -2})` });
  p.l(`M${bx - 70} ${by - 50}C${bx - 50} ${by - 40} ${bx - 60} ${by - 20} ${bx - 40} ${by - 8}M${bx + 10} ${by - 58}C${bx + 20} ${by - 40} ${bx + 10} ${by - 26} ${bx + 24} ${by - 8}`, '#fbd9cf', 4.4, { o: 0.8 }).e(bx - 22, by - 32, 17, 14, '#f7ecd8').e(bx - 22, by - 32, 9, 7, '#c97f6a');
});
const zaagKop = teken('lintzaagkop', (p) => {
  const r = kijk(250, 170, 420, { hoek: 30, neer: 12, ver: 1700 }, [96, 420, 444]);
  const k = '#cfd8dd';
  const [bx, by] = r(70, 40, 163); const [cx, cy] = r(70, 40, 270);
  p.p(`M${bx - 4} ${by + 2}L${cx - 4} ${cy}H${cx + 5}L${bx + 5} ${by + 2}Z`, p.lin(bx - 4, 0, bx + 5, 0, [0, '#ffffff'], [1, '#59656d']));
  kist(p, r, [0, 0, 270], 250, 170, 150, k);
  p.op(zij(r, 420, 0), () => { p.p('M16 14H234V136H16Z', 'none', { stroke: '#8d9aa3', sw: 3 }).e(120, 74, 50, 50, 'none', { stroke: '#a5b1b8', sw: 4 }).e(120, 74, 9, 9, '#6b7881'); p.p('M206 92L228 130H184Z', '#f6c92a', { stroke: '#1c2429', sw: 3 }).l('M206 104V116M206 123V124', '#1c2429', 4.6); });
  p.p(`M${cx - 15} ${cy - 4}H${cx + 17}V${cy + 40}H${cx - 15}Z`, p.lin(cx - 15, 0, cx + 17, 0, [0, '#ffe08a'], [0.5, '#e6ac1c'], [1, '#9c6a08']));
});
/** The band goes down through the meat, which is pushed on along the table. */
export const lintzaag = () => (
  <Film ms={4200} draw={(t) => (
    <g>
      {zaagVoet()}
      <g transform={`translate(${r1(-15 * (1 - zacht(t, 0.1, 0.95)))} 0)`}>{zaagVlees()}</g>
      {zaagKop()}
      <path d={ZAAGBAND} stroke="#59656d" strokeWidth="1.400" strokeDasharray=".6 1.600" strokeDashoffset={r1(-t * 176)} fill="none" />
    </g>
  )} />
);

/** The upright car wash brush, all bristles, over (320..450, 60..420). */
/** `stand` 0..5: how far the brush has turned. */
export const wasborstel = (stand = 0) => teken(`wasborstel${stand}`, (p) => {
  p.p('M368 40H392V430H368Z', p.lin(368, 0, 392, 0, [0, '#59656d'], [0.4, '#ffffff'], [1, '#39434a']));
  p.gloed(382, 428, 78, 14, '#1c2a33', 0.5);
  for (let i = 0; i < 330; i++) { const y = 74 + (i / 330) * 340; const a = (los(i, 3.14) + (stand * 3.14) / 6) % 3.14; const w = 66 + los(i + 9, 12); const x = Math.cos(a) * w; p.l(`M${(380 + x * 0.2).toFixed(1)} ${(y - 6).toFixed(1)}Q${(380 + x * 0.7).toFixed(1)} ${(y - 2).toFixed(1)} ${(380 + x).toFixed(1)} ${(y + 8 + los(i, 8)).toFixed(1)}`, x < -22 ? ['#8fd0f5', '#4fa8e0'][i % 2] : x < 26 ? ['#3f94cc', '#2f7fc0', '#6fbbe8'][i % 3] : ['#1c5c94', '#134066'][i % 2], 4.4); }
})();
export const wasportaal = teken('wasportaal', (p) => {
  p.p('M16 440V40C16 26 26 18 40 18H440C454 18 464 26 464 40V440H436V54C436 48 432 46 428 46H52C48 46 44 48 44 54V440Z', p.lin(16, 18, 464, 440, [0, '#5fa3d8'], [0.5, '#2f74ad'], [1, '#123a5c'])).p('M52 46H428V62H52Z', '#8d9aa3').p('M44 54C44 48 48 46 52 46', '#ffffff');
  p.l('M24 430V44C24 32 30 26 42 26H430', '#cfe8fb', 3, { o: 0.7 });
  for (const x of [84, 136, 188, 240, 292]) { p.p(`M${x - 8} 60h16l-4 12h-8z`, '#39434a'); p.p(`M${x - 4} 72h8l22 150h-52z`, p.lin(0, 72, 0, 222, [0, '#a9dcf5', 0.7], [1, '#d9f0fb', 0])); for (let i = 0; i < 5; i++) p.l(`M${x - 3 + i * 1.6} 80l${-14 + i * 7} ${70 + los(i + x, 50)}`, '#ffffff', 1.8, { o: 0.75, dash: '9 7' }); }
});
/** Lather in loose bubbles over a car. */
export const sopje = teken('sopje', (p) => { for (let i = 0; i < 46; i++) { const [x, y] = [52 + los(i, 240), 226 + los(i + 30, 60) + Math.abs(los(i, 240) - 120) * 0.34]; const s = 7 + los(i + 80, 11); p.e(x, y, s, s, p.rad(x - s * 0.3, y - s * 0.3, s * 1.4, s * 1.4, [0, '#ffffff', 0.97], [0.6, '#eef6fa', 0.92], [1, '#a4c4d4', 0.9])); } });

// ── Goods ──
/** An open sack with plastic pellets, a blue crate of the same plastic beside it. */
export const korrelzak = teken('korrelzak', (p) => {
  p.grond(120, 430, 116, 18, 0.45).grond(370, 430, 106, 18, 0.45);
  const korrels = (x0: number, x1: number, y: (f: number) => number, n: number, h: number, z: number) => { for (let i = 0; i < n; i++) { const f = los(i + z, 1); const [x, yy] = [x0 + (x1 - x0) * f, y(f) + los(i + z + 50, h)]; p.e(x + 1, yy + 2, 6.4, 4.6, '#0f3a60', { o: 0.6 }).e(x, yy, 6.2, 4.4, ['#4fa0dc', '#2f7fc0', '#86c3ee'][i % 3]).e(x - 2, yy - 1.4, 1.8, 1.2, '#ffffff', { o: 0.8 }); } };
  p.p('M30 214C40 200 200 196 214 214L220 236C190 250 56 250 24 236Z', '#a8987a').e(121, 222, 88, 20, '#1c4a70');
  korrels(40, 202, (f) => 190 + Math.abs(f - 0.5) ** 2 * 90, 190, 34, 0);
  const d = 'M22 232C40 252 60 240 80 250C110 258 150 246 176 252C194 246 210 246 222 230C226 280 234 340 228 412C224 428 206 432 190 430C150 434 90 434 54 430C34 430 18 426 16 410C10 340 20 284 22 232Z';
  p.v(d, p.lin(16, 240, 228, 430, [0, '#fffdf6'], [0.5, '#ece4d2'], [1, '#b8ab8e']), () => {
    for (let x = 10; x < 236; x += 5) p.l(`M${x} 230V436`, '#a8987a', 0.8, { o: 0.4 }); for (let y = 240; y < 436; y += 5) p.l(`M10 ${y}H236`, '#a8987a', 0.8, { o: 0.4 });
    p.p('M58 296H186V366H58Z', '#2f7fc0').l('M74 316H170M74 332H150M74 348H132', '#ffffff', 6); p.gloed(40, 330, 20, 80, '#ffffff', 0.5).gloed(214, 350, 24, 90, '#6b5f45', 0.45).l('M30 260C44 290 36 330 46 380M206 262C196 300 210 340 198 392', '#a8987a', 5, { o: 0.5 });
  });
  p.p('M20 226C40 246 60 236 80 246C110 254 150 242 176 248C194 242 210 242 224 224L226 244C210 260 194 258 176 264C150 260 110 270 80 262C60 254 40 264 20 246Z', p.lin(0, 226, 0, 268, [0, '#fffdf6'], [1, '#cfc3a6']));
  p.g('translate(0 0)', () => {
    const r = kijk(210, 150, 160, { hoek: 26, neer: 16, ver: 1500 }, [262, 474, 430]);
    kist(p, r, [0, 0, 0], 210, 150, 148, '#2f7fc0');
    p.op(bovenop(r, 149), () => p.p('M10 10H200V140H10Z', '#0f3a60').p('M10 40H200V140H10Z', '#1c5c94'));
    p.op(zij(r, 148, 0), () => { p.p('M0 0H210V16H0Z', '#5aa6dc').p('M72 28H138V48H72Z', '#0f3a60').p('M72 28H138V34H72Z', '#0a2a48'); for (const y of [70, 92, 114]) p.l(`M18 ${y}H192`, '#14507f', 5).l(`M18 ${y + 4}H192`, '#7ebdea', 2, { o: 0.8 }); });
    p.op(voor(r, 148, 210), () => { p.p('M0 0H150V16H0Z', '#1c5c94').p('M48 28H102V48H48Z', '#0a2a48'); for (const y of [70, 92, 114]) p.l(`M16 ${y}H134`, '#0f3a60', 5); });
  });
  for (const [x, y] of [[236, 426], [250, 434], [244, 416], [262, 428]]) p.e(x, y, 6.2, 4.4, '#4fa0dc').e(x - 2, y - 1.4, 1.8, 1.2, '#ffffff', { o: 0.8 });
});

/** A jar of sauce on the belt, its foot at (x, y), 74 high. */
function potje(p: Teken, x: number, y: number, k = 1): void {
  p.g(`translate(${x} ${y}) scale(${k})`, () => {
    p.gloed(2, 0, 30, 6, '#000000', 0.5).p('M-24 -50C-26 -56 -18 -60 -16 -64H16C18 -60 26 -56 24 -50V-6C24 2 -24 2 -24 -6Z', p.lin(-24, 0, 24, 0, [0, '#8a2a0c'], [0.24, '#ffb27a'], [0.42, '#e0601f'], [1, '#7a2408']));
    p.p('M-24 -42H24V-14C10 -10 -10 -10 -24 -14Z', p.lin(-24, 0, 24, 0, [0, '#d9cdb4'], [0.3, '#ffffff'], [1, '#b8ab8e'])).l('M-14 -32H12M-14 -24H6', '#3f8a35', 3.4);
    p.p('M-19 -78H19V-62C10 -58 -10 -58 -19 -62Z', p.lin(-19, 0, 19, 0, [0, '#2b343a'], [0.3, '#c3ced4'], [1, '#1c2429'])).e(0, -78, 19, 4.6, '#dfe6ea');
  });
}
export const monsterBand = teken('monsterband', (p) => {
  const r = kijk(420, 110, 90, { hoek: 18, neer: 18, ver: 1700 }, [14, 400, 434]);
  grond(p, r, 420, 110, 200, 30);
  for (const x of [40, 370]) for (const y of [96, 10]) kist(p, r, [x, y, 0], 14, 14, 62, '#8d9aa3');
  kist(p, r, [0, 0, 58], 420, 110, 28, STAAL);
  p.op(bovenop(r, 87), () => p.p('M4 8H416V102H4Z', '#2b343a'));
  p.op(zij(r, 86, 0), () => { for (let x = 24; x < 420; x += 47) p.e(x, 14, 6, 6, '#59656d').e(x - 1, 13, 3.4, 3.4, '#e9eef0'); });
  for (const x of [48, 128, 356]) { const [a, b] = r(x, 55, 87); potje(p, a, b, 1); }
  const [a, b] = r(262, 55, 87); p.e(a, b, 26, 7, 'none', { stroke: '#8fd0f5', sw: 3 });
});
/** The clear sample bag round the jar; the jar itself moves in. */
export const monsterPot = teken('monsterpot', (p) => potje(p, 272, 176, 1.06));
export const monsterZak = teken('monsterzak', (p) => {
  const d = 'M206 58C210 100 200 150 212 190C236 202 306 202 332 190C344 150 334 100 338 58Z';
  p.p(d, p.lin(206, 58, 338, 200, [0, '#e8f6fd', 0.6], [0.5, '#a9d6ec', 0.35], [1, '#7fb8d4', 0.55]), { stroke: '#7fa9bf', sw: 2.4 });
  p.p('M222 74C224 110 216 150 224 178L236 180C230 150 236 110 236 76Z', '#ffffff', { o: 0.75 }).l('M318 80C314 110 326 150 316 182M300 190C290 180 270 184 260 192', '#ffffff', 3, { o: 0.8 });
  p.p('M202 42H342V62H202Z', p.lin(0, 42, 0, 62, [0, '#8cc6ee'], [0.5, '#2f7fc0'], [1, '#154a76'])).l('M206 52H338', '#0f3a60', 2);
  p.l('M330 60C350 70 366 78 376 92', '#6b5f45', 3).g('translate(384 100) rotate(24)', () => p.p('M-16 -14H40Q46 -14 46 -8V20Q46 26 40 26H-16L-26 6Z', '#1f5a2c', { t: 'translate(3 5)', o: 0.5 }).p('M-16 -14H40Q46 -14 46 -8V20Q46 26 40 26H-16L-26 6Z', p.lin(0, -14, 0, 26, [0, '#fffdf6'], [1, '#d9cdb4'])).e(-14, 6, 4, 4, '#6b5f45').l('M0 -2H34M0 8H34M0 18H20', '#3f8a35', 4));
});

/** A blister pack: batteries under clear plastic on a printed card with a hang hole. */
export const blisterkaart = teken('blisterkaart', (p) => {
  p.gloed(256, 434, 140, 18, '#1c2a33', 0.45);
  const d = 'M118 62C118 54 122 50 130 50H350C358 50 362 54 362 62V420C362 428 358 432 350 432H130C122 432 118 428 118 420ZM206 78C206 92 214 96 222 90C230 86 250 86 258 90C266 96 274 92 274 78C274 70 206 70 206 78Z';
  p.p(d, '#7a4a08', { t: 'translate(7 5)' }).p(d, p.lin(118, 50, 362, 432, [0, '#ffd45a'], [0.5, '#f2b21c'], [1, '#c98508']));
  p.p('M118 366H362V420C362 428 358 432 350 432H130C122 432 118 428 118 420Z', p.lin(0, 366, 0, 432, [0, '#d8432f'], [1, '#8c1d16'])).l('M142 390H270M142 410H222', '#ffffff', 8, { o: 0.92 }).p('M318 376L296 404H312L304 426L332 396H316L326 376Z', '#ffe27a').p('M134 104H346V122H134Z', '#ffffff', { o: 0.5 });
  p.p('M140 132H340Q348 132 348 140V346Q348 354 340 354H140Q132 354 132 346V140Q132 132 140 132Z', '#eaf6fb', { o: 0.6, stroke: '#ffffff', sw: 3 });
  for (const x of [186, 240, 294]) { p.p(`M${x - 8} 158h16v12h-16z`, p.lin(x - 8, 0, x + 8, 0, [0, '#6b7881'], [0.4, '#ffffff'], [1, '#59656d'])).p(`M${x - 22} 172q0-6 6-6h32q6 0 6 6v154q0 6-6 6h-32q-6 0-6-6z`, p.lin(x - 22, 0, x + 22, 0, [0, '#0d1215'], [0.26, '#8d9aa3'], [0.5, '#2b343a'], [1, '#0d1215'])).p(`M${x - 22} 172q0-6 6-6h32q6 0 6 6v44h-44z`, p.lin(x - 22, 0, x + 22, 0, [0, '#7a3a08'], [0.26, '#ffd9a8'], [0.5, '#d9822e'], [1, '#6b3206'])).text(x, 292, 26, '+', '#ffffff'); }
  const b = 'M156 146H324Q334 146 334 156V332Q334 342 324 342H156Q146 342 146 332V156Q146 146 156 146Z';
  p.p(b, p.lin(146, 146, 334, 342, [0, '#ffffff', 0.55], [0.4, '#d9eef7', 0.12], [1, '#8fb8cc', 0.4]), { stroke: '#a9c9d8', sw: 2.4 }).p('M160 156H196L168 330H156Z', '#ffffff', { o: 0.6 }).p('M318 160H326V330H312Z', '#ffffff', { o: 0.35 }).l('M152 338H328V152', '#6f9cb0', 4, { o: 0.5 });
});

/** Salad in a steel tray; its clear lid comes down on it. */
const bakR = kijk(400, 230, 200, { hoek: 26, neer: 24, ver: 1500 }, [14, 420, 432]);
export const saladebak = teken('saladebak', (p) => {
  const r = bakR;
  grond(p, r, 400, 230, 208, 60);
  kist(p, r, [10, 10, 0], 380, 210, 84, STAAL);
  p.op(bovenop(r, 88), () => p.p('M0 0H400V230H0Z', '#e9eef0').p('M16 16H384V214H16Z', '#59656d'));
  const h = [[16, 16], [384, 16], [384, 214], [16, 214]].map(([x, y]) => r(x, y, 82).map((v) => v.toFixed(1)).join(' '));
  p.v(`M${h.join('L')}Z`, '#2f5a1c', () => {
    for (let y = 206, i = 0; y > 10; y -= 24) for (let x = 14; x < 390; x += 36, i++) { const [a, b] = r(x + los(i, 26), y + los(i + 40, 14), 84 + los(i, 12)); const s = 0.8 + los(i + 7, 0.6); p.g(`translate(${a.toFixed(1)} ${b.toFixed(1)}) rotate(${los(i + 3, 360).toFixed(0)}) scale(${s.toFixed(2)} ${(s * 0.8).toFixed(2)})`, () => p.p('M-28 2C-30 -8 -20 -10 -18 -16C-10 -14 -6 -22 2 -18C8 -22 14 -14 20 -14C20 -6 30 -4 26 4C28 12 16 12 14 18C6 14 0 22 -8 16C-16 18 -18 10 -28 2Z', p.lin(-20, -18, 20, 18, [0, ['#cdea8a', '#a5d364', '#8cc254'][i % 3]], [1, ['#6aa83c', '#4f8a2a', '#3f7a26'][i % 3]])).l('M-24 2C-10 -2 6 0 22 0', '#f0f8d0', 2, { o: 0.8 })); }
    for (let i = 0; i < 9; i++) { const [a, b] = r(44 + ((i * 131) % 320), 36 + ((i * 67) % 160), 98); p.e(a, b + 4, 15, 10, '#54100b', { o: 0.5 }).e(a, b, 15, 11, p.rad(a - 4, b - 4, 20, 15, [0, '#ff9a86'], [0.5, '#d8301f'], [1, '#8c1d16'])).e(a - 5, b - 4, 4, 2, '#ffffff', { o: 0.85 }); }
  });
});
export const saladedeksel = teken('saladedeksel', (p) => {
  const r = bakR; const q = (x: number, y: number, z: number) => r(x, y, z).map((v) => v.toFixed(1)).join(' ');
  p.p(`M${q(2, 2, 90)}L${q(398, 2, 90)}L${q(376, 26, 178)}L${q(24, 26, 178)}Z`, p.lin(...r(0, 0, 180), ...r(398, 0, 90), [0, '#ffffff', 0.5], [0.5, '#bfe3f2', 0.32], [1, '#e8f7fd', 0.5]), { stroke: '#ffffff', sw: 2.4 });
  p.p(`M${q(398, 2, 90)}L${q(398, 228, 90)}L${q(376, 204, 178)}L${q(376, 26, 178)}Z`, '#6fa6c2', { o: 0.42 }).p(`M${q(24, 26, 178)}L${q(376, 26, 178)}L${q(376, 204, 178)}L${q(24, 204, 178)}Z`, '#e8f7fd', { o: 0.5, stroke: '#ffffff', sw: 2.4 });
  p.p(`M${q(50, 10, 104)}L${q(96, 10, 104)}L${q(120, 24, 168)}L${q(84, 24, 168)}Z`, '#ffffff', { o: 0.7 });
  p.l(`M${q(0, 0, 90)}L${q(400, 0, 90)}L${q(400, 230, 90)}`, '#7fb8d4', 7).l(`M${q(0, 0, 92)}L${q(400, 0, 92)}L${q(400, 230, 92)}`, '#ffffff', 2.4);
  const [a, b] = [r(150, 115, 180), r(250, 115, 180)]; p.l(`M${a.join(' ')}C${a[0] + 4} ${a[1] - 34} ${b[0] - 4} ${b[1] - 34} ${b.join(' ')}`, '#154a76', 17).l(`M${a.join(' ')}C${a[0] + 4} ${a[1] - 34} ${b[0] - 4} ${b[1] - 34} ${b.join(' ')}`, '#4fa0dc', 10, { t: 'translate(-1 -2)' });
});

/** The hourglass that stands for "until": sand half run through; about 100 wide, its foot at (404, 420). */
export const zandloper = teken('zandloper', (p) => {
  p.grond(404, 424, 62, 12, 0.5);
  const g = 'M360 122H448C448 190 418 224 412 262C418 300 448 334 448 402H360C360 334 390 300 396 262C390 224 360 190 360 122Z';
  p.p(g, p.lin(360, 0, 448, 0, [0, '#cfe6ef', 0.7], [0.3, '#ffffff', 0.7], [1, '#8fb8cc', 0.7]), { stroke: '#8fb0be', sw: 2.4 });
  p.p('M374 196C390 202 420 202 434 196C426 224 412 238 407 262H401C396 238 382 224 374 196Z', p.lin(370, 0, 440, 0, [0, '#f3d9a0'], [1, '#b8863a'])).p('M401 262H407V380H401Z', '#d9ae62').p('M362 402C364 372 390 356 404 346C418 356 444 372 446 402Z', p.lin(362, 0, 446, 0, [0, '#f3d9a0'], [0.5, '#e0b468'], [1, '#a8752e']));
  p.p('M370 132C372 180 392 210 400 244L394 246C384 214 366 184 366 132Z', '#ffffff', { o: 0.85 });
  for (const x of [350, 458]) p.p(`M${x - 6} 118h12v288h-12z`, p.lin(x - 6, 0, x + 6, 0, [0, '#6b3f1a'], [0.35, '#e0a566'], [1, '#4a2810'])).e(x, 190, 8, 10, '#a8703a').e(x, 334, 8, 10, '#a8703a');
  for (const y of [100, 402]) p.p(`M340 ${y}h128q6 0 6 6v10q0 6-6 6h-128q-6 0-6-6v-10q0-6 6-6z`, p.lin(0, y, 0, y + 22, [0, '#d99a5a'], [0.4, '#a8703a'], [1, '#5a3416'])).l(`M342 ${y + 4}h124`, '#ffe0b4', 2, { o: 0.7 });
});
/** Minced meat in its sealed tray; the date label is laid on it by the picture. */
export const vleesbakje = teken('vleesbakje', (p) => {
  const r = kijk(290, 200, 60, { hoek: 26, neer: 30, ver: 1500 }, [10, 320, 418]);
  grond(p, r, 290, 200, 150, 60);
  kist(p, r, [10, 10, 0], 270, 180, 46, '#2b343a');
  p.op(bovenop(r, 50), () => p.p('M0 0H290V200H0Z', '#4b565e').p('M14 14H276V186H14Z', '#12171a'));
  const [x, y] = r(145, 100, 52);
  p.g(`translate(${x} ${y - 6}) scale(1 .62) rotate(12)`, () => { for (let j = 0; j < 2; j++) p.g(`translate(${j * 74 - 38} ${j * 8 - 4})`, () => { const d = 'M-62 30C-84 -8 -58 -62 -8 -66C44 -70 76 -30 66 14C56 60 -34 74 -62 30Z'; p.p(d, '#54100b', { t: 'translate(4 12)' }).p(d, '#f3ddcf').p('M-48 24C-66 -8 -44 -50 -6 -52C34 -56 60 -24 52 10C42 44 -26 58 -48 24Z', p.rad(-10, -20, 80, 80, [0, '#ea5a4a'], [0.6, '#c22a26'], [1, '#8a1613'])).l('M-34 8C-20 -4 -26 -20 -8 -30M-4 30C8 16 0 0 18 -10M24 20C32 10 28 -4 40 -12', '#fbd9cf', 5, { o: 0.85 }); }); });
  p.op(bovenop(r, 58), () => p.p('M0 0H290V200H0Z', '#dff2fb', { o: 0.22 }).p('M40 200L110 0H150L80 200Z', '#ffffff', { o: 0.42 }).p('M170 200L240 0H252L182 200Z', '#ffffff', { o: 0.35 }));
});

/** Litter in the grass: a paper cup, a crisp packet, a crushed can, a crumpled paper. */
export const rommel = teken('rommel', (p) => {
  p.p('M14 344C10 296 110 262 240 262C370 262 470 296 466 344C460 404 350 432 240 432C120 432 20 400 14 344Z', '#3a5a1c', { t: 'translate(0 9)' }).p('M14 344C10 296 110 262 240 262C370 262 470 296 466 344C460 404 350 432 240 432C120 432 20 400 14 344Z', p.lin(60, 270, 420, 430, [0, '#94c454'], [0.6, '#639c38'], [1, '#3a6b22']));
  const gras = (n: number, y0: number, y1: number, z: number) => { for (let i = 0; i < n; i++) { const y = y0 + los(i + z, y1 - y0); const w = 216 * Math.sqrt(Math.max(0, 1 - ((y - 346) / 84) ** 2)); const x = 240 - w + los(i + z + 70, w * 2); p.l(`M${x.toFixed(1)} ${y.toFixed(1)}q${(los(i, 8) - 4).toFixed(1)} -9 ${(los(i + 3, 14) - 7).toFixed(1)} ${(-14 - los(i, 12)).toFixed(1)}`, ['#3f7a26', '#b4dc74', '#6aa83c'][i % 3], 3); } };
  gras(120, 270, 400, 0);
  // Crisp packet
  p.gloed(350, 316, 96, 20, '#1c300c', 0.6);
  const z = 'M268 168C300 176 350 150 398 146L420 158C410 196 428 236 440 292L426 306C380 304 330 326 290 324L272 310C284 262 262 214 256 182Z';
  p.v(z, p.lin(256, 150, 440, 320, [0, '#ffd45a'], [0.4, '#f2a81c'], [1, '#a8650a']), () => { p.p('M300 200C330 182 376 186 392 214C404 248 380 278 342 276C304 278 284 236 300 200Z', '#cf3527').l('M312 224C336 214 360 214 382 220M316 246H372', '#ffffff', 9).p('M262 176L300 210L280 250L300 322L262 330Z', '#ffffff', { o: 0.3 }).p('M400 146L384 200L410 240L396 306L450 310L430 150Z', '#7a4406', { o: 0.32 }).l('M300 178L330 214L316 262L344 318M392 152L372 196L398 250L380 304', '#fff0b4', 3, { o: 0.7 }); });
  p.p('M268 168C300 176 350 150 398 146L420 158C374 164 320 186 256 182Z', '#5a3406').l('M262 176L266 170L274 176L284 170L296 174L308 166L322 170L336 160L352 164L366 154L382 156L398 148', '#fff0b4', 3);
  // Paper cup on its side
  p.gloed(130, 356, 104, 18, '#1c300c', 0.6);
  p.g('translate(130 312) rotate(-13)', () => {
    const c = 'M-88 -32L66 -50C78 -50 78 50 66 50L-88 34C-98 30 -98 -28 -88 -32Z';
    p.v(c, p.lin(0, -50, 0, 50, [0, '#ffffff'], [0.45, '#f1ede2'], [1, '#aba18a']), () => { p.p('M-54 -40L16 -48V48L-54 40Z', p.lin(0, -48, 0, 48, [0, '#7a5232'], [0.4, '#a87340'], [1, '#4a2e17'])); for (let x = -50; x < 16; x += 9) p.l(`M${x} -46V46`, '#4a2e17', 1.6, { o: 0.45 }); });
    p.e(66, 0, 15, 51, '#ffffff').e(68, 0, 11, 44, p.lin(58, 0, 80, 0, [0, '#8d8066'], [1, '#d9cdb4'])).p('M62 24C72 30 80 40 78 48C70 46 62 40 60 30Z', '#5a3416');
    p.p('M80 32C100 36 116 48 134 46C120 58 96 58 78 48Z', '#5a3416', { o: 0.8 });
  });
  // Crushed can
  p.gloed(310, 400, 84, 14, '#1c300c', 0.6);
  p.g('translate(306 376) rotate(12)', () => {
    p.v('M-70 -30L-30 -34L-16 -18L4 -32L62 -28V28L20 32L2 18L-20 34L-70 28Z', p.lin(0, -34, 0, 34, [0, '#8c1d16'], [0.24, '#ff8f7a'], [0.45, '#d8301f'], [1, '#6b120c']), () => p.p('M-30 -36L-16 -18L-6 6L-20 36M4 -34L-4 -4L2 18L20 34', '#54100b', { o: 0.5 }).l('M-54 4C-44 -12 -36 12 -26 -2M24 4C34 -10 42 12 52 -2', '#ffffff', 7));
    p.e(-70, -1, 9, 29, '#e3e9ec').e(-71, -1, 6, 23, '#8d9aa3').e(62, 0, 9, 28, p.lin(56, 0, 70, 0, [0, '#ffffff'], [1, '#7f8c95'])).p('M60 -10h8v12h-8z', '#4b565e');
  });
  // Crumpled paper
  p.gloed(196, 404, 40, 9, '#1c300c', 0.55).p('M164 378L176 356L196 362L212 350L230 366L226 388L208 402L184 398Z', p.lin(164, 350, 230, 402, [0, '#ffffff'], [1, '#c3bca9'])).l('M176 356L192 376L212 350M192 376L184 398M192 376L226 388M164 378L192 376M208 402L206 380L230 366', '#a39c89', 2);
  gras(46, 392, 424, 300);
});

/** Tools laid out on the workbench, straight and in a row. */
export const werkblad = teken('werkblad', (p) => {
  const r = kijk(440, 230, 60, { hoek: 14, neer: 34, ver: 1500 }, [10, 470, 438]);
  kist(p, r, [0, 0, 0], 440, 230, 34, '#c98f55');
  p.op(bovenop(r, 34.5), () => {
    for (let i = 0; i < 16; i++) p.l(`M4 ${8 + i * 14}C120 ${2 + i * 14} 300 ${16 + i * 14} 436 ${6 + i * 14}`, '#8a5a2c', 1.8, { o: 0.42 });
    p.p('M30 26H410V204H30Z', '#2f5f86', { o: 0.95 }).l('M34 30H406V200H34Z', '#7fb0d6', 2, { dash: '7 6' });
    // Hammer
    p.p('M80 46H94V192H80Z', '#0d1c28', { o: 0.4, t: 'translate(7 -5)' }).p('M80 42H94L96 186C96 194 78 194 78 186Z', p.lin(78, 0, 96, 0, [0, '#f0c994'], [0.5, '#c98f55'], [1, '#7a4a20'])).p('M54 158H112C120 158 120 184 112 184H70L48 176Z', p.lin(0, 184, 0, 158, [0, '#ffffff'], [0.4, '#8d9aa3'], [1, '#39434a']));
    // Screwdriver
    p.p('M150 96H160V190H150Z', '#0d1c28', { o: 0.4, t: 'translate(7 -5)' }).p('M151 100H159V184L162 194H148L151 184Z', p.lin(148, 0, 162, 0, [0, '#ffffff'], [1, '#59656d'])).p('M144 44C144 36 166 36 166 44V96C166 104 160 108 155 108S144 104 144 96Z', p.lin(144, 0, 166, 0, [0, '#ff8f7a'], [0.4, '#d8301f'], [1, '#7a120c'])).l('M151 48V96M159 48V96', '#7a120c', 2);
    // Spanner
    p.p('M212 66H226V166H212Z', '#0d1c28', { o: 0.4, t: 'translate(7 -5)' }).p('M212 74L204 62C202 50 208 40 214 38V54H224V38C230 40 236 50 234 62L226 74V152C238 158 242 176 234 188L224 178V168H214V178L204 188C196 176 200 158 212 152Z', p.lin(200, 0, 240, 0, [0, '#ffffff'], [0.5, '#a5b1b8'], [1, '#4b565e']));
    // Pliers
    p.p('M276 44C270 90 284 120 296 138L290 168L300 194L306 160L312 194L322 168L316 138C328 120 342 90 336 44H324C326 84 316 110 306 122C296 110 286 84 288 44Z', '#0d1c28', { o: 0.4, t: 'translate(7 -5)' }).p('M276 44C270 90 284 120 296 138L300 130C292 110 286 84 288 44ZM336 44C342 90 328 120 316 138L312 130C320 110 326 84 324 44Z', p.lin(270, 0, 342, 0, [0, '#ffb27a'], [0.5, '#e8702a'], [1, '#8a3a0c'])).p('M294 128H318L324 166L312 196L307 160H305L300 196L288 166Z', p.lin(288, 0, 324, 0, [0, '#ffffff'], [0.5, '#8d9aa3'], [1, '#39434a'])).e(306, 142, 7, 7, '#39434a').e(305, 143, 4, 4, '#e9eef0');
    // Tape
    p.p('M358 60H400V104H358Z', '#0d1c28', { o: 0.4, t: 'translate(7 -5)' }).p('M362 58H396Q402 58 402 64V98Q402 106 394 106H368Q358 106 358 96V62Q358 58 362 58Z', p.lin(358, 106, 402, 58, [0, '#ffe08a'], [0.5, '#f0b01c'], [1, '#a86a08'])).e(380, 82, 13, 13, '#1c2429').p('M362 106H376V178H362Z', p.lin(362, 0, 376, 0, [0, '#fff3c4'], [1, '#e6c43a'])).l('M362 118H369M362 130H372M362 142H369M362 154H372M362 166H369', '#1c2429', 2).p('M360 176H378V182H360Z', '#8d9aa3');
  });
});

/** The table for the fast: an empty plate, clean cutlery, an empty glass. */
export const legeTafel = teken('lege-tafel', (p) => {
  const r = kijk(440, 200, 40, { hoek: 6, neer: 30, ver: 1500 }, [10, 470, 440]);
  kist(p, r, [0, 0, 0], 440, 200, 34, '#c98f55');
  p.op(bovenop(r, 34.5), () => { for (let i = 0; i < 14; i++) p.l(`M4 ${8 + i * 14}C120 ${2 + i * 14} 300 ${16 + i * 14} 436 ${6 + i * 14}`, '#8a5a2c', 1.8, { o: 0.42 }); });
  const [x, y] = r(196, 96, 36);
  p.g(`translate(${x - 125} ${y - 146}) scale(.52)`, () => bord(p, 278, () => {}));
  const vork = (a: number, b: number) => { const [u, v] = r(a, b, 36); const [m, n] = r(a, b + 150, 36); p.l(`M${u} ${v}L${m} ${n + 26}`, '#59656d', 9, { t: 'translate(2 4)', o: 0.4 }).l(`M${u} ${v}L${m} ${n + 26}`, '#c3ced4', 7).l(`M${m - 8} ${n}Q${m - 8} ${n + 24} ${m} ${n + 26}Q${m + 8} ${n + 24} ${m + 8} ${n}M${m} ${n}V${n + 24}`, '#c3ced4', 4).l(`M${u - 1} ${v}L${m - 1} ${n + 30}`, '#ffffff', 2); };
  vork(34, 26);
  const [u, v] = r(332, 26, 36); const [m, n] = r(332, 176, 36);
  p.p(`M${m - 6} ${n}C${m + 8} ${n + 4} ${m + 8} ${n + 40} ${m + 5} ${v - 34}H${m - 5}Z`, p.lin(m - 6, 0, m + 8, 0, [0, '#ffffff'], [1, '#8d9aa3'])).l(`M${m} ${v - 34}L${u} ${v}`, '#39434a', 9).l(`M${m - 1.6} ${v - 34}L${u - 1.6} ${v}`, '#8d9aa3', 2.4);
  const [gx, gy] = r(394, 128, 36);
  p.gloed(gx + 6, gy + 4, 36, 9, '#3a240f', 0.6).p(`M${gx - 28} ${gy - 104}L${gx - 20} ${gy}C${gx - 14} ${gy + 8} ${gx + 14} ${gy + 8} ${gx + 20} ${gy}L${gx + 28} ${gy - 104}Z`, p.lin(gx - 28, 0, gx + 28, 0, [0, '#e8f6fd', 0.8], [0.4, '#ffffff', 0.4], [1, '#a9cbd9', 0.75]), { stroke: '#8fb0be', sw: 2 }).e(gx, gy - 104, 28, 8, '#e8f6fd', { o: 0.8, stroke: '#8fb0be', sw: 2 }).e(gx, gy, 18, 5, '#cfe6ef').p(`M${gx - 20} ${gy - 92}L${gx - 14} ${gy - 8}H${gx - 7}L${gx - 11} ${gy - 90}Z`, '#ffffff', { o: 0.85 });
});

/** A low crate of tomatoes, from the front corner; the picked one is drawn by the picture. */
export const tomatenkrat = teken('tomatenkrat', (p) => {
  const r = kijk(420, 200, 90, { hoek: 22, neer: 20, ver: 1500 }, [12, 468, 436]);
  grond(p, r, 420, 200, 228, 50);
  p.op(bovenop(r, 30), () => p.p('M0 0H420V200H0Z', '#123a1c'));
  p.op(voor(r, 88, 0), () => p.p('M0 0H200V88H0Z', '#1f5a2c')); p.op(zij(r, 88, 200), () => p.p('M0 0H420V88H0Z', '#1f5a2c'));
  for (const [j, y] of [150, 54].entries()) for (let i = 0; i < 5; i++) { const [a, b] = r(48 + i * 81, y, 64 + los(i + j * 7, 8)); trostomaat(p, a, b, 44 - (1 - j) * 3, ['#d8301f', '#c92e1e', '#e0402a'][(i + j) % 3], (i + j) % 2 === 0); }
  const rooster = (l: number) => { p.p(`M0 0H${l}V14H0ZM0 72H${l}V88H0Z`, '#4fa85c'); for (let x = 0; x <= l; x += 28) p.p(`M${Math.min(l - 8, x)} 10H${Math.min(l - 8, x) + 8}V76H${Math.min(l - 8, x)}Z`, '#3f8f4c'); p.p(`M0 36H${l}V46H0Z`, '#3f8f4c').l(`M0 2H${l}`, '#a5e0ac', 3); };
  p.op(zij(r, 88, 0), () => { p.p('M0 0H420V88H0Z', '#17401f'); rooster(420); p.p('M170 8H250V34H170Z', '#1c4a26'); });
  p.op(voor(r, 88, 420), () => { p.p('M0 0H200V88H0Z', '#0d3016'); rooster(200); p.p('M0 0H200V88H0Z', '#0d3016', { o: 0.3 }); });
});
export const plukTomaat = teken('pluktomaat', (p) => trostomaat(p, 224, 212, 76, '#d8301f'));
