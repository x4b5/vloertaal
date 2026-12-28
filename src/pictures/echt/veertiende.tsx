import { bovenop, kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** Things of the tenth group of the weaker pictures (26 December 2026). */

/** A pseudo-random row that is the same every time. */
const toeval = (zaad: number) => () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;

/** A bale of straw: thousands of stalks, two twines that cut into it, frayed edges. */
export const strobaal = teken('strobaal', (p) => {
  const [L, B, H] = [330, 170, 170];
  const r = kijk(L, B, H, { hoek: 30, neer: 16, ver: 1700 }, [26, 452, 412]);
  p.grond(240, 410, 214, 34, 0.45);
  const kans = toeval(77);
  const tinten = ['#fbe9a6', '#f0cf6c', '#d9ab3f', '#b98524', '#8f6216'];
  const halmen = (w: number, h: number, n: number, lang: number, op: string) => {
    p.v(blok(0, 0, w, h, 4), op, () => {
      for (let i = 0; i < n; i++) {
        const [x, y, l, d] = [kans() * w - 20, kans() * h, lang * (0.4 + kans()), (kans() - 0.5) * 12];
        p.l(`M${x.toFixed(1)} ${y.toFixed(1)}L${(x + l).toFixed(1)} ${(y + d).toFixed(1)}`, tinten[Math.floor(kans() * 5)], 2.2, { o: 0.85 });
      }
    });
  };
  // Loose ends that stick out behind the edges
  p.op(zij(r, H), () => { for (let i = 0; i < 34; i++) { const x = kans() * L; p.l(`M${x.toFixed(1)} 6L${(x + (kans() - 0.5) * 30).toFixed(1)} ${(-6 - kans() * 12).toFixed(1)}`, tinten[1 + Math.floor(kans() * 3)], 2.2); } for (let i = 0; i < 16; i++) { const y = 10 + kans() * (H - 16); p.l(`M4 ${y.toFixed(1)}L${(-8 - kans() * 12).toFixed(1)} ${(y + (kans() - 0.5) * 16).toFixed(1)}`, tinten[1 + Math.floor(kans() * 3)], 2.2); } });
  p.op(bovenop(r, H), () => halmen(L, B, 110, 74, '#edcb68'));
  p.op(voor(r, H, L), () => { p.v(blok(0, 0, B, H, 4), '#b07f24', () => { for (let i = 0; i < 130; i++) { const [x, y] = [kans() * B, kans() * H]; p.e(+x.toFixed(1), +y.toFixed(1), 3.2, 2.8, tinten[Math.floor(kans() * 4)]).e(+x.toFixed(1), +y.toFixed(1), 1.4, 1.2, '#6b480e'); } p.p(blok(0, 0, B, H), '#5a3a08', { o: 0.22 }); }); });
  p.op(zij(r, H), () => { halmen(L, H, 130, 80, '#e2b84e'); p.p(blok(0, H - 46, L, 46), p.lin(0, H - 46, 0, H, [0, '#6b480e', 0], [1, '#6b480e', 0.4])); });
  // The twines, pulled tight
  const touw = (x: number) => {
    const q = (a: number, b: number, c: number) => r(a, b, c).map((v) => v.toFixed(1)).join(' ');
    const d = `M${q(x, 0, 4)}L${q(x, 0, H - 4)}L${q(x, B, H - 3)}`;
    p.l(d, '#6b480e', 10, { o: 0.4 }).l(d, '#1f5f9e', 5).l(d, '#8cc4f0', 1.6, { t: 'translate(-1 -1)' });
  };
  touw(96); touw(234);
  for (let i = 0; i < 12; i++) { const x = 40 + kans() * 380; const y = 412 + kans() * 20; p.l(`M${x.toFixed(1)} ${y.toFixed(1)}l${(14 + kans() * 18).toFixed(1)} ${((kans() - 0.5) * 12).toFixed(1)}`, tinten[1 + Math.floor(kans() * 3)], 2.4); }
});

/** The hook of a hoist, hanging from (220, 336): steel, thick in its bend, with the catch across its mouth. */
export const lasthaak = teken('lasthaak', (p) => {
  p.p(blok(200, 316, 40, 32, 8), p.lin(200, 0, 240, 0, [0, '#1c2327'], [0.35, '#6d7a83'], [1, '#12171a'])).p('M210 344H230L228 362H212Z', '#8d99a1');
  const d = 'M212 358C208 370 232 376 246 392C268 418 256 458 216 460C180 462 158 436 160 408C161 398 172 396 175 406C178 424 192 432 206 430C224 428 230 412 220 402C206 392 194 380 200 362Z';
  p.p(d, '#2c363d', { t: 'translate(3 3)', o: 0.7 }).p(d, p.lin(158, 380, 262, 450, [0, '#eef2f4'], [0.35, '#a9b5bc'], [0.7, '#6d7a83'], [1, '#39434a']));
  p.l('M206 366C206 380 230 386 242 402C256 424 242 448 214 450', '#ffffff', 4, { o: 0.75 });
  p.l('M208 378L168 404', '#c8342b', 7).l('M206 376L170 400', '#ff9c8d', 2, { o: 0.8 }).e(208, 378, 6, 6, '#39434a');
});

/** A crumpled sheet of paper round (0, 0), about 34 across. */
export const prop = teken('papierprop', (p) => {
  const d = 'M-30 -14L-22 -28L-8 -26L2 -34L16 -28L28 -22L30 -8L36 4L28 16L24 28L8 30L-4 36L-16 28L-30 24L-32 8L-38 -2Z';
  p.g('translate(240 240) scale(1.1)', () => {
    p.p(d, '#6d7a83', { t: 'translate(2 4)', o: 0.6 }).p(d, p.lin(-30, -30, 30, 34, [0, '#ffffff'], [1, '#c5d0d7']));
    for (const [v, k] of [['M-22 -28L-6 -10L-30 -14Z', '#dfe7eb'], ['M-6 -10L2 -34L16 -28L10 -6Z', '#f7fafb'], ['M10 -6L28 -22L30 -8L14 6Z', '#b3c0c8'], ['M-6 -10L10 -6L4 12L-14 8Z', '#e9eff2'], ['M-14 8L-32 8L-30 24L-8 22Z', '#b9c6ce'], ['M4 12L14 6L28 16L24 28L8 30Z', '#9fb0ba'], ['M-14 8L4 12L8 30L-4 36L-8 22Z', '#d0dae0']] as const) p.p(v, k);
    p.l('M-22 -28L-6 -10L10 -6L28 -22M-6 -10L-14 8L4 12L14 6M-14 8L-8 22L-4 36M4 12L8 30M-24 0L-14 8M16 -28L10 -6', '#8697a2', 1.4, { o: 0.7 }).l('M-16 -18L-10 -14M16 18L22 16M-22 16L-16 14', '#ffffff', 2);
  });
});

/** Leek: the white shaft, the leaves folded in each other that fan out from it, the beard of roots. */
export const preistengel = teken('preistengel', (p) => {
  p.grond(180, 440, 120, 14, 0.3);
  p.g('rotate(34 240 250)', () => {
    const blad = (d: string, nerf: string, k: string) => p.p(d, p.lin(150, 30, 330, 220, [0, tint(k, -0.3)], [0.5, k], [1, tint(k, 0.35)])).l(nerf, tint(k, 0.55), 3, { o: 0.75 }).l(nerf, tint(k, -0.45), 1.6, { t: 'translate(3 1)', o: 0.6 });
    blad('M226 236C206 176 168 130 106 84C100 60 118 52 136 62C196 106 236 160 250 226Z', 'M116 74C176 118 216 170 236 226', '#3d7a4a');
    blad('M250 236C262 170 300 118 360 72C376 64 390 76 382 94C330 134 292 180 268 236Z', 'M372 82C318 126 280 176 258 232', '#3d7a4a');
    blad('M230 236C220 160 208 90 196 22C206 6 226 6 234 24C246 92 254 160 254 236Z', 'M214 18C228 90 240 160 244 230', '#4c9156');
    blad('M240 236C248 160 268 92 292 32C306 20 322 30 318 48C292 104 274 168 266 236Z', 'M306 38C280 98 262 162 254 230', '#5aa35c');
    // The shaft, from green to white, with the folds of the leaves in a V
    const d = 'M206 222C214 196 224 184 240 178C258 184 268 198 274 222C278 290 276 350 278 402C278 420 262 428 240 428C218 428 202 420 202 402C204 350 202 290 206 222Z';
    p.v(d, p.lin(0, 180, 0, 428, [0, '#5fa556'], [0.22, '#a5cf7c'], [0.42, '#e4efc4'], [0.6, '#fbfaee'], [1, '#f3ecd6']), () => {
      p.p('M200 170H222C214 250 214 340 216 430H200Z', '#8aa35c', { o: 0.28 }).p('M258 170H282V430H262C266 340 264 250 258 170Z', '#6f7f4e', { o: 0.35 });
      for (const [a, o] of [[196, 0.8], [226, 0.6], [262, 0.4]] as const) p.l(`M204 ${a}L240 ${a + 40}L276 ${a}`, '#3f7d3e', 3, { o });
      for (const x of [214, 224, 234, 246, 256, 266]) p.l(`M${x} 236C${x - 1} 300 ${x + 1} 360 ${x} 424`, '#a9b98a', 1.6, { o: 0.55 });
    });
    p.p('M204 418C222 432 258 432 276 418L268 440H212Z', '#d9c79c');
    for (let i = 0; i < 17; i++) { const x = 212 + i * 3.5; const q = (i - 8) * 4.2; p.l(`M${x} 436C${x + q * 0.3} 450 ${x + q} 456 ${(x + q * 1.1 + (i % 3) * 3).toFixed(1)} ${468 + (i % 4) * 5}`, i % 2 ? '#b79a62' : '#ddc894', 2.4); }
  });
});

/** A wall plug of ribbed plastic with its screw half in it. */
export const plugHuls = teken('muurplug', (p) => {
  p.g('rotate(-10 240 240)', () => {
    const rood = '#cf3a30';
    // The body: rings of shallow ribs, wings, a split
    p.p('M196 190C200 184 206 184 210 188L222 190L230 184L242 190L250 184L262 190L270 184L282 191L290 185L302 192L310 187L322 194L330 190L342 197L380 208C398 216 408 228 408 240S398 264 380 272L342 283L330 290L322 286L310 293L302 288L290 295L282 289L270 296L262 290L250 296L242 290L230 296L222 290L210 292C206 296 200 296 196 290Z', p.lin(0, 184, 0, 296, [0, tint(rood, 0.1)], [0.2, tint(rood, 0.5)], [0.42, rood], [1, tint(rood, -0.55)]));
    for (let x = 226; x < 340; x += 20) p.l(`M${x} 188C${x + 8} 216 ${x + 8} 264 ${x} 292`, tint(rood, -0.45), 3, { o: 0.7 }).l(`M${x + 4} 190C${x + 12} 216 ${x + 12} 264 ${x + 4} 290`, tint(rood, 0.55), 1.8, { o: 0.6 });
    p.p('M258 236L404 233V247L258 246Z', '#5a0f0b').l('M258 234L404 231', tint(rood, 0.6), 2, { o: 0.7 });
    p.p('M286 190L322 166C332 164 336 172 330 180L312 194Z', p.lin(290, 160, 330, 196, [0, tint(rood, 0.45)], [1, tint(rood, -0.2)])).p('M286 292L322 314C332 316 336 308 330 300L312 288Z', tint(rood, -0.5));
    p.e(200, 240, 20, 60, tint(rood, -0.45)).e(192, 240, 20, 60, p.lin(172, 180, 212, 300, [0, tint(rood, 0.5)], [0.5, rood], [1, tint(rood, -0.4)])).e(191, 240, 10, 28, '#3d0a07');
  });
});
/** The screw of the plug, long enough to go right through it, `h` turned in eighths. */
export const plugSchroef = (h: number) => teken(`plugschroef${h}`, (p) => {
  p.g('rotate(-10 240 240)', () => {
    const staal = p.lin(0, 220, 0, 260, [0, '#8d99a1'], [0.3, '#ffffff'], [0.6, '#aab6bd'], [1, '#4b565e']);
    p.p('M92 224H330L352 240L330 256H92Z', staal);
    for (let x = 100 - h * 1.625; x < 326; x += 13) if (x > 90) p.p(`M${x} 214L${x + 8} 216L${x + 15} 264L${x + 7} 266Z`, p.lin(0, 214, 0, 266, [0, '#dfe6e9'], [0.4, '#ffffff'], [1, '#59656d'])).l(`M${x + 9} 218L${x + 16} 262`, '#39434a', 2, { o: 0.6 });
    p.p('M60 200C70 204 84 216 98 224V256C84 264 70 276 60 280Z', staal).e(60, 240, 14, 41, '#6d7a83').e(57, 240, 14, 40, p.lin(43, 200, 71, 280, [0, '#ffffff'], [1, '#93a1a9']));
    p.g(`translate(57 240) scale(.36 1) rotate(${h * 45}) scale(2.78 1) translate(-57 -240)`, () => p.p('M54 214H60L61 233L68 235V245L61 247L60 266H54L53 247L46 245V235L53 233Z', '#2c363d'));
  });
})();

/** A clear bottle of brake fluid; its label shows a brake disc with its caliper. */
export const remfles = teken('remfles', (p) => {
  p.grond(240, 424, 130, 20, 0.45);
  const d = 'M206 128H274V152C274 172 340 176 340 222V396C340 412 330 420 314 420H166C150 420 140 412 140 396V222C140 176 206 172 206 152Z';
  p.v(d, p.lin(140, 0, 340, 0, [0, '#c3d1d9'], [0.18, '#f7fafb'], [0.6, '#dfe8ec'], [1, '#9db0bb']), () => {
    p.p('M140 226C180 234 300 234 340 226V420H140Z', p.lin(140, 0, 340, 0, [0, '#c98d1c'], [0.2, '#ffd765'], [0.6, '#eeb52e'], [1, '#a8700f'])).l('M140 226C180 234 300 234 340 226', '#fff0b8', 3);
    p.p(blok(148, 190, 12, 220, 6), '#ffffff', { o: 0.55 });
  });
  p.p(blok(140, 256, 200, 128), p.lin(140, 0, 340, 0, [0, '#c3ced4'], [0.2, '#ffffff'], [0.7, '#f1f5f7'], [1, '#a9b8c1'])).p('M140 256H340V270H140ZM140 372H340V384H140Z', '#c8342b');
  // Disc and caliper
  p.e(234, 322, 44, 44, '#59656d').e(232, 320, 44, 44, p.rad(218, 304, 60, 60, [0, '#ffffff'], [0.6, '#b3c0c7'], [1, '#7d8a93'])).e(232, 320, 17, 17, '#4b565e').e(232, 320, 7, 7, '#c3ced4');
  for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; p.e(+(232 + 31 * Math.cos(a)).toFixed(1), +(320 + 31 * Math.sin(a)).toFixed(1), 3, 3, '#39434a'); }
  p.p('M252 278C276 284 290 306 288 330L268 336C264 318 258 306 244 298Z', p.lin(250, 280, 290, 336, [0, '#ef5b4c'], [1, '#93201a']));
  // The cap
  p.p(blok(196, 72, 88, 60, 9), p.lin(196, 0, 284, 0, [0, '#1c2327'], [0.25, '#7d8a93'], [0.6, '#39434a'], [1, '#12171a']));
  for (let x = 204; x < 282; x += 9) p.l(`M${x} 82V126`, '#0f1417', 2.4, { o: 0.6 });
  p.e(240, 74, 42, 9, '#59656d');
});

