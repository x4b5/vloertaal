import { Move } from '../kit';
import { plane, r1, teken, tint, vak, type Opt, type Pt } from './teken';

/** Tools and building gear in "Echt licht". */

/** A cordless drill: the chuck, the grip and the battery are what tells it from other machines. */
const machine = (id: string, kleur: string, snoer: boolean) => teken(id, (p) => {
  p.grond(300, 424, 140, 18, 0.4);
  // bit
  p.p('M22 158L40 148H132V168H40Z', p.lin(0, 146, 0, 170, [0, '#eef2f4'], [0.5, '#a9b3ba'], [1, '#5f6a72']));
  // chuck
  const chuck = 'M126 142L150 122H206V194H150L126 174Z';
  p.p(chuck, p.lin(0, 120, 0, 196, [0, '#5b646b'], [0.3, '#3a4248'], [1, '#171b1e']));
  for (let y = 130; y < 192; y += 8) p.l(`M158 ${y}H198`, '#0f1214', 2.6, { o: 0.7 }).l(`M158 ${y + 2.6}H198`, '#7b858c', 1.2, { o: 0.6 });
  // collar
  p.p('M204 112H236V206H204Z', p.lin(0, 112, 0, 206, [0, '#59636a'], [0.3, '#30383e'], [1, '#121619']));
  p.l('M212 114V204M220 114V204M228 114V204', '#0e1113', 1.8, { o: 0.6 });
  // body
  const body = 'M234 106C250 98 280 96 320 96H376C404 96 420 112 422 140C424 166 420 188 408 202C400 212 390 216 384 220L396 340H312L296 236C288 224 270 216 234 212Z';
  p.p(body, p.lin(0, 96, 0, 350, [0, tint(kleur, 0.25)], [0.2, kleur], [0.5, tint(kleur, -0.2)], [1, tint(kleur, -0.5)]));
  p.in(body, () => {
    p.p('M240 104C290 98 350 98 400 106C410 112 414 120 416 130C380 116 300 112 240 118Z', '#9fd3ec', { o: 0.55 });
    // rubber grip
    p.p('M330 214C350 210 372 214 392 204L436 190V360H352C350 300 342 250 330 214Z', p.lin(330, 0, 400, 0, [0, '#2c343a'], [0.5, '#3b444b'], [1, '#14181b']));
    for (let i = 0; i < 8; i++) p.l(`M${356 + i * 1} ${244 + i * 11}L${384 + i * 1.2} ${240 + i * 11}`, '#12161a', 3, { o: 0.8 });
    p.p('M418 90H380C396 110 400 160 392 214L440 200V90Z', tint(kleur, -0.6), { o: 0.55 });
    // vents
    for (let i = 0; i < 4; i++) p.l(`M${350 + i * 11} 128V166`, '#0c2c40', 5).l(`M${352.6 + i * 11} 129V165`, tint(kleur, 0.4), 1.2, { o: 0.7 });
    p.l('M234 196C260 198 292 204 306 226', tint(kleur, -0.55), 2.4);
  });
  // selector switch on top
  p.p('M286 88H322Q326 88 326 92V99H282V92Q282 88 286 88Z', '#23292e');
  // label plate
  p.p('M250 136H334V164H250Z', '#f2f4f5').p('M250 136H334V141H250Z', '#e8a92c').l('M258 151H304M258 157H290', '#51606a', 2.6);
  // trigger
  p.p('M300 226C286 230 280 242 284 258C286 270 292 280 302 284L314 282L306 230Z', p.lin(280, 0, 314, 0, [0, '#e05a3c'], [1, '#8f2d18']));
  p.p('M322 212L302 216L306 232Z', '#15191c');
  if (snoer) {
    // With a cord: the foot of the grip, the cable, the side handle behind the chuck
    p.p('M308 334H402L400 352Q398 362 386 362H326Q312 362 310 352Z', '#1c2226').l('M352 358C350 410 400 430 440 404S470 330 480 320', '#14181b', 13).l('M349 360C347 408 398 424 437 400S466 328 478 318', '#6b777f', 3.4).p('M342 356H364L361 392H345Z', '#2b343a');
    p.p('M202 200H238V222H202Z', '#2b343a').p('M208 220H232L236 320Q236 332 220 332T204 320Z', p.buis('#39434b', 204, 0, 236, 0));
    for (let y = 236; y < 320; y += 11) p.l(`M207 ${y}H233`, '#0f1417', 3, { o: 0.7 });
    return;
  }
  // battery
  p.p('M306 334H402L406 352H304Z', '#1c2226');
  const bat = 'M268 352H414Q424 352 425 362L428 408Q428 420 416 420H266Q254 420 255 408L258 362Q259 352 268 352Z';
  p.p(bat, p.lin(0, 352, 0, 420, [0, '#4b555c'], [0.2, '#2e363c'], [1, '#14181b'])).p('M268 354H414Q420 354 422 360H262Q264 354 268 354Z', '#8b969d', { o: 0.5 });
  p.p('M276 374H352V402H276Z', kleur);
  p.text(314, 396, 21, '18V', '#ffffff');
  for (let i = 0; i < 4; i++) p.e(372 + i * 12, 388, 3.6, 3.6, i < 3 ? '#7fd36b' : '#59636a');
});

