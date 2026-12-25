import type { JSX } from 'react';
import { blok, teken, tint, type Teken } from './teken';

/** Clothes of real cloth: round sleeves, folds, a hem, the inside of the neck. In a box of 480. */

export interface Bovenstuk {
  c: string;
  mouw?: 'lang' | 'kort' | 'geen';
  /** What it closes with. */
  sluit?: 'rits' | 'knopen';
  hals?: 'rond' | 'v' | 'kraag' | 'col' | 'revers';
  /** Knitted: ribs at the hem, the cuffs and the neck. */
  boord?: boolean;
  zakken?: 'steek' | 'opgezet' | 'borst';
  /** Quilted across. */
  gewatteerd?: boolean;
  op?: (p: Teken) => void;
}
const LIJF = 'M196 66C176 74 152 82 136 96C148 150 146 260 134 412C190 428 290 428 346 412C334 260 332 150 344 96C328 82 304 74 284 66C268 84 212 84 196 66Z';
const plooi = (p: Teken, d: string, c: string, o = 0.5): void => {
  p.l(d, tint(c, -0.6), 9, { o: o * 0.28 }).l(d, tint(c, -0.6), 4, { o: o * 0.5 }).l(d, tint(c, 0.6), 3, { o: o * 0.5, t: 'translate(-6 0)' });
};
/** Ribs of a knitted edge along a line. */
const rib = (p: Teken, d: string, c: string, w: number): void => {
  p.l(d, tint(c, -0.12), w, { cap: 'butt' }).l(d, tint(c, -0.5), w, { cap: 'butt', dash: '2 7', o: 0.6 }).l(d, tint(c, 0.45), w, { cap: 'butt', dash: '2 7', o: 0.35, t: 'translate(-2 0)' });
};
export function bovenstuk(p: Teken, { c, mouw = 'lang', sluit, hals = 'rond', boord = false, zakken, gewatteerd, op }: Bovenstuk): void {
  // The inside of the back, seen in the neck
  p.p('M194 66C210 48 270 48 286 66L276 108H204Z', p.lin(0, 48, 0, 110, [0, tint(c, -0.35)], [1, tint(c, -0.65)]));
  if (mouw !== 'geen')
    for (const k of [1, -1]) {
      const t = k > 0 ? undefined : 'translate(480 0) scale(-1 1)';
      p.g(t, () => {
        const lang = mouw === 'lang';
        const d = lang ? 'M142 92C108 104 94 146 86 200C80 250 66 290 54 336C68 350 96 356 114 352C126 300 142 252 158 196Z' : 'M142 92C108 104 86 142 58 194C72 214 104 230 124 232C136 212 148 196 160 180Z';
        p.v(d, lang ? p.lin(64, 210, 146, 236, [0, tint(c, k > 0 ? -0.05 : -0.42)], [0.35, tint(c, k > 0 ? 0.3 : 0.02)], [0.7, c], [1, tint(c, -0.42)]) : p.lin(80, 130, 146, 214, [0, tint(c, k > 0 ? 0.3 : -0.1)], [0.6, tint(c, k > 0 ? 0 : -0.2)], [1, tint(c, -0.45)]), () => {
          if (lang) {
            plooi(p, 'M84 214C104 216 122 210 138 198', c, 0.9);
            plooi(p, 'M78 246C98 250 118 246 134 236', c, 0.7);
            plooi(p, 'M112 130C118 160 118 178 110 200', c, 0.5);
            if (gewatteerd) for (const y of [150, 190, 286]) plooi(p, `M60 ${y + 6}C92 ${y + 16} 130 ${y + 10} 160 ${y - 8}`, c, 1);
            if (boord) rib(p, 'M50 326C72 342 96 346 120 340', c, 30);
            else p.l('M58 318C74 330 98 336 120 332', tint(c, -0.55), 3, { dash: '7 4', o: 0.8 });
          } else {
            plooi(p, 'M100 150C116 160 130 172 138 190', c, 0.7);
            p.l('M66 184C82 202 108 216 130 220', tint(c, -0.55), 3, { dash: '7 4', o: 0.8 });
          }
        });
      });
    }
  const lijf = mouw === 'geen' ? 'M196 66C186 70 176 74 164 78C172 120 172 164 142 200C140 270 138 340 134 412C190 428 290 428 346 412C342 340 340 270 338 200C308 164 308 120 316 78C304 74 294 70 284 66C268 84 212 84 196 66Z' : LIJF;
  p.v(lijf, p.lin(136, 0, 346, 0, [0, tint(c, -0.12)], [0.24, tint(c, 0.26)], [0.6, c], [1, tint(c, -0.42)]), () => {
    p.gloed(200, 160, 46, 70, tint(c, 0.7), 0.35).gloed(326, 300, 34, 120, tint(c, -0.7), 0.3);
    if (mouw !== 'geen') p.l('M150 100C160 130 162 160 160 194M330 100C320 130 318 160 320 194', tint(c, -0.55), 3, { o: 0.6 });
    plooi(p, 'M168 232C176 280 170 340 178 408', c, 0.7);
    plooi(p, 'M306 214C300 270 310 330 300 410', c, 0.8);
    plooi(p, 'M160 200C184 214 196 230 204 252', c, 0.5);
    plooi(p, 'M322 196C300 212 288 226 280 246', c, 0.6);
    if (gewatteerd) for (const y of [140, 190, 240, 290, 340]) plooi(p, `M126 ${y}C190 ${y + 16} 290 ${y + 16} 354 ${y}`, c, 1);
    if (boord) rib(p, 'M124 402C190 420 290 420 356 402', c, 32);
    else p.l('M134 400C190 414 290 414 348 400', tint(c, -0.55), 3, { dash: '7 4', o: 0.8 });
    if (sluit === 'rits') p.l('M240 88V424', tint(c, -0.6), 15, { cap: 'butt' }).l('M240 88V424', '#c3ccd2', 7, { cap: 'butt', dash: '3 3' }).p(blok(233, 104, 14, 30, 5), p.lin(233, 0, 247, 0, [0, '#eef2f4'], [1, '#6d7981']));
    if (sluit === 'knopen') {
      p.l('M250 130C252 220 252 330 250 424', tint(c, -0.5), 3, { o: 0.8 });
      for (const y of [176, 236, 296, 356]) p.e(234, y, 9, 9, p.rad(231, y - 3, 11, 11, [0, '#ffffff'], [1, '#7d8a92'])).e(234, y, 3, 3, '#59656d');
    }
    if (zakken === 'steek')
      for (const d of ['M168 300L188 364', 'M312 300L292 364']) p.l(d, tint(c, -0.6), 8).l(d, tint(c, 0.35), 2.5, { t: 'translate(-4 0)' });
    if (zakken === 'opgezet')
      for (const x of [152, 268])
        p.p(blok(x + 2, 306, 60, 74, 8), tint(c, -0.5), { o: 0.5 }).p(blok(x, 302, 60, 74, 8), p.lin(x, 0, x + 60, 0, [0, tint(c, 0.25)], [1, tint(c, -0.15)])).p(`M${x} 302H${x + 60}V322L${x + 30} 332L${x} 322Z`, p.lin(0, 302, 0, 332, [0, tint(c, 0.15)], [1, tint(c, -0.2)]));
    if (zakken) p.p(blok(272, 170, 46, 50, 5), p.lin(272, 0, 318, 0, [0, tint(c, 0.12)], [1, tint(c, -0.22)]), { stroke: tint(c, -0.45), sw: 2.5 });
    op?.(p);
  });
  // The neck
  if (hals === 'rond') {
    p.l('M196 68C212 96 268 96 284 68', tint(c, -0.35), 17);
    if (boord) p.l('M196 66C212 94 268 94 284 66', tint(c, 0.1), 15, { dash: '3 3', cap: 'butt' });
    else p.l('M196 66C212 94 268 94 284 66', tint(c, -0.05), 12);
  }
  if (hals === 'v') p.p('M196 66C204 100 224 128 240 150C256 128 276 100 284 66L276 60C270 92 254 118 240 134C226 118 210 92 204 60Z', p.lin(196, 0, 284, 0, [0, tint(c, 0.15)], [1, tint(c, -0.45)]));
  if (hals === 'kraag') {
    p.p('M196 60C188 76 186 96 190 122L240 104L204 62Z', p.lin(186, 60, 240, 122, [0, tint(c, 0.35)], [1, tint(c, -0.15)])).p('M284 60C292 76 294 96 290 122L240 104L276 62Z', p.lin(240, 60, 294, 122, [0, c], [1, tint(c, -0.45)]));
    p.l('M190 122L240 104L290 122', tint(c, -0.55), 3, { o: 0.6 });
  }
  if (hals === 'col') {
    p.p('M192 34C220 24 262 24 290 34L296 92C272 108 256 114 240 116C224 114 208 108 184 92Z', p.lin(186, 0, 296, 0, [0, tint(c, 0.1)], [0.3, tint(c, 0.32)], [1, tint(c, -0.4)])).e(240, 38, 47, 11, tint(c, -0.62));
    if (sluit === 'rits') p.l('M240 48V116', tint(c, -0.6), 15, { cap: 'butt' }).l('M240 48V116', '#c3ccd2', 7, { cap: 'butt', dash: '3 3' });
  }
  if (hals === 'revers') {
    p.p('M198 58C178 84 172 118 176 150L200 148L196 166L240 214C232 160 212 108 204 62Z', p.lin(172, 60, 240, 210, [0, tint(c, 0.5)], [1, tint(c, -0.12)])).p('M282 58C302 84 308 118 304 150L280 148L284 166L240 214C248 160 268 108 276 62Z', p.lin(240, 60, 310, 210, [0, tint(c, 0.1)], [1, tint(c, -0.35)]));
    p.l('M176 150L200 148L196 166L240 214L284 166L280 148L304 150', tint(c, -0.45), 3, { o: 0.7 });
  }
}
/** The bow of a hanger, its hook at (240, 6). */
export function hanger(p: Teken): void {
  p.l('M240 62V44C240 32 262 32 262 18C262 4 236 0 226 14', '#6d7981', 9).l('M240 60V44C240 32 262 32 262 18C262 4 236 0 226 14', '#dfe5e8', 3, { t: 'translate(-2 -1)' });
  p.p('M240 52C214 66 170 78 142 98L148 108C180 92 220 82 240 82S300 92 332 108L338 98C310 78 266 66 240 52Z', p.lin(0, 52, 0, 108, [0, '#dba868'], [1, '#8a5527']));
}
export interface Broek {
  c: string;
  kort?: boolean;
  jeans?: boolean;
  op?: (p: Teken) => void;
}
/** Trousers, the waist at 40 and the legs to 440 (short: to 270). */
export function broek(p: Teken, { c, kort, jeans, op }: Broek): void {
  const e = kort ? 270 : 440;
  const b = kort ? 14 : 0;
  p.p('M150 44C200 30 280 30 330 44L326 74H154Z', tint(c, -0.6));
  const been = (k: 1 | -1) =>
    p.g(k > 0 ? undefined : 'translate(480 0) scale(-1 1)', () => {
      const d = kort ? 'M150 46C190 60 220 62 242 62V190C240 214 236 244 232 262C192 274 144 270 104 256C118 200 132 130 150 46Z' : `M150 46C190 60 220 62 242 62V190C236 260 226 330 218 ${e}C186 ${e + 12} 146 ${e + 8} ${116 - b} ${e - 6}C122 320 132 160 150 46Z`;
      p.v(d, p.lin(118, 0, 240, 0, [0, tint(c, k > 0 ? -0.1 : -0.45)], [0.35, tint(c, k > 0 ? 0.3 : 0)], [0.7, c], [1, tint(c, -0.35)]), () => {
        plooi(p, `M206 190C186 204 170 208 148 208`, c, 0.7);
        plooi(p, `M226 214C200 236 176 244 142 246`, c, 0.6);
        if (!kort) {
          plooi(p, 'M206 320C184 334 160 336 126 328', c, 0.7);
          plooi(p, 'M214 344C190 356 160 360 124 354', c, 0.5);
        }
        p.l(`M184 120L172 ${e}`, tint(c, 0.6), 7, { o: 0.22 });
        p.l(`M${112 - b} ${e - 18}C146 ${e - 4} 186 ${e} 222 ${e - 12}`, tint(c, jeans ? 0.6 : -0.5), 3, { dash: '7 4', o: 0.8 });
      });
    });
  been(1);
  been(-1);
  p.p('M150 44C190 58 290 58 330 44L334 78C290 94 190 94 146 78Z', p.lin(146, 0, 334, 0, [0, tint(c, -0.05)], [0.3, tint(c, 0.25)], [1, tint(c, -0.45)]));
  const naad = jeans ? '#e2a44a' : tint(c, -0.55);
  p.l('M146 78C190 94 290 94 334 78', naad, 3, { dash: '7 4' }).l('M242 90V186', tint(c, -0.55), 3, { o: 0.8 }).l('M250 92C258 130 256 160 242 184', naad, 3, { dash: '7 4' });
  p.l('M146 96C150 126 176 140 206 138L212 92M334 96C330 126 304 140 274 138L268 92', tint(c, -0.55), 4).l('M150 98C156 122 178 134 202 132M330 98C324 122 302 134 278 132', naad, 2.5, { dash: '6 4' });
  for (const x of [168, 212, 268, 312]) p.p(blok(x - 6, 46, 12, 42, 3), p.lin(x - 6, 0, x + 6, 0, [0, tint(c, 0.2)], [1, tint(c, -0.4)]));
  p.e(242, 70, 9, 9, p.rad(239, 67, 11, 11, [0, '#fff3c4'], [0.5, '#d9a52e'], [1, '#7a5510']));
  op?.(p);
}