/** Sunglasses from the front corner, their legs going back. */
export const zonneglazen = teken('zonneglazen', (p) => {
  p.grond(246, 344, 180, 18, 0.35);
  const montuur = '#20282d';
  // The legs: the far one behind the lens, the near one whole
  p.l('M412 196C440 176 452 150 446 128C442 118 432 116 426 122', '#0f1417', 13).l('M412 193C438 174 448 150 443 130', '#66737b', 3);
  p.l('M66 206C96 164 158 128 226 112C246 108 256 118 252 134', '#0f1417', 15).l('M72 200C102 162 160 130 226 116', '#77848c', 3.600);
  const glas = (d: string, x: number) => {
    p.p(d, montuur, { stroke: montuur, sw: 18 }).l(d, '#77848c', 2.4, { t: 'translate(-2 -8)', o: 0.6 });
    p.v(d, p.lin(x, 200, x + 60, 340, [0, '#11171b'], [0.55, '#33454f'], [1, '#7f97a6']), () => { p.p(`M${x + 20} 190L${x + 74} 190L${x + 14} 350L${x - 40} 350Z`, '#ffffff', { o: 0.16 }).p(`M${x + 88} 190L${x + 100} 190L${x + 40} 350L${x + 28} 350Z`, '#ffffff', { o: 0.14 }); });
  };
  glas('M74 212C116 200 180 200 226 212C232 250 224 296 196 316C166 334 120 330 98 302C82 280 74 244 74 212Z', 84);
  glas('M276 214C318 204 372 204 408 214C412 248 402 290 376 308C348 324 308 320 290 294C278 272 274 244 276 214Z', 286);
  p.l('M222 226C238 210 262 210 280 226', montuur, 16).l('M226 218C240 206 260 206 276 218', '#77848c', 2.6);
  p.e(62, 212, 10, 13, '#c3ced4').e(414, 208, 8, 11, '#8d99a1');
});

