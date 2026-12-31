import { PAL } from '../kit';
import { bovenstuk, broek } from './textiel';
import { blok, teken, tint, type Teken } from './teken';

/** Things redrawn in the strict round of 25 December 2026: no plain shapes, the real thing. */

/** A spread between -1 and 1 that is the same each time. */
const ruis = (i: number) => (((Math.sin(i * 127.1) * 43758.5) % 1) + 1) % 1 * 2 - 1;

/** A cotton cloth under a flat hand, seen a little from above: a loose hem and soft folds that run away from the hand. */
const doek = (p: Teken, c: string): void => {
  const d = 'M92 262C120 246 144 252 170 232C202 214 236 226 268 214C300 206 326 220 354 226C376 238 400 246 416 270C404 290 408 312 384 326C352 330 330 350 296 346C262 358 232 344 200 352C166 346 136 352 104 334C108 312 82 290 92 262Z';
  p.p(d, '#1b1410', { o: 0.3, t: 'translate(7 12)' }).p(d, tint(c, -0.5), { t: 'translate(2 7)' });
  p.v(d, p.lin(110, 215, 380, 350, [0, tint(c, 0.32)], [0.5, c], [1, tint(c, -0.28)]), () => {
    for (const [x, y, rx, ry, k, o] of [[150, 300, 60, 16, -0.55, 0.5], [142, 278, 54, 13, 0.6, 0.55], [262, 326, 74, 13, -0.55, 0.45], [268, 304, 70, 11, 0.55, 0.5], [354, 276, 58, 14, -0.55, 0.5], [348, 254, 54, 11, 0.6, 0.5], [236, 246, 46, 12, -0.5, 0.4]] as const) p.gloed(x, y, rx, ry, tint(c, k), o);
    p.p('M100 296C132 304 164 300 206 284C172 312 134 318 102 312ZM206 330C240 330 284 322 326 306C296 334 246 344 208 342ZM318 262C350 270 384 270 412 262C384 286 346 284 320 274Z', tint(c, -0.6), { o: 0.34 }).l('M104 294C136 300 168 296 206 282M210 327C244 326 284 318 324 303M320 260C352 266 384 266 410 258', tint(c, 0.6), 3, { o: 0.6 });
  });
  p.l('M102 327C134 344 166 338 200 344C232 337 262 350 294 338C328 342 350 323 380 319C400 306 396 288 407 271', tint(c, 0.5), 2.2, { dash: '6 5', o: 0.7 });
};
export const doekGeel = teken('doekgeel', (p) => doek(p, '#e9b62f'));
export const doekRood = teken('doekrood', (p) => doek(p, '#c23a30'));

/** Work trousers with the orange chainsaw panels on the front of the legs. */
export const zaagbroek = teken('zaagbroek', (p) => broek(p, {
  c: '#4a565f',
  op: (q) => {
    for (const k of [1, -1]) q.g(k > 0 ? undefined : 'translate(480 0) scale(-1 1)', () => {
      const d = 'M146 150C174 164 208 166 236 158L230 236L214 414C188 420 158 420 130 412C126 330 134 230 146 150Z';
      q.v(d, q.lin(130, 0, 236, 0, [0, k > 0 ? '#c9611a' : '#8f3f0e'], [0.35, k > 0 ? '#f59a48' : '#dd7426'], [0.7, '#e2741f'], [1, '#a34a10']), () => {
        q.p('M218 214C186 236 160 242 136 240C160 252 190 250 222 232ZM212 316C184 334 156 338 128 330C154 348 188 344 214 330Z', '#6b2c08', { o: 0.45 }).l('M206 210C186 224 166 228 144 226M204 312C184 326 160 330 134 324', '#ffd0a0', 4, { o: 0.4 });
      });
      q.l('M150 156C176 168 208 170 232 162M136 406C160 413 188 413 210 408', '#ffd9b0', 2.6, { dash: '7 4', o: 0.9 });
    });
    // The safety badge on the thigh
    q.p(blok(152, 176, 46, 34, 3), '#f2f5f6').p('M175 180L190 206H160Z', '#f0c02c').l('M175 189V198M175 202V203', '#1c2226', 3.4);
  },
}));

