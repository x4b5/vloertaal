import { blok, teken, tint, type Teken } from './teken';

/** People seen from behind, and parts of a body close by (25 December 2026): a back that hurts, children in class, a crowd, knees, a forearm; and the car seat with its belt. */
const HUID = { licht: '#e9b694', midden: '#b37a54', donker: '#7c4c33' } as const;

interface Rugje { haar: string; huid: string; shirt: string; stijl?: 'kort' | 'staarten' | 'krul' | 'lang' | 'hoofddoek'; arm?: boolean }
/** Somebody from behind, head and shoulders; (0, 0) is the middle of the bottom edge, about 160 wide and 190 high. */
function rugje(p: Teken, x: number, y: number, s: number, { haar, huid, shirt, stijl = 'kort', arm = false }: Rugje): void {
  p.g(`translate(${x} ${y}) scale(${s})`, () => {
    if (arm) {
      p.p('M50 -44C62 -76 72 -120 76 -162L96 -158C98 -112 92 -62 78 -22Z', p.lin(50, 0, 98, 0, [0, tint(shirt, 0.1)], [1, tint(shirt, -0.35)]));
      p.p('M75 -164C70 -184 70 -196 76 -206C80 -212 84 -208 85 -202C88 -212 94 -212 95 -202C99 -208 104 -204 103 -196C102 -184 100 -172 97 -160Z', p.lin(70, -210, 102, -160, [0, tint(huid, 0.2)], [1, tint(huid, -0.25)]));
    }
    p.p('M-78 0C-80 -34 -72 -58 -42 -68C-28 -72 -20 -76 -18 -84H18C20 -76 28 -72 42 -68C72 -58 80 -34 78 0Z', p.lin(-70, -80, 70, 0, [0, tint(shirt, 0.28)], [0.45, shirt], [1, tint(shirt, -0.36)]));
    p.l('M-54 -4C-54 -22 -52 -36 -46 -48M54 -4C54 -22 52 -36 46 -48', tint(shirt, -0.5), 2.6, { o: 0.55 }).l('M-20 -46C-10 -40 8 -40 20 -48M-28 -22C-14 -14 10 -14 24 -22', tint(shirt, -0.45), 2.4, { o: 0.4 });
    if (stijl !== 'hoofddoek') {
      p.p('M-17 -104H17V-80C10 -72 -10 -72 -17 -80Z', p.lin(0, -104, 0, -74, [0, tint(huid, -0.4)], [1, huid])).l('M-24 -78C-12 -68 12 -68 24 -78', tint(shirt, -0.25), 7);
      for (const k of [-1, 1]) p.p(`M${k * 44} -138C${k * 56} -146 ${k * 60} -132 ${k * 55} -120C${k * 52} -112 ${k * 46} -112 ${k * 43} -118Z`, tint(huid, k > 0 ? -0.18 : 0.08));
    }
    const kleur = p.rad(-18, -160, 90, 100, [0, tint(haar, 0.4)], [0.5, haar], [1, tint(haar, -0.45)]);
    if (stijl === 'krul') {
      let d = 'M-46 -112';
      const n = 17;
      for (let i = 0; i <= n; i++) { const a = Math.PI * (0.94 + (i / n) * 1.12); const [cx, cy] = [Math.cos(a) * 52, -140 + Math.sin(a) * 50]; d += `Q${(cx * 1.16).toFixed(1)} ${(cy - 4).toFixed(1)} ${(Math.cos(a + 0.12) * 52).toFixed(1)} ${(-140 + Math.sin(a + 0.12) * 50).toFixed(1)}`; }
      p.p(`${d}C38 -92 -38 -92 -46 -112Z`, kleur);
      for (let i = 0; i < 64; i++) { const r = Math.sqrt((i + 0.5) / 64) * 43; const a = i * 2.4; const [cx, cy] = [Math.cos(a) * r, -138 + Math.sin(a) * r]; p.l(`M${cx.toFixed(1)} ${cy.toFixed(1)}a4 4 0 1 1 5 3`, i % 2 ? tint(haar, 0.4) : tint(haar, -0.5), 1.8, { o: 0.6 }); }
      return;
    }
    if (stijl === 'hoofddoek') {
      p.p('M-46 -132C-48 -172 -28 -194 0 -194S48 -172 46 -132C46 -112 54 -92 58 -66C40 -52 -40 -52 -58 -66C-54 -92 -46 -112 -46 -132Z', kleur);
      p.l('M-34 -164C-16 -132 -12 -96 -20 -62M30 -168C20 -132 22 -96 34 -64M-50 -84C-24 -74 24 -74 50 -84', tint(haar, -0.5), 3, { o: 0.55 });
      return;
    }
    if (stijl === 'staarten') for (const k of [-1, 1]) {
      p.g(`scale(${k} 1)`, () => {
        p.p('M38 -150C58 -170 82 -160 84 -136C86 -114 78 -98 68 -88C66 -98 62 -104 58 -110C48 -118 40 -132 38 -150Z', p.lin(38, -160, 84, -90, [0, tint(haar, 0.25)], [1, tint(haar, -0.4)]));
        p.l('M50 -152C68 -150 74 -128 69 -98M46 -146C58 -140 66 -122 65 -104M58 -158C78 -152 82 -130 73 -100', tint(haar, 0.45), 1.8, { o: 0.55 }).p('M36 -156C42 -160 48 -156 48 -148C48 -140 42 -138 38 -142Z', '#c9372c');
      });
    }
    p.p(stijl === 'lang' ? 'M-48 -134C-50 -174 -28 -194 0 -194S50 -174 48 -134C48 -108 52 -88 48 -58C20 -50 -20 -50 -48 -58C-52 -88 -48 -108 -48 -134Z' : 'M-46 -128C-52 -170 -30 -194 0 -194S52 -170 46 -128C44 -110 34 -98 20 -94C8 -88 -8 -88 -20 -94C-34 -98 -44 -110 -46 -128Z', kleur);
    const onder = stijl === 'lang' ? -56 : -94;
    for (let i = -7; i <= 7; i++) p.l(`M${i * 0.9} -186C${i * 4.6} -170 ${i * 6.6} -140 ${(i * (stijl === 'lang' ? 6.2 : 3.6)).toFixed(1)} ${(onder - Math.abs(i) * (stijl === 'lang' ? 0.4 : 1.7)).toFixed(1)}`, i % 2 ? tint(haar, 0.35) : tint(haar, -0.5), 1.8, { o: 0.5 });
    if (stijl === 'staarten') p.l('M0 -192V-92', tint(huid, 0.05), 2.4, { o: 0.8 });
  });
}