/** A nappy laid open from its front: soft and thick, frilled legs, tapes at the back. */
export const luier3d = teken('luier3d', (p) => {
  p.grond(240, 398, 170, 24, 0.4);
  // The back panel behind, with the tapes
  p.p('M70 132C130 110 350 110 410 132L430 150C440 170 438 200 428 216L356 236H124L52 216C42 200 40 170 50 150Z', p.lin(0, 112, 0, 236, [0, '#c5d8e4'], [1, '#8fa9b9'])).l('M76 138C140 118 340 118 404 138', '#ffffff', 5, { o: 0.8 });
  const d = 'M84 178C140 206 340 206 396 178C412 176 424 188 424 204L418 236C416 250 404 254 392 256C348 266 330 300 322 346C318 380 298 396 240 396S162 380 158 346C150 300 132 266 88 256C76 254 64 250 62 236L56 204C56 188 68 176 84 178Z';
  p.p(d, '#6f8a9b', { t: 'translate(3 6)', o: 0.6 }).v(d, p.rad(210, 250, 220, 190, [0, '#ffffff'], [0.6, '#f1f6f9'], [1, '#b9cbd6']), () => {
    p.p('M56 176C140 214 340 214 424 176V206C340 240 140 240 56 206Z', p.lin(0, 180, 0, 236, [0, '#a8dcf5'], [1, '#6db8dd']));
    for (let x = 90; x < 400; x += 22) p.l(`M${x} ${196 + 14 * Math.sin(((x - 56) / 368) * Math.PI)}V${218 + 14 * Math.sin(((x - 56) / 368) * Math.PI)}`, '#4a93ba', 2, { o: 0.45 });
    p.l('M200 262C196 300 200 340 210 380M280 262C284 300 280 340 270 380M240 256V386', '#c5d5df', 4, { o: 0.7 });
    for (const [x, y] of [[190, 286], [288, 296], [240, 330], [214, 362], [268, 360]] as const) p.p(`M${x} ${y - 9}L${x + 3} ${y - 3}L${x + 9} ${y}L${x + 3} ${y + 3}L${x} ${y + 9}L${x - 3} ${y + 3}L${x - 9} ${y}L${x - 3} ${y - 3}Z`, '#f2c23e');
  });
  // The frills round the legs
  for (const s of [1, -1]) for (let i = 0; i < 11; i++) { const t = i / 10; const x = 90 + 70 * Math.sin((t * Math.PI) / 2); const y = 256 + 116 * (1 - Math.cos((t * Math.PI) / 2)); p.e(+(s > 0 ? x : 480 - x).toFixed(1), +y.toFixed(1), 9, 8, p.rad(x, y - 3, 11, 10, [0, '#ffffff'], [1, '#93bcd2'])); }
  // The tapes come round to the front
  for (const [t, k] of [['translate(0 0)', 1], ['translate(480 0) scale(-1 1)', 0]] as const) p.g(t, () => p.p('M44 158C62 156 84 168 112 186C120 192 116 206 106 208C82 206 60 206 46 204Z', p.lin(44, 156, 110, 208, [0, k ? '#59b0e0' : '#3f94c8'], [1, k ? '#2a7fb4' : '#256d9c'])).l('M56 166C72 170 90 180 106 192', '#ffffff', 3, { o: 0.55 }));
});

/** A gold ring with a cut stone. */
export const gouden = teken('goudenring', (p) => {
  p.grond(240, 430, 120, 18, 0.42);
  const goud = p.lin(110, 180, 370, 430, [0, '#fff3b8'], [0.2, '#f0c23e'], [0.45, '#b87d12'], [0.62, '#ffe28a'], [0.82, '#d59a1e'], [1, '#8a5a08']);
  // The inside of the band, then its front
  p.l('M240 174A122 126 0 1 1 239 174', '#8a5a08', 34, { t: 'translate(9 2)' }).l('M240 174A122 126 0 1 1 239 174', goud, 30);
  p.l('M154 214A108 112 0 0 0 150 390', '#fffbe2', 5, { o: 0.9 }).l('M336 386A110 114 0 0 0 350 250', '#fff0b0', 4, { o: 0.6 }).l('M240 190A106 110 0 0 1 344 316', '#6b4404', 3, { o: 0.4 });
  p.p('M196 178L206 128H274L284 178C268 194 212 194 196 178Z', p.lin(196, 0, 284, 0, [0, '#f7d766'], [0.5, '#c08a1a'], [1, '#8a5a08']));
  // The stone: crown and pavilion, facet by facet
  for (const [d, k] of [['M164 98L200 58H222L212 98Z', '#e8f8ff'], ['M222 58H258L268 98H212Z', '#ffffff'], ['M258 58H280L316 98H268Z', '#a9dcf7'], ['M200 58H280L268 50H212Z', '#ffffff'], ['M164 98H212L240 168Z', '#8fd0f3'], ['M212 98H268L240 168Z', '#d5f0fd'], ['M268 98H316L240 168Z', '#4c9fd0'], ['M212 98L226 98L240 168Z', '#ffffff'], ['M290 98L316 98L240 168Z', '#2f7fb4']] as const) p.p(d, k, { stroke: '#7fbfe0', sw: 1.2 });
  for (const x of [186, 240, 294]) p.p(`M${x - 7} 90H${x + 7}L${x + 4} 122H${x - 4}Z`, '#f0c23e').e(x, 90, 8, 6, '#fff0b0');
  for (const [x, y, s] of [[352, 58, 1], [130, 132, 0.7]] as const) p.g(`translate(${x} ${y}) scale(${s})`, () => p.p('M0 -30L5 -5L30 0L5 5L0 30L-5 5L-30 0L-5 -5Z', '#f7d766'));
});

/** The fine cone of spray out of a can, its nozzle at (400, 0) going left; it fills a box 400 wide. */
export const nevel = (p: Teken, x: number, y: number, k: string): void => {
  p.p(`M${x} ${y}L${x - 150} ${y - 64}C${x - 168} ${y - 24} ${x - 168} ${y + 24} ${x - 150} ${y + 64}Z`, p.lin(x, 0, x - 160, 0, [0, k, 0.75], [0.6, k, 0.3], [1, k, 0]));
  const kans = toeval(31);
  for (let i = 0; i < 90; i++) { const t = 0.2 + kans() * 0.85; const h = (kans() - 0.5) * 2; p.e(+(x - 150 * t).toFixed(1), +(y + 58 * t * h).toFixed(1), +(1.2 + kans() * 2.2).toFixed(1), +(1.2 + kans() * 2.2).toFixed(1), k, { o: 0.75 }); }
};
export const spuitnevel = teken('spuitnevel', (p) => nevel(p, 214, 96, '#a277c4'));

/** A syringe with a big thin needle, cut slanting at its end; a drop at the point. */
export const injectienaald = teken('injectienaald', (p) => {
  p.grond(196, 372, 170, 14, 0.38);
  p.g('rotate(-36 240 240)', () => {
    p.p('M30 222H40V262H30C24 262 22 222 30 222Z', p.lin(0, 220, 0, 264, [0, '#6d7a83'], [0.3, '#39434a'], [1, '#12171a'])).p('M40 236H110V248H40Z', '#59656d');
    p.p(blok(100, 206, 10, 72, 5), p.lin(0, 206, 0, 278, [0, '#ffffff'], [1, '#93a9b6']));
    p.p('M108 220H268C274 220 278 226 278 232V252C278 258 274 264 268 264H108Z', p.lin(0, 220, 0, 264, [0, '#f4fbff'], [0.25, '#d5ebf6'], [1, '#8fb4c8']));
    p.p('M168 223H270C274 226 275 230 275 234V250C275 256 273 259 270 261H168Z', p.lin(0, 223, 0, 261, [0, '#a9dcf7'], [0.4, '#59b0e0'], [1, '#2a7fb4'])).p(blok(158, 222, 13, 40, 3), '#2c363d');
    for (let x = 124; x < 270; x += 14) p.l(`M${x} 220V${x % 28 ? 231 : 236}`, '#2c363d', 2);
    p.l('M112 226H264', '#ffffff', 4, { o: 0.9 });
    p.p('M278 230H292L306 236V248L292 254H278Z', p.lin(0, 230, 0, 254, [0, '#ffd98a'], [0.4, '#f2992e'], [1, '#a85c0c']));
    // The needle itself: a tube with a slanting mouth
    p.p('M306 238H452L474 246L306 246Z', p.lin(0, 237, 0, 247, [0, '#7d8a93'], [0.35, '#ffffff'], [0.7, '#93a1a9'], [1, '#4b565e'])).p('M452 238L474 246L446 243Z', '#2c363d');
  });
  p.p('M432 106C440 120 444 126 444 132A12 12 0 0 1 420 132C420 126 424 120 432 106Z', p.rad(428, 128, 18, 20, [0, '#f4fbff'], [0.5, '#a9dcf7'], [1, '#4c9fd0']));
});