/** The winter coat: quilted, long, a hood with a thick fur edge. */
export const parka = teken('parka', (p) => {
  p.p('M166 104C150 44 186 4 240 4C294 4 330 44 314 104C296 128 184 128 166 104Z', p.lin(160, 10, 320, 110, [0, '#6cae7a'], [0.5, '#3f8a4f'], [1, '#1c4a28']));
  p.g('translate(0 26)', () => bovenstuk(p, { c: '#3a8049', sluit: 'rits', hals: 'col', gewatteerd: true, zakken: 'steek' }));
  p.p('M192 108C178 66 204 36 240 36C276 36 302 66 288 108C274 122 206 122 192 108Z', p.lin(0, 36, 0, 120, [0, '#16301d'], [1, '#2c4a33']));
  let d = ''; let l = '';
  for (let i = 0; i < 150; i++) {
    const a = Math.PI * (0.86 + (i / 149) * 1.28);
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const r = 46 + (ruis(i) + 1) * 7;
    const [x, y] = [240 + c * r, 84 + s * r * 0.98];
    const t = `M${x.toFixed(1)} ${y.toFixed(1)}q${(c * 9 + s * 6).toFixed(1)} ${(s * 9 - c * 6).toFixed(1)} ${(c * 17 + ruis(i + 9) * 9).toFixed(1)} ${(s * 17 + ruis(i + 4) * 9).toFixed(1)}`;
    if (i % 3) d += t; else l += t;
  }
  p.l('M194 106C178 62 206 30 240 30C274 30 302 62 286 106', '#a98458', 24).l(d, '#c9a878', 4.6).l(l, '#f0dcb6', 3.4);
});

/** The air cushions of a parcel: see-through film with a flat welded edge, blown up in the middle. */
const kussen = (p: Teken, x: number, y: number, a: number, s = 1) => p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => {
  p.p('M-66 -42L66 -42L66 42L-66 42Z', p.lin(-66, -42, 66, 42, [0, '#f4fbfe', 0.9], [0.5, '#cfe6f1', 0.85], [1, '#a4c8da', 0.9]), { stroke: '#8fb3c6', sw: 1.6 });
  p.p('M-52 -30C-30 -40 30 -40 52 -30C60 -14 60 14 52 30C30 40 -30 40 -52 30C-60 14 -60 -14 -52 -30Z', p.lin(-40, -38, 40, 38, [0, '#ffffff', 0.95], [0.4, '#d9edf6', 0.9], [0.8, '#a9cfe2', 0.9], [1, '#d3eaf4', 0.95]));
  p.l('M-52 -30L-38 -20M52 -30L38 -20M-52 30L-40 20M52 30L40 20M-20 -36L-16 -26M18 36L14 26', '#7ea9bf', 2, { o: 0.7 }).p('M-42 -20C-26 -29 0 -31 16 -29C2 -23 -24 -19 -38 -10Z', '#ffffff', { o: 0.95 }).l('M44 8C42 18 36 23 26 26', '#ffffff', 4, { o: 0.8 });
});
export const kussensAchter = teken('kussens-achter', (p) => { for (const [x, y, a] of [[176, 196, -14], [306, 190, 12], [238, 168, -4]] as const) kussen(p, x, y, a, 0.9); });
export const kussensVoor = teken('kussens-voor', (p) => { for (const [x, y, a] of [[152, 236, 8], [326, 232, -10], [234, 232, -3]] as const) kussen(p, x, y, a, 0.92); });
export const kussenLos = teken('kussen-los', (p) => { p.grond(420, 424, 62, 8, 0.35); kussen(p, 420, 396, -6, 0.72); });