const tafel = (p: Teken, x: number, y: number, w: number, h: number) => {
  p.p(blok(x, y, w, h, 3), p.lin(0, y, 0, y + h, [0, '#ecc793'], [0.4, '#cf9d60'], [1, '#8a5a30'])).l(`M${x + 6} ${y + 5}H${x + w - 6}`, '#ffffff', 2.4, { o: 0.5 });
};
/** Five children in class, seen from behind, at their tables. */
export const klasKinderen = teken('klaskinderen', (p) => {
  tafel(p, 56, 244, 368, 22);
  rugje(p, 122, 286, 0.58, { haar: '#d9ad4a', huid: HUID.licht, shirt: '#cf3e32', stijl: 'staarten' });
  rugje(p, 240, 286, 0.58, { haar: '#2b1d16', huid: HUID.donker, shirt: '#e8b423', stijl: 'krul' });
  rugje(p, 358, 286, 0.58, { haar: '#6b4226', huid: HUID.licht, shirt: '#3f9a5c' });
  tafel(p, 28, 338, 424, 30);
  rugje(p, 148, 436, 0.88, { haar: '#a5512b', huid: HUID.licht, shirt: '#2f86c8' });
  rugje(p, 334, 436, 0.88, { haar: '#2b1d16', huid: HUID.midden, shirt: '#7a49ad', stijl: 'staarten' });
});
/** The black board with chalk on it. */
export const schoolbord = teken('schoolbord', (p) => {
  p.p(blok(98, 34, 284, 160, 6), p.lin(98, 34, 382, 194, [0, '#d9a866'], [0.5, '#a5713a'], [1, '#6b4620'])).p(blok(112, 48, 256, 126, 2), p.lin(112, 48, 368, 174, [0, '#3a7a5a'], [0.5, '#24573f'], [1, '#143526']));
  p.p('M130 160C190 130 250 140 350 96L360 112C270 150 200 150 140 170Z', '#ffffff', { o: 0.06 });
  p.l('M146 146L172 92L198 146ZM272 98H344M272 124H332M272 148H338', '#f3f5f6', 5, { o: 0.88 }).l('M234 96a24 24 0 1 0 .1 0', '#f3f5f6', 5, { o: 0.88 });
  p.p(blok(112, 176, 256, 10, 2), p.lin(0, 176, 0, 186, [0, '#ecc793'], [1, '#8a5a30'])).p(blok(150, 171, 22, 6, 2), '#ffffff').p(blok(180, 172, 16, 5, 2), '#f6c945').p(blok(312, 167, 36, 10, 2), '#59646c');
});

