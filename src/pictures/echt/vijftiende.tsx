import { Film } from '../film';
import { recht, zacht } from '../gang';
import { Move, r1 } from '../kit';
import { loof } from './groen';
import { blok, teken, tint, type Stop, type Teken } from './teken';

/** Things of the eleventh group of the weaker pictures (26 December 2026). */

type Uur = 'ochtend' | 'middag' | 'avond' | 'nacht';

const LUCHT: Record<Uur, Stop[]> = {
  ochtend: [[0, '#8cc6ea'], [0.6, '#fbe3c0'], [1, '#ffc58a']],
  middag: [[0, '#4a9fd8'], [1, '#d9effa']],
  avond: [[0, '#1d2c52'], [0.55, '#7a4a78'], [1, '#f08a4c']],
  nacht: [[0, '#070f24'], [1, '#2a406c']],
};

/** A tree with a full crown, dark after sunset. */
function boom(p: Teken, x: number, y: number, s: number, donker: boolean): void {
  p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.p('M-7 0C-5 -26 -6 -50 -10 -70H10C6 -50 5 -26 8 0Z', donker ? '#2b2018' : '#6b4a2a');
    loof(p, -2, -98, 52, donker ? '#2c4a3a' : '#4f9440');
  });
}

/**
 * Outside at one time of the day: the sky, the sun or the moon where it then stands, and a house or a
 * warehouse with its lamps on when it is dark. The word is in the light, so nothing else changes.
 */
const buiten = (uur: Uur, werk: boolean) => teken(`buiten-${uur}${werk ? '-werk' : ''}`, (p) => {
  const donker = uur === 'avond' || uur === 'nacht';
  const zon = werk ? 62 : 122;
  const kader = blok(16, 40, 448, 400, 20);
  const raam = donker ? '#ffd978' : '#8fb9d3';
  p.v(kader, p.lin(0, 40, 0, 330, ...LUCHT[uur]), () => {
    if (uur === 'ochtend') p.gloed(zon, 276, 150, 130, '#fff0b8', 0.95).e(zon, 276, 40, 40, p.rad(zon - 10, 264, 50, 50, [0, '#fffbe0'], [1, '#ffc23a']));
    if (uur === 'middag') p.gloed(124, 116, 110, 110, '#fff7cf', 0.9).e(124, 116, 38, 38, p.rad(112, 104, 50, 50, [0, '#fffce8'], [1, '#ffd23a']));
    if (donker) {
      const kans = [[60, 78], [196, 66], [250, 112], [308, 74], [392, 96], [430, 66], [176, 128], [340, 132]];
      for (const [i, [x, y]] of kans.entries()) if (uur === 'nacht' || i < 5) p.e(x, y, i % 3 ? 2.4 : 3.4, i % 3 ? 2.4 : 3.4, '#ffffff', { o: 0.9 });
      p.gloed(118, 116, 74, 74, '#fff0b8', 0.45).p('M126 78A38 38 0 1 0 156 134A31 31 0 1 1 126 78Z', p.lin(80, 78, 156, 154, [0, '#fffbe0'], [1, '#f0cf6c']));
    } else {
      for (const [x, y, s] of uur === 'middag' ? [[300, 96, 1], [214, 150, 0.6]] : [[250, 100, 0.8]]) p.p('M-52 14C-70 12 -68 -10 -48 -10C-42 -30 -14 -32 -6 -16C8 -26 30 -18 30 -4C50 -4 52 14 34 16Z', '#ffffff', { o: 0.85, t: `translate(${x} ${y}) scale(${s})` });
    }
    // Far trees, the ground, the path to the door
    p.p('M16 318C60 296 110 306 150 300C220 290 300 306 360 296C400 290 440 298 464 294V350H16Z', donker ? '#22344a' : '#8db48a', { o: 0.9 });
    p.p('M16 328C120 316 340 316 464 326V440H16Z', p.lin(0, 318, 0, 440, ...(donker ? [[0, '#2f4a45'], [1, '#14251f']] : [[0, '#9ccc6a'], [1, '#4f8a35']]) as Stop[]));
    if (werk) {
      p.p('M16 384H464V440H16Z', donker ? '#39434b' : '#a4b0b6').p('M16 384H464V390H16Z', donker ? '#59656c' : '#dfe6e9');
      const m = donker ? -0.45 : 0;
      p.p('M412 178L456 204V374L412 386Z', tint('#8fa3ae', -0.35 + m * 0.6)).p('M150 190L412 178V386H150Z', p.lin(150, 0, 412, 0, [0, tint('#cfd9de', m)], [1, tint('#a9b8c0', m)])).p('M144 178L414 164L462 194V208L412 182L144 196Z', p.lin(0, 164, 0, 208, [0, tint('#3f7fb0', m)], [1, tint('#1d4a6e', m)]));
      for (let x = 166; x < 410; x += 14) p.l(`M${x} 198V384`, tint('#8b9ba4', m), 1.6, { o: 0.6 });
      for (const x of [180, 246]) { p.p(blok(x, 268, 54, 116), p.lin(0, 268, 0, 384, [0, tint('#eef2f4', m)], [1, tint('#b4c0c6', m)])); for (let y = 282; y < 384; y += 15) p.l(`M${x} ${y}H${x + 54}`, tint('#8b99a1', m), 2); }
      p.p(blok(322, 274, 38, 112), donker ? '#ffe3a0' : '#2f5f86').p(blok(327, 280, 28, 46), raam); for (const x of [176, 232, 288, 344]) p.p(blok(x, 212, 42, 26), raam).l(`M${x + 21} 212V238`, tint('#59656c', m), 2.5);
      if (donker) p.gloed(341, 300, 60, 90, '#ffd978', 0.35).p('M306 386L322 386H360L392 424H284Z', '#ffe3a0', { o: 0.3 });
    } else {
      p.p('M262 390H306L352 440H226Z', donker ? '#4a4a4e' : '#d9ccb4');
      const m = donker ? -0.5 : 0;
      p.p('M356 236L420 218V366L356 390Z', p.lin(356, 0, 420, 0, [0, tint('#b8674a', m)], [1, tint('#8a4530', m)])).p('M184 236H356V390H184Z', p.lin(184, 0, 356, 0, [0, tint('#e0936f', m)], [1, tint('#c9744f', m)]));
      for (let y = 252; y < 390; y += 14) p.l(`M184 ${y}H356`, tint('#f0c0a4', m), 1.4, { o: 0.5 });
      p.p(blok(312, 148, 26, 60), tint('#a5573c', m)).p(blok(307, 142, 36, 11, 2), tint('#d9b8a4', m));
      p.p('M170 242L228 166H400L434 222L424 226L372 242Z', p.lin(0, 166, 0, 242, [0, tint('#6b7a86', m)], [1, tint('#38444d', m)])); for (const [y, a, b] of [[184, 214, 384], [203, 200, 380], [222, 186, 376]]) p.l(`M${a} ${y}H${b}`, tint('#2b353b', m), 2.4, { o: 0.7 });
      p.p(blok(264, 302, 42, 88), tint('#2f6f5a', m)).p(blok(271, 310, 28, 26), raam).e(300, 350, 3, 3, '#f0cf6c');
      for (const x of [200, 316]) { p.p(blok(x - 4, 270, 42, 48), '#f4f6f7').p(blok(x, 274, 34, 40), raam).l(`M${x + 17} 274V314M${x} 292H${x + 34}`, '#f4f6f7', 3); if (donker) p.gloed(x + 17, 294, 40, 40, '#ffd978', 0.3); }
      p.p('M374 262L404 254V306L374 316Z', '#f4f6f7').p('M378 266L400 260V303L378 311Z', raam);
    }
    if (uur !== 'ochtend') boom(p, 72, 392, werk ? 0.9 : 1.15, donker); if (!werk) boom(p, 438, 398, 0.72, donker);
    if (uur === 'ochtend') p.p(kader, p.lin(16, 40, 300, 300, [0, '#ffb866', 0], [1, '#ffb866', 0.12]));
    if (donker) p.p(kader, '#0d1630', { o: uur === 'nacht' ? 0.18 : 0.06 });
  });
});
export const ochtend = buiten('ochtend', false), middag = buiten('middag', false), avond = buiten('avond', false);
export const vroegWerk = buiten('ochtend', true), laatWerk = buiten('avond', true), nachtWerk = buiten('nacht', true);