/** Fireworks over the roofs: thin sparks that fall and fade. */
export const vuurwerk = teken('vuurwerk', (p) => {
  const lucht = blok(36, 28, 408, 300, 14);
  p.v(lucht, p.lin(0, 28, 0, 328, [0, '#0b1430'], [0.7, '#24366a'], [1, '#4a4f86']), () => {
    for (const [x, y, r, c, w] of [[150, 126, 84, '#ffcf4a', '#fff4c4'], [326, 110, 72, '#ff6a55', '#ffd9cf'], [250, 206, 50, '#6fc8ff', '#e6f7ff']] as const) {
      p.gloed(x, y, r * 1.3, r * 1.3, c, 0.4);
      let d = ''; let e = '';
      for (let i = 0; i < 34; i++) {
        const a = (i / 34) * Math.PI * 2 + ruis(i) * 0.06;
        const l = r * (0.78 + ruis(i + r) * 0.2);
        const [cx, cy] = [Math.cos(a), Math.sin(a)];
        d += `M${(x + cx * l * 0.24).toFixed(1)} ${(y + cy * l * 0.24).toFixed(1)}Q${(x + cx * l * 0.7).toFixed(1)} ${(y + cy * l * 0.7).toFixed(1)} ${(x + cx * l).toFixed(1)} ${(y + cy * l + l * 0.12).toFixed(1)}`;
        e += `M${(x + cx * l).toFixed(1)} ${(y + cy * l + l * 0.12).toFixed(1)}h.1`;
      }
      p.l(d, c, 2.6, { o: 0.9 }).l(e, w, 5).gloed(x, y, r * 0.3, r * 0.3, '#ffffff', 0.8);
    }
    p.p('M36 328V274L70 248L104 274V262H128V250L168 218L208 250V284L244 262L280 284V246H292V232H304V246L340 218L378 250V276L412 254L444 276V328Z', p.lin(0, 220, 0, 328, [0, '#1a2136'], [1, '#080c18'])).l('M36 274L70 248L104 274M128 250L168 218L208 250L244 262M292 246L340 218L378 250', '#56648f', 2.4, { o: 0.7 });
    for (const [x, y] of [[60, 288], [158, 256], [158, 288], [232, 292], [328, 256], [350, 256], [328, 290], [404, 290]] as const) p.gloed(x + 7, y + 9, 20, 20, '#ffcf6a', 0.5).p(blok(x, y, 14, 18, 1), '#ffd978').l(`M${x + 7} ${y}v18`, '#7a5a20', 1.6);
  });
});
/** A plate of oliebollen: rough fried dough with raisins, icing sugar over it. */
export const oliebollen = teken('oliebollen', (p) => {
  p.grond(240, 446, 150, 12, 0.4);
  p.e(240, 430, 150, 26, p.lin(90, 404, 390, 456, [0, '#ffffff'], [0.6, '#e9eef1'], [1, '#a9b7c0'])).e(240, 425, 118, 17, p.lin(120, 408, 360, 442, [0, '#c3ced5'], [0.5, '#ffffff']));
  const bol = (x: number, y: number, s: number, k: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    const d = 'M-52 8C-60 -10 -44 -22 -40 -36C-28 -52 -10 -44 4 -52C22 -54 32 -40 44 -32C58 -20 50 -4 56 10C54 30 38 36 26 44C8 52 -10 46 -26 44C-42 38 -52 26 -52 8Z';
    p.v(d, p.rad(-16, -24, 88, 84, [0, '#e6a95c'], [0.45, '#b9712c'], [0.8, '#7c4416'], [1, '#4d270b']), () => {
      for (let i = 0; i < 46; i++) p.e(ruis(i + k) * 50, ruis(i + k + 60) * 46, 3 + (i % 4), 2 + (i % 3), i % 2 ? '#5e300e' : '#f0bd78', { o: 0.4 });
      for (const [a, b] of [[-26, 14], [22, 20], [6, -6], [34, -10], [-6, 32]] as const) p.e(a, b, 6.5, 5, '#2a1208').e(a - 2, b - 2, 2, 1.4, '#8a5a3a');
      p.p('M-44 -26C-30 -56 34 -60 48 -24C36 -30 34 -12 22 -20C14 -28 8 -8 -4 -18C-14 -26 -18 -6 -28 -16C-34 -22 -38 -18 -44 -26Z', '#ffffff', { o: 0.92 });
      for (let i = 0; i < 40; i++) p.e(ruis(i + 7 + k) * 46, -26 + ruis(i + k) * 26, 1.8, 1.5, '#ffffff', { o: 0.85 });
    });
  });
  bol(176, 392, 0.9, 1); bol(304, 392, 0.92, 20); bol(240, 400, 1, 40); bol(238, 340, 0.92, 60);
});