/** The people in front of a stage. */
export const publiek = teken('publiek', (p) => {
  const rij: [number, number, number, Rugje][] = [
    [64, 420, 0.5, { haar: '#3a2417', huid: HUID.licht, shirt: '#4b6d8c' }],
    [158, 414, 0.5, { haar: '#c79a3c', huid: HUID.licht, shirt: '#8c3a34', stijl: 'lang', arm: true }],
    [252, 420, 0.5, { haar: '#2b1d16', huid: HUID.donker, shirt: '#b98a2c', stijl: 'krul' }],
    [342, 414, 0.5, { haar: '#8c5a34', huid: HUID.midden, shirt: '#3b7a50', arm: true }],
    [424, 420, 0.5, { haar: '#6a4a8c', huid: HUID.midden, shirt: '#46525a', stijl: 'hoofddoek' }],
    [22, 456, 0.62, { haar: '#2b1d16', huid: HUID.donker, shirt: '#a34f24', stijl: 'krul' }],
    [116, 458, 0.62, { haar: '#6b4226', huid: HUID.licht, shirt: '#2f5f8c', arm: true }],
    [212, 456, 0.62, { haar: '#9a9ea0', huid: HUID.licht, shirt: '#59646c' }],
    [304, 458, 0.62, { haar: '#2b1d16', huid: HUID.midden, shirt: '#7a3a6c', stijl: 'lang' }],
    [396, 456, 0.62, { haar: '#a5512b', huid: HUID.licht, shirt: '#2f7a6a', arm: true }],
  ];
  p.v('M0 0H480V452H0Z', 'none', () => { for (const [x, y, s, wie] of rij) rugje(p, x, y, s, wie); });
});

/** Bram from behind, his arms bent back to his sore lower back: body and sleeves; the hands come between, then the head. */
export const rugLijf = teken('ruglijf', (p) => {
  p.p('M142 400C152 380 328 380 338 400L346 480H134Z', p.lin(134, 0, 346, 0, [0, '#4a6a94'], [0.5, '#2d466b'], [1, '#16263f'])).l('M240 402V480', '#16263f', 3, { o: 0.7 });
  p.l('M168 430H212C214 456 204 466 190 466S166 456 168 430ZM268 430H312C314 456 304 466 290 466S266 456 268 430Z', '#16263f', 2.6, { o: 0.6 });
  p.p('M134 270C124 220 138 196 178 188L212 176H268L302 188C342 196 356 220 346 270L340 394C300 406 180 406 140 394Z', p.lin(130, 176, 350, 400, [0, '#ffa04a'], [0.45, '#f08020'], [1, '#a84c0c']));
  p.l('M240 190V394', '#a84c0c', 2.4, { o: 0.4 }).l('M160 236C176 246 190 244 200 234M320 240C306 250 292 248 282 238M150 350C172 340 184 344 200 356M330 350C308 340 296 344 280 356', '#a84c0c', 3.4, { o: 0.5 });
  const zilver = p.lin(130, 0, 350, 0, [0, '#c3ced5'], [0.3, '#ffffff'], [0.6, '#b7c3ca'], [1, '#8a98a2']);
  p.p('M176 188L196 182L200 282H180ZM304 188L284 182L280 282H300Z', zilver).p('M134 274H346L345 300H135Z', zilver).l('M135 278H345M135 296H345', '#7d8b95', 1.8, { o: 0.6 });
  p.p('M140 386C180 398 300 398 340 386V404C300 414 180 414 140 404Z', p.lin(0, 386, 0, 412, [0, '#59646c'], [1, '#1b2126'])).p(blok(226, 390, 28, 20, 2), '#8a98a2');
  p.gloed(240, 350, 62, 42, '#c4201a', 0.95).gloed(240, 352, 32, 22, '#ff5a46', 0.8);
  for (const k of [1, -1]) p.g(k === 1 ? '' : 'translate(480 0) scale(-1 1)', () => {
    const c = k === 1 ? '#2a6fb0' : '#3a86c8';
    p.p('M312 192C340 194 354 208 366 230L424 306C432 320 428 336 414 344L352 380L332 342L370 312L320 258C306 238 302 210 312 192Z', p.lin(310, 200, 420, 370, [0, tint(c, 0.25)], [0.5, c], [1, tint(c, -0.4)]));
    p.l('M372 312C382 316 396 316 408 310M378 302C388 302 400 298 408 290M368 322C378 330 390 332 400 332M340 240C348 236 356 234 364 234M320 206C316 224 320 244 330 258', tint(c, -0.5), 3, { o: 0.6 });
  });
});
export const rugHoofd = teken('rughoofd', (p) => {
  p.p('M208 150H272V190C256 202 224 202 208 190Z', p.lin(0, 150, 0, 196, [0, '#9a6246'], [1, '#dca27e']));
  p.p('M182 194C206 174 274 174 298 194L288 210C262 196 218 196 192 210Z', p.lin(182, 180, 298, 206, [0, '#6fb4e6'], [0.5, '#3a86c8'], [1, '#1d5385']));
  for (const k of [-1, 1]) p.g(k === 1 ? '' : 'translate(480 0) scale(-1 1)', () => p.p('M308 112C322 102 332 112 328 130C326 146 316 154 306 148Z', p.lin(306, 104, 330, 150, [0, k === 1 ? '#d99a76' : '#f0c3a3'], [1, '#a8694a'])).l('M314 118C320 118 320 130 314 138', '#8a5238', 2, { o: 0.6 }));
  p.p('M166 88H314C318 124 308 152 286 166C262 178 218 178 194 166C172 152 162 124 166 88Z', p.lin(166, 90, 314, 170, [0, '#8a5a38'], [0.5, '#64401f'], [1, '#35200f']));
  for (let i = -8; i <= 8; i++) p.l(`M${240 + i * 9} 96C${240 + i * 9.4} 124 ${240 + i * 8} 148 ${240 + i * 5.6} ${170 - Math.abs(i) * 1.6}`, i % 2 ? '#a8744a' : '#2c1a0c', 2.2, { o: 0.5 });
  p.p('M152 98C146 40 184 14 240 14S334 40 328 98C284 108 196 108 152 98Z', p.lin(160, 16, 326, 104, [0, '#ffe06a'], [0.45, '#f2bd22'], [1, '#a5771a']));
  p.p('M224 16H256C262 40 264 70 263 102H217C216 70 218 40 224 16Z', p.lin(217, 0, 263, 0, [0, '#ffe88f'], [0.5, '#f2c230'], [1, '#c08a1a'])).l('M192 30C184 50 180 74 180 100M288 30C296 50 300 74 300 100', '#a5771a', 4, { o: 0.6 });
  p.p('M142 92C176 104 304 104 338 92C346 94 346 108 338 112C300 124 180 124 142 112C134 108 134 94 142 92Z', p.lin(0, 92, 0, 120, [0, '#ffdf6a'], [0.5, '#e8b423'], [1, '#a5771a']));
  p.l('M176 44C186 34 196 28 206 26', '#fff6cf', 8, { o: 0.8 }).p(blok(220, 116, 40, 14, 5), '#2b3338').e(240, 123, 9, 7, '#59646c');
});