const REFLEX = (p: Teken, d: string, w = 26): void => {
  p.l(d, '#f6c92a', w + 12, { cap: 'butt' }).l(d, '#aab5bc', w, { cap: 'butt' }).l(d, '#eef2f4', w * 0.5, { cap: 'butt', t: 'translate(-4 -4)', o: 0.8 });
};
const los = (id: string, o: Bovenstuk, t?: string) => teken(id, (p) => p.g(t, () => bovenstuk(p, o)));
/** A garment at this size and place, from the box of 480. */
const maat = (p: Teken, x: number, y: number, s: number, draw: () => void, rot = 0) => p.g(`translate(${x} ${y}) ${rot ? `rotate(${rot}) ` : ''}scale(${s}) translate(-240 -240)`, draw);

export const trui = los('trui', {
  c: '#e2731f',
  boord: true,
  op: (p) => {
    for (const [y, c] of [
      [186, '#fbe7c0'],
      [224, '#fbe7c0'],
    ] as const)
      p.l(`M120 ${y}C190 ${y + 14} 290 ${y + 14} 360 ${y}`, c, 7);
    p.l('M132 212L156 194L180 218L204 198L228 222L252 200L276 220L300 196L324 216L350 192', '#8a2f16', 9);
    for (let y = 120; y < 380; y += 12) p.l(`M130 ${y}C190 ${y + 12} 290 ${y + 12} 350 ${y}`, tint('#e2731f', -0.5), 1.6, { dash: '5 5', o: 0.35 });
  },
});
export const shirt = los('shirt', { c: '#8f63b8', mouw: 'kort' }, 'translate(0 -6)');
export const jas = los('jas', { c: '#c9372c', sluit: 'rits', hals: 'col', zakken: 'steek' });
export const spijkerbroek = teken('broek', (p) => broek(p, { c: '#2f6399', jeans: true }));
export const werkjas = teken('werkjas', (p) => {
  hanger(p);
  bovenstuk(p, {
    c: '#dfe6ea',
    sluit: 'knopen',
    hals: 'revers',
    zakken: 'opgezet',
    op: (q) => q.p(blok(284, 142, 9, 44, 4), q.buis('#2f78c0', 284, 0, 293, 0)).p(blok(298, 150, 9, 36, 4), q.buis('#cf3b2f', 298, 0, 307, 0)).p(blok(272, 170, 46, 50, 5), q.lin(272, 0, 318, 0, [0, '#f4f7f8'], [1, '#b9c5cc']), { stroke: '#8d999f', sw: 2.5 }),
  });
});
export const werkkleding = teken('werkkleding', (p) => {
  const c = '#2a5c94';
  maat(p, 240, 336, 0.66, () => broek(p, { c, op: (q) => { REFLEX(q, 'M122 372C156 384 190 386 222 378'); REFLEX(q, 'M258 378C290 386 324 384 358 372'); } }));
  maat(p, 240, 180, 0.73, () => {
    hanger(p);
    bovenstuk(p, { c, sluit: 'rits', hals: 'kraag', zakken: 'borst', op: (q) => REFLEX(q, 'M124 288C190 306 290 306 356 288') });
  });
});
const GEEL = '#eab51c';
export const regenpak = teken('regenpak', (p) => {
  maat(p, 240, 350, 0.6, () => broek(p, { c: GEEL }));
  maat(p, 240, 206, 0.78, () => {
    // The hood stands behind the neck
    p.p('M184 84C160 20 196 -22 240 -22S320 20 296 84C270 108 210 108 184 84Z', p.lin(176, -20, 304, 90, [0, tint(GEEL, 0.4)], [0.5, GEEL], [1, tint(GEEL, -0.4)])).p('M202 82C184 36 208 4 240 4S296 36 278 82C262 98 218 98 202 82Z', p.lin(0, 4, 0, 96, [0, tint(GEEL, -0.7)], [1, tint(GEEL, -0.45)]));
    bovenstuk(p, { c: GEEL, sluit: 'rits', hals: 'kraag', zakken: 'steek', op: (q) => q.p('M120 246C190 262 290 262 360 246V262C290 278 190 278 120 262Z', '#c3ccd2').gloed(190, 180, 22, 60, '#ffffff', 0.5) });
    p.l('M212 108C208 130 208 146 212 160M268 108C272 130 272 146 268 160', '#ffffff', 4);
  });
});
const REK = '#59656d';
const rek = (p: Teken, wielen: boolean) => {
  p.grond(240, 446, 200, 18, 0.34);
  for (const x of [48, 432]) {
    p.l(`M${x} 66V424`, tint(REK, -0.4), 15).l(`M${x} 66V424`, tint(REK, 0.45), 6, { t: 'translate(-3 0)' });
    p.l(`M${x - 34} 440L${x} 422L${x + 34} 440`, tint(REK, -0.4), 13).l(`M${x - 34} 438L${x} 420L${x + 34} 438`, tint(REK, 0.3), 5);
    if (wielen) for (const d of [-32, 32]) p.e(x + d, 448, 14, 14, '#14181b').e(x + d - 1, 447, 8, 8, '#7d8a92').e(x + d - 1, 447, 3, 3, '#22292e');
  }
  p.l('M34 66H446', tint(REK, -0.4), 17).l('M34 62H446', tint(REK, 0.5), 6);
};
export const kleren = teken('kleren', (p) => {
  rek(p, false);
  const J = '#c9372c';
  // A dress, a shirt and jeans on their hangers
  maat(p, 128, 178, 0.56, () => {
    hanger(p);
    bovenstuk(p, { c: J, mouw: 'geen' });
    p.p('M146 330C190 344 290 344 334 330C352 420 380 500 404 566C340 592 140 592 76 566C100 500 128 420 146 330Z', p.lin(80, 0, 400, 0, [0, tint(J, -0.12)], [0.3, tint(J, 0.28)], [0.6, J], [1, tint(J, -0.42)]));
    for (const d of ['M180 350C168 430 150 500 136 572', 'M228 352C226 430 220 510 214 582', 'M280 350C292 430 300 500 310 578', 'M318 344C332 420 348 480 362 562']) plooi(p, d, J, 1);
    p.l('M144 330C190 346 290 346 336 330', tint(J, -0.55), 15).l('M144 328C190 344 290 344 336 328', tint(J, -0.2), 9);
  });
  maat(p, 246, 176, 0.54, () => {
    hanger(p);
    bovenstuk(p, { c: '#3a86c8', mouw: 'kort' });
  });
  maat(p, 356, 208, 0.62, () => {
    p.g('translate(0 -44)', () => hanger(p));
    broek(p, { c: '#2c4f7c', jeans: true });
  });
});
export const garderobe = teken('garderobe', (p) => {
  rek(p, true);
  [
    [126, '#b8342b', 'kraag'],
    [238, '#2b4a77', 'revers'],
    [350, '#2f7d4a', 'col'],
  ].forEach(([x, c, hals]) =>
    maat(p, x as number, 206, 0.64, () => {
      hanger(p);
      bovenstuk(p, { c: c as string, hals: hals as 'kraag', sluit: hals === 'col' ? 'rits' : 'knopen', zakken: 'steek' });
    }),
  );
});
export const rok = teken('rok', (p) => {
  const c = '#7b4fa8';
  p.l('M240 66V52C240 38 262 40 262 24C262 8 236 4 226 18', '#6d7981', 11).l('M240 64V52C240 38 262 40 262 24C262 8 236 4 226 18', '#dfe5e8', 4, { t: 'translate(-2 -1)' });
  p.l('M118 78H362', '#59656d', 13).l('M118 75H362', '#dfe5e8', 4);
  for (const x of [160, 320]) p.p(blok(x - 12, 70, 24, 46, 5), p.lin(x - 12, 0, x + 12, 0, [0, '#dfe5e8'], [1, '#6d7981']));
  const n = 9;
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n];
    const [x0, x1] = [150 + a * 180, 150 + b * 180];
    const [e0, e1] = [66 + a * 348, 66 + b * 348];
    const k = 0.2 - Math.abs(i - 3) * 0.075;
    p.p(`M${x0} 140L${x1 + 1} 140C${x1 + (e1 - x1) * 0.25} 240 ${e1} 340 ${e1 + 1} ${430 + (i % 2) * 6}Q${(e0 + e1) / 2} 450 ${e0} ${430 + ((i + 1) % 2) * 6}C${e0} 340 ${x0 + (e0 - x0) * 0.25} 240 ${x0} 140Z`, p.lin(e0, 0, e1, 0, [0, tint(c, k + 0.16)], [0.55, tint(c, k)], [1, tint(c, k - 0.4)]));
  }
  p.p('M146 106C190 118 290 118 334 106L338 146C290 160 190 160 142 146Z', p.lin(142, 0, 338, 0, [0, tint(c, -0.1)], [0.3, tint(c, 0.25)], [1, tint(c, -0.45)])).e(196, 134, 9, 9, '#eddcf8');
});
export const bedrijfskleding = teken('bedrijfskleding', (p) => {
  const c = '#2b4a77';
  maat(p, 170, 330, 0.66, () => broek(p, { c, op: (q) => q.p(blok(146, 280, 56, 66, 8), tint(c, -0.2), { stroke: tint(c, 0.3), sw: 3 }).p(blok(280, 280, 56, 66, 8), tint(c, -0.35), { stroke: tint(c, 0.1), sw: 3 }) }));
  maat(p, 170, 176, 0.7, () => {
    hanger(p);
    bovenstuk(p, { c, sluit: 'rits', hals: 'kraag', zakken: 'borst' });
  });
});
/** Loose pieces for a picture of several things; each in the 120 box. */
export const stukken: Record<string, () => JSX.Element> = {
  winterjas: teken('winterjas', (p) => bovenstuk(p, { c: '#2f6fb5', sluit: 'rits', hals: 'col', gewatteerd: true })),
  werkhemd: teken('werkhemd', (p) => {
    hanger(p);
    bovenstuk(p, { c: '#3f8a4f', sluit: 'rits', hals: 'kraag', zakken: 'borst' });
  }),
  sportshirt: los('sportshirt', { c: '#3a86c8', mouw: 'kort' }),
  sportbroek: teken('sportbroek', (p) => broek(p, { c: '#2c4468', kort: true })),
};