/** An old sports shoe from the side: worn toe, loose laces, mud on the sole. */
export const oudeSchoen = teken('oudeschoen', (p) => {
  p.grond(244, 398, 214, 18, 0.42);
  p.p('M34 352C30 376 36 396 54 396H424C444 394 450 376 442 354Z', p.lin(0, 350, 0, 396, [0, '#e6e2d6'], [0.5, '#b9b19d'], [1, '#6f6654']));
  const d = 'M36 356C28 316 34 272 48 236C54 214 66 200 84 198C104 206 126 206 148 194C164 190 176 196 188 208L262 284C300 304 352 304 398 322C430 334 446 348 442 360C300 366 160 364 36 356Z';
  p.v(d, p.lin(60, 200, 300, 372, [0, '#e9ecec'], [0.45, '#c9ced0'], [1, '#8d959a']), () => {
    p.p('M330 300C380 306 430 326 446 366H318C338 346 344 322 330 300Z', p.lin(330, 300, 440, 366, [0, '#a9aeb0'], [1, '#6d7478']));
    p.p('M30 366C30 330 34 300 42 270C66 282 92 286 112 280C118 312 112 344 104 366Z', p.lin(34, 0, 114, 0, [0, '#4f86b5'], [1, '#2a5378']));
    p.p('M120 356C150 310 190 286 226 290C210 306 196 330 190 358Z', '#3a6f9c', { o: 0.9 });
    p.l('M270 292C262 310 264 330 276 346M296 300C288 316 290 334 300 348M318 304C312 320 314 336 322 350', '#59646a', 3.4, { o: 0.6 }).l('M274 292C266 310 268 330 280 346M300 300C292 316 294 334 304 348', '#ffffff', 2.4, { o: 0.6 });
    p.p('M34 362C60 330 96 350 128 336C160 346 190 330 226 348C268 334 300 350 340 340C380 348 420 336 450 356V376H34Z', '#6b4a28', { o: 0.75 });
    for (let i = 0; i < 40; i++) p.e(40 + ((i * 61) % 390), 330 - ((i * 23) % 50), 2 + (i % 4) * 1.3, 1.6 + (i % 3), '#5e3f20', { o: 0.6 });
  });
  // The opening, the tongue and the laces, one end loose
  p.p('M84 198C104 206 126 206 148 194C164 190 176 196 188 208C160 226 118 230 72 214C74 206 78 200 84 198Z', '#2b343a').p('M150 192C162 172 184 166 200 174L212 220L188 212C178 200 166 192 150 192Z', p.lin(150, 170, 212, 220, [0, '#dfe3e4'], [1, '#8d959a']));
  p.l('M180 226L214 206M198 244L232 224M218 262L250 242M238 280L268 260', '#4a3c2c', 12, { o: 0.5, t: 'translate(2 4)' }).l('M180 226L214 206M198 244L232 224M218 262L250 242M238 280L268 260', '#d9d2c2', 9).l('M214 206L198 244M232 224L218 262M250 242L238 280', '#b5ad9b', 6);
  p.l('M268 260C300 244 318 262 340 288C352 304 372 298 384 310', '#8d8674', 7).l('M268 259C300 243 318 261 340 287', '#e6dfcf', 4);
  // Mud caked on the sole
  p.p('M34 368C60 360 80 374 112 366C150 376 190 362 230 374C270 364 300 376 344 366C380 374 420 364 446 370C446 386 440 396 424 397H54C38 396 34 384 34 368Z', p.lin(0, 362, 0, 398, [0, '#7a552e'], [1, '#3a2412']));
  for (const x of [70, 118, 170, 226, 286, 340, 392]) p.p(blok(x, 388, 22, 10, 3), '#2a190c');
});

/** Long hair over the standing dog of dieren.tsx (in its own box): in its own colour, lying back and down, longer under the belly and the tail. */
export const langhaar = teken('langhaar', (p) => {
  const jas = '#b0743c';
  const lok = (x: number, y: number, dx: number, dy: number, b: number) => `M${(x - b).toFixed(0)} ${y.toFixed(0)}q${(dx * 0.2).toFixed(1)} ${(dy * 0.6).toFixed(1)} ${(dx + b).toFixed(1)} ${dy.toFixed(1)}q${(b * 0.4 - dx * 0.2).toFixed(1)} ${(-dy * 0.5).toFixed(1)} ${(b - dx).toFixed(1)} ${(-dy).toFixed(1)}Z`;
  // The plume of the tail, the fringe under the belly, the feathers behind the legs
  for (const [k, n] of [[-0.4, 0], [-0.12, 1], [0.12, 2]] as const) {
    let d = '';
    for (let i = 0; i < 13; i++) d += lok(38 + i * 4.4, 58 + i * 6.4 + n * 2, -10 + ruis(i + n) * 5, 46 - i * 1.6 - n * 9, 6);
    for (let i = 0; i < 17; i++) d += lok(112 + i * 10.4 + n * 3, 192 + Math.sin(i / 5) * 8, -12 + ruis(i + n * 3) * 5, 40 + ruis(i * 3 + n) * 8 - n * 9, 8);
    for (let i = 0; i < 6; i++) d += lok(80 + i * 3, 176 + i * 11, -14 + ruis(i + n) * 4, 30 - n * 5, 6);
    p.p(d, tint(jas, k));
  }
  // Hairs over the whole side, light on the back, darker below
  for (let r = 0; r < 6; r++) {
    let [d, e] = ['', ''];
    for (let i = 0; i < 26; i++) {
      const x = 98 + i * 8.3 + ruis(i + r * 30) * 5;
      const y = 122 + r * 15 + ruis(i * 7 + r) * 7;
      const h = `M${x.toFixed(0)} ${y.toFixed(0)}q${(-6 + ruis(i) * 2).toFixed(1)} 9 ${(-17 + ruis(i + r) * 5).toFixed(1)} ${(20 + ruis(i + 5) * 5).toFixed(1)}`;
      if ((i + r) % 2) d += h; else e += h;
    }
    p.l(d, tint(jas, -0.34 - r * 0.02), 2.6, { o: 0.5 }).l(e, tint(jas, 0.4 - r * 0.06), 2.6, { o: 0.6 });
  }
  // The soft hair on the chest
  let borst = '';
  for (let i = 0; i < 22; i++) borst += `M${(318 + ruis(i) * 9 - (i % 4) * 4).toFixed(0)} ${(138 + (i % 11) * 5).toFixed(0)}q-2 10 ${(-9 + ruis(i + 3) * 4).toFixed(0)} 22`;
  p.l(borst, tint(jas, 0.6), 3, { o: 0.7 });
});