/** Two legs from the hips down, in shorts; the left knee is grazed. */
export const knieen = teken('knieen', (p) => {
  p.grond(212, 446, 128, 16, 0.4);
  for (const k of [-1, 1]) p.g(k === 1 ? 'translate(212 0)' : 'translate(212 0) scale(-1 1)', () => {
    p.p('M8 120C6 170 12 206 20 232C14 262 14 296 24 330C30 356 34 378 32 404H66C66 380 76 356 82 328C88 296 82 262 76 236C88 200 98 164 100 120Z', p.lin(k === 1 ? 8 : 100, 0, k === 1 ? 100 : 8, 0, [0, '#a06a4a'], [0.4, '#7c4c33'], [1, '#4a2b1b']));
    p.p('M28 224C38 208 62 208 70 226C74 244 66 258 50 260C34 260 26 244 28 224Z', p.rad(48, 228, 30, 30, [0, '#b98262', 0.85], [1, '#7c4c33', 0]));
    p.l('M30 222C40 212 58 212 68 222M34 254C44 262 58 262 66 252M38 262C46 268 56 268 62 262', '#4a2b1b', 3, { o: 0.55 }).l('M30 290C34 312 40 334 42 356', '#b98262', 5, { o: 0.4 });
    p.p('M28 386C40 392 58 392 68 386L68 414H30Z', p.lin(28, 0, 68, 0, [0, '#ffffff'], [1, '#c3ced5'])).l('M30 394H68M30 402H68', '#a3b1ba', 2, { o: 0.7 });
    p.p('M24 410C34 404 64 404 74 410C86 418 92 428 90 438H18C16 426 18 416 24 410Z', p.lin(18, 406, 90, 440, [0, '#e86a5c'], [0.5, '#cf3e32'], [1, '#8c1f18'])).p('M14 434H94C98 442 94 450 88 450H20C14 450 12 442 14 434Z', p.lin(0, 434, 0, 450, [0, '#ffffff'], [1, '#b7c3ca']));
    p.l('M36 412L62 420M62 412L36 420M34 424H66', '#ffffff', 3.4);
  });
  p.p('M104 24H320C332 68 336 120 332 164C300 174 262 172 236 164L214 104L192 164C164 172 126 174 94 164C90 120 94 68 104 24Z', p.lin(100, 24, 326, 170, [0, '#5fb0ea'], [0.5, '#2f86c8'], [1, '#174a78']));
  p.p('M104 24H320L324 44H100Z', '#1f5f94').l('M200 40C196 54 204 66 200 80M224 40C228 54 220 66 224 80', '#f3f5f6', 4);
  p.l('M100 154C126 162 164 160 190 154M330 154C300 162 264 160 240 154M130 70C126 100 122 130 124 150M296 74C302 100 306 130 304 150M214 48V104M180 116C172 126 160 132 148 132M248 116C256 126 268 132 280 132', '#174a78', 3, { o: 0.55 });
  // The graze: red raw skin with thin scratches and a little blood
  p.gloed(164, 238, 30, 26, '#d8402f', 0.7);
  p.p('M142 230C146 216 162 212 176 218C188 224 190 240 182 252C172 262 154 260 146 250C140 244 140 238 142 230Z', p.rad(164, 236, 28, 26, [0, '#d8493a'], [0.7, '#b52a20'], [1, '#7a1a14', 0.7]));
  for (let i = 0; i < 9; i++) p.l(`M${142 + (i % 3) * 4} ${222 + i * 4}L${176 + (i % 2) * 8} ${214 + i * 4.4}`, i % 2 ? '#ff9a86' : '#7a1a14', 1.8, { o: 0.75 });
  p.e(158, 246, 4, 3.4, '#8c1410').e(172, 228, 3, 2.6, '#8c1410');
});
export const pleister = teken('pleister', (p) => p.g('translate(420 250) rotate(-62)', () => {
  p.p('M-68 -20C-68 -28 -62 -32 -54 -32H54C62 -32 68 -28 68 -20V20C68 28 62 32 54 32H-54C-62 32 -68 28 -68 20Z', p.lin(-40, -32, 40, 32, [0, '#f6d3ae'], [0.5, '#e2b083'], [1, '#b98358'])).p(blok(-26, -27, 52, 54, 5), p.lin(-26, -27, 26, 27, [0, '#ffffff'], [1, '#e2d6c6']));
  for (const x of [-56, -46, -36, 36, 46, 56]) for (const y of [-18, -6, 6, 18]) p.e(x, y, 1.9, 1.9, '#96633c', { o: 0.75 });
  let d = ''; for (let i = 0; i < 6; i++) d += `M${-20 + i * 8} -24V24M-23 ${-20 + i * 8}H23`;
  p.l(d, '#c9bba6', 1.2, { o: 0.7 });
}));