/** A multimeter standing up, its two leads plugged in and running out to the probes in front. */
export const meter = teken('multimeter', (p) => {
  const [L, B, H] = [190, 66, 330];
  const r = kijk(L, B, H, { hoek: 24, neer: 10, ver: 1700 }, [48, 300, 400]);
  p.grond(230, 404, 200, 26, 0.42);
  p.op(bovenop(r, H), () => p.p(blok(0, 0, L, B, 3), '#ffdc6b'));
  p.op(voor(r, H, L), () => { p.p(blok(0, 0, B, H, 4), p.lin(0, 0, B, 0, [0, '#c98a0c'], [1, '#8f5f05'])); for (let y = 80; y < 260; y += 18) p.l(`M12 ${y}H54`, '#6e4703', 5, { o: 0.6 }); });
  p.op(zij(r, H), () => {
    p.p(blok(0, 0, L, H, 5), p.lin(0, 0, L, H, [0, '#ffd34d'], [0.5, '#f0b01c'], [1, '#c98a0c'])).p(blok(14, 16, L - 28, H - 32, 14), p.lin(0, 0, 0, H, [0, '#4a545b'], [1, '#262d32']));
    p.p(blok(28, 30, L - 56, 76, 8), '#14191c').p(blok(33, 35, L - 66, 66, 5), p.lin(0, 35, 0, 101, [0, '#c9d8b8'], [1, '#a3b691']));
    // 230 in the seven bars of the display
    const cijfer = (x: number, s: string) => { const vak: Record<string, string> = { a: 'M4 0H24', b: 'M26 3V21', c: 'M26 25V43', d: 'M4 46H24', e: 'M2 25V43', f: 'M2 3V21', g: 'M4 23H24' }; for (const k of s) p.l(vak[k], '#1c2417', 5.5, { t: `translate(${x} 45)`, cap: 'butt' }); };
    cijfer(46, 'abged'); cijfer(84, 'abgcd'); cijfer(122, 'abcdef');
    // The dial with its marks
    for (let i = 0; i < 12; i++) p.l('M0 -56V-49', i % 3 ? '#cfd6da' : '#ff8d3a', 4, { t: `translate(95 180) rotate(${i * 30})` });
    p.e(95, 184, 44, 44, '#0d1113').e(95, 180, 43, 43, p.rad(82, 164, 60, 60, [0, '#7b868d'], [0.7, '#3b444a'], [1, '#1c2226'])).p(blok(85, 138, 20, 84, 9), p.lin(85, 0, 105, 0, [0, '#8b969d'], [1, '#2b3338']), { t: 'rotate(-34 95 180)' }).l('M95 144V160', '#ffffff', 5, { t: 'rotate(-34 95 180)' });
    for (const [x, k] of [[62, '#14191c'], [128, '#d8352a']] as const) p.e(x, 276, 19, 19, '#e5eaec').e(x, 276, 14, 14, k).e(x, 276, 7, 7, '#050607');
    p.l('M10 60V150', '#fff3c4', 6, { o: 0.75 });
  });
  const a = r(62, 0, H - 276), b = r(128, 0, H - 276);
  const snoer = (q: readonly number[], d: string, k: string, licht: string) => { p.l(`M${q[0]} ${q[1]}L${q[0] - 3} ${q[1] + 34}${d}`, k, 11).l(`M${q[0] - 3} ${q[1] + 36}${d}`, licht, 3, { o: 0.6 }).l(`M${q[0]} ${q[1]}L${q[0] - 3} ${q[1] + 30}`, k, 19); };
  snoer(a, 'C80 470 230 452 300 420C350 398 350 330 392 296', '#1b2125', '#8b969d');
  snoer(b, 'C160 448 300 420 356 380C410 340 398 290 436 262', '#c22a20', '#ff9d92');
  const pen = (x: number, y: number, k: string, licht: string) => p.g(`translate(${x} ${y}) rotate(26)`, () => {
    p.l('M0 -112V-150', '#8b969d', 7).l('M0 -148V-168', '#c9d1d5', 4).p('M-10 0C-14 -30 -13 -70 -9 -104H9C13 -70 14 -30 10 0Z', p.lin(-13, 0, 13, 0, [0, licht], [0.45, k], [1, tint(k, -0.45)])).p(blok(-17, -104, 34, 11, 5), k);
    p.l('M-9 -30H9M-10 -42H10M-10 -54H10', '#000000', 3, { o: 0.35 });
  });
  pen(394, 300, '#262d32', '#7b868d'); pen(438, 268, '#d8352a', '#ff8d80');
});

/** A urinal on a tiled wall, seen a little from the side: the porcelain comes well out of the wall. */
export const pisbak = teken('urinoir', (p) => {
  p.v(blok(40, 34, 400, 412, 10), p.lin(40, 34, 440, 446, [0, '#d9ecf3'], [1, '#9fc3d1']), () => {
    p.l('M140 34V446M240 34V446M340 34V446M40 134H440M40 234H440M40 334H440', '#ffffff', 7).l('M144 34V446M244 34V446M344 34V446M40 138H440M40 238H440M40 338H440', '#7ba4b5', 2, { o: 0.7 });
    p.p('M150 130H330L372 170V330C360 410 320 440 270 440Z', '#2b5566', { o: 0.28 });
  });
  // Flush valve and pipe
  p.p('M224 58H252V130H224Z', p.buis('#c4ced4', 224, 0, 252, 0)).p(blok(210, 60, 56, 34, 10), p.lin(0, 60, 0, 94, [0, '#ffffff'], [0.5, '#b4c0c6'], [1, '#6b777f'])).e(238, 77, 12, 12, p.rad(234, 73, 14, 14, [0, '#ffffff'], [1, '#7b8a93'])).p(blok(214, 122, 48, 14, 5), '#8b99a1');
  // The bowl: back, the lip that comes forward, the hollow
  p.p('M150 146C152 130 166 126 184 126H292C312 126 324 132 326 146C332 200 346 262 352 318C356 384 306 424 240 424C172 424 122 384 126 318C132 262 146 200 150 146Z', p.lin(126, 0, 352, 0, [0, '#ffffff'], [0.6, '#eef3f5'], [1, '#aebcc4']));
  p.p('M182 152H292C302 152 306 156 307 166C311 214 320 256 324 306C318 292 160 292 152 308C156 256 166 214 170 166C171 156 174 152 182 152Z', p.lin(0, 152, 0, 300, [0, '#8da0aa'], [0.35, '#c3d0d6'], [1, '#e9eff1']));
  p.l('M178 164C172 214 162 260 158 300', '#ffffff', 7, { o: 0.8 });
  p.e(239, 322, 104, 50, '#ffffff').e(239, 320, 88, 38, p.rad(232, 300, 100, 48, [0, '#7f939d'], [0.6, '#b3c2c9'], [1, '#dbe4e8']));
  p.p('M152 316C160 296 200 284 239 284S318 296 326 316C300 304 270 300 239 300S178 304 152 316Z', '#6d818b', { o: 0.5 });
  p.e(239, 336, 22, 8, '#59656c').l('M222 336H256M228 331H250M228 341H250', '#c9d3d8', 2.5);
  p.p('M126 326C132 384 180 408 240 408C300 408 346 384 352 326C356 384 306 424 240 424C172 424 122 384 126 326Z', '#8fa0a9', { o: 0.5 }).l('M140 350C152 384 190 400 226 402', '#ffffff', 6);
});

/** An open dishwasher rack of plastic, seen from its corner: a grid of bars, plates standing in it. */
export const korf = teken('vaatwaskorf', (p) => {
  const [L, B, H] = [330, 250, 104];
  const r = kijk(L, B, H, { hoek: 32, neer: 24, ver: 1500 }, [20, 460, 424]);
  const K = ['#8cc4ee', '#3d86c6', '#1c4f80'];
  const lijn = (a: readonly [number, number, number], b: readonly [number, number, number], k: string, w: number) => { const [s, e] = [r(...a), r(...b)]; p.l(`M${s[0].toFixed(1)} ${s[1].toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}`, k, w); };
  p.grond(240, 384, 226, 50, 0.42);
  p.op(bovenop(r, 0), () => { p.p(blok(0, 0, L, B, 6), '#12395f', { o: 0.55 }); });
  for (let x = 0; x <= L; x += 33) lijn([x, 0, 4], [x, B, 4], K[2], 5);
  for (let y = 0; y <= B; y += 31) lijn([0, y, 4], [L, y, 4], K[2], 5);
  // The far walls
  for (const z of [36, 70, H]) { lijn([0, B, z], [L, B, z], K[2], z === H ? 13 : 7); lijn([0, 0, z], [0, B, z], K[2], z === H ? 13 : 7); }
  for (let x = 0; x <= L; x += 33) lijn([x, B, 0], [x, B, H], K[2], 6);
  for (let y = 0; y <= B; y += 31) lijn([0, y, 0], [0, y, H], K[2], 6);
  // The plates, from the back to the front, each leaning back a little
  for (let i = 0; i < 6; i++) {
    const x = 34 + i * 48;
    const vlak = (h: number, u: number, d: number) => r(x + d - h * 0.24, u, h);
    const cirkel = (s: number, d: number) => { let q = ''; for (let k = 0; k <= 36; k++) { const a = (k / 36) * Math.PI * 2; const [X, Y] = vlak(98 + Math.sin(a) * s, B / 2 + Math.cos(a) * s, d); q += `${k ? 'L' : 'M'}${X.toFixed(1)} ${Y.toFixed(1)}`; } return `${q}Z`; };
    p.p(cirkel(92, -8), '#7f929c').p(cirkel(92, -3), '#c3ced4').p(cirkel(92, 0), p.lin(120, 120, 400, 380, [0, '#ffffff'], [1, '#d5dfe4']));
    p.p(cirkel(66, 1), '#b9c7ce').p(cirkel(63, 0), p.lin(120, 120, 400, 380, [0, '#e6edf0'], [1, '#ffffff']));
    for (const y of [62, 124, 186]) lijn([x + 16, y, 2], [x + 16, y, 46], K[1], 7);
  }
  // The near walls, with the handle opening
  for (const z of [6, 36, 70, H]) { lijn([0, 0, z], [L, 0, z], z === H ? K[1] : K[1], z === H || z === 6 ? 15 : 8); lijn([L, 0, z], [L, B, z], K[2], z === H || z === 6 ? 15 : 8); }
  for (let x = 0; x <= L; x += 33) lijn([x, 0, 4], [x, 0, H], K[1], x % L ? 7 : 14);
  for (let y = 31; y <= B; y += 31) lijn([L, y, 4], [L, y, H], K[2], 7);
  lijn([L, 0, 0], [L, 0, H], K[1], 15);
  lijn([4, 0, H + 3], [L - 4, 0, H + 3], K[0], 4); lijn([L, 6, H + 3], [L, B - 4, H + 3], K[1], 4);
});