/** The belt with the heart behind it: shirt, belt, jeans, as you see them on a person. */
export const hartRiem = teken('hartriem', (p) => {
  p.p('M96 20C150 34 330 34 384 20C376 90 376 150 386 214H94C104 150 104 90 96 20Z', p.lin(96, 0, 384, 0, [0, '#ffffff'], [0.4, '#e4eaed'], [1, '#9fadb6']));
  p.p('M150 30C160 90 150 150 128 208C146 160 150 90 142 30ZM340 28C330 90 344 150 360 208C334 160 326 90 334 28ZM236 34C232 90 236 150 228 212C246 150 246 90 246 34Z', '#50616c', { o: 0.3 }).l('M240 34V206', '#8b9aa4', 3);
  for (const y of [70, 122]) p.e(240, y, 7, 7, p.rad(238, y - 2, 9, 9, [0, '#ffffff'], [1, '#93a7b2']));
  p.p('M88 220C180 236 300 236 392 220C406 300 410 390 412 462H262C256 410 250 370 240 340C230 370 224 410 218 462H68C70 390 74 300 88 220Z', p.lin(70, 0, 412, 0, [0, '#4f7fb0'], [0.35, '#2f5f92'], [1, '#143352']));
  p.p('M104 254C108 296 140 316 178 312L186 256ZM376 254C372 296 340 316 302 312L294 256Z', '#0f2a46', { o: 0.4 }).l('M108 256C112 292 142 308 176 306M372 256C368 292 338 308 304 306M240 258V338M250 260C254 290 252 314 244 330', '#e2a44a', 2.6, { dash: '7 4' });
  p.p('M210 344C180 356 140 360 100 350C140 372 180 372 212 358ZM270 344C300 356 340 360 380 350C340 372 300 372 268 358Z', '#0f2a46', { o: 0.4 });
  // The heart, half behind the belt
  p.p('M312 236C262 204 246 176 252 150C258 122 294 118 312 146C330 118 366 122 372 150C378 176 362 204 312 236Z', '#0e2236', { o: 0.35, t: 'translate(6 8)' }).p('M312 236C262 204 246 176 252 150C258 122 294 118 312 146C330 118 366 122 372 150C378 176 362 204 312 236Z', p.rad(288, 146, 100, 110, [0, '#ff8d7d'], [0.4, '#d93a30'], [1, '#8a1510'])).p('M264 150C266 136 282 130 292 138C282 142 272 152 270 168C266 164 263 157 264 150Z', '#ffffff', { o: 0.6 });
  // The leather belt in its loops, with the buckle
  p.p('M82 202C180 220 300 220 398 202L402 244C300 262 180 262 78 244Z', '#0e1a26', { o: 0.4, t: 'translate(0 8)' }).p('M82 202C180 220 300 220 398 202L402 244C300 262 180 262 78 244Z', p.lin(0, 204, 0, 256, [0, '#a06a3c'], [0.4, '#7a4a24'], [1, '#43240f'])).l('M86 210C180 227 300 227 394 210M82 237C180 254 300 254 398 237', '#d9a86c', 2.4, { dash: '8 5', o: 0.8 });
  for (const x of [120, 356]) p.p(blok(x, 200, 16, 58, 3), p.lin(x, 0, x + 16, 0, [0, '#5b8bbc'], [1, '#1d4468']));
  p.p(`${blok(170, 200, 76, 64, 9)}${blok(184, 213, 48, 38, 4)}`, p.lin(170, 200, 246, 264, [0, '#fff3c4'], [0.4, '#d9a52e'], [1, '#7a5510'])).p(blok(184, 213, 48, 38, 4), '#6b4020').p(blok(204, 227, 38, 9, 4), p.lin(0, 227, 0, 236, [0, '#ffe9a8'], [1, '#8f6a1a']));
  for (const x of [274, 300, 326]) p.e(x, 233, 4, 4.6, '#241208');
});