const STAAL: Stop[] = [[0, '#7b8a93'], [0.3, '#f6f8f9'], [0.65, '#aab6bc'], [1, '#59656c']];
const KOPER: Stop[] = [[0, '#ffc9a0'], [0.35, '#d8824a'], [1, '#7a3a16']];
const rond = (cx: number, cy: number, h: number, s: number) => `${(cx + Math.cos((h * Math.PI) / 180) * s).toFixed(1)} ${(cy + Math.sin((h * Math.PI) / 180) * s).toFixed(1)}`;
const boogje = (cx: number, cy: number, a: number, b: number, s: number) => `M${rond(cx, cy, a, s)}A${s} ${s} 0 ${b - a > 180 ? 1 : 0} 1 ${rond(cx, cy, b, s)}`;

/** A pressure gauge screwed on a copper water pipe with a red tap: the needle in the green. */
const drukkast = teken('waterdruk', (p) => {
  p.p('M16 396H464V440H16Z', p.lin(0, 396, 0, 440, ...KOPER)).l('M20 405H460', '#ffe6d2', 4, { o: 0.7 });
  for (const x of [92, 388]) p.p(blok(x - 24, 388, 48, 60, 6), p.lin(0, 388, 0, 448, ...KOPER)).l(`M${x - 24} 398H${x + 24}`, '#ffe6d2', 3);
  p.p(blok(202, 386, 76, 64, 8), p.lin(0, 386, 0, 450, [0, '#ffe9a6'], [0.35, '#d6a53a'], [1, '#7a5712'])).p('M212 332H268V388H212Z', p.lin(212, 0, 268, 0, [0, '#b8862a'], [0.35, '#ffe9a6'], [1, '#7a5712'])).p('M200 344L212 336H268L280 344V368L268 376H212L200 368Z', p.lin(200, 0, 280, 0, [0, '#b8862a'], [0.4, '#fff0bd'], [1, '#6b4a10'])).l('M222 338V374M258 338V374', '#7a5712', 2.5);
  // The little tap on the pipe
  p.p(blok(372, 340, 32, 50, 4), p.lin(372, 0, 404, 0, [0, '#b8862a'], [0.4, '#ffe9a6'], [1, '#7a5712'])).p('M330 326C330 316 342 314 352 320L388 330L424 320C434 314 446 316 446 326S434 338 424 334L388 346L352 334C342 338 330 336 330 326Z', p.lin(0, 314, 0, 346, [0, '#ff7a63'], [0.5, '#d8352a'], [1, '#8e1912']));
  p.e(246, 190, 154, 154, '#2b3338').e(240, 184, 154, 154, p.lin(110, 60, 370, 320, [0, '#ffffff'], [0.4, '#a9b6bd'], [0.7, '#e3eaed'], [1, '#59656c'])).e(240, 184, 134, 134, '#59656c').e(240, 186, 130, 130, p.lin(150, 80, 330, 300, [0, '#ffffff'], [1, '#e6ecef']));
  for (const [a, b, k] of [[135, 178, '#d8352a'], [182, 298, '#3a9a4b'], [302, 405, '#d8352a']] as const) p.l(boogje(240, 186, a, b, 104), k, 18, { cap: 'butt' });
  for (let i = 0; i <= 30; i++) { const h = 135 + i * 9; p.l(`M${rond(240, 186, h, i % 5 ? 84 : 76)}L${rond(240, 186, h, 92)}`, '#2b3338', i % 5 ? 2 : 4.5); }
  p.p('M240 232C256 254 262 264 262 274C262 288 252 296 240 296S218 288 218 274C218 264 224 254 240 232Z', p.rad(232, 262, 34, 40, [0, '#a5dcf6'], [0.6, '#2d8bcc'], [1, '#155584']));
});
const drukwijzer = teken('drukwijzer', (p) => {
  p.p('M234 190L198 102L248 184Z', '#000000', { o: 0.2, t: 'translate(4 6)' }).p('M232 192L196 104L248 184L256 206L244 210Z', '#1b2125').e(240, 186, 15, 15, p.rad(235, 181, 18, 18, [0, '#c9d3d8'], [1, '#39434a']));
});
const drukglas = teken('drukglas', (p) => {
  p.p('M126 138C144 100 184 72 232 66C190 94 158 128 142 172Z', '#ffffff', { o: 0.5 });
});
/** The pressure comes up: the hand goes into the green and settles there. */
export const drukmeter = () => <>{drukkast()}<Film ms={3400} draw={(t) => { const u = recht(t, 0.14, 1); return <g transform={`rotate(${r1(-100 * Math.exp(-6 * u) * Math.cos(9 * u) * (1 - u))} 60 46.500)`}>{drukwijzer()}</g>; }} />{drukglas()}</>;