/** The rating plate on an electric motor: cooling fins, the shaft, the plate riveted on. */
export const plaatOpMotor = teken('typeplaatje', (p) => {
  p.grond(236, 408, 206, 24, 0.45);
  p.p('M96 350H190V402H70V388ZM270 350H364L392 388V402H270Z', p.lin(0, 350, 0, 402, [0, '#4f86b4'], [1, '#173a5a']));
  // Shaft and end shields
  p.p(blok(404, 220, 66, 34, 4), p.buis('#c9d3d8', 0, 220, 0, 254)).p('M438 222H468V230H438Z', '#59646c');
  p.p('M350 104C400 104 418 160 418 238S400 372 350 372Z', p.lin(350, 104, 418, 372, [0, '#6ea6d2'], [0.5, '#2e6594'], [1, '#143450'])).e(408, 238, 16, 40, '#143450');
  p.p('M112 96C70 96 40 150 40 238S70 380 112 380Z', p.lin(40, 96, 112, 380, [0, '#5b95c4'], [0.6, '#24587f'], [1, '#102d46'])); for (const y of [150, 176, 202, 228, 254, 280, 306, 330]) p.l(`M54 ${y}H88`, '#0c2236', 7);
  p.p(blok(100, 92, 264, 288, 12), p.lin(0, 92, 0, 380, [0, '#7db3dc'], [0.3, '#3a78ab'], [0.75, '#235580'], [1, '#123149']));
  for (let i = 0; i < 13; i++) { const a = (i / 12) * Math.PI, y = 236 - Math.cos(a) * 140, h = 4 + Math.sin(a) * 7; p.p(blok(100, y - h / 2, 264, h, 2), '#0f2c44', { o: 0.75 }).l(`M104 ${(y + h / 2 + 2).toFixed(1)}H360`, '#a5d0ef', 2, { o: 0.6 }); }
  // Terminal box and eye bolt on top
  p.p('M150 52H290L304 66V102H150Z', p.lin(150, 52, 304, 102, [0, '#5b95c4'], [1, '#1d4a6e'])).p(blok(146, 44, 150, 16, 5), '#8bbde2');
  for (const x of [160, 282]) p.e(x, 52, 5, 4, '#e3eaed');
  // The plate
  p.p(blok(120, 156, 222, 150, 8), '#0c2236', { o: 0.6, t: 'translate(5 7)' }).p(blok(120, 156, 222, 150, 8), p.lin(120, 156, 342, 306, [0, '#ffffff'], [0.35, '#d3dbdf'], [0.6, '#f4f7f8'], [1, '#9aa7ae']));
  for (const [x, y] of [[133, 169], [329, 169], [133, 293], [329, 293]]) p.e(x, y + 1.5, 7, 7, '#59646c').e(x, y, 6, 6, p.rad(x - 2, y - 2, 8, 8, [0, '#ffffff'], [1, '#8b979e']));
  p.p(blok(152, 168, 158, 20, 3), '#2b353b').l('M164 178H250', '#f4f7f8', 6, { cap: 'butt' });
  p.l('M140 200H322V282H140ZM140 227H322M140 254H322M200 200V282M262 200V282', '#4d585f', 2.5);
  for (const [x, y, w] of [[148, 214, 40], [208, 214, 34], [270, 214, 42], [148, 241, 30], [208, 241, 44], [270, 241, 30], [148, 268, 44], [208, 268, 28], [270, 268, 38]]) p.l(`M${x} ${y}H${x + w}`, '#2b353b', 6, { dash: '9 4', cap: 'butt' });
});

/** Mixed nuts, all about their real size: a walnut, a half one, hazelnuts, almonds. */
export const nootjes = teken('noten', (p) => {
  p.grond(240, 392, 214, 34, 0.42);
  const groef = (d: string) => p.l(d, '#6d4517', 6, { o: 0.75 }).l(d, '#f0cf9a', 2.5, { o: 0.7, t: 'translate(2 4)' });
  const amandel = (x: number, y: number, h: number, s = 1) => p.g(`translate(${x} ${y}) rotate(${h}) scale(${s})`, () => {
    p.p('M-74 4C-52 -36 24 -44 70 -4C40 40 -48 40 -74 4Z', p.lin(0, -36, 0, 36, [0, '#d99255'], [0.45, '#a85e26'], [1, '#5f2e0c']));
    for (const [a, b] of [[-22, -28], [-10, -14], [3, 2], [15, 17]]) p.l(`M-56 ${a * 0.4 + 2}C-20 ${b} 24 ${b} 54 ${a * 0.3 - 1}`, '#6d3610', 2.4, { o: 0.6 });
    p.l('M-40 -18C-14 -30 14 -30 36 -20', '#f6c598', 5, { o: 0.6 });
  });
  const hazel = (x: number, y: number, s: number, h: number) => p.g(`translate(${x} ${y}) rotate(${h}) scale(${s})`, () => {
    p.p('M0 -58C32 -46 50 -18 48 10C46 40 24 52 0 52S-46 40 -48 10C-50 -18 -32 -46 0 -58Z', p.rad(-16, -18, 84, 88, [0, '#eab06c'], [0.5, '#b06e2a'], [1, '#643609']));
    p.p('M-44 24C-28 14 28 14 44 24C36 46 20 52 0 52S-36 46 -44 24Z', p.lin(0, 18, 0, 52, [0, '#ecd2a4'], [1, '#a57f49'])); for (const a of [-30, -14, 4, 20]) p.l(`M${a * 0.2} -50C${a} -30 ${a * 1.2} -10 ${a * 1.2} 12`, '#7d4a15', 2.5, { o: 0.45 });
    p.l('M-26 -18C-22 -32 -14 -40 -8 -44', '#ffe1b8', 6, { o: 0.7 });
  });
  hazel(330, 216, 0.9, 14); amandel(290, 276, -20, 0.95);
  // The whole walnut, tilted on its seam
  p.g('translate(166 250) rotate(-12) scale(.8)', () => {
    p.p('M-4 -128C60 -132 116 -84 120 -8C122 62 74 110 4 118C-66 114 -122 66 -120 -6C-118 -80 -64 -126 -4 -128Z', p.rad(-40, -50, 190, 190, [0, '#ebc48b'], [0.5, '#c08a48'], [1, '#6b4115']));
    for (const d of ['M-28 -112C-46 -92 -40 -78 -62 -66C-78 -56 -74 -38 -96 -30', 'M-30 -76C-34 -50 -58 -46 -56 -22C-56 -6 -84 -4 -90 14', 'M-28 -34C-26 -14 -48 -4 -44 20C-42 40 -66 44 -68 62', 'M-26 18C-24 40 -38 52 -34 78M-104 -8L-86 -4M-62 6L-76 30M-50 -98L-66 -88', 'M34 -110C40 -90 58 -88 60 -70C62 -56 86 -54 90 -34', 'M34 -68C36 -48 56 -44 58 -24C60 -8 84 -6 98 8', 'M34 -24C34 -4 54 2 52 24C52 42 74 46 76 64', 'M32 26C32 48 46 56 42 82M76 -26L66 -12M66 22L84 30']) groef(d);
    p.l('M2 -130C22 -60 22 50 4 118', '#5f3a12', 20).l('M0 -130C20 -60 20 50 2 118', '#d6a566', 13).l('M-3 -124C14 -60 14 46 -1 112', '#f3d6a6', 4);
  });
  // The half walnut with its kernel
  p.g('translate(282 336) rotate(-8) scale(.92)', () => {
    p.p('M-96 -8C-92 40 -48 66 4 64C56 62 92 34 94 -8Z', p.lin(0, -10, 0, 66, [0, '#b57d3d'], [1, '#5c3510'])).e(0, -10, 96, 48, '#e2b77c').e(0, -10, 86, 40, '#5f3a14');
    for (const k of [1, -1]) p.p('M4 -44C24 -50 36 -40 46 -38C62 -38 66 -24 74 -16C80 -4 68 4 60 10C52 22 36 16 26 22C16 26 6 22 5 14C10 4 2 -6 6 -16C10 -26 2 -34 4 -44Z', p.lin(0, -46, 0, 24, [0, '#f6d9a0'], [0.6, '#d2a05a'], [1, '#93622a']), { t: `scale(${k} 1)` }).l('M20 -36C30 -26 22 -16 34 -12C46 -8 40 4 52 4M50 -30C46 -22 58 -18 60 -8M16 8C22 0 30 6 34 12', '#8a5722', 4, { t: `scale(${k} 1)`, o: 0.75 });
    p.l('M0 -48V26', '#4b2c0c', 5);
  });
  amandel(120, 376, 12); hazel(400, 338, 0.88, -10); amandel(212, 398, -6, 0.86);
});

