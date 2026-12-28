import { Onderarm, omDing } from '../mens/hand';
import { AMINA } from '../vak/delen';
import { Move, r1 } from '../kit';
import { blok, teken, tint, type Teken } from './teken';
import { Film } from '../film';
import { zacht } from '../gang';

/** Pincers, pliers, secateurs and a screwdriver (25 December 2026), in "Echt licht": forged steel and dipped grips, each half its own part so it can close. */
const STAAL = (p: Teken, x0: number, x1: number, donker = false) => p.lin(x0, 0, x1, 0, donker ? [0, '#8b98a1'] : [0, '#f3f6f8'], [0.45, donker ? '#59646c' : '#aab5bc'], [1, donker ? '#20282e' : '#59646c']);
const naald = (p: Teken, x: number, y: number, r: number) => p.e(x + 2, y + 3, r, r, '#12181c', { o: 0.6 }).e(x, y, r, r, p.rad(x - r * 0.4, y - r * 0.4, r * 1.3, r * 1.3, [0, '#ffffff'], [0.5, '#aab5bc'], [1, '#39434a'])).e(x, y, r * 0.56, r * 0.56, 'none', { stroke: '#4b565e', sw: 1.8 }).l(`M${x - r * 0.4} ${y - r * 0.2}L${x + r * 0.4} ${y + r * 0.2}`, '#39434a', 2.6);

/** Half a pair of pincers round (0, 0): the round jaw to the right, the grip to the left; the other half is its mirror. */
function nijp(p: Teken, donker: boolean): void {
  p.p('M-20 14C-4 -14 26 -16 48 -34C66 -48 72 -66 66 -84C58 -106 34 -118 2 -122V-146C52 -142 92 -118 100 -84C108 -44 76 -14 34 6C18 14 12 26 8 40L-12 98L-46 88Z', STAAL(p, -30, 100, donker));
  p.p('M2 -122V-146L-1 -146V-134Z', '#ffffff', { o: 0.8 }).l('M4 -140C48 -134 84 -114 92 -82C98 -52 74 -26 38 -8', '#ffffff', 3, { o: donker ? 0.35 : 0.8 }).l('M6 -122C36 -116 58 -104 66 -82', '#20282e', 2.4, { o: 0.4 });
  p.p('M-10 74C-24 128 -26 182 -22 246C-20 266 -50 270 -54 250C-62 184 -58 122 -46 68C-42 56 -8 58 -10 74Z', p.lin(-58, 0, -10, 0, [0, donker ? '#d8453a' : '#f58476'], [0.4, donker ? '#a8281f' : '#d5392d'], [1, '#6d120b']));
  p.l('M-42 82C-50 130 -52 190 -46 244', '#ffd3ca', 4, { o: donker ? 0.4 : 0.8 }).l('M-46 66C-36 60 -18 62 -10 72', '#6d120b', 3, { o: 0.6 });
}
export const nijpL = teken('nijptang-l', (p) => p.g('translate(240 176) rotate(-12)', () => nijp(p, true)));
export const nijpR = teken('nijptang-r', (p) => p.g('translate(240 176) rotate(-12) scale(-1 1)', () => nijp(p, false)));
export const nijpAs = teken('nijptang-as', (p) => naald(p, 240, 176, 19));
const nijpGrond = teken('nijptang-grond', (p) => p.grond(262, 442, 110, 14, 0.24));
export const nijptang = () => (
  <g>
    {nijpGrond()}
    <Move kind="turn" turn={25} at={[60, 44]}>{nijpL()}</Move>
    <Move kind="turn" turn={-25} at={[60, 44]}>{nijpR()}</Move>
    {nijpAs()}
  </g>
);

