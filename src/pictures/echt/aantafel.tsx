import { Hand, PAL, SKIN, type HandPose } from '../kit';
import { blok, teken, type Stop } from './teken';

/**
 * Sitting at a table, close by (27 December 2026, the owner about the sitting people: "deze moeten nog
 * beter"). We look a little down on the table top: its far edge lies at y 86, it comes toward us and runs
 * out of the picture. The back of a chair stands behind the shoulders and the forearms lie on the table.
 */

const HOUT: Stop[] = [[0, '#b98550'], [0.25, '#d9ab74'], [1, '#e8c08a']];

/** The table top: far edge from x 4 to 116 at y 86, its near edge at y 114. */
export const tafelvlak = teken('tafelvlak', (p) => {
  const v = 'M34 344H446L500 456H-20Z';
  p.p(v, p.lin(0, 344, 0, 456, ...HOUT));
  p.v(v, 'none', () => {
    for (const [a, b] of [[34, -20], [137, 110], [240, 240], [343, 370], [446, 500]]) p.l(`M${a} 344L${b} 456`, '#8a5a2c', 2.4, { o: 0.45 });
    for (const [x, y, w] of [[60, 356, 60], [160, 362, 50], [262, 354, 60], [360, 366, 56], [40, 384, 60], [150, 392, 70], [270, 382, 70], [392, 396, 60], [20, 420, 80], [140, 432, 80], [262, 418, 90], [390, 434, 80]]) p.l(`M${x} ${y}C${x + w * 0.3} ${y - 4} ${x + w * 0.6} ${y + 5} ${x + w} ${y}M${x + 8} ${y + 7}C${x + w * 0.4} ${y + 3} ${x + w * 0.6} ${y + 10} ${x + w - 10} ${y + 7}`, '#9a6836', 1.8, { o: 0.4 });
    p.p('M34 344H446L452 358H28Z', '#4d2f16', { o: 0.22 });
  });
  p.l('M34 345H446', '#fff0d6', 2.4, { o: 0.7 }).p('M-20 456H500V480H-20Z', p.lin(0, 456, 0, 480, [0, '#a87440'], [1, '#7a4f28'])).l('M-20 457H500', '#fff0d6', 3, { o: 0.75 });
});

/** The back of a chair, its top edge's middle at (0, 0), 200 wide: bent blue plastic with a grip. */
const rugsteun = (id: string, a: string, b: string, c: string, d0: string) => teken(id, (p) => {
  const d = 'M-92 24C-90 6 -80 0 -62 -2C-22 -8 22 -8 62 -2C80 0 90 6 92 24L100 210H-100Z';
  p.p(d, d0, { t: 'translate(5 4)' }).p(d, p.lin(-100, 0, 100, 0, [0, a], [0.25, b], [0.75, c], [1, d0])).l('M-78 36C-40 26 40 26 78 36', d0, 3, { o: 0.45 }).l('M-84 18C-80 6 -72 4 -60 2C-22 -4 22 -4 60 2', '#cfe8fa', 4, { o: 0.75 });
});
export const leuning = rugsteun('leuning', '#5fa8e2', '#3a86c8', '#2a6fae', '#143c66');
export const leuningLeer = rugsteun('leuning-leer', '#6c7a84', '#3f4b53', '#262f35', '#0d1114');

type P2 = [number, number];
const n1 = (v: number) => Math.round(v * 10) / 10;

