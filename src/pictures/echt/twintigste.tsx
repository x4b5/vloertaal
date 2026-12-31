import { kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Stop, type Teken } from './teken';

/** Things of the sixteenth group of the weaker pictures (26 December 2026). */

const STAAL: Stop[] = [[0, '#7b8a93'], [0.3, '#f6f8f9'], [0.65, '#aab6bc'], [1, '#59656c']];
const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** A closed box standing in the room at (x, y, z): the near side, the front (right) and the top. */
function kist(p: Teken, r: Plek, [x, y, z]: number[], [l, b, h]: number[], hex: string): void {
  p.p(vier(r(x, y, z), r(x + l, y, z), r(x + l, y, z + h), r(x, y, z + h)), tint(hex, 0.06));
  p.p(vier(r(x + l, y, z), r(x + l, y + b, z), r(x + l, y + b, z + h), r(x + l, y, z + h)), tint(hex, -0.3));
  p.p(vier(r(x, y, z + h), r(x + l, y, z + h), r(x + l, y + b, z + h), r(x, y + b, z + h)), tint(hex, 0.36));
}

/** What many people are allergic to: a bowl of peanuts, a glass of milk, an egg, wheat and bread. */
export const allergenen = teken('allergenen', (p) => {
  p.p('M10 432L74 286H406L470 432Z', p.lin(0, 286, 0, 432, [0, '#d6a566'], [1, '#e8c18c'])).p('M10 432H470V456H10Z', '#8f5f2e').l('M66 304H414M54 332H426M40 364H440M26 396H454', '#a8743f', 1.8, { o: 0.45 });
  // Ears of wheat
  for (const [x, a] of [[362, 0], [382, 9], [404, 18]]) p.g(`translate(${x} 340) rotate(${a}) scale(.86)`, () => {
    p.l('M0 0V-150', '#b98a34', 5); for (let i = 0; i < 7; i++) for (const m of [-1, 1]) p.p(`M0 ${-104 - i * 17}C${6 * m} ${-122 - i * 17} ${20 * m} ${-126 - i * 17} ${18 * m} ${-140 - i * 17}C${8 * m} ${-138 - i * 17} ${m} ${-128 - i * 17} 0 ${-104 - i * 17}Z`, m < 0 ? '#f0c765' : '#c9942e').l(`M${17 * m} ${-138 - i * 17}L${27 * m} ${-164 - i * 17}`, '#d9ae52', 1.8);
    p.p('M0 -222C-9 -234 -7 -248 0 -258C7 -248 9 -234 0 -222Z', '#e2b14c');
  });
  // Milk
  p.gloed(108, 336, 62, 12, '#5b3a14', 0.5).p('M58 142H162L150 330C148 340 72 340 70 330Z', p.lin(58, 0, 162, 0, [0, '#c9dbe4'], [0.25, '#f8fcfd'], [1, '#a9c0cc'])).p('M63 186H157L148 324C146 332 74 332 72 324Z', p.lin(62, 0, 158, 0, [0, '#dfe5e8'], [0.3, '#ffffff'], [1, '#c3ccd1'])).e(110, 186, 47, 9, '#ffffff').e(110, 142, 52, 10, 'none', { stroke: '#a9c0cc', sw: 3 }).p('M72 160L80 160L88 318L82 318Z', '#ffffff', { o: 0.9 });
  // An egg, and half of one
  p.gloed(312, 344, 56, 10, '#5b3a14', 0.5).p('M298 258C326 258 346 294 346 318C346 340 326 350 300 350S254 340 254 318C254 294 272 258 298 258Z', p.rad(284, 292, 74, 76, [0, '#fff1e0'], [0.5, '#e9c096'], [1, '#b57f4e']));
  // The bowl of peanuts
  const noot = (x: number, y: number, a: number, s = 1) => p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => { p.p('M-34 2C-36 -14 -20 -20 -8 -13C-2 -9 4 -10 10 -14C24 -20 38 -12 36 3C34 18 18 20 8 14C2 10 -4 11 -10 15C-22 21 -34 14 -34 2Z', p.lin(-10, -18, 8, 20, [0, '#f0cf96'], [0.5, '#d6a45c'], [1, '#94632a'])).l('M-26 -8C-20 -4 -20 6 -26 10M-14 -10C-10 -4 -10 6 -14 11M12 -11C16 -4 16 6 12 12M24 -12C29 -5 29 6 24 13M-30 1H-6M10 1H32', '#94632a', 1.8, { o: 0.6 }); });
  p.gloed(208, 420, 128, 16, '#3a2410', 0.35);
  p.e(206, 324, 110, 28, '#7fa9c4');
  for (const [x, y, a] of [[140, 318, 10], [182, 308, -20], [226, 306, 14], [268, 318, -8], [160, 298, 30], [206, 288, -6], [246, 296, 36], [188, 326, 4], [234, 328, -14]]) noot(x, y, a, 0.95);
  p.p('M94 322C96 336 316 336 318 322C318 376 280 420 206 420S94 376 94 322Z', p.lin(94, 0, 318, 0, [0, '#5b8fb4'], [0.28, '#cfe4f0'], [0.55, '#7fb0cf'], [1, '#2f5f82'])).l('M96 326C104 342 308 342 316 326', '#ffffff', 5, { o: 0.85 }).l('M106 360C130 372 282 372 306 360', '#ffffff', 5, { o: 0.6 });
  noot(356, 392, -16, 1.05); noot(60, 398, 24, 0.95);
  // The warning over it
  p.p('M240 22Q250 6 260 22L326 134Q334 150 316 152H184Q166 150 174 134Z', '#6b4a05', { t: 'translate(4 6)' }).p('M240 22Q250 6 260 22L326 134Q334 150 316 152H184Q166 150 174 134Z', '#14191c').p('M250 30L314 142H186Z', p.lin(190, 30, 310, 146, [0, '#ffe37a'], [0.5, '#f8c417'], [1, '#d99a0c'])).p('M242 66H258L255 108H245Z', '#14191c').e(250, 124, 8.5, 8.5, '#14191c');
});