/** A spray bottle of clear blue cleaner: the ribbed trigger, the tube inside, the nozzle on the left end. */
export const sproeifles = teken('sprayflacon', (p) => {
  p.grond(176, 424, 112, 16, 0.45);
  // The bottle: narrow shoulders, a waist to hold
  const FLES = 'M142 178H206C208 200 250 214 256 254C260 282 244 296 244 318C244 342 260 352 260 384V404C260 418 250 424 238 424H108C96 424 88 418 88 404V384C88 352 104 342 104 318C104 296 88 282 92 254C98 214 140 200 142 178Z';
  p.p(FLES, p.lin(88, 0, 260, 0, [0, '#dcf2fb'], [0.25, '#f4fbfe'], [0.7, '#bfe3f2'], [1, '#7fb6cf']));
  p.v(FLES, 'none', () => {
    p.p('M80 246C130 238 210 254 270 246V430H80Z', p.lin(88, 0, 260, 0, [0, '#1f7fb8'], [0.22, '#6cc2ea'], [0.6, '#2f97d0'], [1, '#0f5380'])).p('M80 246C130 238 210 254 270 246V254C210 262 130 246 80 254Z', '#bfe8fa', { o: 0.8 });
    p.l('M174 170V400L160 416', '#ffffff', 9, { o: 0.5 });
  });
  p.p('M98 322H250C252 344 260 350 260 372V396H88V372C88 350 96 344 98 322Z', p.lin(88, 0, 260, 0, [0, '#dfe6e9'], [0.3, '#ffffff'], [1, '#b7c3c9'])).p('M98 322H250L252 340H95Z', '#2d9a4b').l('M112 360H206M112 378H176', '#59656c', 6, { dash: '26 7', cap: 'butt' });
  p.l('M112 246C106 268 118 290 118 312', '#ffffff', 9, { o: 0.75 });
  p.p(blok(134, 146, 80, 40, 6), p.lin(134, 0, 214, 0, [0, '#ffffff'], [0.5, '#dfe6e9'], [1, '#8b99a1'])); for (let x = 142; x < 212; x += 9) p.l(`M${x} 152V180`, '#7b8a93', 2.5, { o: 0.7 });
  p.p('M112 92C108 64 128 50 156 48H262C280 48 290 56 300 64V104H252C232 106 222 118 214 146H138C132 126 116 116 112 92Z', p.lin(0, 48, 0, 146, [0, '#ffffff'], [0.5, '#eef2f4'], [1, '#a3b1b8'])).l('M130 74C136 62 148 60 164 60H250', '#ffffff', 6).l('M150 128C158 100 190 90 286 90', '#9fadb4', 3, { o: 0.8 });
  p.p(blok(298, 58, 30, 50, 7), p.lin(0, 58, 0, 108, [0, '#ff7a63'], [0.4, '#d8352a'], [1, '#8e1912'])).l('M308 62V104M317 62V104', '#8e1912', 2.5, { o: 0.7 });
});
export const sproeitrekker = teken('sprayflacon-sproeitrekker', (p) => {
  p.p('M250 96C268 108 286 132 290 176C291 188 276 190 272 180C262 150 246 132 226 126Z', p.lin(230, 100, 290, 180, [0, '#ff7a63'], [0.5, '#d8352a'], [1, '#8e1912'])).l('M256 122L268 114M264 138L278 130M270 156L285 150', '#8e1912', 4, { o: 0.7 });
});

/** The fine mist out of the bottle of `sproeifles`. */
export const sproeimist = teken('sproeimist', (p) => {
  const kans = toeval(31);
  p.p('M330 82L462 18C472 60 472 112 462 152Z', p.lin(330, 0, 466, 0, [0, '#bfe6f7', 0.85], [1, '#dff3fb', 0.1]));
  for (let i = 0; i < 74; i++) { const u = 0.12 + kans() * 0.88, v = kans() - 0.5; const s = 1.4 + kans() * 3.4; p.e(Math.round(330 + u * 132), Math.round(83 + v * u * 128), s, s, kans() > 0.5 ? '#4fb0de' : '#9ad6f0', { o: 0.9 }); }
});

/** A basketball, a tennis racket and a tennis ball, the racket leaning on the ball. */
export const sportspullen = teken('sport', (p) => {
  p.grond(230, 422, 200, 18, 0.45);
  p.g('translate(318 176) rotate(28)', () => {
    p.v('M0 -132C52 -132 78 -92 78 -46C78 6 44 44 0 44S-78 6 -78 -46C-78 -92 -52 -132 0 -132Z', '#ffffff00', () => { let d = ''; for (let i = -66; i <= 66; i += 13) d += `M${i} -134V46`; for (let y = -124; y < 46; y += 13) d += `M-80 ${y}H80`; p.l(d, '#9ca9b0', 2.6).l(d, '#ffffff', 1.2, { t: 'translate(-.8 -.8)' }); });
    p.l('M-46 28L-13 92V130M46 28L13 92V130', '#8e1912', 15).l('M-46 27L-14 91M46 27L12 91', '#f0665a', 5);
    p.p('M0 -140C58 -140 86 -96 86 -46C86 10 48 52 0 52S-86 10 -86 -46C-86 -96 -58 -140 0 -140Z', 'none', { stroke: '#a51f16', sw: 17 }).p('M0 -140C58 -140 86 -96 86 -46C86 10 48 52 0 52S-86 10 -86 -46C-86 -96 -58 -140 0 -140Z', 'none', { stroke: '#e2483b', sw: 9 }).l('M-84 -66C-80 -106 -56 -134 -22 -138', '#ffc3b8', 4);
    p.p(blok(-14, 116, 28, 104, 7), p.lin(-14, 0, 14, 0, [0, '#59646c'], [0.4, '#2b3338'], [1, '#0d1113'])); for (let y = 130; y < 212; y += 15) p.l(`M-13 ${y + 8}L13 ${y}`, '#000000', 3, { o: 0.6 }).l(`M-13 ${y + 11}L13 ${y + 3}`, '#7b868d', 1.6, { o: 0.7 });
  });
  p.v('M150 206C210 206 258 254 258 314S210 422 150 422S42 374 42 314S90 206 150 206Z', p.rad(112, 262, 176, 176, [0, '#ffb066'], [0.45, '#e97a22'], [0.8, '#b5500d'], [1, '#6e2c04']), () => {
    const kans = toeval(5); for (let i = 0; i < 240; i++) { const [x, y] = [42 + kans() * 216, 206 + kans() * 216]; p.e(Math.round(x), Math.round(y), 1.6, 1.4, '#8a3b06', { o: 0.35 }); }
    p.l('M44 296C100 336 200 340 258 300M132 204C112 260 116 370 160 424M70 236C122 262 132 350 96 408M218 224C176 262 190 356 236 384', '#2a1408', 7).l('M44 301C100 341 200 345 258 305', '#ffb066', 2, { o: 0.6 });
  });
  p.v('M384 340C408 340 426 358 426 382S408 424 384 424S342 406 342 382S360 340 384 340Z', p.rad(370, 362, 70, 70, [0, '#f3fb9a'], [0.6, '#cbe03c'], [1, '#7f9314']), () => p.l('M342 366C366 366 380 384 376 426M402 338C396 360 410 374 430 372', '#6b7d10', 7, { o: 0.4, t: 'translate(1 2)' }).l('M342 366C366 366 380 384 376 426M402 338C396 360 410 374 430 372', '#ffffff', 5.5));
});

/** A steel feed scoop full of pellets, seen a little from above; some have fallen beside it. */
export const voerschep = teken('voer', (p) => {
  const kans = toeval(19);
  const brok = (x: number, y: number, h: number, k: number) => p.g(`translate(${Math.round(x)} ${Math.round(y)}) rotate(${Math.round(h)})`, () => { const c = ['#c08a48', '#a8743a', '#d6a566', '#8f5f2b'][k]; p.p(blok(-15, -7, 30, 14, 6), p.lin(0, -7, 0, 7, [0, tint(c, 0.35)], [0.45, c], [1, tint(c, -0.5)])).e(14, 0, 4, 6.5, tint(c, -0.3)); });
  p.grond(214, 396, 196, 26, 0.45);
  // Grip
  p.p('M350 268L372 250L456 214C470 210 476 228 464 236L384 274L366 292Z', p.lin(0, 212, 0, 290, [0, '#4d585f'], [0.4, '#262d32'], [1, '#07090b'])).l('M386 250L456 219', '#8b969d', 4, { o: 0.8 });
  // Inside of the scoop, the heap, the near wall
  p.p('M30 330C60 262 130 214 214 206C290 200 344 216 362 250C372 280 350 330 330 360L60 372Z', p.lin(0, 206, 0, 370, [0, '#6b777f'], [1, '#aab6bc']));
  p.p('M52 330C70 270 120 214 178 184C214 162 252 170 284 196C324 226 350 262 344 306L300 350H70Z', p.lin(0, 170, 0, 340, [0, '#b07b3d'], [1, '#5f3a14']));
  const rij: [number, number][] = []; for (let i = 0; i < 118; i++) { const u = kans() * 2 - 1, v = kans(); rij.push([206 + u * (30 + v * 122), 182 + v * 150 + u * u * 26 * (1 - v)]); }
  rij.sort((a, b) => a[1] - b[1]); for (const [x, y] of rij) brok(x, y, kans() * 180 - 90, Math.floor(kans() * 4));
  p.p('M22 336C70 322 130 344 200 338C270 334 330 300 362 250C376 270 376 312 360 346C340 392 300 404 240 404H120C70 404 34 372 22 336Z', p.lin(60, 300, 330, 410, [0, '#f7f9fa'], [0.25, '#c3cdd2'], [0.5, '#eef2f4'], [0.8, '#8b99a1'], [1, '#59656c']));
  p.l('M22 336C70 322 130 344 200 338C270 334 330 300 362 250', '#ffffff', 6).l('M60 382C110 392 200 392 260 388C310 384 340 360 352 330', '#5d6970', 3, { o: 0.5 });
  for (const [x, y] of [[354, 292], [344, 318]]) p.e(x, y, 6, 6, '#59656c').e(x - 1, y - 1, 4, 4, '#dfe6e9');
  for (const [x, y, h, k] of [[34, 408, 20, 0], [70, 424, -30, 2], [388, 402, 14, 1], [418, 414, -40, 2], [360, 420, 70, 0]]) { p.e(x + 2, y + 7, 16, 4, '#000000', { o: 0.25 }); brok(x, y, h, k); }
});