const greep = (p: Teken, d: string, x0: number, x1: number, kleur: string, donker = false) => p.p(d, p.lin(x0, 0, x1, 0, [0, tint(kleur, donker ? 0.1 : 0.42)], [0.4, tint(kleur, donker ? -0.2 : 0)], [1, tint(kleur, donker ? -0.6 : -0.42)]));
const tand = (x0: number, y0: number, x1: number, y1: number, n: number, d: number) => { let s = ''; const [ux, uy] = [(x1 - x0) / n, (y1 - y0) / n]; const m = Math.hypot(ux, uy); for (let i = 0; i < n; i++) s += `L${(x0 + ux * (i + 0.5) - (uy / m) * d).toFixed(1)} ${(y0 + uy * (i + 0.5) + (ux / m) * d).toFixed(1)}L${(x0 + ux * (i + 1)).toFixed(1)} ${(y0 + uy * (i + 1)).toFixed(1)}`; return s; };
const WT = 'translate(236 236) rotate(38)';
/** Water pump pliers: long toothed jaws, the slide with its grooves, blue grips. The pivot is at (236, 236). */
export const pompAchter = teken('pomp-achter', (p) => {
  p.g(WT, () => {
    p.p(`M-22 -20C10 -46 44 -52 58 -84L74 -128${tand(74, -128, 92, -176, 5, 7)}L118 -186L132 -166C132 -112 118 -60 84 -20C60 8 40 22 34 50L10 74L-24 40Z`, STAAL(p, -10, 130, true)).l('M126 -160C124 -110 110 -62 78 -24C56 2 38 18 30 46', '#dfe5e8', 2.6, { o: 0.45 });
    greep(p, 'M36 34C50 90 62 150 62 236C62 258 30 260 28 238C26 170 16 112 -2 62C-6 40 30 16 36 34Z', 0, 64, '#2f74b5', true); p.l('M20 60C36 120 42 180 42 236', '#9cc6e8', 3, { o: 0.35 });
  });
});
export const pompVoor = teken('pomp-voor', (p) => p.g(WT, () => {
  p.p(`M28 26C36 0 34 -30 44 -58L64 -110L72 -132${tand(72, -132, 88, -178, 5, -7)}L70 -196L46 -186C14 -150 -8 -106 -22 -50C-30 -16 -36 14 -46 44L-14 62Z`, STAAL(p, -40, 90)).l('M50 -180C20 -146 0 -104 -14 -48C-20 -16 -28 14 -36 40', '#ffffff', 3.4, { o: 0.8 });
  greep(p, 'M-12 48C-34 100 -44 160 -42 238C-42 260 -76 260 -76 238C-80 164 -70 98 -46 36C-40 22 -4 32 -12 48Z', -78, -10, '#2f74b5'); p.l('M-40 48C-60 104 -66 170 -64 236', '#d3e8f8', 4.4, { o: 0.8 }).l('M-48 34C-36 28 -18 32 -10 44', '#143c66', 3, { o: 0.6 });
  p.p('M-22 -34C-12 -50 12 -46 16 -30L10 32C2 48 -22 44 -26 28Z', '#39434a').p('M-15 -30C-8 -40 6 -38 9 -28L4 28C-2 38 -16 36 -19 26Z', '#12181c');
  for (let i = 0; i < 6; i++) p.l(`M${-13 - i * 0.8} ${-22 + i * 9}L${4 - i * 0.7} ${-26 + i * 9}`, '#8b98a1', 2.6);
}));
export const pompAs = teken('pomp-as', (p) => naald(p, 236, 236, 15));