/** A wood fire on three logs, for "zuurstof": the air streams in from both sides at the foot. */
const vuurgloed = teken('houtvuur', (p) => {
  p.grond(240, 426, 150, 16, 0.45); p.gloed(240, 250, 170, 190, '#ff9a2e', 0.32);
});
const vuurvlam = teken('vuurvlam', (p) => {
  const tong = (d: string, a: string, b: string) => p.p(d, p.lin(0, 70, 0, 380, [0, a], [1, b]));
  tong('M150 372C100 312 130 262 142 226C158 244 160 262 172 268C160 196 214 168 204 96C250 126 268 172 260 214C278 202 282 184 280 166C324 206 346 262 332 316C326 346 312 362 300 374Z', '#dd4314', '#ff9d26');
  tong('M174 374C140 330 164 290 176 266C188 280 190 292 198 296C190 244 230 216 226 168C258 198 266 230 258 262C274 254 278 242 280 230C306 266 306 330 282 374Z', '#f98a1e', '#ffc93c');
  tong('M200 376C180 344 204 320 210 296C220 306 220 318 226 320C224 288 244 272 244 246C266 280 258 300 256 312C266 308 268 300 270 294C284 326 278 352 262 376Z', '#ffd34d', '#fff6c9');
  for (const [x, y] of [[130, 190], [330, 150], [290, 90], [172, 120], [352, 230]]) p.e(x, y, 3.4, 3.4, '#ff9a2e');
});
const vuurhout = teken('vuurhout', (p) => {
  const blokhout = (x: number, y: number, l: number, h: number) => p.g(`translate(${x} ${y}) rotate(${h})`, () => {
    p.p(`M0 -23H${l}V23H0Z`, p.lin(0, -23, 0, 23, [0, '#9a6a3c'], [0.4, '#6b4424'], [1, '#2f1b0c'])); for (let i = 0; i < 9; i++) p.l(`M${10 + (i * 37) % (l - 70)} ${-17 + i * 4.4}h${30 + (i * 23) % 44}`, i % 2 ? '#c4935c' : '#2f1b0c', 2.5, { o: 0.6 });
    p.e(0, 0, 14, 23, '#e2b87c').e(0, 0, 9, 15, 'none').l('M-1 -15C-10 -8 -10 8 -1 15M2 -8C-4 -4 -4 4 2 8', '#a8743a', 2.5).l('M0 -5L2 5', '#8a5a2a', 2.5);
  });
  blokhout(128, 414, 240, -17); blokhout(112, 352, 252, 15); p.gloed(238, 376, 66, 26, '#ffb52e', 0.75);
});
/** The fire grows with the air that comes to it. */
export const houtvuur = () => (
  <>
    {vuurgloed()}
    <Film ms={4200} draw={(t) => {
      const w = Math.min(1, (1 - t) * 5);
      const s = 0.42 + 0.58 * zacht(t, 0.08, 0.86);
      return <g transform={`translate(60 94) skewX(${r1(3 * Math.sin(t * 29) * w)}) scale(${(0.55 + 0.45 * s + 0.02 * Math.sin(t * 41) * w).toFixed(3)} ${(s * (1 + 0.05 * Math.sin(t * 37) * w)).toFixed(3)}) translate(-60 -94)`}>{vuurvlam()}</g>;
    }} />
    {vuurhout()}
  </>
);
/** Air that streams in from the left, in soft arrows. */
export const luchtstroom = teken('luchtstroom', (p) => {
  for (const [y, w] of [[250, 0], [322, 14]]) p.p(`M${14 + w} ${y - 9}C${34 + w} ${y - 22} ${50 + w} ${y + 8} ${76 + w} ${y - 8}V${y - 24}L${116 + w} ${y + 2}L${76 + w} ${y + 28}V${y + 11}C${50 + w} ${y + 26} ${34 + w} ${y - 4} ${14 + w} ${y + 9}C${8 + w} ${y + 6} ${8 + w} ${y - 4} ${14 + w} ${y - 9}Z`, p.lin(10, 0, 130, 0, [0, '#bfe6f7'], [1, '#2d8bcc']));
});