/** A bare forearm with the sleeve pushed up; the ring shows a piece of skin close by. */
export const onderarm = teken('onderarm', (p) => {
  const c = '#a9714e';
  p.p('M92 250C170 252 252 268 318 296L318 356C250 380 170 396 92 398Z', p.lin(0, 250, 0, 398, [0, tint(c, 0.35)], [0.45, c], [1, tint(c, -0.45)]));
  p.l('M120 276C180 278 240 290 290 306', '#ffffff', 10, { o: 0.2 }).l('M130 366C190 362 250 350 296 336', tint(c, -0.5), 3, { o: 0.35 });
  for (let i = 0; i < 30; i++) { const x = 128 + ((i * 53) % 160); const y = 290 + ((i * 37) % 62); p.l(`M${x} ${y}q5 3 9 9`, tint(c, -0.65), 1.4, { o: 0.45 }); }
  p.p('M4 244C36 236 84 238 102 246C112 290 112 356 102 402C80 412 36 412 4 404Z', p.lin(0, 240, 0, 408, [0, '#5fb878'], [0.5, '#3f8a55'], [1, '#1f4a2c'])).l('M22 262C40 280 60 284 84 280M20 330C44 326 64 334 86 346M24 384C44 372 62 370 84 376', '#1f4a2c', 3.4, { o: 0.55 });
  p.p('M92 242C110 238 118 246 120 262C124 304 124 350 120 390C118 404 108 410 92 406C102 356 102 292 92 242Z', p.lin(92, 0, 124, 0, [0, '#2c6b40'], [0.5, '#4fa066'], [1, '#1f4a2c']));
  // The skin close by
  p.v('M146 322a54 54 0 1 0 108 0a54 54 0 1 0 -108 0Z', p.rad(186, 304, 80, 80, [0, tint(c, 0.4)], [0.6, c], [1, tint(c, -0.3)]), () => {
    let d = '';
    for (let i = -3; i < 9; i++) d += `M${146 + i * 15} 262C${150 + i * 15} 300 ${164 + i * 15} 340 ${160 + i * 15} 384M140 ${268 + i * 13}C170 ${262 + i * 13} 220 ${282 + i * 13} 262 ${274 + i * 13}`;
    p.l(d, tint(c, -0.55), 1.7, { o: 0.5 });
    for (const [x, y] of [[170, 300], [198, 322], [226, 298], [178, 346], [218, 352]]) p.e(x!, y!, 2.8, 2.4, tint(c, -0.65), { o: 0.75 }).l(`M${x} ${y}q8 -14 20 -16`, '#2b1a12', 1.1, { o: 0.5 });
  });
  p.l('M146 322a54 54 0 1 0 108 0a54 54 0 1 0 -108 0', '#1f5f94', 11).l('M146 322a54 54 0 1 0 108 0a54 54 0 1 0 -108 0', '#4f9fdc', 6);
});