/** A flame that licks up from (x, y), `h` high: ragged tongues, orange outside and nearly white at the foot. */
function vlam(p: Teken, x: number, y: number, s: number): void {
  p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.gloed(0, -50, 78, 92, '#ff9a2e', 0.4);
    p.p('M-40 0C-62 -34 -40 -56 -44 -86C-24 -74 -26 -56 -20 -50C-26 -92 6 -104 -4 -148C28 -122 32 -92 26 -66C36 -72 38 -84 36 -98C58 -72 60 -26 38 0Z', p.lin(0, -148, 0, 0, [0, '#e2481a'], [0.5, '#f47a1c'], [1, '#ffb52e']));
    p.p('M-26 0C-40 -22 -26 -36 -26 -54C-12 -46 -12 -34 -6 -30C-10 -62 10 -72 6 -98C26 -72 20 -50 16 -36C24 -40 26 -48 26 -56C38 -36 36 -12 24 0Z', p.lin(0, -98, 0, 0, [0, '#fba12a'], [1, '#ffe27a']));
    p.p('M-12 0C-20 -16 -6 -26 -4 -46C10 -30 8 -20 10 -16C18 -12 16 -4 10 0Z', '#fff6c9', { o: 0.95 });
  });
}

/** A waste bin that has caught fire, the smoke drifting up to the right: "ik ruik brand". */
export const prullenbrand = teken('prullenbrand', (p) => {
  p.grond(84, 452, 72, 12, 0.45);
  for (const [x, y, a, b, o] of [[92, 236, 34, 28, 0.55], [110, 200, 40, 30, 0.5], [142, 170, 42, 28, 0.44], [180, 158, 40, 24, 0.36], [216, 162, 34, 20, 0.28], [126, 142, 30, 22, 0.28]]) p.gloed(x, y, a, b, '#59646b', o);
  p.e(84, 346, 58, 15, '#1b2125').e(84, 348, 48, 10, '#d9601a');
  vlam(p, 62, 352, 0.62); vlam(p, 108, 354, 0.56); vlam(p, 84, 358, 0.86);
  p.p('M26 346C40 366 128 366 142 346L128 440C122 454 46 454 40 440Z', p.lin(26, 0, 142, 0, [0, '#79858c'], [0.28, '#c3cdd2'], [0.6, '#6b777f'], [1, '#2b3338'])).l('M26 346C40 366 128 366 142 346', '#e9eef0', 5);
  p.p('M34 366C62 382 108 382 136 364L134 386C108 398 62 398 37 388Z', '#1b2125', { o: 0.35 });
});

/** A magnifying glass with one louse in it, big enough to see its legs; the hair is behind the glass. */
export const loep = teken('luizenloep', (p) => {
  p.l('M182 398L236 456', '#14191c', 30).l('M180 394L234 452', '#4d585f', 14).l('M168 384L186 402', '#c9d3d8', 24);
  p.e(108, 326, 92, 92, '#39434a').e(106, 323, 90, 90, p.lin(20, 240, 190, 410, [0, '#ffffff'], [0.5, '#a9b6bd'], [1, '#59656c'])).e(106, 323, 77, 77, p.rad(80, 290, 130, 130, [0, '#fbe3a2'], [1, '#d3a243']));
  p.v('M106 246C149 246 183 280 183 323S149 400 106 400S29 366 29 323S63 246 106 246Z', 'none', () => { for (let i = 0; i < 9; i++) p.l(`M${20 + i * 22} 240C${10 + i * 22} 290 ${28 + i * 22} 350 ${14 + i * 22} 410`, i % 2 ? '#b9852c' : '#fff0c4', 5, { o: 0.5 }); });
});
export const loepglans = teken('luizenloepglans', (p) => { p.p('M44 300C52 270 76 254 104 252C80 266 64 284 58 312Z', '#ffffff', { o: 0.6 }); });

/** A building plan on a big sheet, held open: white lines on blue, a fold down the middle. */
export const bouwplan = teken('bouwplan', (p) => {
  p.p('M92 316L240 330L388 316L398 474L240 488L82 474Z', '#0c2c4a', { o: 0.4, t: 'translate(3 5)' });
  p.p('M92 316L240 330V488L82 474Z', p.lin(82, 316, 240, 480, [0, '#3f8bc6'], [1, '#1d5c92'])).p('M240 330L388 316L398 474L240 488Z', p.lin(240, 330, 398, 480, [0, '#2a6da6'], [1, '#164a78']));
  p.l('M112 338L222 348L221 462L106 452ZM258 348L370 338L376 452L258 462Z', '#ffffff', 5).l('M168 343V386M110 396L190 403M221 403H206M168 420V457M314 343L316 400M316 420L317 457M258 402H298M336 398L373 395', '#ffffff', 5).l('M190 403C190 420 180 432 168 432M298 402C298 384 306 376 316 376', '#cfe6f7', 3);
  p.l('M92 316L240 330L388 316', '#9fcdf0', 4).l('M240 332V486', '#0c2c4a', 3, { o: 0.6 });
});

/** A worker's bag on the ground, seen a little from the side: canvas, a zip, two handles that fall over. */
export const werktas = teken('werktas', (p) => {
  p.grond(80, 178, 84, 12, 0.4);
  p.l('M44 70C44 10 104 10 106 68', '#121c2c', 13).l('M56 70C56 26 92 26 94 68', '#2c4266', 9);
  p.p('M8 92C8 72 24 64 44 64H122C142 64 152 76 152 94V160C152 172 144 178 132 178H26C14 178 8 172 8 160Z', p.lin(8, 64, 152, 178, [0, '#476190'], [0.5, '#2b4168'], [1, '#141f35']));
  p.l('M16 82C50 74 110 74 146 84', '#0c1422', 5).l('M20 80C50 72 110 72 142 81', '#93a9cc', 2, { dash: '4 3' }).p(blok(40, 108, 76, 50, 7), '#1c2c49').l('M40 118H116', '#6f88b3', 3);
});

/** Fur: short strokes along the outline of a round part, light at the top left. */
function pluis(p: Teken, x: number, y: number, a: number, b: number, zaad: number): void {
  const kans = toeval(zaad); const n = Math.round((a + b) * 1.1);
  p.e(x, y, a, b, p.rad(x - a * 0.35, y - b * 0.4, a * 1.5, b * 1.5, [0, '#e3b27a'], [0.55, '#c08a50'], [1, '#7d4f24']));
  for (const [kleur, dik] of [['#7d4f24', 0.5], ['#f0cd9c', 0.6]] as const) {
    let d = '';
    for (let i = 0; i < n; i++) { const h = kans() * Math.PI * 2, u = Math.sqrt(kans()) * 1.01, [X, Y] = [x + Math.cos(h) * a * u, y + Math.sin(h) * b * u]; d += `M${X.toFixed(0)} ${Y.toFixed(0)}l${(Math.cos(h) * 7 + 1).toFixed(0)} ${(Math.sin(h) * 6 + 5).toFixed(0)}`; }
    p.l(d, kleur, 2.2, { o: dik });
  }
}

/** A plush teddy bear that sits, a ribbon round its neck, next to three wooden toy blocks. */
export const beerEnBlokken = teken('kinderopvang', (p) => {
  p.grond(240, 424, 214, 22, 0.42);
  pluis(p, 96, 126, 32, 32, 3); pluis(p, 218, 122, 32, 32, 4); p.e(97, 130, 17, 17, '#f0d3aa').e(217, 126, 17, 17, '#e3c094');
  pluis(p, 80, 292, 26, 56, 5); pluis(p, 238, 290, 26, 56, 6); pluis(p, 158, 316, 78, 92, 7);
  p.e(156, 330, 46, 58, p.rad(140, 304, 64, 74, [0, '#fbe6c6'], [1, '#d9b283'])).l('M156 276V386', '#a8743a', 2.5, { dash: '6 5' });
  pluis(p, 157, 176, 80, 72, 8);
  p.e(155, 206, 36, 27, p.rad(144, 194, 46, 36, [0, '#fdeed6'], [1, '#d9b283'])).p('M140 188C146 182 166 182 172 188C172 198 162 204 156 206C150 204 140 198 140 188Z', '#2b1a10').l('M148 189H156', '#8f7a6c', 3).l('M156 206V214M142 214C146 222 154 220 156 214C158 220 166 222 170 214', '#4a2c14', 3);
  for (const x of [124, 188]) p.e(x, 168, 8, 9, '#1b110a').e(x - 3, 165, 2.6, 2.6, '#ffffff');
  p.p('M100 240C130 258 184 258 214 238L218 252C186 274 128 274 98 256Z', p.lin(0, 238, 0, 270, [0, '#e2483b'], [1, '#8e1912'])).p('M156 258L120 240V282ZM156 258L192 238V282Z', p.lin(0, 238, 0, 282, [0, '#f0665a'], [1, '#a51f16'])).e(156, 260, 10, 11, '#c2342a');
  for (const [x, z] of [[92, 9], [226, 10]]) { pluis(p, x, 392, 42, 38, z); p.e(x, 396, 25, 24, p.rad(x - 6, 388, 30, 30, [0, '#fbe6c6'], [1, '#d9b283'])).e(x, 402, 11, 9, '#b98a56'); for (const k of [-13, 0, 13]) p.e(x + k, 384 - (k ? 0 : 3), 4.5, 5, '#b98a56'); }
  // Blocks with their thickness: front, top, right side
  const blok3 = (x: number, y: number, k: string, vorm: () => void) => {
    p.p(`M${x} ${y}L${x + 22} ${y - 18}H${x + 100}L${x + 78} ${y}Z`, tint(k, 0.45)).p(`M${x + 78} ${y}L${x + 100} ${y - 18}V${y + 60}L${x + 78} ${y + 78}Z`, tint(k, -0.4));
    p.p(blok(x, y, 78, 78, 3), p.lin(x, y, x + 78, y + 78, [0, tint(k, 0.15)], [1, tint(k, -0.12)])).p(blok(x + 8, y + 8, 62, 62, 4), '#f3dcb4'); for (const h of [22, 36, 52]) p.l(`M${x + 10} ${y + h}C${x + 30} ${y + h - 4} ${x + 50} ${y + h + 4} ${x + 68} ${y + h - 1}`, '#d1a86c', 1.6, { o: 0.7 });
    p.g(`translate(${x + 39} ${y + 39})`, vorm);
  };
  blok3(284, 346, '#d8352a', () => p.e(0, 0, 20, 20, p.rad(-6, -6, 26, 26, [0, '#f0665a'], [1, '#b02a20'])));
  blok3(384, 346, '#e8a90f', () => p.p('M0 -22L22 18H-22Z', '#e0a010'));
  blok3(332, 250, '#2d8bcc', () => p.p('M0 -24L7 -8L24 -7L11 4L15 21L0 12L-15 21L-11 4L-24 -7L-7 -8Z', '#2478b4'));
});