/** A sleeved arm in one piece, from the shoulder round the elbow to the hand: no joint shows. `w` is its width at the shoulder. */
export function Mouwarm({ from, elbow, to, w = 14, pose, rotate, scale = 0.5, mirror, skin = SKIN.henk, sleeve }: {
  from: P2; elbow: P2; to: P2; w?: number; pose: HandPose; rotate: number; scale?: number; mirror?: boolean; skin?: [string, string]; sleeve: [string, string];
}) {
  const u = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const a = u(from, elbow), b = u(elbow, to);
  // The outer side is the one away from the bend
  const k = a[0] * b[1] - a[1] * b[0] > 0 ? 1 : -1;
  const na: P2 = [a[1] * k, -a[0] * k], nb: P2 = [b[1] * k, -b[0] * k];
  const q = (c: P2, n: P2, s: number, d: P2, t: number) => `${n1(c[0] + n[0] * s + d[0] * t)} ${n1(c[1] + n[1] * s + d[1] * t)}`;
  const [h0, h1, h2] = [w / 2, w * 0.46, w * 0.36];
  const bis: P2 = u([0, 0], [na[0] + nb[0], na[1] + nb[1]]);
  const d = `M${q(from, na, h0, a, 0)}L${q(elbow, na, h1, a, -h1 * 0.7)}C${q(elbow, na, h1, a, h1 * 0.5)} ${q(elbow, nb, h1, b, -h1 * 0.5)} ${q(elbow, nb, h1, b, h1 * 0.7)}L${q(to, nb, h2, b, 0)}L${q(to, nb, -h2, b, 0)}L${q(elbow, nb, -h1, b, h1 * 1.1)}Q${q(elbow, bis, -h1 * 1.05, a, 0)} ${q(elbow, na, -h1, a, -h1 * 1.1)}L${q(from, na, -h0, a, 0)}C${q(from, na, -h0 * 0.9, a, -h0 * 1.25)} ${q(from, na, h0 * 0.9, a, -h0 * 1.25)} ${q(from, na, h0, a, 0)}Z`;
  const rand = `M${q(from, na, h0, a, h0 * 1.2)}L${q(elbow, na, h1, a, -h1 * 0.7)}C${q(elbow, na, h1, a, h1 * 0.5)} ${q(elbow, nb, h1, b, -h1 * 0.5)} ${q(elbow, nb, h1, b, h1 * 0.7)}L${q(to, nb, h2, b, 0)}M${q(to, nb, -h2, b, 0)}L${q(elbow, nb, -h1, b, h1 * 1.1)}Q${q(elbow, bis, -h1 * 1.05, a, 0)} ${q(elbow, na, -h1, a, -h1 * 1.1)}L${q(from, na, -h0, a, h0 * 0.6)}`;
  const i = (s: number, t: number, e: number) => `M${q(elbow, bis, -h1 * 0.95, b, t)}Q${q(elbow, bis, -h1 * 0.3, b, t + s)} ${q(elbow, bis, h1 * e, b, t + s * 2)}`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill={sleeve[0]} />
      <path className="pic-fine" d={rand} fill="none" stroke={sleeve[1]} strokeWidth=".7" />
      <path className="pic-fine" d={`${i(1.6, 0.6, 0.35)}${i(-1, -0.6, 0.2)}${i(3, 2.6, 0.05)}`} fill="none" stroke={sleeve[1]} strokeWidth="1" />
      <Hand pose={pose} x={to[0]} y={to[1]} rotate={rotate} scale={scale} mirror={mirror} skin={skin} sleeve={sleeve} arm={4} />
    </g>
  );
}