/** The car seat: headrest on its two rods, the padded back with its side wings and seams. */
export const autostoel = teken('autostoel', (p) => {
  for (const x of [216, 256]) p.p(blok(x, 118, 9, 34), p.lin(x, 0, x + 9, 0, [0, '#f3f5f6'], [1, '#6d7b85']));
  p.p('M166 60C168 38 186 30 240 30S312 38 314 60L318 104C318 122 302 128 240 128S162 122 162 104Z', p.lin(162, 30, 318, 128, [0, '#7d8b95'], [0.4, '#4b5862'], [1, '#222a30'])).l('M180 62C200 54 280 54 300 62M176 104C206 112 274 112 304 104', '#8a98a2', 2.6, { o: 0.6 });
  p.p('M74 220C78 168 104 142 160 140C200 146 280 146 320 140C376 142 402 168 406 220L420 480H60Z', p.lin(70, 140, 410, 470, [0, '#6d7b85'], [0.45, '#434f58'], [1, '#1c2328']));
  p.p('M136 178C180 164 300 164 344 178L356 480H124Z', p.lin(130, 170, 350, 470, [0, '#7f8d97'], [0.5, '#56636d'], [1, '#2b353c'])).l('M136 178C128 270 124 380 124 480M344 178C352 270 356 380 356 480M130 260C200 250 280 250 350 260', '#1c2328', 3, { o: 0.65 }).l('M141 180C133 270 129 380 129 480', '#a7b4bc', 2, { dash: '7 6', o: 0.8 }).l('M92 220C96 186 112 166 138 160', '#a7b4bc', 7, { o: 0.45 });
});
/** The belt: from the ring at the door post over the shoulder and the chest to the tongue. Pushed into the buckle. */
export const gordelband = teken('gordelband', (p) => {
  const lijn = 'M388 264C372 300 356 336 336 366C290 408 220 430 160 448';
  p.l(lijn, '#0f1417', 33, { cap: 'butt' }).l(lijn, '#39444c', 29, { cap: 'butt' }).l(lijn, '#59666f', 13, { cap: 'butt' }).l(lijn, '#171d21', 24, { cap: 'butt', dash: '1.6 5', o: 0.35 });
  p.p('M362 244C360 236 366 230 374 230H408C416 230 420 236 418 244L412 284C410 290 406 292 400 292H374C368 292 364 290 363 284Z', p.lin(360, 230, 420, 292, [0, '#6d7b85'], [0.5, '#333d44'], [1, '#14191c'])).p(blok(372, 262, 34, 9, 4), '#0f1417').e(392, 246, 6, 6, '#a7b4bc');
  p.g('translate(158 449) rotate(163)', () => p.p('M-6 -20H16L26 -13H52C56 -13 58 -9 58 -4V4C58 9 56 13 52 13H26L16 20H-6Z', p.lin(0, -20, 0, 20, [0, '#ffffff'], [0.5, '#b7c3ca'], [1, '#6d7b85'])).p(blok(30, -5, 14, 10, 3), '#59646c').p(blok(-6, -20, 12, 40, 3), '#20272c'));
});
export const gordelslot = teken('gordelslot', (p) => {
  p.p('M92 440L76 480H136L132 440Z', '#20272c').p('M80 420C80 410 86 406 94 406H136C146 406 150 412 150 420V478H80Z', p.lin(80, 0, 150, 0, [0, '#59646c'], [0.5, '#2b3338'], [1, '#0f1417']));
  p.p(blok(94, 430, 42, 26, 5), p.lin(0, 430, 0, 456, [0, '#f2705f'], [0.5, '#cf3e32'], [1, '#8c1f18']));
});

