import { blok, teken, tint, type Teken } from './teken';

/**
 * The places and things round people (25 December 2026): a market stall, the dentist's chair and lamp, two houses
 * side by side, a bucket, a knitted hat, a frosted window, a rash, a bump and a grape.
 */

/** One piece of fruit in a crate: not a plain circle, with its stalk and light. */
const vrucht = (p: Teken, x: number, y: number, r: number, c: string, i: number) => p.g(`translate(${x} ${y}) rotate(${(i * 47) % 60 - 30})`, () => {
  p.p(`M0 ${-r * 0.86}C${r * 0.5} ${-r * 1.12} ${r * 1.06} ${-r * 0.7} ${r} ${r * 0.06}C${r * 0.94} ${r * 0.72} ${r * 0.46} ${r} 0 ${r * 0.94}C${-r * 0.5} ${r} ${-r * 0.98} ${r * 0.66} ${-r} 0C${-r * 1.02} ${-r * 0.74} ${-r * 0.5} ${-r * 1.1} 0 ${-r * 0.86}Z`,
    p.rad(-r * 0.3, -r * 0.35, r * 1.5, r * 1.5, [0, tint(c, 0.5)], [0.4, c], [1, tint(c, -0.5)]));
  p.l(`M0 ${-r * 0.8}Q${r * 0.1} ${-r * 1.1} ${r * 0.24} ${-r * 1.2}`, '#6b4620', 2.6);
  p.l(`M${-r * 0.5} ${-r * 0.4}Q${-r * 0.36} ${-r * 0.6} ${-r * 0.14} ${-r * 0.66}`, '#ffffff', 2.4, { o: 0.6 });
});

/** The stall: its posts and the back of the awning; the counter with the crates (`voor`), the awning (`doek`). */
export const kraamAchter = teken('kraamachter', (p) => {
  p.grond(240, 424, 214, 18, 0.4);
  for (const x of [66, 404]) p.p(blok(x, 90, 12, 334), p.lin(x, 0, x + 12, 0, [0, '#c99a63'], [0.4, '#a5713a'], [1, '#6b4620']));
  p.p('M78 130H404V312H78Z', '#e9ddc6', { o: 0.55 });
});
export const kraamVoor = teken('kraamvoor', (p) => {
  p.p('M46 300H436V340H46Z', '#5a3a1e');
  // Three crates, tipped towards us, full of fruit
  for (const [i, c] of [[0, '#cf3e32'], [1, '#f08a24'], [2, '#7cb342']] as const) {
    const x = 46 + i * 132;
    p.p(`M${x + 8} 266H${x + 118}L${x + 126} 324H${x}Z`, '#6b4620');
    for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) vrucht(p, x + 20 + k * 22 + (r % 2) * 7 - r * 2, 268 + r * 18, 13.5 + ((k + r) % 3), c, k * 3 + r * 5 + i);
    p.p(`M${x - 2} 316H${x + 128}V340H${x - 2}Z`, p.lin(0, 316, 0, 340, [0, '#e2b27a'], [1, '#b98650'])).l(`M${x} 328H${x + 126}`, '#96642f', 2, { o: 0.6 });
    // The price on its little board, no figures
    p.p(`M${x + 44} 290H${x + 84}V312H${x + 44}Z`, '#22282c').l(`M${x + 52} 298H${x + 76}M${x + 52} 305H${x + 68}`, '#f3f5f6', 2.6);
  }
  p.p('M36 338H446L440 356H42Z', p.lin(0, 338, 0, 356, [0, '#c99a63'], [1, '#96642f']));
  p.v('M44 356H438L430 420C400 412 384 424 356 416C330 410 312 424 284 416C256 410 236 424 208 416C180 410 162 424 134 416C106 410 86 424 52 416Z', p.lin(0, 356, 0, 420, [0, '#2c6b38'], [1, '#3f9a4a']), () => {
    for (let i = 0; i < 9; i++) p.p(`M${70 + i * 42} 350C${64 + i * 42} 380 ${74 + i * 42} 400 ${66 + i * 42} 430H${82 + i * 42}C${88 + i * 42} 400 ${78 + i * 42} 380 ${84 + i * 42} 350Z`, '#163d1f', { o: 0.32 });
  });
});
export const kraamDoek = teken('kraamdoek', (p) => {
  const n = 8;
  p.p('M92 54H384L450 128H26Z', '#f5ecd2');
  for (let i = 0; i < n; i++) {
    const [a, b] = [92 + (292 * i) / n, 92 + (292 * (i + 1)) / n];
    const [c, d] = [26 + (424 * i) / n, 26 + (424 * (i + 1)) / n];
    const k = i % 2 ? '#f7efda' : '#2f8a4a';
    const m = (c + d) / 2;
    p.p(`M${a} 54H${b}L${d} 128H${c}Z`, p.lin(0, 54, 0, 128, [0, tint(k, 0.25)], [1, tint(k, -0.08)]));
    p.p(`M${c} 128H${d}V146C${d - 4} 160 ${m + 8} 166 ${m} 166C${m - 8} 166 ${c + 4} 160 ${c} 146Z`, p.lin(0, 128, 0, 166, [0, tint(k, -0.3)], [0.4, tint(k, -0.05)], [1, tint(k, -0.2)]));
  }
  p.l('M92 54H384', '#ffffff', 3, { o: 0.7 }).l('M26 129H450', '#1b2329', 2.4, { o: 0.25 });
});