/** A pallet with boxes under one long ratchet strap, the ratchet on the front, the hooks at the floor rail. */
export const bandOverLading = teken('spanband', (p) => {
  p.grond(240, 432, 220, 16, 0.42);
  p.p('M20 396L74 366H460L418 396Z', '#8a5f34').p('M20 396H418V430H20Z', p.lin(0, 396, 0, 430, [0, '#8b99a1'], [0.4, '#dfe6e9'], [1, '#59656c'])).p('M418 396L460 366V400L418 430Z', '#4d585f'); for (let x = 34; x < 410; x += 28) p.p(blok(x, 408, 15, 9, 4), '#2b3338');
  const doos = (x: number, y: number, w: number, h: number) => { p.p(`M${x} ${y}L${x + 40} ${y - 26}H${x + w + 40}L${x + w} ${y}Z`, p.lin(x, y - 26, x + w, y, [0, '#f0cb98'], [1, '#d5a467'])).p(`M${x + w} ${y}L${x + w + 40} ${y - 26}V${y + h - 26}L${x + w} ${y + h}Z`, '#94632f').p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#dcab70'], [1, '#bb8545'])).p(blok(x + w / 2 - 9, y, 18, 26), '#ecdab8', { o: 0.8 }); };
  doos(56, 268, 156, 128); doos(214, 268, 156, 128); doos(56, 138, 156, 128); doos(214, 138, 156, 128);
  // The strap: from the hook at the front, up over the top and down the back
  const O: Stop[] = [[0, '#c65a0c'], [0.3, '#ff9a42'], [0.7, '#ea7a1e'], [1, '#a84f0c']];
  p.p('M192 138L232 112H270L230 138Z', p.lin(192, 0, 260, 0, ...O)).l('M198 138L238 112M224 138L264 112', '#fff0dc', 2.6, { o: 0.85 });
  p.l('M211 390V408C211 420 194 420 194 406', '#2b3338', 11).l('M209 390V406', '#aab6bc', 4);
});
/** The ratchet of the strap, and its lever apart. */
export const ratel = teken('ratel', (p) => {
  p.p('M178 244H244V330H178Z', '#1b2125', { o: 0.4, t: 'translate(6 5)' }).p('M178 238C178 232 184 230 188 230H234C240 230 244 234 244 238V322C244 328 240 330 234 330H188C182 330 178 328 178 322Z', p.lin(178, 0, 244, 0, ...STAAL)).p('M190 242H232V318H190Z', '#39434a');
  p.e(211, 280, 30, 13, p.lin(0, 267, 0, 293, [0, '#ff9a42'], [1, '#a84f0c'])).l('M184 274Q211 262 238 274M184 284Q211 272 238 284', '#ffd9b0', 2.5);
  for (const x of [184, 238]) { p.e(x, 280, 15, 17, '#59656c'); for (let i = 0; i < 9; i++) p.l('M0 -17V-12', '#dfe6e9', 4, { t: `translate(${x} 280) rotate(${i * 40})` }); p.e(x, 280, 6, 7, '#1b2125'); }
});
export const ratelHendel = teken('ratelhendel', (p) => {
  p.p('M172 236L160 168C160 160 166 156 174 156H250C258 156 262 160 262 168L250 236H236L244 180H180L186 236Z', p.lin(160, 0, 262, 0, ...STAAL)).p(blok(162, 152, 98, 26, 9), p.lin(0, 152, 0, 178, [0, '#59656c'], [1, '#14191c'])).l('M174 160H248', '#aab6bc', 3);
});

/** The dials of a car behind the wheel: the speed, the revs, and the window with the kilometres in figures. */
export const dashboard = teken('kilometerstand', (p) => {
  p.p('M14 250C14 130 92 74 240 74S466 130 466 250V340H14Z', p.lin(0, 74, 0, 340, [0, '#59656c'], [0.25, '#2b3338'], [1, '#101417'])).p('M36 258C36 152 108 102 240 102S444 152 444 258V318H36Z', p.lin(0, 102, 0, 318, [0, '#07090b'], [1, '#1b2125'])).l('M24 220C38 128 116 86 240 86', '#aab6bc', 4, { o: 0.6 });
  const wijzerplaat = (cx: number, cy: number, s: number, tot: number, rood: number, h: number) => {
    p.e(cx, cy, s, s, p.lin(cx - s, cy - s, cx + s, cy + s, [0, '#e3eaed'], [0.5, '#59656c'], [1, '#c3cdd2'])).e(cx, cy, s - 6, s - 6, p.rad(cx - 10, cy - 20, s, s, [0, '#2b3a46'], [1, '#0b0f12']));
    for (let i = 0; i <= tot; i++) { const a = 140 + (260 / tot) * i; p.l(`M${rond(cx, cy, a, s - (i % 2 ? 20 : 27))}L${rond(cx, cy, a, s - 12)}`, i >= rood ? '#f0463a' : '#ffffff', i % 2 ? 2.4 : 4.5); }
    p.l(`M${rond(cx, cy, h + 180, 14)}L${rond(cx, cy, h, s - 24)}`, '#ff6a2a', 6).e(cx, cy, 13, 13, p.rad(cx - 4, cy - 4, 16, 16, [0, '#8b99a1'], [1, '#14191c']));
  };
  wijzerplaat(146, 208, 92, 16, 99, 236); wijzerplaat(338, 208, 92, 12, 9, 196);
  // The counter, brought forward so that the figures can be read
  p.p(blok(88, 306, 304, 110, 14), '#000000', { o: 0.4, t: 'translate(4 8)' }).p(blok(88, 306, 304, 110, 14), p.lin(0, 306, 0, 416, [0, '#dfe6e9'], [0.5, '#8b99a1'], [1, '#4d585f'])).p(blok(102, 320, 276, 82, 6), '#07090b');
  const vak: Record<string, string> = { '0': 'M20 6C8 6 5 18 5 32S8 58 20 58S35 46 35 32S32 6 20 6Z', '8': 'M20 6C10 6 7 12 7 18C7 26 12 30 20 31C30 32 35 37 35 45C35 53 30 58 20 58S5 53 5 45C5 37 10 32 20 31C28 30 33 26 33 18C33 12 30 6 20 6Z', '4': 'M28 58V6L4 42H37', '2': 'M6 18C7 9 12 6 20 6C29 6 34 12 34 20C34 34 10 42 5 58H36', '7': 'M5 7H35C24 24 17 40 16 58', '5': 'M33 7H10L7 30C13 25 19 25 23 25C32 26 35 33 35 41C35 52 28 58 19 58C11 58 6 54 5 47' };
  for (const [i, c] of [...'084275'].entries()) { const x = 108 + i * 45; p.p(blok(x, 326, 41, 70, 4), p.lin(0, 326, 0, 396, ...((i === 5 ? [[0, '#8e1912'], [0.5, '#e2483b'], [1, '#7a140e']] : [[0, '#59656c'], [0.45, '#ffffff'], [1, '#6b777f']]) as Stop[]))).l(vak[c], i === 5 ? '#ffffff' : '#14191c', 7, { t: `translate(${x + 4} 334) scale(.82)` }); }
});

/** A walk-in freezer with its thick door open: racks with frozen boxes, ice on the coils, cold mist over the sill. */
export const vriesruimte = teken('vriescel', (p) => {
  p.grond(240, 440, 210, 12, 0.4);
  p.p(blok(30, 40, 262, 394, 4), p.lin(30, 40, 292, 434, [0, '#ffffff'], [0.5, '#d3dde2'], [1, '#93a3ac'])).p(blok(56, 68, 210, 366), p.lin(0, 68, 0, 434, [0, '#0f3a5c'], [0.6, '#2a77a8'], [1, '#8cc6e4']));
  // Inside: the back wall, the cooler, the racks
  p.p('M56 68H266L236 100H86Z', '#c9e2ee').p('M56 68L86 100V390L56 434Z', '#5f9cc0').p('M266 68L236 100V390L266 434Z', '#3f7ca2').p(blok(86, 100, 150, 290), p.lin(0, 100, 0, 390, [0, '#a9d3e8'], [1, '#e6f5fb'])).p('M56 434L86 390H236L266 434Z', '#cfe6f0');
  p.p(blok(104, 104, 112, 38, 4), p.lin(0, 104, 0, 142, [0, '#ffffff'], [1, '#8fa8b5'])); for (const x of [134, 186]) p.e(x, 123, 14, 14, '#2b4a5e').l(`M${x - 9} 114L${x + 9} 132M${x + 9} 114L${x - 9} 132`, '#a9c4d3', 4);
  p.p('M104 142H216L210 158L204 144L196 168L190 144L176 156L170 144L160 172L152 144L140 160L134 144L124 166L118 144L110 154Z', '#f4fbfe');
  for (const y of [226, 300, 374]) { p.p(blok(92, y, 138, 9, 2), '#7b8a93').l(`M94 ${y + 1}H228`, '#ffffff', 2.4); for (const [x, w, h, k] of [[98, 40, 42, '#dcab70'], [142, 36, 32, '#5b9fd0'], [182, 42, 46, '#c98f55']] as const) p.p(blok(x, y - h, w, h, 2), p.lin(x, y - h, x + w, y, [0, tint(k, 0.3)], [1, tint(k, -0.2)])).p(`M${x} ${y - h}H${x + w}V${y - h + 7}C${x + w * 0.7} ${y - h + 14} ${x + w * 0.4} ${y - h + 3} ${x} ${y - h + 10}Z`, '#f4fbfe'); }
  p.l('M94 180V390M228 180V390', '#59656c', 6);
  // The door, thick, open to the right: its inside with the rubber seal and the long handle
  p.p('M292 40L442 82V462L292 434Z', p.lin(292, 0, 442, 0, [0, '#b4c3cb'], [0.4, '#f4f7f8'], [1, '#d3dde2'])).p('M442 82L464 74V446L442 462Z', p.lin(442, 0, 464, 0, [0, '#8fa0a9'], [1, '#59656c'])).p('M292 40L316 34L464 74L442 82Z', '#ffffff').p('M306 64L428 98V438L306 414Z', 'none', { stroke: '#39434a', sw: 6 });
  p.l('M330 90C360 102 390 108 412 118', '#ffffff', 6, { o: 0.9 }).p(blok(392, 246, 16, 72, 7), p.lin(392, 0, 408, 0, [0, '#ff7a63'], [1, '#a51f16'])).l('M400 252V310', '#ffc3b8', 3, { o: 0.7 });
  // A snow flake sign on it, and the mist
  p.g('translate(360 180) skewY(15)', () => { for (let i = 0; i < 6; i++) p.l('M0 0V-40M0 -26L-11 -37M0 -26L11 -37', '#2d8bcc', 6, { t: `rotate(${i * 60})` }); });
  for (const [x, y, a, b, o] of [[110, 420, 90, 26, 0.95], [200, 430, 100, 24, 0.95], [290, 436, 90, 18, 0.8], [160, 396, 70, 20, 0.6], [70, 438, 60, 14, 0.7]]) p.gloed(x, y, a, b, '#f4fbfe', o);
});

/** A place on the crossroads, `u` to the side and `z` ahead, and a shape on its ground. */
const kruisPlek = (u: number, z: number) => { const s = 300 / (300 + z); return `${(240 + u * s * 1.24).toFixed(1)} ${(64 + 390 * s).toFixed(1)}`; };
const vlak = (...q: [number, number][]) => `M${q.map(([u, z]) => kruisPlek(u, z)).join('L')}Z`;
/** A crossing seen from a little above, the driver's own road in front; the blue arrow lies on the road. */
const kruisweg = teken('kruisweg', (p) => {
  const [A, B, W, VER] = [150, 390, 118, 5200];
  p.v(blok(16, 40, 448, 400, 20), p.lin(0, 40, 0, 440, [0, '#a8cf7a'], [1, '#5b983d']), () => {
    p.p(blok(16, 40, 448, 48), p.lin(0, 40, 0, 88, [0, '#8cc6ea'], [1, '#e2f3fb'])).p('M16 78C90 58 150 74 220 66C300 58 390 76 464 64V100H16Z', '#7fae6a');
    const wegdek = p.lin(0, 80, 0, 440, [0, '#8b959b'], [1, '#4d575e']);
    // Pavement edges first, then the two roads in one piece
    p.p(vlak([-W - 16, -20], [-W - 16, VER], [W + 16, VER], [W + 16, -20]), '#d9dfe2').p(vlak([-1400, A - 16], [-1400, B + 16], [1400, B + 16], [1400, A - 16]), '#d9dfe2');
    p.p(vlak([-W, -20], [-W, VER], [W, VER], [W, -20]), wegdek).p(vlak([-1400, A], [-1400, B], [1400, B], [1400, A]), wegdek);
    const m = (A + B) / 2;
    for (const z of [-10, 48, 440, 520, 610, 720, 860, 1050, 1350]) p.p(vlak([-4, z], [-4, z + 36 + z * 0.06], [4, z + 36 + z * 0.06], [4, z]), '#ffffff');
    for (let i = 0; i < 7; i++) for (const s of [1, -1]) { const u = 150 + i * 70; p.p(vlak([s * u, m - 5], [s * u, m + 5], [s * (u + 38), m + 5], [s * (u + 38), m - 5]), '#ffffff'); }
    // The stop line on the own half of the road
    for (let i = 0; i < 4; i++) p.p(vlak([14 + i * 26, 128], [14 + i * 26, 142], [30 + i * 26, 142], [30 + i * 26, 128]), '#ffffff');
    boom(p, 66, 206, 0.82, false); boom(p, 414, 202, 0.76, false); boom(p, 128, 128, 0.36, false); boom(p, 350, 126, 0.34, false);
  });
});
/** The way to go: a band along the middle of the lane, then the head. In two parts for the intro card: first
    straight on, then the turn (`deel` 1 and 2). */
const kruispijl = (kant: 'links' | 'rechts' | 'door', deel: 1 | 2) => teken(`kruispijl-${kant}-${deel}`, (p) => {
  const w = 27, x = 60;
  const lijn: [number, number, number][] = [[x, 20, 0]];
  if (kant === 'door') lijn.push([x, 400, 0]);
  else {
    const s = kant === 'links' ? -1 : 1, doel = kant === 'links' ? 330 : 210, straal = kant === 'links' ? 120 : 62;
    for (let i = 0; i <= 14; i++) { const a = (i / 14) * (Math.PI / 2); lijn.push([x + s * straal * (1 - Math.cos(a)), doel - straal + straal * Math.sin(a), s * a]); }
    lijn.push([s * (kant === 'links' ? 215 : 172), doel, s * (Math.PI / 2)]);
  }
  const kantlijn = (d: number) => lijn.map(([u, z, a]): [number, number] => [u + Math.cos(a) * d, z - Math.sin(a) * d]);
  const [u, z, a] = lijn[lijn.length - 1];
  const uit = (d: number, v: number): [number, number] => [u + Math.cos(a) * d + Math.sin(a) * v, z - Math.sin(a) * d + Math.cos(a) * v];
  const kop = [uit(kant === 'door' ? -96 : -72, 0), uit(0, kant === 'door' ? 420 : 110), uit(kant === 'door' ? 96 : 72, 0)] as [number, number][];
  const [l, r] = [kantlijn(-w), kantlijn(w)];
  // The first part goes on a little under the turn: no seam between the two
  const verder = (d: number): [number, number] => [x + d, lijn[1][1] + 6];
  const pijl = kant === 'door' ? vlak(...l, ...kop, ...r.reverse()) : deel === 1 ? vlak(l[0], verder(-w), verder(w), r[0]) : vlak(...l.slice(1), ...kop, ...r.slice(1).reverse());
  p.p(pijl, '#14303f', { o: 0.45, t: 'translate(3 9)' }).p(pijl, '#155584', { t: 'translate(0 5)' }).p(pijl, p.lin(100, 100, 340, 440, [0, '#5bb4e8'], [1, '#1f7fc0']));
});

/** The crossroads with the way to go. On the intro card the arrow goes straight on, then turns. */
export const linksKruis = () => <g>{kruisweg()}<Move kind="show" once>{links2()}</Move><Move kind="sag" grow={0.1} once>{links1()}</Move></g>;
export const rechtsKruis = () => <g>{kruisweg()}<Move kind="show" once>{rechts2()}</Move><Move kind="sag" grow={0.1} once>{rechts1()}</Move></g>;
export const rechtdoorKruis = () => <g>{kruisweg()}<Move kind="sag" grow={0.1} once>{door()}</Move></g>;
const [links1, links2, rechts1, rechts2, door] = [kruispijl('links', 1), kruispijl('links', 2), kruispijl('rechts', 1), kruispijl('rechts', 2), kruispijl('door', 1)];

/** A charging post; the cable hangs in a bend and ends in the car (`Auto`) that stands left of it. */
export const laadzuil = teken('laadzuil', (p) => {
  p.grond(392, 432, 66, 10, 0.42);
  p.p(blok(338, 412, 112, 20, 4), p.lin(0, 412, 0, 432, [0, '#dfe6e9'], [1, '#7b8a93']));
  p.p('M432 64L452 76V410L432 416Z', '#8b99a1').p('M348 84C348 66 360 58 376 58H418C430 58 434 64 434 76V416H348Z', p.lin(348, 0, 434, 0, [0, '#ffffff'], [0.7, '#eef2f4'], [1, '#c3cdd2'])).p('M348 142V84C348 66 360 58 376 58H418C430 58 434 64 434 76V142Z', p.lin(348, 58, 434, 142, [0, '#4fb868'], [1, '#1f7a3a']));
  p.p('M400 72L374 108H390L382 132L410 96H394Z', '#ffffff').p(blok(362, 158, 58, 44, 6), '#14191c').p(blok(367, 163, 48, 34, 3), p.lin(0, 163, 0, 197, [0, '#1f4d5c'], [1, '#0e2a33'])).l('M374 174H400', '#8ff0a4', 5).l('M374 186H390', '#dff7e6', 4);
  p.e(391, 246, 25, 25, '#4d585f').e(391, 246, 18, 18, '#14191c').l('M356 90V396', '#ffffff', 5, { o: 0.9 });
});
export const laadslang = teken('laadslang', (p) => {
  const d = 'M388 250C376 300 392 408 344 414C300 418 276 372 246 342';
  p.l(d, '#14191c', 15).l(d, '#59656c', 4, { t: 'translate(-3 -2)', o: 0.8 }).p('M372 240L398 232L408 256L382 266Z', '#2b3338');
  p.g('translate(-28 74)', () => p.p('M284 280L262 250C256 240 246 238 238 244L228 252L250 284L268 294Z', p.lin(228, 240, 284, 290, [0, '#59656c'], [1, '#14191c'])).l('M242 250L262 278', '#4fb868', 5));
});

/** A chopping board with raw chicken on the left and sliced cucumber on the right; the knife lies between them. */
export const snijplankKip = teken('kruisbesmetting', (p) => {
  p.grond(240, 420, 216, 16, 0.42);
  p.p('M34 376L78 250H446L418 376Z', p.lin(60, 250, 420, 376, [0, '#e6bd84'], [1, '#c08c4e'])).p('M34 376H418V402H34Z', p.lin(0, 376, 0, 402, [0, '#b07c40'], [1, '#6f471d'])).p('M418 376L446 250V276L418 402Z', '#6f471d').l('M70 274H436M62 300C160 292 300 308 430 300M54 326H424M46 352C180 344 300 358 420 350', '#a8743a', 2.4, { o: 0.55 });
  // Two raw chicken fillets
  const filet = (t: string) => p.g(t, () => { p.p('M-72 14C-78 -14 -52 -34 -20 -36C16 -40 58 -30 72 -8C78 8 60 26 30 32C-6 40 -62 40 -72 14Z', '#8a4a3a', { o: 0.35, t: 'translate(4 8)' }).p('M-72 14C-78 -14 -52 -34 -20 -36C16 -40 58 -30 72 -8C78 8 60 26 30 32C-6 40 -62 40 -72 14Z', p.lin(-60, -36, 50, 36, [0, '#ffd9cf'], [0.5, '#f3ae9f'], [1, '#cf7a6b'])).l('M-56 4C-30 -12 10 -14 56 -8M-44 18C-14 6 20 8 48 8', '#fff0ea', 3.5, { o: 0.75 }).l('M-40 -20C-14 -30 18 -28 40 -20', '#ffffff', 6, { o: 0.8 }); });
  filet('translate(150 292) rotate(-8)'); filet('translate(132 336) rotate(6) scale(.94)');
  const plak = (x: number, y: number) => { p.e(x + 2, y + 8, 31, 18, '#5a3a14', { o: 0.35 }).e(x, y + 5, 30, 18, '#1f5a26').e(x, y, 30, 18, '#3f8f3a').e(x, y - 1, 26, 15, p.rad(x - 6, y - 5, 34, 20, [0, '#f0f8cf'], [1, '#c2dd8a'])); for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; p.e(+(x + Math.cos(a) * 13).toFixed(1), +(y - 1 + Math.sin(a) * 7.5).toFixed(1), 3.4, 1.8, '#fbfdf0'); } };
  p.p('M318 262C318 246 420 240 428 262C430 282 324 290 318 270Z', p.lin(0, 246, 0, 284, [0, '#5fae4a'], [0.5, '#2f7a32'], [1, '#16441c'])).l('M330 260C360 254 396 252 418 258', '#a9d68c', 3, { o: 0.7 }).e(320, 267, 9, 12, '#e4f2bd');
  plak(290, 314); plak(338, 306); plak(386, 318); plak(312, 346); plak(362, 348);
});