/** The rim close by: a lever hooks under the bead of the tyre and lifts it over the edge. */
const lichtband = teken('bandlichten', (p) => {
  const boog = (r: number) => `M${240 - r} 560A${r} ${r} 0 0 1 ${240 + r} 560`;
  p.v('M20 40H460V440H20Z', 'none', () => {
    for (let i = 0; i < 17; i++) { const a = Math.PI * (1.12 + i * 0.0475); p.l(`M240 560L${(240 + Math.cos(a) * 330).toFixed(1)} ${(560 + Math.sin(a) * 330).toFixed(1)}`, '#8a969e', 4).l(`M239 560L${(239 + Math.cos(a) * 330).toFixed(1)} ${(560 + Math.sin(a) * 330).toFixed(1)}`, '#f2f5f6', 1.4); }
    p.l(boog(346), '#59646c', 50, { cap: 'butt' }).l(boog(346), '#aab6bd', 42, { cap: 'butt' }).l(boog(354), '#eef2f4', 10, { cap: 'butt' }).l(boog(332), '#7d8a92', 8, { cap: 'butt' });
    p.l(boog(414), '#101518', 92, { cap: 'butt' }).l(boog(418), '#2b343a', 74, { cap: 'butt' }).l(boog(406), '#4a555d', 8, { cap: 'butt', o: 0.8 }).l(boog(434), '#59656d', 5, { cap: 'butt', o: 0.6 });
    p.l(boog(452), '#0b0f12', 22, { cap: 'butt', dash: '16 7' });
  });
});
/** The bead pulled out over the rim by the lever. */
const lichtkraal = teken('lichtkraal', (p) => {
  p.p('M196 214C216 214 236 258 270 262C306 258 326 214 348 218C340 252 312 284 270 286C230 284 204 250 196 214Z', p.lin(0, 210, 0, 288, [0, '#59656d'], [0.5, '#2b343a'], [1, '#0f1417'])).l('M206 222C224 236 242 270 270 273C300 270 318 238 338 224', '#8d999f', 4, { o: 0.8 }).p('M214 214C236 214 250 246 270 248C292 246 306 214 330 216C310 204 232 204 214 214Z', '#0a0d0f');
});
/** `uit`: how far the bead of the tyre is over the rim. */
export const bandlichten = (uit = 1) => (
  <>
    {lichtband()}
    {uit > 0 && <g transform={`translate(68 56) scale(${(0.3 + 0.7 * uit).toFixed(2)} ${uit.toFixed(2)}) translate(-68 -56)`}>{lichtkraal()}</g>}
  </>
);
/** The plastic lever itself, its hook under the bead. */
export const lichter = teken('lichter', (p) => {
  const d = 'M252 214C250 200 262 192 274 194C290 196 294 208 288 220C292 270 306 340 322 398C326 418 298 426 290 408C272 350 256 280 254 232Z';
  p.p(d, '#0f1417', { o: 0.4, t: 'translate(9 6)' }).p(d, p.lin(254, 0, 316, 0, [0, '#8fd0f5'], [0.4, '#2c86cc'], [1, '#124c7d'])).l('M266 216C268 270 282 340 298 396', '#dff3ff', 5, { o: 0.75 });
});

/** A sore cheek: a soft red glow and the swelling's edge, its middle at (0, 0). */
export const wangrood = teken('wangrood', (p) => {
  p.gloed(0, 0, 44, 48, '#e0402f', 0.62).p('M-14 34C6 38 24 26 30 6C30 30 12 46 -14 42Z', '#8a3a24', { o: 0.35 });
});