/** The dentist's lamp on its arm. */
export const tandartsLamp = teken('tandartslamp', (p) => {
  p.l('M392 372V120C392 84 372 62 336 60', '#6d7b85', 15).l('M388 372V120C388 88 368 66 336 64', '#dfe6ea', 5, { o: 0.8 });
  p.e(392, 118, 12, 12, '#59646c').e(389, 115, 6, 6, '#c3ccd2');
  p.l('M336 60L300 66', '#59646c', 12);
  p.p('M222 72C228 40 252 28 278 30C306 32 324 48 326 76C300 90 248 90 222 72Z', p.lin(222, 30, 326, 90, [0, '#ffffff'], [0.5, '#d5dde2'], [1, '#8a98a2']));
  p.p('M226 74C250 90 300 90 322 77C316 96 236 98 226 74Z', p.rad(272, 80, 50, 14, [0, '#fffbe2'], [0.6, '#ffe58a'], [1, '#e8c04a']));
  p.p('M232 88C256 96 296 96 316 88L300 176H176Z', p.lin(272, 88, 240, 176, [0, '#fff3b8', 0.5], [1, '#fff3b8', 0]));
});
/** The dentist's chair: a head rest, a long padded back, the seat and the leg rest on a heavy foot. */
export const tandartsStoel = teken('tandartsstoel', (p) => {
  p.p('M190 420C190 406 214 400 268 400C322 400 346 406 346 420Z', p.lin(0, 400, 0, 420, [0, '#aab6bd'], [1, '#59646c']));
  p.p('M250 340H288L294 404H244Z', p.lin(244, 0, 294, 0, [0, '#f3f5f6'], [0.5, '#b4c0c7'], [1, '#76828a']));
  p.p('M204 334H336C344 334 346 344 340 350L318 362H226L200 346C196 340 198 334 204 334Z', p.lin(0, 334, 0, 362, [0, '#8a98a2'], [1, '#4b555c']));
  const L = p.lin(130, 180, 320, 380, [0, '#6fb4e6'], [0.45, '#3a86c8'], [1, '#1d5385']);
  p.p('M116 176C110 164 118 154 132 156C146 160 154 172 160 186L262 316H326C340 318 352 324 364 332L418 366C428 374 422 390 408 388L330 358H238C224 358 214 352 206 342L122 200Z', L);
  p.p('M134 160C146 162 154 172 160 186L262 316H326C340 318 352 324 364 332L418 366L410 372L356 344C346 338 336 334 322 334H252C246 334 242 332 238 326L142 196Z', '#a9d6f5', { o: 0.55 });
  p.l('M168 262L196 240M196 304L226 280M330 336L326 356M370 352L362 368', '#174a78', 3, { o: 0.55 });
});