/** A can of oil that has fallen over, its golden stream and the puddle apart, for the movements. */
export const gevallenBlik = teken('morsblik', (p) => p.g('translate(150 262) rotate(12)', () => {
  p.p('M-112 -82H88V82H-112C-128 82 -128 -82 -112 -82Z', p.lin(0, -82, 0, 82, [0, '#1f5f92'], [0.25, '#7cc0ec'], [0.55, '#2d7cb8'], [1, '#0f3654'])).p('M-66 -82H42V82H-66Z', p.lin(0, -82, 0, 82, [0, '#c9d3d8'], [0.25, '#ffffff'], [0.6, '#dfe6e9'], [1, '#8b99a1']));
  p.l('M-104 -82C-118 -82 -118 82 -104 82M-94 -82C-108 -82 -108 82 -94 82M74 -82V82', '#0f3654', 3, { o: 0.6 }).p('M-12 -34C8 -8 14 4 14 16C14 32 2 42 -12 42S-38 32 -38 16C-38 4 -32 -8 -12 -34Z', p.lin(-38, -34, 14, 42, [0, '#ffd35a'], [1, '#b87a08']));
  p.e(88, 0, 24, 84, p.lin(64, 0, 112, 0, [0, '#dfe6e9'], [1, '#7b8a93'])).e(89, 0, 18, 74, '#14191c').p('M74 22C84 6 98 6 106 18C104 52 98 74 89 74C80 74 76 50 74 22Z', p.lin(0, 6, 0, 74, [0, '#ffd35a'], [1, '#b87a08']));
}));
export const plasStraal = teken('morsplas', (p) => {
  p.p('M236 300C262 292 282 304 290 332C296 356 306 366 330 370H210C222 356 224 322 236 300Z', p.lin(210, 0, 320, 0, [0, '#ffe08a'], [0.4, '#eeb021'], [1, '#a86c06']));
});
export const plas = teken('morsplas1', (p) => {
  p.p('M150 388C156 362 214 352 270 356C322 346 402 352 436 370C466 382 462 410 424 418C400 436 330 430 296 436C250 446 206 432 184 424C148 420 136 404 150 388Z', p.lin(150, 350, 450, 440, [0, '#ffd35a'], [0.5, '#e0a016'], [1, '#a86c06'])).p('M150 392C140 408 152 420 184 424C206 432 250 446 296 436C330 430 400 436 424 418C446 412 456 402 456 392C440 410 404 408 380 416C330 418 300 424 262 428C214 424 170 416 150 392Z', '#7a4d02', { o: 0.5 });
  p.l('M190 384C220 370 268 372 300 372', '#fff6d2', 8, { o: 0.9 }).l('M340 380C370 372 400 376 416 384', '#fff6d2', 5, { o: 0.75 });
});