/** Old paint that lets go: broken, curled-up flakes, the pale back of the paint showing at the curl. */
export const schilfers = teken('schilfers', (p) => {
  for (const [x, y, a, k] of [[214, 300, 12, 1.2], [176, 264, -34, 0.95], [246, 350, 70, 1], [140, 322, 160, 0.8], [196, 366, -14, 0.8], [276, 392, 200, 0.7], [112, 280, 80, 0.6]] as const) p.g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, () => {
    const d = 'M-30 -4L-20 -20L-6 -16L4 -26L22 -18L18 -8L32 2L20 14L8 10L-2 22L-14 12L-26 14Z';
    p.p(d, '#0c1a28', { o: 0.4, t: 'translate(4 9)' }).p(d, p.lin(-26, -20, 26, 18, [0, '#7fb2dc'], [0.5, '#3f7fb5'], [1, '#22507a'])).p('M-30 -4L-20 -20L-6 -16L4 -26L22 -18C8 -14 -10 -8 -18 0C-22 4 -24 10 -26 14Z', p.lin(-26, -20, 0, 6, [0, '#ffffff'], [1, '#c3c8c4']));
  });
});

/** The tread of a tyre, face on, curving away at the top and the bottom: rubber blocks with deep grooves between them. */
const vlak = (u: number, v: number): string => {
  const w = Math.max(-1.3, Math.min(1.3, v)) * 1.15;
  return `${(240 + u * 144 * (0.86 + 0.14 * Math.cos(w))).toFixed(1)} ${(236 + (184 * Math.sin(w)) / Math.sin(1.15)).toFixed(1)}`;
};
const stuk = (...q: [number, number][]) => `M${q.flatMap(([u, v], i) => { const [a, b] = q[(i + 1) % q.length]!; return [0, 0.25, 0.5, 0.75].map((t) => vlak(u + (a - u) * t, v + (b - v) * t)); }).join('L')}Z`;
export const profiel = teken('profiel', (p) => {
  p.p(stuk([-1.2, -1], [1.2, -1], [1.2, 1], [-1.2, 1]), p.lin(68, 0, 412, 0, [0, '#39434a'], [0.2, '#1b2227'], [0.8, '#12181c'], [1, '#07090b']));
  p.v(stuk([-1.2, -1], [1.2, -1], [1.2, 1], [-1.2, 1]), 'none', () => {
  const b = p.lin(96, 0, 384, 0, [0, '#59656d'], [0.35, '#6c7a84'], [0.7, '#49545c'], [1, '#2b343a']);
  for (let i = -6; i < 6; i++) {
    const v = i * 0.2;
    for (const k of [-1, 1]) {
      const buiten = stuk([k * 0.46, v + 0.05], [k * 1.12, v - 0.13], [k * 1.12, v + 0.03], [k * 0.46, v + 0.2]);
      const binnen = stuk([k * 0.03, v - 0.02], [k * 0.36, v + 0.09], [k * 0.36, v + 0.23], [k * 0.03, v + 0.12]);
      p.p(buiten + binnen, '#05080a', { t: 'translate(3 5)' }).p(buiten + binnen, b);
      p.l(`M${vlak(k * 0.48, v + 0.06)}L${vlak(k * 1.1, v - 0.11)}M${vlak(k * 0.05, v)}L${vlak(k * 0.34, v + 0.1)}`, '#aab6bd', 2.4, { o: 0.55 }).l(`M${vlak(k * 0.6, v + 0.1)}L${vlak(k * 0.98, v)}`, '#1b2227', 2.6, { o: 0.7 });
    }
  }
  });
  p.p(stuk([-1.2, -1], [1.2, -1], [1.2, -0.5], [-1.2, -0.5]), p.lin(0, 50, 0, 150, [0, '#05080a', 0.6], [1, '#05080a', 0])).p(stuk([-1.2, 0.5], [1.2, 0.5], [1.2, 1], [-1.2, 1]), p.lin(0, 320, 0, 422, [0, '#05080a', 0], [1, '#05080a', 0.7]));
});