/** A long word on a card, and its short form made of the marked letters */
export const afkortingkaarten = teken('afkortingkaarten', (p) => {
  const kaart = (x: number, y: number, w: number, h: number) => p.p(blok(x + 5, y + 9, w, h, 12), '#000000', { o: 0.18 }).p(blok(x, y + 5, w, h, 12), '#9aa8b0').p(blok(x, y, w, h, 12), p.lin(x, y, x + w, y + h, [0, '#ffffff'], [1, '#e6ecef']));
  kaart(10, 62, 460, 112);
  // The letters that stay have a yellow marker behind them
  p.p('M26 88L166 84L168 156L28 160Z', '#ffd84a');
  p.text(240, 138, 62, 'bijvoorbeeld', '#1e2f4a', {}, 'middle', 420);
  p.p('M226 196H254V244H280L240 288L200 244H226Z', '#1f5f8c', { t: 'translate(3 5)' }).p('M226 196H254V244H280L240 288L200 244H226Z', p.lin(200, 0, 280, 0, [0, '#5fb0e4'], [1, '#2577b3']));
  kaart(136, 312, 208, 124);
  p.p('M156 332L318 328L320 420L158 424Z', '#ffd84a'); p.text(238, 400, 86, 'bijv.', '#1e2f4a', {}, 'middle', 150);
});