/** Two houses that share a wall, each with a window (open to the people behind it) and a door. */
export const burenhuis = teken('burenhuis', (p) => {
  p.grond(240, 424, 220, 18, 0.4);
  const huis = (x: number, muur: string, dak: string, deur: string, dx: number) => {
    p.p(`M${x - 8} 184L${x + 26} 78H${x + 170}L${x + 204} 184Z`, p.lin(x, 78, x + 40, 190, [0, tint(dak, 0.3)], [1, tint(dak, -0.2)]));
    p.v(`M${x - 8} 184L${x + 26} 78H${x + 170}L${x + 204} 184Z`, 'none', () => p.op((u, v) => [x + 98 + (u - 98) * (0.68 + 0.32 * v / 106), 78 + v], () => {
      for (let r = 1; r < 7; r++) p.l(`M-8 ${r * 15}H204`, tint(dak, -0.5), 2.2, { o: 0.55 });
      for (let r = 0; r < 7; r++) for (let k = 0; k < 12; k++) p.l(`M${k * 18 + (r % 2) * 9 - 6} ${r * 15}V${r * 15 + 15}`, tint(dak, -0.5), 1.4, { o: 0.4 });
    }));
    p.v(blok(x, 184, 196, 238), p.lin(x, 184, x + 196, 420, [0, tint(muur, 0.18)], [0.5, muur], [1, tint(muur, -0.25)]), () => {
      let d = '';
      for (let y = 196; y < 422; y += 11) d += `M${x} ${y}H${x + 196}`;
      p.l(d, tint(muur, -0.4), 1.2, { o: 0.4 });
      p.p(blok(x, 184, 196, 12), '#1b2329', { o: 0.22 });
    });
    p.p(blok(x - 12, 178, 220, 9, 2), p.lin(0, 178, 0, 187, [0, '#ffffff'], [1, '#b8c3c9']));
    // The window, the room behind it
    p.p(blok(x + 22, 202, 152, 128), '#f8f5ec').p(blok(x + 32, 212, 132, 116), p.lin(0, 212, 0, 328, [0, '#fbe9c6'], [1, '#e3c795'])).p(`M${x + 32} 212H${x + 164}V224H${x + 32}Z`, '#1b2329', { o: 0.16 });
    p.p(`M${x + 32} 212H${x + 50}C${x + 52} 250 ${x + 44} 290 ${x + 40} 328H${x + 32}ZM${x + 164} 212H${x + 146}C${x + 144} 250 ${x + 152} 290 ${x + 156} 328H${x + 164}Z`, p.lin(x + 32, 0, x + 60, 0, [0, '#ffffff'], [1, '#d9e0e4']), { o: 0.85 });
    p.p(blok(dx, 346, 54, 76), '#f8f5ec').p(blok(dx + 5, 352, 44, 70), p.lin(dx, 352, dx + 48, 420, [0, tint(deur, 0.2)], [1, tint(deur, -0.35)])).p(blok(dx + 12, 360, 30, 20), '#cfe3ec').e(dx + 41, 392, 3.4, 3.4, '#e8c04a');
  };
  huis(40, '#c2694c', '#4b555c', '#2f7a50', 172);
  huis(240, '#dcb67c', '#a4482f', '#2c6fa8', 250);
  p.p(blok(112, 62, 26, 34), p.lin(112, 0, 138, 0, [0, '#c2694c'], [1, '#8a4430'])).p(blok(338, 62, 26, 34), p.lin(338, 0, 364, 0, [0, '#c2694c'], [1, '#8a4430']));
  p.l('M238 186V422', '#6b4a3a', 5);
});
/** The sills, before the people in the windows. */
export const burenBank = teken('burenbank', (p) => {
  for (const x of [54, 254]) p.p(blok(x, 326, 168, 14, 3), p.lin(0, 326, 0, 340, [0, '#ffffff'], [1, '#aab6bd']));
});

/** The bucket beside the bed, and what goes in it. */
export const emmer = teken('emmer', (p) => {
  p.p('M238 312C238 298 402 298 402 312L386 418C384 430 256 430 254 418Z', p.lin(238, 0, 402, 0, [0, '#3f93d2'], [0.25, '#7dc0ee'], [0.55, '#3a86c8'], [1, '#1d5385']));
  p.e(320, 312, 82, 17, '#a9d6f5').e(320, 313, 75, 13.5, p.lin(245, 0, 395, 0, [0, '#174a78'], [1, '#2c6fa8'])).e(320, 317, 62, 9, '#b9b04a');
  p.l('M250 350C290 362 350 362 390 350', '#174a78', 2.6, { o: 0.4 }).l('M262 330L272 412', '#ffffff', 7, { o: 0.35 });
});
export const straaltje = teken('straaltje', (p) => {
  p.p('M224 224C254 222 280 244 290 278C294 292 294 306 292 318H268C272 300 268 284 260 270C250 252 238 242 222 240Z', p.lin(224, 0, 292, 0, [0, '#d9cf6b'], [0.5, '#c3b74a'], [1, '#9a8f30']));
  p.l('M230 230C254 232 274 254 280 312', '#f2ecb0', 4, { o: 0.7 });
});