/** Gauze round a hand and wrist: slanting turns that follow the hand's own edge, and the loose end to the roll. */
/** The roll of gauze, its middle at (384, 208). */
export const gaasrol = teken('gaasrol', (p) => {
  p.e(392, 216, 54, 54, p.rad(376, 198, 78, 78, [0, '#b7c3ca'], [1, '#6c7a84'])).e(384, 208, 54, 54, p.rad(366, 186, 84, 84, [0, '#ffffff'], [0.7, '#e6ebed'], [1, '#b3bfc6']));
  for (const r of [45, 37, 29, 21]) p.e(384, 208, r, r, 'none', { stroke: '#aebbc2', sw: 2.2, o: 0.75 });
  p.e(384, 208, 12, 12, '#8b9aa4').e(386, 210, 9, 9, '#59656d');
});
/** The strip from the hand to the roll. */
export const gaasstrook = teken('gaasstrook', (p) => {
  p.p('M250 262C290 246 320 238 366 176L396 214C350 270 310 296 262 306Z', p.lin(250, 0, 396, 0, [0, '#aab6bd'], [0.5, '#f4f6f7'], [1, '#c3ced5'])).l('M262 268C304 250 334 238 372 188M266 296C312 284 346 262 390 214', '#ffffff', 2, { o: 0.8 });
});
/** The turns round the hand and the wrist. */
export const gaas = teken('gaas', (p) => {
  const wit = (x0: number, x1: number) => p.lin(x0, 0, x1, 0, [0, '#cfd8dc'], [0.25, '#ffffff'], [0.6, '#eef1f2'], [1, '#9fadb6']);
  for (const [d, r] of [
    ['M128 394C170 410 214 404 250 372L240 420C206 440 164 438 134 430Z', 'M130 398C172 414 214 408 249 376'],
    ['M112 360C160 380 214 372 258 336L248 384C210 412 164 414 130 404C122 392 116 376 112 360Z', 'M114 364C162 384 214 376 257 340'],
    ['M98 324C150 344 216 330 267 292L260 346C214 382 160 386 114 370C104 356 98 340 98 324Z', 'M99 328C152 348 216 334 266 296'],
    ['M114 278C162 290 220 278 262 248C267 264 268 284 267 302C216 340 152 350 100 332C102 312 108 294 114 278Z', 'M114 282C162 294 220 282 262 252'],
  ] as const) p.p(d, '#59656d', { o: 0.35, t: 'translate(1 6)' }).v(d, wit(98, 268), () => {
    let k = '';
    for (let i = 0; i < 26; i++) k += `M${92 + i * 7} 240L${98 + i * 7} 440`;
    p.l(k, '#8b9aa4', 1, { o: 0.28 });
  }).l(r, '#ffffff', 3, { o: 0.9 });
});

/** The police cap on a bust: the same place and scale as the `Bust` under it; `links`: the head is turned to the left. */
export const PolitiePet = ({ x, y, scale, links }: { x: number; y: number; scale: number; links?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`}>
    <g transform={links ? 'translate(120 0) scale(-1 1)' : undefined}>
      <path d="M43.5 49.5Q60 53 79 47.5" fill="none" stroke="#5a2a1a" strokeWidth="3" opacity=".25" />
      <path d="M40.6 48.6C38 34 43 23.4 55 21C68 19 78.6 26 80 43.4C66 41.6 52 43.6 40.6 48.6Z" fill={PAL.navyLight} />
      <path d="M40.6 48.6C38 34 43 23.4 55 21C47.6 27 45.4 36 46.4 46.2Z" fill={PAL.navyShade} opacity=".75" />
      <path d="M61 20.6C54.4 27 52 34.6 52.6 44M61 20.6C71 25.6 74.6 32.6 75.2 42.6" fill="none" stroke={PAL.navyShade} strokeWidth=".9" />
      <path d="M57.6 20.7Q61 18.9 64.4 20.9" fill="none" stroke={PAL.navyShade} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M50.6 45.4C60 40.6 72 39.6 79.6 41.4C88 43.6 94.4 47.6 95.2 51.4C94.6 53 92.6 52.8 90.6 52C79 48.4 64 48.6 52 51.2C50 49.6 49.8 47 50.6 45.4Z" fill={PAL.navy} />
      <path d="M52 51.2C64 48.6 79 48.4 90.6 52C92.6 52.8 94.6 53 95.2 51.4C82 46.4 64 46.6 51 49.4Z" fill="#10182a" />
      <path d="M58 43.8C66 41.6 74 41.6 80 43.2" fill="none" stroke="#7f97bd" strokeWidth="1" opacity=".7" strokeLinecap="round" />
      <path d="M64.2 24.6l1.3 2.2 2.5.5-1.7 1.9.3 2.5-2.4-1-2.3 1.1.2-2.6-1.7-1.9 2.5-.500Z" fill={PAL.yellow} />
    </g>
    <text x={links ? 55.4 : 64.6} y="38.6" fontSize="5.2" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif" textAnchor="middle" fill="#ffffff">POLITIE</text>
  </g>
);
