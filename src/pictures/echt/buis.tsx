import { blok, teken } from './teken';

/** A glass tube with steel ends; what fills it goes between `buis` and `buisglas`. */
export const buis = teken('buis', (p) => { p.grond(240, 330, 190, 12); p.p(blok(40, 190, 400, 100, 50), p.lin(0, 190, 0, 290, [0, '#dfe5e8'], [0.5, '#aab5bc'], [1, '#59646c'])).p(blok(54, 204, 372, 72, 36), p.lin(0, 204, 0, 276, [0, '#5c6a72'], [0.4, '#c4ced4'], [1, '#eef3f4'])); });
export const buisvulling = teken('buisvulling', (p) => { p.p('M90 206H352C366 206 368 274 352 274H90C44 274 44 206 90 206Z', p.lin(0, 206, 0, 274, [0, '#b9560c'], [0.3, '#ffa24d'], [0.6, '#ea7a1e'], [1, '#8f3f06'])).e(356, 240, 11, 33, '#ffc68a'); for (const [x, y, r] of [[300, 222, 5], [322, 252, 4], [276, 258, 3], [230, 226, 3]]) p.e(x, y, r, r, '#ffe0ba', { o: 0.8 }); });
export const buisglas = teken('buisglas', (p) => { p.l('M92 216H390', '#ffffff', 9, { o: 0.65 }).l('M110 266H372', '#ffffff', 3, { o: 0.35 }); });