/** A knitted hat with a pompom: the turned-up edge from (102, 100) to (178, 100) in the box of 120. */
export const muts = teken('muts', (p) => {
  const c = '#c9372c';
  p.e(280, 58, 25, 24, p.rad(272, 48, 34, 34, [0, '#fbe9e2'], [0.6, '#e2b8ab'], [1, '#a8705f']));
  for (let i = 0; i < 22; i++) { const a = i * 2.4; const r = 6 + (i % 4) * 5.4; p.l(`M${(280 + Math.cos(a) * r).toFixed(1)} ${(58 + Math.sin(a) * r).toFixed(1)}l${(Math.cos(a) * 7).toFixed(1)} ${(Math.sin(a) * 7).toFixed(1)}`, i % 2 ? '#ffffff' : '#c98f80', 2.4, { o: 0.75 }); }
  p.v('M206 168C202 104 234 76 280 76S358 104 354 168Z', p.lin(206, 80, 354, 168, [0, tint(c, 0.25)], [0.5, c], [1, tint(c, -0.4)]), () => {
    for (let r = 0; r < 8; r++) for (let k = 0; k < 15; k++) { const [x, y] = [206 + k * 11 + (r % 2) * 5.5, 82 + r * 11]; p.l(`M${x} ${y}l4.5 7l4.5 -7`, tint(c, -0.45), 2.2, { o: 0.55 }); }
  });
  p.v('M198 158C224 168 336 168 362 158C368 168 368 184 362 194C336 204 224 204 198 194C192 184 192 168 198 158Z', p.lin(198, 0, 362, 0, [0, tint(c, 0.1)], [0.3, tint(c, 0.25)], [0.6, c], [1, tint(c, -0.45)]), () => {
    for (let k = 0; k < 19; k++) p.l(`M${200 + k * 9} 156V204`, tint(c, -0.5), 2.6, { o: 0.5 });
  });
});
/** A window with frost in its corners and snow outside. */
export const vorstraam = teken('vorstraam', (p) => {
  p.p(blok(36, 44, 192, 192, 4), p.lin(36, 44, 228, 236, [0, '#ffffff'], [1, '#c3ccd2'])).p(blok(54, 60, 156, 156), p.lin(0, 60, 0, 216, [0, '#5b86a8'], [0.7, '#a9c9de'], [1, '#e8f2f8']));
  p.p('M54 196C84 184 110 194 136 186C164 178 190 190 210 184V216H54Z', '#ffffff');
  for (const [x, y, r] of [[78, 92, 4], [104, 120, 3], [96, 156, 4], [150, 86, 3], [172, 118, 4], [190, 92, 3], [156, 150, 4], [122, 82, 3], [186, 158, 3]]) p.e(x, y, r, r, '#ffffff', { o: 0.95 });
  for (const [x, y, a] of [[54, 60, 0], [210, 60, 90], [210, 216, 180], [54, 216, 270]]) p.g(`translate(${x} ${y}) rotate(${a})`, () => p.p('M0 0H46C34 10 26 12 20 22C12 28 10 38 0 48Z', '#ffffff', { o: 0.75 }).l('M4 4L30 26M8 4L36 12M4 10L14 38', '#ffffff', 2.2, { o: 0.9 }));
  p.l('M132 60V216M54 138H210', '#f3f5f6', 11, { cap: 'butt' }).l('M138 60V216M54 144H210', '#aab6bd', 2, { cap: 'butt' });
  p.p(blok(26, 234, 212, 14, 3), p.lin(0, 234, 0, 248, [0, '#ffffff'], [1, '#aab6bd']));
});