/** The flutes of the bit, long enough to run along it while it turns. */
const groeven = teken('boormachine-groeven', (p) => {
  for (let x = -58; x < 122; x += 17) p.p(`M${x} 148H${x + 7}L${x + 17} 168H${x + 9}Z`, '#4d5860', { o: 0.75 });
});
const boorIn = (naam: string, kleur: string, snoer = false) => {
  const art = machine(naam, kleur, snoer);
  return () => (
    <g>
      <clipPath id={`${naam}-boor`}><path d="M9 38.4L11 37H31.5V42H11Z" /></clipPath>
      {art()}
      <g clipPath={`url(#${naam}-boor)`}>
        <Move kind="slow" dx={-24}>{groeven()}</Move>
      </g>
    </g>
  );
};
export const boormachine = boorIn('boormachine', '#2476a8', true);
export const accuboor = boorIn('accuboor', '#e8702a');
export const boor = boorIn('boormachine-geel', '#e6ac1c');

export const ladder = teken('ladder', (p) => {
  // wall
  const W = plane([300, 30], [448, 52], [448, 432], [300, 444]);
  p.grond(230, 440, 206, 16, 0.35);
  p.p(vak(W, 0, 0, 1, 1), '#c9b8a4');
  const cols = ['#a9553d', '#b5604a', '#9c4a35', '#b86a50', '#a35140'];
  let k = 0;
  const N = 17;
  for (let i = 0; i < N; i++) {
    const v = i / N;
    for (let j = -1; j < 4; j++) {
      const u0 = j / 3.2 + (i % 2 ? 0.156 : 0),
        u1 = u0 + 1 / 3.2;
      const a = Math.max(0, u0 + 0.008),
        b = Math.min(1, u1 - 0.008);
      if (b - a < 0.02) continue;
      k = (k * 7 + 3 + j + i) % 5;
      p.p(vak(W, a, v + 0.005, b, v + 1 / N - 0.005, 0.006, 0.006), cols[k]).p(vak(W, a, v + 0.005, b, v + 0.013), '#d58a6c', { o: 0.55 });
    }
  }
  p.p(vak(W, 0, 0, 1, 1), p.lin(300, 0, 448, 0, [0, '#2a120a', 0], [1, '#2a120a', 0.35]));
  // wall end (thickness)
  // ladder shadow on wall
  p.p('M300 92L322 62L342 66L300 128Z', '#2a120a', { o: 0.3 });
  // ladder: rails from foot to top; two rails in perspective
  const A0: Pt = [84, 430];
  const A1: Pt = [262, 40];
  const B0: Pt = [166, 440];
  const B1: Pt = [330, 46];
  const at = (P: Pt, Q: Pt, t: number): Pt => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const bar = (P: Pt, Q: Pt, w: number, f: string, x: Opt = {}) => {
    const dx = Q[0] - P[0],
      dy = Q[1] - P[1],
      l = Math.hypot(dx, dy),
      nx = ((-dy / l) * w) / 2,
      ny = ((dx / l) * w) / 2;
    p.p(`M${r1(P[0] + nx)} ${r1(P[1] + ny)}L${r1(Q[0] + nx)} ${r1(Q[1] + ny)}L${r1(Q[0] - nx)} ${r1(Q[1] - ny)}L${r1(P[0] - nx)} ${r1(P[1] - ny)}Z`, f, x);
  };
  for (let i = 1; i <= 11; i++) {
    const t = i / 12 + 0.0;
    const a = at(A0, A1, t),
      b = at(B0, B1, t);
    bar([a[0], a[1]], [b[0], b[1]], 13, p.lin(0, (a[1] + b[1]) / 2 - 7, 0, (a[1] + b[1]) / 2 + 8, [0, '#f4f7f8'], [0.4, '#c3ccd2'], [0.45, '#98a3ab'], [1, '#66727b']));
  }
  for (const [P, Q] of [
    [A0, A1],
    [B0, B1],
  ]) {
    const dx = Q[0] - P[0],
      dy = Q[1] - P[1],
      l = Math.hypot(dx, dy);
    const nx = (-dy / l) * 11,
      ny = (dx / l) * 11;
    const mx = (P[0] + Q[0]) / 2,
      my = (P[1] + Q[1]) / 2;
    bar(P, Q, 20, p.lin(mx - nx, my - ny, mx + nx, my + ny, [0, '#f7f9fa'], [0.3, '#cdd5da'], [0.34, '#aab5bc'], [0.7, '#bcc6cc'], [0.74, '#87939b'], [1, '#69757e']));
    p.p(`M${Q[0] - 9} ${Q[1] - 1}L${Q[0] + 9} ${Q[1] + 6}L${Q[0] + 13} ${Q[1] - 5}Q${Q[0] + 2} ${Q[1] - 14} ${Q[0] - 5} ${Q[1] - 11}Z`, '#2a3137');
    for (let i = 1; i <= 11; i++) {
      const c = at(P, Q, i / 12);
      p.e(c[0], c[1], 3, 3, '#5e6a73');
    }
    p.p(`M${P[0] - 13} ${P[1] - 14}L${P[0] + 12} ${P[1] - 5}L${P[0] + 14} ${P[1] + 8}H${P[0] - 20}Z`, '#23292e');
  }
});