/** A steel stopwatch with sixty marks: the red hand goes once all the way round, the yellow ring shows it. */
const stopKast = teken('minuut', (p) => {
  const [x, y] = [236, 268];
  p.grond(240, 440, 110, 12, 0.42);
  p.p(blok(214, 58, 44, 42, 6), p.lin(214, 0, 258, 0, ...STAAL)).p(blok(198, 30, 76, 36, 10), p.lin(198, 0, 274, 0, [0, '#ff7a63'], [0.35, '#d8352a'], [1, '#7a140e'])); for (let i = 208; i < 270; i += 9) p.l(`M${i} 34V62`, '#7a140e', 2.5, { o: 0.6 });
  p.g(`rotate(42 ${x} ${y})`, () => p.p(blok(x - 15, 84, 30, 34, 4), p.lin(x - 15, 0, x + 15, 0, ...STAAL)).p(blok(x - 21, 68, 42, 20, 6), p.lin(x - 21, 0, x + 21, 0, [0, '#59656c'], [0.4, '#c9d3d8'], [1, '#2b3338'])));
  p.e(x + 6, y + 6, 166, 166, '#39434a').e(x, y, 166, 166, p.lin(80, 110, 390, 420, [0, '#ffffff'], [0.4, '#9ca9b0'], [0.7, '#e3eaed'], [1, '#4d585f'])).e(x, y, 146, 146, '#4d585f').e(x + 1, y + 2, 142, 142, p.lin(140, 160, 330, 380, [0, '#ffffff'], [1, '#e9eef0']));
  p.e(x, y, 118, 118, 'none', { stroke: '#ffcf3a', sw: 26 });
  for (let i = 0; i < 60; i++) p.l(`M${rond(x, y, i * 6, i % 5 ? 126 : 112)}L${rond(x, y, i * 6, 138)}`, '#2b3338', i % 5 ? 2.2 : 5.5);
  // Once round: the arrow head arrives at the top again
  p.l(boogje(x, y, -84, 252, 78), '#e07a12', 11).p(`M${rond(x, y, 268, 78)}L${rond(x, y, 243, 100)}L${rond(x, y, 247, 56)}Z`, '#e07a12');
});
const stopWijzer = teken('minuutwijzer', (p) => {
  const [x, y] = [236, 268];
  p.l(`M${x} ${y + 34}V${y - 122}`, '#000000', 7, { o: 0.2, t: 'translate(5 6)' }).l(`M${x} ${y + 34}V${y - 122}`, '#d8352a', 7).e(x, y, 15, 15, p.rad(x - 5, y - 5, 18, 18, [0, '#ff9a8c'], [1, '#8e1912'])).e(x, y, 5, 5, '#ffffff');
});
const stopGlas = teken('minuutglas', (p) => {
  const [x, y] = [236, 268];
  p.p(`M${x - 128} ${y - 40}C${x - 104} ${y - 104} ${x - 50} ${y - 134} ${x + 10} ${y - 134}C${x - 40} ${y - 104} ${x - 92} ${y - 60} ${x - 108} ${y + 6}Z`, '#ffffff', { o: 0.45 });
});
/** The hand goes round once: a minute. */
export const stopwatch = () => <Film ms={4600} draw={(t) => <>{stopKast()}<g transform={`rotate(${Math.round(60 * recht(t, 0.06, 0.96)) * 6} 59 67)`}>{stopWijzer()}</g>{stopGlas()}</>} />;