/** One sore red spot of an allergy, round (0, 0) of the box × 4: it sits in a `translate`. */
export const vlekje = teken('vlekje', (p) => {
  p.gloed(0, 0, 17, 15, '#d8402f', 0.8);
  for (const [x, y, r] of [[-3, -2, 5], [6, 3, 3.6], [-6, 6, 3], [4, -7, 2.8]]) p.e(x!, y!, r!, r! * 0.8, '#c4362b', { o: 0.62 });
});
/** A tongue of fire out of a roof. */
export const uitslaandeVlam = teken('uitslaandevlam', (p) => {
  p.gloed(92, 262, 74, 74, '#ff9a2c', 0.7);
  p.p('M64 316C36 302 34 270 52 252C52 266 58 272 64 270C56 238 74 214 98 200C94 220 104 228 110 240C118 232 118 224 116 214C140 234 144 266 134 286C142 282 144 276 144 268C154 292 138 314 112 318Z', p.lin(80, 200, 90, 318, [0, '#d8341e'], [0.5, '#f07a1e'], [1, '#ffb42e']));
  p.p('M74 316C58 304 62 284 74 276C76 286 82 288 84 282C82 264 92 252 102 244C102 262 118 270 120 286C122 302 114 314 104 317Z', p.lin(80, 244, 90, 318, [0, '#ffb42e'], [0.6, '#ffdf5a'], [1, '#fff6cf']));
});

/** Two people on a course, seen from behind: a green jumper with a purple headscarf, an orange shirt with short brown hair. */
export const cursisten = teken('cursisten', (p) => {
  rugje(p, 128, 482, 0.98, { haar: '#7b4bb0', huid: HUID.midden, shirt: '#3b8c55', stijl: 'hoofddoek' });
  rugje(p, 352, 484, 0.98, { haar: '#6b4226', huid: HUID.licht, shirt: '#ea7a1e' });
});

/** The operator on an office chair, seen from behind, both hands on the desk in front. The seat's foot stands at (240, 462). */
export const operator = teken('operator', (p) => {
  const huid = '#e9b694';
  p.p('M234 392H248V446H234Z', p.lin(234, 0, 248, 0, [0, '#8b98a1'], [1, '#2d373e']));
  p.p('M240 434C206 436 176 444 160 456L170 462C192 452 218 449 240 449S288 452 310 462L320 456C304 444 274 436 240 434Z', p.lin(0, 434, 0, 462, [0, '#4a565f'], [1, '#171d22']));
  for (const x of [166, 240, 314]) p.e(x, x === 240 ? 456 : 463, 9, 7, '#171d22');
  for (const k of [-1, 1]) {
    p.g(`translate(240 0) scale(${k} 1)`, () => {
      // The upper arm hangs down from the shoulder, the forearm goes forward over the desk, the hand on the keys
      for (const [x, y, u, v] of [[84, 252, 60, 236], [80, 248, 52, 240], [79, 254, 48, 247], [82, 260, 50, 254]]) p.l(`M${x} ${y}Q${(x + u) / 2} ${Math.min(y, v) - 6} ${u} ${v}`, tint(huid, -0.3), 11).l(`M${x} ${y}Q${(x + u) / 2} ${Math.min(y, v) - 6} ${u} ${v}`, tint(huid, 0.05), 8.6);
      p.p('M74 246C80 240 90 241 97 248L106 268L88 276C80 272 73 264 72 256Z', p.lin(72, 242, 106, 274, [0, tint(huid, 0.18)], [1, tint(huid, -0.2)]));
      p.p('M36 256C62 256 82 268 92 288L95 296L84 272C90 263 100 261 108 266C116 284 124 304 123 322C121 340 104 346 92 336C80 326 70 318 62 310L36 326Z', p.lin(40, 256, 124, 344, [0, '#4f8fcb'], [0.5, '#2f74b5'], [1, '#17436f']));
      p.l('M84 273C90 265 100 262 108 267', '#123457', 3, { o: 0.55 }).l('M92 288C96 298 98 306 98 314M108 322C113 318 117 316 122 316M102 330C108 326 113 325 119 326', '#123457', 2.4, { o: 0.45 });
    });
  }
  p.p('M170 316H310L300 400H180Z', p.lin(160, 0, 320, 0, [0, '#4f8fcb'], [0.5, '#2f74b5'], [1, '#17436f']));
  rugje(p, 240, 330, 1.04, { haar: '#6b4226', huid, shirt: '#2f74b5' });
  // His hips on the seat, the seat wider than the back
  p.p('M178 376C176 396 180 408 194 412H286C300 408 304 396 302 376Z', p.lin(0, 376, 0, 412, [0, '#2c4660'], [1, '#14222f'])).p('M150 402C150 394 160 390 172 392C214 398 266 398 308 392C320 390 330 394 330 402C330 416 318 422 300 422H180C162 422 150 416 150 402Z', p.lin(0, 390, 0, 422, [0, '#55636d'], [0.5, '#323e46'], [1, '#12171b'])).l('M160 400C210 406 270 406 320 400', '#ffffff', 2, { o: 0.25 });
  p.p('M184 316C196 306 284 306 296 316C302 334 300 362 294 380C278 390 202 390 186 380C180 362 178 334 184 316Z', p.lin(180, 306, 300, 390, [0, '#6c7a84'], [0.35, '#3c4850'], [1, '#12171b'])).l('M192 320C216 312 264 312 288 320', '#ffffff', 2.4, { o: 0.35 }).l('M196 334V374M284 334V374', '#0d1114', 2.4, { o: 0.5 });
});