/** Unpaid bills that pile up on the table, the last one with a red reminder. */
export const rekeningen = teken('rekeningen', (p) => {
  const r = kijk(420, 260, 60, { hoek: 24, neer: 34, ver: 1500 }, [12, 468, 440]);
  kist(p, r, [-6, -6, -14], [432, 272, 14], '#c08a52');
  const brief = (x: number, y: number, a: number, z: number, soort: 0 | 1 | 2) => {
    const [c, s] = [Math.cos(a), Math.sin(a)]; const op = (dz: number) => (u: number, v: number) => r(x + u * c - v * s, y + u * s + v * c, z + dz);
    p.op((u, v) => { const [h, k] = op(0)(u, v); return [h + 4, k + 9]; }, () => p.p(blok(0, 0, 200, 112), '#3a2410', { o: 0.3 }));
    p.op(op(0), () => p.p(blok(0, 0, 200, 112), '#a9b5bc')); p.op(op(5), () => {
      p.p(blok(0, 0, 200, 112), soort === 2 ? '#fff3f0' : '#fbfcfd').l('M0 112L88 52Q100 44 112 52L200 112', '#c9d2d7', 2.4);
      p.p(blok(18, 58, 84, 36, 3), '#dfeaf0').l('M28 68H84M28 78H70M28 87H78', '#77858f', 3.4).p(blok(156, 74, 28, 26, 1), '#5b9ac6');
      if (soort) p.p(blok(0, 0, 200, 14), '#d8352a');
    });
  };
  brief(8, 126, 0.12, 0, 0); brief(196, 138, -0.14, 0, 0); brief(24, 108, -0.1, 9, 0); brief(188, 112, 0.1, 9, 1); brief(96, 118, 0.05, 18, 0); brief(110, 100, -0.07, 28, 1);
  // The bill on top: open, with the sum still to pay
  p.p('M112 74L322 44L352 262L146 296Z', '#000000', { o: 0.22, t: 'translate(9 12)' }).p('M112 74L322 44L352 262L146 296Z', p.lin(112, 44, 350, 296, [0, '#ffffff'], [1, '#e2e8eb']));
  p.op((u, v) => [112 + u * 1.05 + v * 0.155, 74 - u * 0.15 + v * 1.01], () => {
    p.p(blok(0, 0, 200, 40), '#d8352a').l('M100 8V22', '#ffffff', 8).e(100, 33, 4.4, 4.4, '#ffffff');
    p.l('M18 62H120M18 80H150M18 98H104', '#8b98a1', 6).p(blok(16, 122, 168, 60, 4), '#fde3df', { stroke: '#d8352a', sw: 4 }).l('M76 138C66 130 46 132 44 152C46 172 66 174 76 166M36 147H64M36 157H62', '#a3261d', 6).l('M92 152H164', '#a3261d', 9).l('M18 204H92', '#8b98a1', 6);
  });
  // The empty purse beside it
  p.g('translate(376 330)', () => { p.gloed(10, 56, 82, 14, '#3a2410', 0.5); p.p('M-70 8C-66 -26 60 -36 78 -4L86 40C80 62 -58 66 -72 46Z', p.lin(-70, -30, 80, 60, [0, '#a8683a'], [0.5, '#7d4620'], [1, '#4a260e'])).p('M-70 8C-50 26 56 20 78 -4C64 -34 -58 -26 -70 8Z', '#2f1808').l('M-66 12C-46 30 56 24 77 0', '#d9a878', 3, { o: 0.7 }).e(6, 20, 9, 8, '#d9b048').e(6, 18, 5, 4, '#fff0c0'); });
});

/** A pack of coffee on the shelf of a shop, solid, with the fold at its top. */
export const koffiepak = teken('koffiepak', (p) => {
  const r = kijk(176, 110, 250, { hoek: 28, neer: 9, ver: 1400 }, [40, 262, 354]);
  // The shelf with its price rail
  p.p('M20 350L64 318H456L470 350Z', p.lin(0, 318, 0, 350, [0, '#c3cdd2'], [1, '#eef2f4'])).p('M20 350H470V392H20Z', p.lin(0, 350, 0, 392, [0, '#8b98a1'], [0.4, '#59656c'], [1, '#39434b']));
  for (const x of [56, 206, 356]) p.p(blok(x, 356, 74, 28, 3), '#ffffff').l(`M${x + 10} 366H${x + 40}M${x + 10} 375H${x + 30}`, '#77858f', 3).p(blok(x + 50, 362, 16, 16, 2), '#f2b632');
  p.gloed(160, 350, 128, 12, '#14191c', 0.5);
  kist(p, r, [0, 0, 0], [176, 110, 226], '#6b3a1c');
  p.p(vier(r(0, 0, 226), r(176, 0, 226), r(172, 55, 262), r(4, 55, 262)), '#8a5230').p(vier(r(176, 0, 226), r(176, 110, 226), r(172, 55, 262)), '#4a2610').p(vier(r(4, 48, 262), r(172, 48, 262), r(172, 48, 284), r(4, 48, 284)), '#d9b98a').l(`M${r(8, 48, 273).map((v) => v.toFixed(1)).join(' ')}L${r(168, 48, 273).map((v) => v.toFixed(1)).join(' ')}`, '#a8804a', 3);
  p.op(zij(r, 226), () => {
    p.p(blok(0, 34, 176, 150), '#d9b98a').p(blok(0, 34, 176, 7), '#f2dfbd').p(blok(0, 177, 176, 7), '#a8804a');
    // A cup and two beans
    p.p('M52 86H118C118 122 108 140 85 140S52 122 52 86Z', '#ffffff').p('M118 94C138 90 138 118 114 120', 'none', { stroke: '#ffffff', sw: 8 }).p('M56 90H114L112 100H58Z', '#4a2610').l('M72 74C66 64 78 60 72 50M92 74C86 64 98 60 92 50', '#ffffff', 5, { o: 0.85 }).p('M40 150H130L122 160H48Z', '#ffffff');
    p.l('M22 204H120', '#d9b98a', 7);
  });
  p.op(voor(r, 226, 176), () => p.p(blok(0, 34, 110, 150), '#b08a58').l('M18 70H88M18 88H76M18 106H84M18 124H64', '#6b4a26', 5, { o: 0.6 }));
});

