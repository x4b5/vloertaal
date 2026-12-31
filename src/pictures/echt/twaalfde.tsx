import { blok, teken, tint, type Teken } from './teken';

/** Things redrawn in the ninth group of the weaker pictures (26 December 2026). */

/** The head of a screw from above, with its cross or its one slot; (x, y) its middle, `a` and `b` its half width and height. */
export function schroefkop(p: Teken, x: number, y: number, a: number, b: number, plat: boolean): void {
  p.e(x, y + b * 0.16, a, b, '#5b6770').e(x, y, a, b, p.rad(x - a * 0.3, y - b * 0.4, a * 1.5, b * 1.5, [0, '#ffffff'], [0.5, '#ccd6dc'], [1, '#8896a0']));
  const w = a * 0.13;
  const v = b / a;
  const staaf = (h: number) => {
    const [c, s] = [Math.cos(h), Math.sin(h)];
    const q = (u: number, t: number) => `${(x + (u * c - t * s) * a).toFixed(1)} ${(y + (u * s + t * c) * a * v).toFixed(1)}`;
    const k = plat ? 1 : 0.6;
    const t = w / a;
    return `M${q(-k, -t)}L${q(k, -t)}L${q(k, t)}L${q(-k, t)}Z`;
  };
  const d = plat ? staaf(0.5) : staaf(0.5) + staaf(0.5 + Math.PI / 2);
  p.in(`M${x - a} ${y}A${a} ${b} 0 0 1 ${x + a} ${y}A${a} ${b} 0 0 1 ${x - a} ${y}Z`, () => p.p(d, '#ffffff', { t: `translate(${a * 0.03} ${b * 0.05})` }).p(d, '#2c363d'));
}

/** The plank the screw goes into. */
export const schroefplank = teken('schroefplank', (p) => {
  p.grond(226, 432, 210, 20, 0.42);
  p.p('M30 366L118 312H420L352 366Z', p.lin(60, 366, 400, 312, [0, '#dcae72'], [1, '#c08a4c'])).p('M30 366H352V426H30Z', p.lin(0, 366, 0, 426, [0, '#c99458'], [1, '#97622f'])).p('M352 366L420 312V368L352 426Z', '#7d4e24');
  p.l('M66 354H330M112 338H372M86 346C160 342 240 350 352 344M130 322H396', '#a87238', 1.8, { o: 0.6 }).l('M40 382C120 376 200 392 344 384M40 404C140 398 220 412 344 402', '#7d4e24', 2, { o: 0.45 });
});
/** The shank of the screw under its head at (188, 338), longer than ever shows. */
export const schroefdraad = teken('schroefdraad', (p) => {
  p.p('M176 340H200L196 420H180Z', p.lin(176, 0, 200, 0, [0, '#6d7a83'], [0.35, '#f4f7f8'], [1, '#4b565e']));
  for (let i = 0; i < 8; i++) p.l(`M173 ${356 + i * 9}L203 ${350 + i * 9}`, '#5b6770', 3.6).l(`M174 ${354 + i * 9}L202 ${348 + i * 9}`, '#f4f7f8', 1.6);
});
/** A screwdriver upright in the head of its screw, without the ribs of its grip: they go round (vak/schroeven.tsx). */
export const draaier = (plat: boolean, kleur: string) =>
  teken(`draaier${plat ? 'plat' : 'kruis'}`, (p) => {
    schroefkop(p, 188, 338, 31, 12, plat);
    // The shaft, its tip in the screw
    const staal = p.lin(178, 0, 198, 0, [0, '#6d7a83'], [0.3, '#ffffff'], [0.55, '#b3c0c7'], [1, '#4b565e']);
    if (plat) p.p('M179 300L175 316L177 338H199L201 316L197 300Z', staal).p('M177 328H199V338H177Z', '#4b565e', { o: 0.5 });
    else p.p('M179 300L181 318L186 338H190L195 318L197 300Z', staal).l('M188 306V336', '#4b565e', 2.6).l('M183.500 312L187 334', '#ffffff', 1.4, { o: 0.8 });
    p.p('M179 206H197V304H179Z', staal);
    // The collar and the grip: a waist for the fingers
    p.p('M172 190H204L200 212H176Z', p.lin(172, 0, 204, 0, [0, '#1c2327'], [0.35, '#66737b'], [1, '#12171a']));
    const d = 'M170 194C166 178 174 168 170 152C164 132 158 118 158 86C158 60 166 40 188 40C210 40 218 60 218 86C218 118 212 132 206 152C202 168 210 178 206 194Z';
    p.v(d, p.lin(158, 0, 218, 0, [0, tint(kleur, -0.3)], [0.28, tint(kleur, 0.35)], [0.5, kleur], [1, tint(kleur, -0.5)]), () => {
      p.p('M158 40H218V56Q188 66 158 56Z', '#20282d', { o: 0.9 }).gloed(176, 48, 14, 5, '#ffffff', 0.5);
    });
  });