/** Secateurs: the hooked counter blade, the wide cutting blade with its ground edge, the spring, red grips with a black inside. */
const ST = 'translate(252 196) rotate(32)';
const snoeiVast = teken('snoei-vast', (p) => {
  p.grond(232, 448, 130, 14, 0.24);
  p.g(ST, () => {
    p.p('M-12 22C6 -20 28 -64 22 -118C20 -136 30 -152 46 -150C58 -118 58 -60 36 -14C30 2 28 12 28 26L4 48Z', STAAL(p, -10, 60, true)).l('M46 -142C54 -104 50 -56 30 -14', '#dfe5e8', 3, { o: 0.5 });
    greep(p, 'M26 18C60 58 78 108 80 170C80 200 84 226 76 242C68 256 46 250 46 232C48 178 36 124 2 66C-8 44 12 4 26 18Z', 0, 84, '#d5392d', true); p.l('M22 50C48 96 60 150 60 226', '#12181c', 7, { o: 0.55 });
    for (let i = 0; i < 8; i++) p.l(`M${-30 + i * 7} ${76 + (i % 2) * 3}C${-34 + i * 7} ${92} ${-22 + i * 7} ${96} ${-26 + i * 7} ${78}`, i % 2 ? '#dfe5e8' : '#8b98a1', 4);
  });
});
const snoeiLos = teken('snoei-los', (p) => p.g(ST, () => {
  p.p('M16 26C28 -12 32 -58 18 -104C8 -140 -4 -164 -12 -178C-42 -148 -58 -98 -52 -54C-48 -24 -36 0 -30 28Z', p.lin(-54, 0, 32, 0, [0, '#c4ced4'], [0.4, '#f6f8f9'], [1, '#8b98a1'])).p('M16 26C28 -12 32 -58 18 -104C8 -140 -4 -164 -12 -178C-8 -140 12 -100 14 -56C16 -24 10 4 2 26Z', '#ffffff', { o: 0.85 }).l('M-10 -168C-6 -138 12 -100 14 -56C16 -26 10 0 4 22', '#77858f', 2, { o: 0.8 });
  greep(p, 'M12 30C2 62 -18 90 -34 130C-46 162 -46 200 -48 232C-50 254 -84 252 -84 230C-86 186 -82 140 -64 98C-50 66 -44 44 -40 18C-34 4 16 14 12 30Z', -86, 10, '#d5392d'); p.l('M-32 26C-38 58 -58 92 -68 128C-76 162 -74 198 -72 232', '#ffd3ca', 5, { o: 0.75 }).l('M4 40C-8 70 -26 98 -40 132C-48 160 -50 196 -52 228', '#12181c', 6, { o: 0.45 });
}));
const snoeiAs = teken('snoei-as', (p) => naald(p, 252, 196, 18));
export const snoeischaar = () => <g>{snoeiVast()}<Film ms={3000} draw={(t) => <g transform={`rotate(${r1(-28 * (1 - zacht(t, 0.12, 0.3) + zacht(t, 0.42, 0.62) - zacht(t, 0.72, 0.9)))} 63 49)`}>{snoeiLos()}</g>} />{snoeiAs()}<Onderarm v="knijp" {...omDing('knijp', [40, 86], 128, 1.25)} scale={1.25} el={[-60, 40]} {...AMINA} /></g>;

/** The cross-head screwdriver, lying: a grip with soft black ribs, the chrome shaft, the ground tip. */
export const schroevendraaier = teken('schroevendraaier', (p) => {
  p.grond(250, 322, 200, 16, 0.36);
  p.g('translate(240 262) rotate(-14)', () => {
    p.p('M10 -11H170L192 -13L222 0L192 13L170 11H10Z', p.lin(0, -13, 0, 13, [0, '#ffffff'], [0.35, '#c4ced4'], [0.7, '#77858f'], [1, '#39434a']));
    p.p('M168 -12L190 -15L226 0L190 -4Z', '#eef2f4').p('M168 12L190 15L226 0L190 4Z', '#39434a').p('M176 -4L226 0L176 4Z', '#171d22').l('M16 -6H166', '#ffffff', 2.6, { o: 0.9 });
    p.p('M-24 -17H12C18 -17 20 -12 20 -8V8C20 12 18 17 12 17H-24Z', p.lin(0, -17, 0, 17, [0, '#f3f6f8'], [0.5, '#98a5ad'], [1, '#39434a'])).l('M-4 -16V16M6 -16V16', '#59646c', 2);
    p.p('M-196 -20C-206 -10 -206 10 -196 22C-180 40 -150 42 -120 38C-96 34 -80 28 -62 30C-40 34 -24 30 -18 18V-18C-24 -30 -40 -34 -62 -30C-80 -28 -96 -34 -120 -38C-150 -42 -180 -38 -196 -20Z', p.lin(0, -40, 0, 40, [0, '#7cc79a'], [0.3, '#3c9a60'], [0.65, '#24693f'], [1, '#123a22']));
    for (const [y, h] of [[-24, 9], [-4, 11], [18, 8]]) p.p(blok(-176, y, 92, h, h / 2), p.lin(0, y, 0, y + h, [0, '#39434a'], [1, '#0f1417'])).l(`M-168 ${y + 2.4}H-92`, '#8b98a1', 1.6, { o: 0.6 });
    p.l('M-186 -22C-168 -36 -140 -36 -116 -32C-92 -28 -80 -22 -60 -24C-46 -26 -34 -26 -26 -18', '#eafaf0', 3.6, { o: 0.75 }).l('M-62 -29C-58 -14 -58 14 -62 29', '#123a22', 2.6, { o: 0.5 });
  });
});