/** A rash: small uneven spots in patches of red skin, in the bust's box × 4. */
export const uitslag = teken('uitslag', (p) => {
  for (const [x, y, rx, ry, n] of [[196, 304, 30, 26, 11], [288, 308, 24, 24, 9], [262, 236, 20, 8, 5], [246, 366, 22, 11, 7]] as const) {
    p.gloed(x, y, rx, ry, '#e2574a', 0.55);
    for (let i = 0; i < n; i++) {
      const [r, a] = [Math.sqrt((i + 0.6) / n) * 0.86, i * 2.4 + x];
      const [cx, cy, k] = [x + Math.cos(a) * r * rx, y + Math.sin(a) * r * ry, 2.6 + ((i * 7) % 5) * 0.7];
      p.p(`M${cx - k} ${cy}C${cx - k} ${cy - k * 0.9} ${cx - k * 0.2} ${cy - k * 1.1} ${cx + k * 0.6} ${cy - k * 0.8}C${cx + k * 1.3} ${cy - k * 0.2} ${cx + k} ${cy + k} ${cx} ${cy + k * 0.9}C${cx - k * 0.7} ${cy + k} ${cx - k} ${cy + k * 0.5} ${cx - k} ${cy}Z`, '#c9372c', { o: 0.85 });
      p.e(cx - k * 0.3, cy - k * 0.35, k * 0.32, k * 0.24, '#ffd9cf', { o: 0.45 });
    }
  }
});
/** A bump on the forehead: raised skin, red and a little blue at its edge. */
export const buil = teken('buil', (p) => {
  p.gloed(276, 182, 46, 36, '#a8436a', 0.6);
  p.e(276, 178, 27, 21, p.rad(268, 168, 34, 28, [0, '#fbd3c2'], [0.4, '#ef9a86'], [0.8, '#cf5a4c'], [1, '#a8436a', 0.8]));
  p.l('M256 190C264 202 288 202 297 188', '#8a3350', 3.4, { o: 0.6 }).l('M262 170C266 163 272 161 278 161', '#ffffff', 4, { o: 0.75 });
});
/** A grape that shoots out. */
export const druif = teken('druif', (p) => {
  p.g('translate(412 364) rotate(24)', () => {
    p.e(0, 0, 26, 21, p.rad(-8, -8, 34, 30, [0, '#c9a0e6'], [0.4, '#8650bd'], [1, '#3f2163'])).p('M22 -4C28 -6 30 4 24 6Z', '#6b8a3a');
    p.l('M-14 -8C-10 -14 -4 -16 2 -16', '#ffffff', 4, { o: 0.7 }).l('M-6 17C4 19 14 16 20 9', '#d6bdf0', 2.4, { o: 0.5 });
  });
});