/** The round picture beside it, with the wood in it; the head of the screw from above, its middle at (348, 173). */
export const schroeflens = teken('schroeflens', (p) => {
  p.l('M218 330L278 262', '#2f86cf', 4).e(348, 176, 98, 98, '#1d5f9c').e(348, 173, 98, 98, '#2f86cf').e(348, 173, 88, 88, p.rad(330, 150, 100, 100, [0, '#e2b57b'], [1, '#c08a4c']));
  p.l('M268 146C320 140 380 152 428 144M262 200C320 194 380 208 432 200', '#a87238', 2, { o: 0.5 });
  p.gloed(352, 184, 78, 78, '#5a3516', 0.45);
});
export const kopBoven = (plat: boolean) => teken(`kopboven${plat ? 'plat' : 'kruis'}`, (p) => schroefkop(p, 348, 173, 64, 64, plat));

/** A charging cable with a plug at both ends: one for the post, one for the car. */
export const laadsnoer = teken('laadsnoer', (p) => {
  p.grond(236, 420, 206, 26, 0.45);
  const snoer = (d: string) => p.l(d, '#0f1417', 25).l(d, '#3a464d', 19).l(d, '#8d9aa2', 4.500, { t: 'translate(-2 -5)', o: 0.75 });
  snoer('M128 176C96 232 60 290 74 340C92 396 372 414 404 350C424 292 128 270 84 326');
  snoer('M84 326C60 372 128 398 236 394C360 390 424 352 398 312C372 270 330 260 336 196');
  const stekker = (x: number, y: number, h: number, kap: string) =>
    p.g(`translate(${x} ${y}) rotate(${h})`, () => {
      p.p('M-13 96L-17 60H17L13 96Z', '#12171a').l('M-14 70H14M-13 80H13M-12 90H12', '#4b565e', 3);
      p.p('M-30 -6C-34 20 -24 44 -18 66H18C24 44 34 20 30 -6Z', p.lin(-32, 0, 32, 0, [0, '#1a2125'], [0.3, '#66737b'], [0.55, '#333e45'], [1, '#0f1417']));
      p.p('M-10 14H10L8 44H-8Z', kap).l('M-8 17H8', '#ffffff', 2, { o: 0.5 });
      // The face with its seven holes, flat on top
      p.p('M-36 -66H36C54 -48 52 -4 24 10H-24C-52 -4 -54 -48 -36 -66Z', '#0f1417').p('M-33 -62H33C48 -46 46 -8 21 5H-21C-46 -8 -48 -46 -33 -62Z', p.lin(-40, -60, 40, 6, [0, '#5b6870'], [1, '#1d252a']));
      p.p('M-27 -55H27C39 -42 37 -12 17 -2H-17C-37 -12 -39 -42 -27 -55Z', p.lin(-30, -55, 30, 0, [0, '#e6ecef'], [1, '#a3b0b8']));
      for (const [a, b, s] of [[-10, -46, 4], [10, -46, 4], [-22, -31, 6.500], [0, -31, 6.500], [22, -31, 6.500], [-11, -13, 6.500], [11, -13, 6.500]] as const) p.e(a, b, s, s, '#1d252a').e(a + 0.6, b + 1, s * 0.5, s * 0.5, '#c79a3e');
    });
  stekker(148, 114, 16, '#2f86cf');
  stekker(334, 122, -8, '#3f9b50');
});