/** The pile of boxes the wind has got hold of: two closed ones that stay, and the sheets of paper that are blown off. */
export const dozenInWind = teken('dozeninwind', (p) => {
  p.grond(156, 420, 136, 20, 0.45);
  const doos = (x: number, y: number, w: number, h: number) => {
    p.p(`M${x} ${y}L${x + 40} ${y - 32}H${x + w + 40}L${x + w} ${y}Z`, p.lin(x, y - 32, x + w, y, [0, '#f0cb98'], [1, '#d5a467'])).p(`M${x + w} ${y}L${x + w + 40} ${y - 32}V${y + h - 34}L${x + w} ${y + h}Z`, p.lin(x + w, 0, x + w + 40, 0, [0, '#a8743a'], [1, '#855829']));
    p.p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#dcab70'], [1, '#bb8545'])).p(`M${x + w / 2 - 12} ${y}L${x + w / 2 + 28} ${y - 32}H${x + w / 2 + 46}L${x + w / 2 + 8} ${y}V${y + 28}H${x + w / 2 - 12}Z`, '#ecdab8', { o: 0.85 });
  };
  doos(36, 330, 206, 88);
  p.l('M24 176C74 160 128 190 176 172C210 160 204 128 178 134M20 222C82 204 136 232 214 210M40 268C80 256 104 272 140 262', '#7fb9dc', 9, { o: 0.75 }).l('M24 173C74 157 128 187 176 169M20 219C82 201 136 229 214 207', '#d9effa', 3);
});
/** An empty cardboard box that tumbles away, open, and two sheets of paper with it. */
export const doosVliegt = teken('doosvliegt', (p) => {
  const vel2 = (x: number, y: number, h: number, s: number) => p.g(`translate(${x} ${y}) rotate(${h}) scale(${s})`, () => { p.p('M-44 -52C-18 -64 18 -40 44 -52L52 48C24 62 -12 36 -38 52Z', p.lin(-44, -52, 50, 50, [0, '#ffffff'], [0.6, '#e6ecef'], [1, '#aab7be'])); for (const q of [-28, -10, 8, 26]) p.l(`M-28 ${q}C-8 ${q - 6} 12 ${q + 8} 32 ${q}`, '#8b99a1', 4); });
  vel2(250, 236, -26, 0.62); vel2(420, 196, 32, 0.56); vel2(216, 80, 12, 0.46);
  p.g('translate(334 134) rotate(-24) scale(.95)', () => {
    p.p('M-78 -40L-44 -70H76L44 -40Z', '#6e4a20').p('M-78 -40L-44 -70H76L44 -40V-30H-78Z', p.lin(0, -70, 0, -30, [0, '#8a5f2e'], [1, '#54371a'])).p('M44 -40L76 -70V22L44 56Z', p.lin(44, 0, 76, 0, [0, '#a8743a'], [1, '#855829'])).p(blok(-78, -40, 122, 96), p.lin(-78, -40, 44, 56, [0, '#e3b47c'], [1, '#bb8545']));
    p.p('M-78 -40L-112 -62L-80 -94L-44 -70Z', p.lin(-112, -90, -50, -40, [0, '#f0cb98'], [1, '#cf9c60'])).p('M44 -40L76 -70L112 -74L82 -36Z', '#e3b47c').p('M-78 -40H44L38 -14H-86Z', '#ecc48f').l('M-78 -40H44', '#a8743a', 2.5).p('M-44 -70H76L88 -98H-30Z', '#c9965a');
    p.l('M-60 34H-20M-60 42H-32', '#7d5226', 4);
  });
});

/** A disposable lighter with its flame: see-through plastic with the gas in it, the wheel, the steel hood. */
export const aansteker = teken('aansteker', (p) => {
  p.grond(244, 446, 66, 10, 0.45);
  p.p(blok(186, 306, 112, 138, 16), p.lin(186, 0, 298, 0, [0, '#7cc0ec'], [0.3, '#2d8bcc'], [0.75, '#1a659c'], [1, '#0d3b60'])).p('M196 350C220 344 260 356 288 350V424C288 432 282 436 276 436H208C200 436 196 432 196 424Z', '#bfe4f8', { o: 0.3 }).l('M196 350C220 344 260 356 288 350', '#dff3fd', 3, { o: 0.8 }).l('M262 312V424', '#0d3b60', 7, { o: 0.4 }).l('M202 322V420', '#ffffff', 8, { o: 0.65 });
  p.p('M252 270H300L306 288H252Z', p.lin(0, 270, 0, 288, [0, '#4d585f'], [1, '#14191c'])).e(274, 262, 21, 21, '#14191c').e(274, 262, 15, 15, p.rad(268, 256, 20, 20, [0, '#c9d3d8'], [1, '#59656c'])); for (let i = 0; i < 16; i++) p.l('M0 -20V-15', '#aab6bc', 3, { t: `translate(274 262) rotate(${i * 22.5})` });
  p.p('M190 236C190 230 194 228 200 228H254V308H190Z', p.lin(190, 0, 254, 0, [0, '#8b99a1'], [0.3, '#ffffff'], [0.65, '#c3cdd2'], [1, '#6b777f'])).l('M206 250V284M220 250V284M234 250V284', '#59656c', 6).l('M192 232H252', '#ffffff', 3);
});
export const aanstekervlam = teken('aanstekervlam', (p) => {
  p.gloed(224, 160, 96, 120, '#ff9a2e', 0.4);
  p.p('M224 238C190 226 180 190 194 154C204 128 222 104 228 58C246 96 272 130 268 176C266 210 250 232 224 238Z', p.lin(0, 58, 0, 238, [0, '#f0701c'], [0.45, '#fba12a'], [0.8, '#ffd35a'], [1, '#6aa8f0', 0.9]));
  p.p('M224 230C204 218 200 194 210 170C218 150 226 136 230 112C240 138 254 160 250 186C248 208 240 224 224 230Z', p.lin(0, 112, 0, 230, [0, '#ffd35a'], [0.6, '#fff6c9'], [1, '#9cc6f6', 0.8]));
});

/** A molar with the grooves on its chewing side, and the filling of `kiesvulling` in the hole. */
export const kies = teken('kies', (p) => {
  p.p('M106 178C94 226 116 262 128 300C138 344 138 404 160 428C178 440 190 414 194 380C200 344 212 326 236 326S276 344 284 380C290 414 302 440 320 428C342 404 340 344 352 300C366 262 386 226 372 178Z', p.lin(100, 0, 380, 0, [0, '#fffdf4'], [0.4, '#fbf3df'], [0.75, '#e6d6b4'], [1, '#b39c72']));
  p.p('M128 300C138 344 138 404 160 428C178 440 190 414 194 380C200 344 212 326 236 326S276 344 284 380C290 414 302 440 320 428C342 404 340 344 352 300C300 318 180 318 128 300Z', p.lin(0, 300, 0, 430, [0, '#e0c795', 0], [1, '#c79f5c', 0.75]));
  p.l('M126 216C126 244 138 270 146 300', '#ffffff', 14, { o: 0.95 });
  // The chewing side: four cusps with grooves
  p.p('M104 176C92 136 122 98 162 102C182 82 214 84 238 100C262 82 298 82 318 104C358 98 386 138 374 178C372 210 336 226 312 216C292 236 258 236 240 220C220 236 186 236 166 216C140 226 108 208 104 176Z', p.lin(100, 84, 380, 230, [0, '#ffffff'], [0.6, '#f8efda'], [1, '#d6c298']));
  p.p('M150 168C148 142 172 126 196 134C214 124 262 122 282 134C308 126 332 146 328 170C328 188 308 196 288 188C268 200 212 200 192 188C170 196 150 188 150 168Z', p.lin(0, 124, 0, 198, [0, '#c9b182'], [1, '#efe2c4']));
  p.l('M164 158C188 150 210 162 238 156C268 150 290 164 314 156M238 128V194', '#a78c58', 4, { o: 0.6 });
  p.p('M196 160C194 142 214 138 238 138S286 142 284 162C284 180 262 186 238 186S198 180 196 160Z', '#3f2a18');
});
export const kiesvulling = teken('kiesvulling', (p) => {
  p.p('M190 160C188 140 212 134 238 134S290 140 290 162C290 184 264 190 238 190S192 182 190 160Z', p.lin(190, 134, 290, 190, [0, '#ffffff'], [0.3, '#c3cdd2'], [0.6, '#eef2f4'], [1, '#7b8a93'])).l('M206 162C222 154 254 170 274 160M238 144V180', '#7b8a93', 3, { o: 0.7 }).l('M202 150C212 142 226 140 240 140', '#ffffff', 5);
});