/** One eye, close up, in a round cut-out: skin with its folds, the lashes, the iris with its fibres. */
export const oogDichtbij = teken('oogdichtbij', (p) => {
  const rond = 'M60 228A168 168 0 1 1 396 228A168 168 0 1 1 60 228Z';
  const wit = 'M112 246C146 194 196 168 250 172C304 176 342 208 364 252C324 292 270 306 220 300C174 294 138 276 112 246Z';
  p.v(rond, p.rad(210, 180, 250, 240, [0, '#a5704e'], [0.55, '#85553a'], [1, '#53321f']), () => {
    p.gloed(236, 330, 130, 34, '#c08a66', 0.55).gloed(384, 262, 50, 90, '#4a2b1b', 0.55).gloed(230, 160, 150, 26, '#4a2b1b', 0.45);
    // The brow: hairs that lie over each other
    for (let i = 0; i < 74; i++) {
      const t = i / 73; const x = 96 + t * 268; const y = 128 - Math.sin(t * 2.5 + 0.25) * 40 + (i % 5) * 4.4 - 6;
      p.l(`M${x.toFixed(1)} ${y.toFixed(1)}q${(12 + (i % 3) * 3)} ${(-13 + t * 17).toFixed(1)} ${(27 - t * 4).toFixed(1)} ${(-13 + t * 24).toFixed(1)}`, i % 3 ? '#1d120c' : '#35211a', 3.6 - t * 1.2, { o: 0.88 });
    }
    p.l('M100 218C144 158 206 138 262 144C318 150 354 180 376 216', '#4a2b1b', 5, { o: 0.75 }).l('M106 226C148 168 206 148 262 154C314 160 350 188 370 220', '#c08a66', 3, { o: 0.5 });
    p.l('M126 288C168 326 236 338 300 320', '#5b3826', 3.6, { o: 0.6 }).l('M150 324C196 346 250 350 296 338', '#5b3826', 2.6, { o: 0.4 });
  });
  p.v(wit, p.rad(240, 246, 130, 70, [0, '#ffffff'], [0.6, '#f0ece8'], [1, '#b9a79f']), () => {
    p.p('M330 216C350 226 366 244 372 256C356 274 338 276 330 262C324 246 324 230 330 216Z', p.rad(350, 250, 30, 26, [0, '#e7a79a'], [1, '#c98a7e', 0.3]));
    p.l('M140 250C152 246 160 250 172 246M150 262C160 262 166 266 174 264M318 236C310 238 306 244 300 244', '#c98a7e', 1.6, { o: 0.55 });
    p.e(240, 234, 63, 63, p.rad(240, 234, 63, 63, [0, '#7a4a22'], [0.5, '#6b3f1c'], [0.85, '#3a200f'], [1, '#170c06']));
    for (let i = 0; i < 54; i++) {
      const a = (i / 54) * Math.PI * 2; const [c, s] = [Math.cos(a), Math.sin(a)]; const r = 48 + (i % 4) * 3;
      p.l(`M${(240 + c * 28).toFixed(1)} ${(234 + s * 28).toFixed(1)}L${(240 + c * r).toFixed(1)} ${(234 + s * r).toFixed(1)}`, i % 3 ? '#b07a3c' : '#2c170a', 2, { o: 0.5 });
    }
    p.e(240, 234, 27, 27, '#070403');
    p.p('M104 250C146 188 196 164 250 166C308 170 346 204 370 254L360 262C334 218 300 194 250 190C196 188 150 210 118 258Z', '#1a0f0a', { o: 0.42 });
    p.p('M210 204C216 194 232 192 238 202C240 214 232 224 220 224C210 222 206 212 210 204Z', '#ffffff', { o: 0.95 }).e(266, 262, 9, 6, '#ffffff', { o: 0.45 });
  });
  p.l('M118 254C142 280 178 296 220 301C270 306 324 292 360 256', '#c98a7e', 6, { o: 0.75 });
  // The upper lid's edge and the lashes: long and curved at the outer corner, short at the nose
  p.p('M108 250C144 190 196 164 250 167C306 170 346 204 368 254C338 214 302 186 250 182C196 180 148 204 108 250Z', '#140b07');
  const boog = (t: number) => { const u = 1 - t; return [u * u * u * 110 + 3 * u * u * t * 146 + 3 * u * t * t * 300 + t * t * t * 366, u * u * u * 248 + 3 * u * u * t * 150 + 3 * u * t * t * 140 + t * t * t * 252]; };
  for (let i = 0; i < 34; i++) {
    const t = i / 34; const [x, y] = boog(t); const k = 1 - t * 0.62; const n = ((i * 7) % 5) * 2.2;
    p.l(`M${x!.toFixed(1)} ${y!.toFixed(1)}q${(-(14 * k) + t * 14).toFixed(1)} ${(-10 * k - n).toFixed(1)} ${(-(34 * k) + t * 34).toFixed(1)} ${(-34 * k - n).toFixed(1)}`, '#120a06', 4.2 - t * 1.6);
  }
  for (let i = 0; i < 24; i++) {
    const t = i / 23; const x = 138 + t * 196; const y = 272 + Math.sin(Math.min(1, t * 1.05) * Math.PI) * 28 - t * 4;
    p.l(`M${x.toFixed(1)} ${y.toFixed(1)}q${(-5 + t * 4).toFixed(1)} 8 ${(-11 + t * 10).toFixed(1)} ${14 - t * 4 + (i % 3) * 2}`, '#1d120c', 2.2, { o: 0.85 });
  }
  p.l(rond, '#3a2417', 3, { o: 0.35 });
});

/** Breath you can see when it is cold. */
export const adem = teken('adem', (p) => {
  p.g('translate(-52 84)', () => {
    for (const [x, y, rx, ry, o] of [[344, 262, 26, 13, 0.9], [376, 252, 34, 22, 0.9], [416, 240, 38, 26, 0.8], [404, 264, 34, 18, 0.7], [448, 232, 24, 18, 0.55]] as const) p.gloed(x, y, rx, ry, '#8fbfdc', o);
    p.gloed(384, 246, 28, 14, '#ffffff', 0.9).gloed(422, 234, 22, 12, '#ffffff', 0.7);
  });
});