/** Water from the tap: one round stream that breaks on what is under it, at (252, 292). */
export const straal = teken('koelstraal', (p) => {
  const w = p.lin(228, 0, 276, 0, [0, '#8fcdee'], [0.25, '#eefaff'], [0.5, '#b3e0f6'], [0.8, '#6fb9e4'], [1, '#a9daf3']);
  p.p('M230 150H274C270 196 270 240 272 276C284 286 304 290 314 304C312 312 300 306 292 308C290 316 284 320 276 314C262 308 242 308 230 315C222 322 214 318 212 309C202 308 192 314 188 306C196 292 218 290 232 276C234 240 234 196 230 150Z', w, { o: 0.72 });
  p.l('M240 156C243 200 242 240 240 278M262 156C260 200 260 240 262 276', '#ffffff', 3.4, { o: 0.85 }).l('M250 160C252 200 250 250 252 290', '#4f9fd0', 2.4, { o: 0.5 });
  p.l('M194 304C214 296 232 292 246 284M306 304C290 296 276 292 262 284', '#ffffff', 3, { o: 0.8 });
});

/** A paper shopping bag from its corner, with bread, leek and a box in it. */
export const boodschappentas = teken('boodschappentas', (p) => {
  p.grond(250, 430, 150, 20, 0.45);
  p.g('rotate(-9 190 200)', () => { p.p('M168 220V92C168 66 208 66 208 92V220Z', p.lin(168, 0, 208, 0, [0, '#e3ab62'], [0.4, '#cf8a3f'], [1, '#8f5420'])); for (const y of [104, 134, 164]) p.l(`M176 ${y + 10}L198 ${y - 6}`, '#f6d9a4', 6); });
  p.g('rotate(10 300 200)', () => { p.p('M284 230L288 120H306L310 230Z', p.lin(284, 0, 310, 0, [0, '#ffffff'], [1, '#b9d59a'])); for (const d of ['M290 124C278 96 268 72 262 46C280 62 292 84 298 122Z', 'M296 124C294 92 298 62 308 34C316 62 312 96 306 124Z', 'M302 124C312 98 326 80 342 66C336 92 322 112 308 126Z']) p.p(d, p.lin(262, 40, 340, 124, [0, '#3f8a34'], [1, '#8cc063'])); });
  p.p(blok(222, 136, 62, 90, 4), p.lin(222, 0, 284, 0, [0, '#e2574b'], [1, '#a92a22'])).p('M222 160H284V178H222Z', '#fbe9c8');
  p.p('M300 178L372 158V400L300 426Z', p.lin(300, 0, 372, 0, [0, '#a87a45'], [1, '#7a5228'])).p('M336 168L300 230V426L336 412Z', '#5a3a18', { o: 0.25 });
  p.p('M134 178H300V426H140Z', p.lin(134, 178, 300, 426, [0, '#e0b985'], [0.6, '#cb9d64'], [1, '#ab7c45']));
  p.l('M150 184L154 420M286 184V422', '#8f6331', 2, { o: 0.5 }).l('M136 180H300L370 160', '#f3dcb8', 3).l('M176 250C196 262 188 300 206 330M250 214C240 244 262 266 254 300', '#8f6331', 2.4, { o: 0.35 });
  p.l('M182 196C178 262 252 262 250 196', '#7a5228', 9, { t: 'translate(2 3)' }).l('M182 196C178 262 252 262 250 196', '#d8ae78', 7);
});