/** A pressure sore: raw skin with an edge, in a red patch that runs out into the skin. Its middle at (0, 0). */
export const doorligplek = teken('doorligplek', (p) => {
  p.e(0, 0, 50, 44, p.rad(0, 0, 50, 44, [0, '#d2362c', 0.8], [0.5, '#d2362c', 0.45], [1, '#d2362c', 0]));
  p.p('M-21 -8C-18 -20 -2 -23 9 -18C21 -13 24 0 18 11C10 21 -8 21 -16 12C-22 6 -23 -2 -21 -8Z', p.rad(-3, -2, 24, 22, [0, '#7a1712'], [0.6, '#b32a22'], [1, '#d9604f'])).l('M-20 -6C-16 -18 -2 -21 9 -16C19 -11 22 0 17 10', '#f3b9a6', 2.6, { o: 0.75 });
  p.l('M-8 -6C-3 -10 4 -8 6 -3M-6 6C0 10 8 8 10 3', '#4d0c09', 2.6, { o: 0.6 }).e(-7, -9, 4, 2, '#ffffff', { o: 0.5, t: 'rotate(-24 -7 -9)' });
});

/** Drawing blood: the band round the upper arm with its clip; the needle with its blue holder and the tube with a purple cap. The needle's tip at (184, 312). */
export const stuwband = teken('stuwband', (p) => {
  p.p('M64 254C74 250 84 252 88 258C78 288 70 326 68 370C62 378 50 378 42 372C44 330 52 288 64 254Z', p.lin(42, 300, 90, 320, [0, '#7cb6ea'], [0.4, '#2f74b5'], [1, '#143c66'])).l('M72 260C62 292 56 330 54 370', '#12385f', 2, { o: 0.5 });
  p.p('M50 292L88 300L84 330L46 322Z', p.lin(50, 292, 84, 330, [0, '#ffffff'], [1, '#aab6bf'])).l('M60 302L78 306M58 312L76 316', '#6c7a84', 2.4);
});
/** The needle in its holder, its tip at (0, 0), straight up; the glass tube in it is still empty. */
export const bloednaald = teken('bloednaald', (p) => {
  p.p('M-1.6 0L0 -4L1.6 0L2.4 -62H-2.4Z', p.lin(-3, 0, 3, 0, [0, '#f3f6f8'], [1, '#77858f']));
  p.p('M-8 -58H8L11 -72H-11Z', '#2f86c8').p('M-22 -72C-22 -76 22 -76 22 -72V-168H-22Z', p.lin(-22, 0, 22, 0, [0, '#eef8ff', 0.85], [0.3, '#c4e2f6', 0.6], [1, '#6fa6cc', 0.85])).p(blok(-32, -176, 64, 10, 4), p.lin(-32, 0, 32, 0, [0, '#e2f2fc'], [1, '#7ba9c8']));
  p.p('M-15 -92C-15 -84 15 -84 15 -92V-248H-15Z', p.lin(-15, 0, 15, 0, [0, '#ffffff', 0.9], [1, '#a9c4d6', 0.9]));
});
/** The blood in the tube, up to y = -210; then its cap and its label. */
export const bloed = teken('bloed', (p) => p.p('M-15 -92C-15 -84 15 -84 15 -92V-210H-15Z', p.lin(-15, 0, 15, 0, [0, '#e4453a'], [0.35, '#b5241c'], [1, '#6d0f0b'])));
export const buisdop = teken('buisdop', (p) => {
  p.p(blok(-19, -284, 38, 42, 5), p.lin(-19, 0, 19, 0, [0, '#a97bd6'], [0.4, '#7a49ad'], [1, '#432268'])).l('M-11 -280V-248M-3 -280V-248M5 -280V-248M13 -280V-248', '#3b1c5c', 1.8, { o: 0.45 });
  p.l('M-10 -96V-240', '#ffffff', 3.4, { o: 0.5 }).p('M-14 -196H14V-128H-14Z', '#ffffff', { o: 0.92 }).l('M-8 -184H8M-8 -172H4M-8 -146V-136M-3 -146V-136M2 -146V-136M7 -146V-136', '#39434a', 2.2);
});