/** An open till drawer with its notes and coins, seen from above and in front. */
export const geldlade = teken('kasverschil', (p) => {
  p.grond(236, 428, 216, 16, 0.42);
  p.p('M56 196H424V262H56Z', p.lin(0, 196, 0, 262, [0, '#4d585f'], [1, '#14191c'])).p('M56 196L78 178H402L424 196Z', '#7b8a93').p(blok(196, 212, 88, 20, 4), '#14191c').e(240, 222, 7, 7, '#c9d3d8');
  // The drawer
  p.p('M66 256H414L454 380H26Z', p.lin(0, 256, 0, 380, [0, '#1b2125'], [1, '#39434a'])).p('M26 380H454V424H26Z', p.lin(0, 380, 0, 424, [0, '#dfe6e9'], [0.3, '#aab6bc'], [1, '#59656c'])).p(blok(190, 392, 100, 14, 7), '#2b3338').l('M28 381H452', '#ffffff', 3);
  const vak = (a: number, b: number) => `M${66 + a * 348} 258L${66 + b * 348} 258L${26 + b * 428 - 6} 330L${26 + a * 428 + 6 + (1 - a) * 10} 330Z`;
  const kl: [string, string][] = [['#8fbfe0', '#4a88b8'], ['#f0a08c', '#c0563f'], ['#f2c078', '#cf8430'], ['#a9cf96', '#5f9a4c']];
  for (let i = 0; i < 4; i++) {
    const d = vak(i / 4 + 0.012, (i + 1) / 4 - 0.012); p.p(d, '#07090b', { t: 'translate(0 3)' }).p(d, p.lin(0, 258, 0, 330, [0, kl[i][1]], [1, kl[i][0]]));
    const m = 66 + ((i + 0.5) / 4) * 348 + ((i + 0.5) / 4 - 0.5) * 50; p.e(m, 296, 17, 11, '#ffffff', { o: 0.55 }).l(`M${m - 30} 270H${m + 24}M${m - 32} 320H${m + 32}`, '#ffffff', 3, { o: 0.6 });
  }
  for (const [i, [k, l]] of ([['#d9a52a', '#fbe08a'], ['#c9d3d8', '#ffffff'], ['#b8703a', '#f0b080'], ['#d9a52a', '#fbe08a'], ['#c9d3d8', '#ffffff']] as const).entries()) {
    const x = 78 + i * 81; p.e(x, 352, 36, 17, '#07090b'); for (const [dx, dy] of [[-14, 3], [12, 4], [-2, -4], [4, 1]]) p.e(x + dx, 350 + dy + 3, 15, 8, tint(k, -0.4)).e(x + dx, 350 + dy, 15, 8, p.lin(x + dx - 14, 342, x + dx + 14, 358, [0, l], [1, k]));
  }
});
/** The two amounts that ought to be the same: the slip of the till, and the slip of what was counted. */
export const kasbonnen = teken('kasbonnen', (p) => {
  const bon = (x: number, h: number, k: string, n: number) => p.g(`translate(${x} 20) rotate(${h})`, () => {
    const d = 'M0 0H112V140L102 132L93 140L84 132L75 140L65 132L56 140L47 132L37 140L28 132L19 140L10 132L0 140Z'; p.p(d, '#14191c', { o: 0.3, t: 'translate(4 6)' }).p(d, p.lin(0, 0, 112, 140, [0, '#ffffff'], [1, '#dfe6e9'])).l('M16 20H96M16 38H80', '#aab6bc', 6);
    p.p(blok(12, 58, 88, 50, 6), k); for (let i = 0; i < n; i++) p.p(blok(20 + i * 18.5, 66 + (3 - i) * 0, 13, 34, 3), '#ffffff', { o: 0.95 });
  });
  bon(56, -5, '#2478b4', 4); bon(312, 5, '#d8352a', 3);
  // Not the same
  p.e(240, 96, 42, 42, '#7a140e', { t: 'translate(0 5)' }).e(240, 96, 42, 42, p.rad(228, 80, 56, 56, [0, '#f0665a'], [1, '#b02a20'])).l('M218 84H262M218 108H262M254 68L226 124', '#ffffff', 9);
});

