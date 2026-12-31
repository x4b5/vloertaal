import { teken, type Teken } from './teken';

/** Spanners that fit their nut, redrawn after the review of 26 December 2026. The nut's middle is at (0, 0), the handle runs to the right. */

const chroom = (p: Teken, h: number) => p.lin(0, -h, 0, h, [0, '#a4b0b7'], [0.3, '#eef2f4'], [0.55, '#aab5bc'], [1, '#5b676f']);

/** A hex nut with its bolt end: 60 wide between the flats, the flats along the handle. */
export const zeskant = teken('zeskant', (p) => {
  p.p('M34 0L17 29.5H-17L-34 0L-17 -29.5H17Z', '#4b565e', { t: 'translate(2 5)' }).p('M34 0L17 29.5H-17L-34 0L-17 -29.5H17Z', p.lin(-24, -30, 24, 30, [0, '#fff3c9'], [0.45, '#d9ae4a'], [1, '#8a6417']));
  p.e(0, 0, 25, 25, 'none', { stroke: '#fff3c9', sw: 1.8, o: 0.7 }).e(0, 0, 15, 15, '#4b565e').e(-1, -1, 12, 12, p.rad(-5, -5, 16, 16, [0, '#e9eef0'], [1, '#7d8a93'])).e(-1, -1, 6, 6, 'none', { stroke: '#59646c', sw: 1.6 });
});

const bek = (p: Teken) => p.p('M-58 -31H14C35 -29 35 29 14 31H-58C-62 46 -46 62 -20 67C18 74 46 52 62 32C72 22 84 19 100 18V-18C84 -19 72 -22 62 -32C46 -52 18 -74 -20 -67C-46 -62 -62 -46 -58 -31Z', chroom(p, 70), { stroke: '#7d8a92', sw: 2 });
/** An open-end spanner, its jaw round the nut's flats; the smaller jaw at the other end. */
export const steek = teken('steek', (p) => {
  for (const s of [1, 0]) p.g(s ? 'translate(2 7) scale(1.01)' : 'translate(0 0)', () => {
    if (s) { p.p('M90 -18H270V18H90ZM-58 -31L-20 -67C18 -74 46 -52 62 -32L90 -18V18L62 32C46 52 18 74 -20 67L-58 31H14C35 29 35 -29 14 -31Z', '#39434b'); p.g('translate(338 0) rotate(195) scale(.78)', () => p.p('M-58 -31L-20 -67C18 -74 46 -52 62 -32L90 -18V18L62 32C46 52 18 74 -20 67L-58 31H14C35 29 35 -29 14 -31Z', '#39434b')); return; }
    p.p('M90 -18H276V18H90Z', chroom(p, 18)); bek(p); p.g('translate(338 0) rotate(195) scale(.78)', () => bek(p));
  });
  p.p('M104 -8H256Q264 0 256 8H104Q96 0 104 -8Z', '#87949c').l('M106 8H254', '#ffffff', 2.4, { o: 0.8 });
});
/** A ring spanner: the ring closes round the nut's six corners. */
export const ring = teken('ringsleutel', (p) => {
  const gat = 'M36 0L18 -31.2H-18L-36 0L-18 31.2H18Z';
  const om = 'M-62 0C-62 -34 -34 -62 0 -62C32 -62 52 -42 64 -26C74 -18 88 -16 100 -16H318C342 -16 342 16 318 16H100C88 16 74 18 64 26C52 42 32 62 0 62C-34 62 -62 34 -62 0Z';
  p.p(`${om}${gat}`, '#39434b', { t: 'translate(2 7)' }).p(`${om}${gat}`, chroom(p, 62)).p(gat, 'none', { stroke: '#59646c', sw: 3 });
  p.p('M112 -7H290Q298 0 290 7H112Q104 0 112 -7Z', '#87949c').l('M114 7H288', '#ffffff', 2.2, { o: 0.8 });
});