/** The soft shadow of a forearm or a thing on the table. */
export const Tafelschaduw = ({ x, y, rx, ry = 2 }: { x: number; y: number; rx: number; ry?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={PAL.brown} opacity=".28" />;

/** The top of a table with a checked cloth, the same place as `tafelvlak`. */
export const kleedvlak = teken('kleedvlak', (p) => {
  const v = 'M34 344H446L500 456H-20Z', rok = 'M-20 456H500V480H-20Z';
  p.p(v, p.lin(0, 344, 0, 456, [0, '#e6e2da'], [0.3, '#fffdf8'], [1, '#ffffff']));
  p.v(v, 'none', () => {
    for (let i = 0; i < 10; i++) { const a = 38 + i * 41.2, b = -15 + i * 52; p.p(`M${a.toFixed(1)} 344H${(a + 20.6).toFixed(1)}L${b + 26} 456H${b}Z`, '#cf3b2a', { o: 0.5 }); }
    for (const [y, h] of [[348, 8], [365, 11], [388, 14], [417, 17], [449, 8]]) p.p(blok(-20, y, 520, h), '#cf3b2a', { o: 0.5 });
    p.p('M34 344H446L452 358H28Z', '#4d120a', { o: 0.2 });
  });
  p.p(rok, '#e6e2da'); p.v(rok, 'none', () => { for (let i = 0; i < 10; i++) p.p(`M${-15 + i * 52} 456h26v24h-26Z`, '#cf3b2a', { o: 0.55 }); p.p('M-20 456H500V480H-20Z', '#4d120a', { o: 0.14 }); }).l('M-20 456H500', '#ffffff', 3, { o: 0.8 });
});

/** A mug that stands on the table, the middle of its foot at (0, 0): 60 wide, 66 high. */
const mok = (id: string, a: string, b: string, c: string) => teken(id, (p) => {
  p.e(6, 0, 40, 8, '#4d2f16', { o: 0.3 }).l('M28 -52C54 -56 54 -16 25 -18', c, 11).l('M28 -53C51 -56 51 -18 25 -20', b, 6);
  p.p('M-30 -62C-30 -56 30 -56 30 -62L27 -6C26 4 -26 4 -27 -6Z', p.lin(-30, 0, 30, 0, [0, a], [0.4, b], [1, c])).e(0, -62, 30, 8, a).e(0, -61, 26, 6, '#3a2009').e(-4, -60, 16, 3, '#7a4a22').l('M-21 -48L-19 -10', '#ffffff', 5, { o: 0.45 });
});
export const mokRood = mok('mok-rood', '#ff8f80', '#d2362c', '#8d1510');
export const mokBlauw = mok('mok-blauw', '#8fd0f6', '#2f8fd4', '#12578a');
export const mokWit = mok('mok-wit', '#ffffff', '#eef1f2', '#a9b5bb');
export const mokOranje = mok('mok-oranje', '#ffbe88', '#ee7a22', '#a84a08');

/** A sheet of paper on the table, its middle at (0, 0), seen as the table is. */
export const tafelblad = teken('tafelblad', (p) => {
  p.p('M-58 -22H54L70 24H-70Z', '#4d2f16', { o: 0.3, t: 'translate(3 4)' }).p('M-58 -22H54L70 24H-70Z', p.lin(-60, -22, 60, 24, [0, '#ffffff'], [1, '#e3e8ea'])).l('M-44 -12H16M-47 -3H40M-50 6H26M-53 15H10', '#8b98a0', 3.4);
});

/** Two knees of somebody who sits facing us, in trousers: the thighs come toward us, the shins go down. 150 wide, the lap at y 0. */
const schoot = (id: string, a: string, b: string, c: string) => teken(id, (p) => {
  for (const s of [-1, 1]) p.g(s > 0 ? '' : 'scale(-1 1)', () => {
    p.p('M2 -6C24 -16 58 -14 70 6C80 24 80 44 74 60L70 130H16L10 56C4 40 2 20 2 -6Z', p.lin(2, -10, 78, 60, s < 0 ? [0, b] : [0, a], [0.5, b], [1, c]));
    p.p('M12 26C26 12 58 12 70 28C76 44 70 56 58 60C40 66 20 60 14 48C11 40 10 34 12 26Z', a, { o: 0.45 }).l('M16 58C32 70 56 68 70 56M20 70C34 78 52 77 66 68', c, 3, { o: 0.65 });
  });
  p.p('M-6 -8H6L10 130H-10Z', c, { o: 0.75 });
});
export const schootNavy = schoot('schoot-navy', '#5f7fae', '#34507c', '#1a2c4a');
export const schootRood = schoot('schoot-rood', '#ff9a78', '#dc5434', '#8a2a12');

/** A purple sofa from the front: a high back in two cushions, round arms; the seat runs out of the picture at the bottom. */
export const zitbank = teken('zitbank', (p) => {
  p.p('M34 250C34 214 60 200 96 200H384C420 200 446 214 446 250V480H34Z', p.lin(0, 200, 0, 480, [0, '#b98ade'], [0.3, '#8a55b6'], [1, '#54297a'])).p('M52 254C52 230 66 220 90 220H226C234 220 238 224 238 232V420H52ZM242 232C242 224 246 220 254 220H390C414 220 428 230 428 254V420H242Z', p.lin(0, 220, 0, 420, [0, '#c39ae6'], [0.4, '#935dbf'], [1, '#5b2f82'])).l('M70 226H226M256 226H410', '#ecd9fa', 4, { o: 0.6 });
  p.p('M52 416H428V480H52Z', p.lin(0, 416, 0, 480, [0, '#b98ade'], [0.4, '#8a55b6'], [1, '#54297a'])).p('M52 408H428V420H52Z', '#2a1140', { o: 0.35 });
});
/** Its two arms, drawn over who sits on it. */
export const zitbankLeuningen = teken('zitbank-leuningen', (p) => {
  for (const s of [1, -1]) p.g(s > 0 ? '' : 'translate(480 0) scale(-1 1)', () => p.p('M4 330C4 288 68 288 68 332V480H4Z', p.lin(4, 0, 68, 0, [0, '#c39ae6'], [0.45, '#935dbf'], [1, '#54297a'])).p('M10 326C16 300 56 300 62 330C50 316 24 314 10 326Z', '#ecd9fa', { o: 0.55 }));
});

/** Supper on a plate, a little from above, its middle at (0, 0): a cutlet with gravy, potatoes, peas. */
export const avondeten = teken('avondeten', (p) => {
  p.e(3, 9, 84, 32, '#4d120a', { o: 0.25 }).e(0, 4, 80, 30, '#a9b5bb').e(0, 0, 80, 30, p.lin(-80, -30, 80, 30, [0, '#ffffff'], [1, '#dfe6e9'])).e(0, 1, 56, 20, '#cfd8dc').e(0, 3, 55, 19, '#fbfcfc');
  p.p('M-48 2C-46 -12 -26 -16 -10 -12C2 -8 2 4 -8 10C-22 18 -44 16 -48 2Z', p.lin(-48, -14, 0, 14, [0, '#c98a54'], [0.5, '#8f5526'], [1, '#532d10'])).l('M-38 -2L-26 8M-28 -8L-14 6M-18 -11L-6 0', '#3a1c08', 3, { o: 0.6 });
  for (const [x, y] of [[14, -8], [28, -5], [20, 1]]) p.e(x, y, 11, 8, p.rad(x - 3, y - 4, 13, 11, [0, '#fff3b8'], [0.6, '#eccb62'], [1, '#a8842a']));
  for (let i = 0; i < 16; i++) p.e(4 + (i % 6) * 6.4 + (i % 2) * 2, 9 + Math.floor(i / 6) * 3.6 + (i % 3), 4, 3.6, i % 3 ? '#5fa03a' : '#8cc45a');
});

/** The desk of a control room from behind the operator: a wall of screens (a graph, two tanks with a pipe, bars), a long desk, a keyboard. */
export const bedienpost = teken('bedienpost', (p) => {
  const scherm = (x: number, y: number, w: number, h: number) => p.p(blok(x, y, w, h, 7), '#05080a', { t: 'translate(4 5)' }).p(blok(x, y, w, h, 7), p.lin(x, y, x + w, y + h, [0, '#6c7a84'], [0.3, '#2c363c'], [1, '#0d1114'])).p(blok(x + 7, y + 7, w - 14, h - 14, 3), p.lin(x, y, x + w, y + h, [0, '#17405c'], [1, '#081a28']));
  scherm(14, 34, 146, 104); scherm(320, 34, 146, 104); scherm(166, 22, 148, 116);
  p.l('M28 60H146M28 84H146M28 108H146M52 46V126M88 46V126M124 46V126', '#3f7391', 1.2, { o: 0.7 }).p('M28 114L50 92L70 102L98 62L118 74L146 54V124H28Z', '#7fd45a', { o: 0.2 }).l('M28 114L50 92L70 102L98 62L118 74L146 54', '#8fe066', 5);
  for (const [x, h, c] of [[338, 40, '#5fc4f4'], [364, 62, '#ffa552'], [390, 30, '#8fe066'], [416, 50, '#5fc4f4']] as const) p.p(blok(x, 122 - h, 18, h, 2), c); p.l('M332 123H452', '#a9d3ea', 2);
  p.l('M212 72H268', '#5fc4f4', 7); for (const [x, v] of [[184, 58], [256, 78]]) p.p(blok(x, 44, 38, 66, 8), '#dcecf4').p(blok(x + 3, v, 32, 107 - v, 5), p.lin(x, 0, x + 38, 0, [0, '#7cd0fa'], [1, '#1f7ac0'])); p.e(239, 72, 8, 8, '#ff5a46').l('M184 122H296', '#8fe066', 4, { dash: '18 8' });
  for (const [x, w] of [[14, 146], [320, 146], [166, 148]]) p.p(`M${x + 7} ${41}H${x + w * 0.5}L${x + 7} ${110}Z`, '#ffffff', { o: 0.07 });
  p.p('M78 138H98L104 226H72ZM230 138H250L256 226H224ZM382 138H402L408 226H376Z', p.lin(0, 138, 0, 226, [0, '#0d1114'], [1, '#4a565e'])); for (const x of [88, 240, 392]) p.e(x, 226, 34, 5, '#20292e');
  p.p('M40 214H440L468 268H12Z', p.lin(0, 214, 0, 268, [0, '#b98550'], [1, '#e8c08a'])).p('M12 268H468V290H12Z', p.lin(0, 268, 0, 290, [0, '#a87440'], [1, '#6b4422'])).l('M12 269H468', '#fff0d6', 2.4, { o: 0.8 });
  p.p('M34 290H56V424H34ZM424 290H446V424H424Z', p.lin(0, 290, 0, 424, [0, '#59666e'], [1, '#b4c0c6']));
  p.p('M150 236H330L338 262H142Z', '#14191d').l('M154 242H326M151 249H329M148 256H332', '#aab5bb', 4, { dash: '9 4', cap: 'butt' });
  p.p(blok(384, 238, 60, 20, 3), '#ffffff', { t: 'rotate(4 414 248)' }).p('M52 238H76L74 262H54Z', '#d2362c').e(64, 238, 12, 3, '#3a2009');
});