/** An open box with see-through sides, filled up to the rim with cubes: what goes in is the content. */
export const inhoudsbak = teken('inhoud', (p) => {
  p.grond(236, 424, 190, 18, 0.42);
  const O = [84, 392], A = [214, 40], U = [104, -62], h = 170;
  const q = (a: number, b: number, c: number) => `${(O[0] + A[0] * a + U[0] * b).toFixed(1)} ${(O[1] + A[1] * a * 0.55 + U[1] * b - h * c).toFixed(1)}`;
  const v = (...l: [number, number, number][]) => `M${l.map((k) => q(...k)).join('L')}Z`;
  p.p(v([0, 1, 0], [1, 1, 0], [1, 1, 1.28], [0, 1, 1.28]), '#cfe9f6', { o: 0.7 }).p(v([0, 0, 0], [0, 1, 0], [0, 1, 1.28], [0, 0, 1.28]), '#b4d8ea', { o: 0.7 });
  const kl = ['#f2b632', '#3f9a4d', '#d8453a', '#2d8bcc'];
  for (let c = 0; c < 3; c++) for (let b = 2; b >= 0; b--) for (let a = 0; a < 4; a++) {
    if (c === 2 && a === 3 && b === 0) continue;
    const [a0, a1, b0, b1, c0, c1] = [a / 4, (a + 1) / 4 - 0.012, b / 3, (b + 1) / 3 - 0.012, c / 3, (c + 1) / 3 - 0.01]; const k = kl[(a * 3 + b * 2 + c) % 4];
    p.p(v([a1, b0, c0], [a1, b1, c0], [a1, b1, c1], [a1, b0, c1]), tint(k, -0.4)).p(v([a0, b0, c1], [a1, b0, c1], [a1, b1, c1], [a0, b1, c1]), tint(k, 0.4)).p(v([a0, b0, c0], [a1, b0, c0], [a1, b0, c1], [a0, b0, c1]), k);
  }
  p.p(v([0, 0, 0], [1, 0, 0], [1, 0, 1.28], [0, 0, 1.28]), '#dff3fb', { o: 0.28 }).p(v([1, 0, 0], [1, 1, 0], [1, 1, 1.28], [1, 0, 1.28]), '#8cc6e4', { o: 0.25 });
  const rand = (...l: [number, number, number][]) => p.l(`M${l.map((k) => q(...k)).join('L')}`, '#5f9cc0', 5);
  rand([0, 0, 0], [1, 0, 0], [1, 1, 0]); rand([0, 0, 0], [0, 0, 1.28]); rand([1, 0, 0], [1, 0, 1.28]); rand([1, 1, 0], [1, 1, 1.28]); rand([0, 0, 1.28], [1, 0, 1.28], [1, 1, 1.28], [0, 1, 1.28], [0, 0, 1.28]);
  p.l(`M${q(0.06, 0, 1.18)}L${q(0.06, 0, 0.3)}`, '#ffffff', 6, { o: 0.8 });
});
/** The last cube, on its way into the box. */
export const laatsteBlokje = teken('laatsteblokje', (p) => {
  p.p('M250 58H306V114H250Z', p.lin(250, 58, 306, 114, [0, '#f8cc5c'], [1, '#d99a14'])).p('M250 58L280 40H336L306 58Z', '#ffe59a').p('M306 58L336 40V96L306 114Z', '#a8720c');
  p.p('M284 130H300V158H314L292 184L270 158H284Z', p.lin(0, 130, 0, 184, [0, '#f58a2c'], [1, '#c4570c']));
});

/** The open left side of the thief's jacket, folded outward: the lining with its inside pocket, over the lower half of the tin. */
export const jaspand = teken('jaspand', (p) => {
  p.p('M330 366C352 372 372 384 384 402L400 480H292C296 440 306 398 330 366Z', '#0b1016', { o: 0.4, t: 'translate(-5 4)' });
  p.p('M330 366C352 372 372 384 384 402L400 480H292C296 440 306 398 330 366Z', p.lin(292, 366, 400, 480, [0, '#6d7a85'], [0.5, '#4a555f'], [1, '#2b343c'])).p('M330 366C306 398 296 440 292 480H304C308 440 316 402 338 370Z', '#8b99a1');
  p.p('M312 428L386 420L396 480H306Z', p.lin(306, 420, 396, 480, [0, '#59656e'], [1, '#343e47'])).l('M312 430L386 422', '#aab6bc', 4).l('M316 438L386 430', '#aab6bc', 2, { dash: '5 5' });
});

/** A tall upright fridge with a glass door, lit inside: shelves with milk, meat and vegetables. */
export const koelkast = teken('koelkast', (p) => {
  p.grond(372, 422, 76, 10, 0.42);
  p.p('M432 166L456 178V410L432 418Z', '#8b99a1').p(blok(310, 162, 124, 256, 8), p.lin(310, 0, 434, 0, [0, '#ffffff'], [0.7, '#e4eaed'], [1, '#b4c0c6'])).p('M310 192V170Q310 162 318 162H426Q434 162 434 170V192Z', p.lin(0, 162, 0, 192, [0, '#5bb4e8'], [1, '#1f6ea6']));
  p.p(blok(324, 204, 92, 200, 4), p.lin(0, 204, 0, 404, [0, '#e9f7fd'], [1, '#8fbdd4']));
  for (const y of [268, 334, 398]) p.p(blok(324, y, 92, 6), '#7b8a93').l(`M326 ${y + 1}H414`, '#ffffff', 2);
  for (const [x, y] of [[332, 268], [352, 268]]) p.p(`M${x} ${y - 36}L${x + 8} ${y - 46}L${x + 16} ${y - 36}V${y}H${x}Z`, p.lin(x, 0, x + 16, 0, [0, '#ffffff'], [1, '#c3cdd2'])).p(blok(x, y - 24, 16, 10), '#2d8bcc');
  for (const x of [384, 400]) p.e(x, 260, 9, 9, p.rad(x - 3, 256, 12, 12, [0, '#ff9a8c'], [1, '#a51f16']));
  p.p(blok(380, 312, 32, 22, 3), '#f3ae9f').l('M384 320H408', '#ffffff', 3).p(blok(334, 374, 36, 24, 3), '#dcab70').p('M382 398C376 382 386 372 398 374C410 374 414 386 408 398Z', p.rad(392, 380, 24, 24, [0, '#a9d68c'], [1, '#2f7a32']));
  p.p('M330 208L352 208L336 340H328Z', '#ffffff', { o: 0.4 }).l('M422 260V336', '#59656c', 7).l('M420 262V334', '#dfe6e9', 2.5);
});