/** The hi-vis vest, open at the neck, with its silver bands and the holder for a badge. */
const vest = teken('hesje', (p) => {
  const c = '#f07a1a';
  p.g('translate(240 48) scale(1.24 1.01) translate(-240 -62)', () => {
    bovenstuk(p, {
      c,
      mouw: 'geen',
      hals: 'v',
      op: (q) => {
        q.l('M240 146V424', '#39434a', 12, { cap: 'butt' }).l('M240 146V424', '#c3ccd2', 5, { cap: 'butt', dash: '3 3' }).p(blok(234, 158, 12, 30, 4), q.lin(234, 0, 246, 0, [0, '#eef2f4'], [1, '#6d7981']));
        for (const [d, w] of [
          ['M182 66C188 130 176 200 168 268', 23],
          ['M298 66C292 130 304 200 312 268', 23],
          ['M120 268C190 288 290 288 360 268', 31],
          ['M120 346C190 366 290 366 360 346', 31],
        ] as const)
          q.l(d, '#8d999f', w, { cap: 'butt' }).l(d, '#dfe5e8', w - 5, { cap: 'butt' }).l(d, '#ffffff', w * 0.3, { cap: 'butt', o: 0.85, t: 'translate(-3 -3)' });
        for (const x of [154, 262]) q.p(blok(x, 300, 64, 100, 6), 'none', { stroke: tint(c, -0.4), sw: 3 }).l(`M${x} 312H${x + 64}`, tint(c, -0.4), 3);
        q.gloed(326, 260, 26, 160, '#5a2404', 0.3);
      },
    });
  });
  p.p(blok(262, 150, 58, 76, 6), '#dcebf3', { stroke: '#8fa6b3', sw: 2.5 }).p(blok(270, 164, 42, 54, 3), '#ffffff').p(blok(275, 171, 32, 20, 2), '#2f86cf').l('M277 201H305M277 209H298', '#8d999f', 4).p(blok(282, 138, 18, 20, 4), p.lin(282, 0, 300, 0, [0, '#7d8a92'], [1, '#22292e']));
});
/** About 74 wide and 92 tall at s = 1; (x, y) is the middle of its neckline at the top. */
export const Vest = ({ x = 60, y = 12, s = 1 }: { x?: number; y?: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s}) translate(-60 -12)`}>{vest()}</g>;

/** The washcloth on a hand, over the wash basin with its soap. */
export const washandje = teken('washandje', (p) => {
  const c = '#3a8fce';
  // The basin with water in it
  p.grond(240, 456, 190, 14, 0.36);
  p.p('M30 340H450C446 400 412 456 372 456H108C68 456 34 400 30 340Z', p.lin(30, 0, 450, 0, [0, '#dfe5e9'], [0.3, '#ffffff'], [1, '#aebbc3']));
  p.e(240, 340, 212, 34, p.lin(0, 306, 0, 374, [0, '#ffffff'], [1, '#c9d3d9'])).e(240, 344, 190, 26, p.lin(60, 320, 420, 370, [0, '#9fd2ee'], [1, '#4f9fce'])).l('M110 340Q150 332 190 340M290 352Q340 346 380 350', '#ffffff', 4, { o: 0.7 });
  p.p(blok(50, 302, 84, 34, 14), p.lin(0, 302, 0, 336, [0, '#fbe08a'], [0.5, '#eab51c'], [1, '#a87412'])).p(blok(62, 306, 58, 9, 5), '#fff6d2', { o: 0.8 });
  // The arm comes from the right, the cloth over the hand
  p.v('M480 176L330 196C318 226 322 266 338 286L480 300Z', p.lin(0, 176, 0, 300, [0, '#d29a72'], [0.35, '#b47b55'], [1, '#70432c']), () => p.l('M344 210C338 232 340 256 350 274', '#5e3522', 4, { o: 0.4 }));
  p.p('M480 150L414 164C404 210 406 270 420 316L480 326Z', p.lin(0, 150, 0, 326, [0, '#a57bd0'], [0.4, '#7b4fa8'], [1, '#432763']));
  p.l('M416 168C406 212 408 268 422 312', '#5d3a85', 9);
  p.p('M150 210C140 168 156 118 190 96C206 92 218 104 214 122C206 146 206 168 214 190Z', p.lin(150, 100, 214, 200, [0, tint(c, 0.4)], [0.5, c], [1, tint(c, -0.35)]));
  const d = 'M348 180C300 160 236 150 176 160C108 172 58 200 54 238C52 280 104 306 176 314C240 320 300 314 352 302C364 262 362 216 348 180Z';
  p.v(d, p.lin(0, 156, 0, 316, [0, tint(c, 0.4)], [0.4, c], [1, tint(c, -0.45)]), () => {
    // Loops of towelling
    for (let i = 0; i < 230; i++) {
      const [x, y] = [58 + ((i * 67) % 256), 160 + ((i * 43) % 152)];
      p.l(`M${x} ${y}q4 -5 8 0`, tint(c, i % 2 ? 0.55 : -0.4), 3, { o: 0.42 });
    }
    plooi(p, 'M120 232C170 224 220 226 270 236', c, 0.8);
    plooi(p, 'M112 266C160 262 210 266 250 276', c, 0.6);
    p.p('M306 150H372V320H306C318 270 318 210 306 150Z', p.lin(0, 160, 0, 316, [0, '#ffffff'], [1, '#aebbc3'])).l('M326 150C338 210 338 270 326 320', c, 6).l('M314 150C326 210 326 270 314 320', '#aebbc3', 2.5, { dash: '6 4' });
  });
  p.l('M340 176C356 146 380 150 378 170C376 186 360 190 350 188', '#c3ccd2', 7).l('M340 175C356 145 380 149 378 169C376 185 360 189 350 187', '#ffffff', 4);
  // Foam
  for (const [x, y, r] of [
    [76, 176, 22],
    [106, 148, 16],
    [52, 206, 15],
    [84, 134, 10],
    [128, 170, 11],
    [120, 300, 17],
    [150, 316, 12],
    [96, 312, 10],
  ])
    p.e(x, y, r, r, p.rad(x - r * 0.3, y - r * 0.35, r * 1.25, r * 1.25, [0, '#ffffff'], [0.6, '#e6f4fb'], [1, '#8fc4e0'])).e(x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.2, '#ffffff');
});

/** The shirt: light blue cotton with a stiff collar, buttons and a breast pocket. */
export const overhemd = teken('overhemd', (p) => bovenstuk(p, { c: '#8fc3e6', sluit: 'knopen', hals: 'kraag', zakken: 'borst' }));