/** The changing mat on the chest of drawers: a hollow cushion, its raised sides, a towel over it. */
export const verschoonkussen = teken('verschoonkussen', (p) => {
  p.p(blok(30, 402, 420, 30, 4), p.lin(0, 402, 0, 432, [0, '#e2b27a'], [1, '#a5713a'])).l('M34 414H446', '#96642f', 2, { o: 0.5 });
  p.p('M14 398C8 360 14 312 34 304C58 298 74 316 82 334C160 342 320 342 398 334C406 316 422 298 446 304C466 312 472 360 466 398C464 408 456 408 448 408H32C22 408 16 406 14 398Z', p.lin(0, 304, 0, 408, [0, '#a5d6a0'], [0.45, '#69b06a'], [1, '#3a7a40']));
  p.p('M82 334C160 342 320 342 398 334C396 350 390 360 380 364C300 372 180 372 100 364C90 360 84 350 82 334Z', '#24552a', { o: 0.4 });
  p.p('M92 336C160 344 318 344 388 336L394 384C392 398 380 400 370 394C350 400 330 392 310 396C250 400 190 394 140 398C118 400 96 398 92 386Z', p.lin(0, 336, 0, 400, [0, '#ffffff'], [1, '#c8d3da']));
  p.l('M92 382C170 390 310 388 394 380', '#8fb8d8', 5, { o: 0.8 }).l('M24 330C22 350 22 370 26 390M456 330C458 350 458 370 454 390', '#ffffff', 5, { o: 0.4 });
});
/** The clean nappy round the baby's bottom, its elastic edge and the band. */
export const luier = teken('luier', (p) => {
  p.p('M262 244C280 238 312 240 334 252C348 262 360 280 366 298C360 326 350 340 336 344C312 348 284 348 268 344C256 316 254 276 262 244Z', p.lin(262, 244, 330, 348, [0, '#ffffff'], [0.6, '#eef3f6'], [1, '#b8c6d0']));
  p.p('M334 252C348 262 360 280 366 298C360 326 350 340 336 344C326 330 322 312 324 292C326 276 330 262 334 252Z', p.lin(322, 0, 366, 0, [0, '#dfe8ee'], [1, '#aebcc6']));
  p.l('M334 252C326 280 322 310 337 344M341 262C334 284 331 308 343 336', '#8a98a2', 2.4, { o: 0.65 }).l('M262 246C255 276 257 316 268 343', '#9fb0bc', 3, { o: 0.7 }).l('M268 250C262 280 264 312 274 340', '#ffffff', 4, { o: 0.9 });
  p.l('M280 300C288 312 292 324 292 340M300 306C306 316 308 326 308 342', '#a9b8c2', 2, { o: 0.5 });
});

/** The toilet from the side, facing right: cistern, seat and lid, the bowl on its foot. */
export const toilet = teken('toilet', (p) => {
  const wit = (x1: number, y1: number, x2: number, y2: number) => p.lin(x1, y1, x2, y2, [0, '#ffffff'], [0.5, '#e9eff2'], [1, '#a9b6be']);
  p.p('M100 356C104 380 96 402 88 424H200C194 398 192 372 206 346Z', wit(92, 0, 204, 0));
  p.p('M50 284H252C258 284 260 290 258 298C250 342 214 366 170 372C140 376 112 374 92 366C66 354 52 326 48 296C48 288 48 286 50 284Z', wit(60, 290, 236, 372));
  p.l('M92 366C116 372 146 374 170 370', '#8a98a2', 3, { o: 0.4 }).l('M72 306C80 330 92 344 108 350', '#ffffff', 7, { o: 0.9 });
  p.p('M46 122C46 114 50 112 56 112H120C126 112 130 114 130 122L126 272C126 278 122 280 116 280H60C54 280 50 278 50 272Z', wit(46, 112, 130, 280));
  p.p('M42 106C42 100 46 98 52 98H124C130 98 134 100 134 106V116H42Z', wit(42, 98, 134, 116)).l('M44 118H132', '#7d8b95', 2.4, { o: 0.6 });
  p.p(blok(76, 91, 24, 8, 3), p.lin(0, 91, 0, 99, [0, '#dfe6ea'], [1, '#76828a'])).l('M62 136L64 256', '#ffffff', 6, { o: 0.9 });
  p.p('M128 268C136 262 236 268 256 276C264 280 264 290 256 292H128Z', p.lin(0, 266, 0, 292, [0, '#ffffff'], [0.6, '#dbe3e8'], [1, '#8a98a2']));
  p.l('M130 281H254', '#7d8b95', 2, { o: 0.5 });
});