/** A week on the wall: on six days the helmet, the seventh day is free. The big day beside it: a chair in the sun. */
export const rustweek = teken('rustweek', (p) => {
  p.p(blok(18, 30, 444, 132, 8), '#000000', { o: 0.18, t: 'translate(5 9)' }).p(blok(18, 30, 444, 132, 8), p.lin(18, 30, 462, 162, [0, '#ffffff'], [1, '#e2e8eb'])).p('M18 38Q18 30 26 30H454Q462 30 462 38V60H18Z', p.lin(0, 30, 0, 60, [0, '#e2483d'], [1, '#b32b21']));
  for (let i = 0; i < 9; i++) { const x = 44 + i * 49; p.e(x, 36, 4, 4, '#5e130d').l(`M${x} 36C${x - 9} 14 ${x + 11} 10 ${x + 8} 28`, '#39434b', 4.4); }
  for (let i = 0; i < 7; i++) { const x = 27 + i * 61.4; const vrij = i === 6;
    p.p(blok(x, 70, 56, 82, 4), vrij ? '#ffe9a8' : '#dbe6ec'); if (vrij) { p.p(blok(x, 70, 56, 82, 4), 'none', { stroke: '#ee9d22', sw: 5 }).gloed(x + 28, 112, 26, 26, '#ffd23e', 0.8).e(x + 28, 112, 14, 14, '#f7b91c'); let s = ''; for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; s += `M${(x + 28 + Math.cos(a) * 18).toFixed(1)} ${(112 + Math.sin(a) * 18).toFixed(1)}L${(x + 28 + Math.cos(a) * 24).toFixed(1)} ${(112 + Math.sin(a) * 24).toFixed(1)}`; } p.l(s, '#f7b91c', 4); continue; }
    p.g(`translate(${x + 28} 116)`, () => p.p('M-20 6C-20 -20 20 -20 20 6Z', p.lin(-18, -16, 18, 8, [0, '#ffe37a'], [0.5, '#f5bd1c'], [1, '#b87a08'])).p('M-26 6C-12 1 12 1 26 6C24 13 -24 13 -26 6Z', p.lin(0, 2, 0, 12, [0, '#ffd84a'], [1, '#a86e06'])).p('M-4 -14H4V2H-4Z', '#ffe99a'));
  }
  // The garden on the free day: a deck chair, a parasol, a cold drink
  p.grond(240, 432, 210, 16, 0.4).p('M24 424C90 400 180 408 250 404S410 402 456 424C430 446 60 448 24 424Z', p.lin(0, 402, 0, 444, [0, '#a4cf72'], [1, '#6a9f3c']));
  p.p(blok(350, 190, 9, 232), p.lin(350, 0, 359, 0, ...STAAL)).p('M210 246C222 196 286 172 354 172S488 196 470 246C452 236 432 236 412 246C394 236 374 236 354 246C334 236 314 236 294 246C272 236 236 236 210 246Z', p.lin(210, 172, 470, 246, [0, '#5fb0e4'], [1, '#1f5f8c'])).p('M354 172C322 184 300 214 294 246C314 236 334 236 354 246C374 236 394 236 412 246C406 214 386 184 354 172Z', '#f4f7f8').p('M354 172C346 190 342 220 342 240L354 246L366 240C366 220 362 190 354 172Z', '#d5dfe4');
  p.l('M80 420L196 292M250 420L122 330', '#6b4423', 11).l('M80 418L196 290M250 418L122 328', '#c9935a', 5).l('M54 262L118 398L262 372', '#8a5a2c', 12);
  p.p('M44 258L82 246C96 300 116 352 142 366C182 372 226 362 268 352L276 378C226 392 164 402 122 394C90 372 60 314 44 258Z', p.lin(44, 250, 270, 390, [0, '#ff9a5c'], [0.5, '#e8722a'], [1, '#a84a0c'])).l('M58 256C72 308 98 362 130 380C176 386 226 376 272 364', '#ffe0c2', 7, { o: 0.9 });
  p.p('M50 246C60 236 84 232 92 240C96 254 92 268 84 272C72 276 58 272 52 264Z', p.lin(50, 236, 92, 272, [0, '#ffffff'], [1, '#c3d0d6']));
  p.e(414, 396, 32, 8, '#a87848').p(blok(410, 396, 8, 30), '#7d5228').p('M402 356H428L425 394H405Z', p.lin(402, 0, 428, 0, [0, '#ffd27a'], [0.4, '#ffb03a'], [1, '#d67e10'])).l('M418 358L430 334', '#d8352a', 4).e(415, 356, 13, 3.4, '#fff0c8');
});
