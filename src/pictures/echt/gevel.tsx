import { blok, teken } from './teken';

/** The entrance of the works: a brick front, a canopy, glass doors slid open. The floor before it at y 392. */
export const gevel = teken('gevel', (p) => {
  p.grond(240, 396, 224, 18, 0.4);
  p.v(blok(36, 52, 408, 340), '#9a4f38', () => {
    for (let r = 0; r < 27; r++) for (let c = -1; c < 13; c++) { const i = r * 14 + c + 1; p.p(blok(38 + c * 33 + (r % 2) * 16, 53 + r * 12.8, 31, 10.8, 1), ['#b9654a', '#c4705a', '#ad5a42', '#bf6b4c', '#a9553e'][(i * 7 + r * 3) % 5]); }
    p.p(blok(36, 52, 408, 340), p.lin(36, 52, 444, 392, [0, '#ffffff', 0.16], [0.5, '#ffffff', 0], [1, '#2b0c04', 0.4]));
    p.p(blok(36, 372, 408, 20), '#6b7378').p(blok(36, 372, 408, 3), '#aab3b8');
  });
  p.p(blok(24, 28, 432, 30, 2), p.lin(0, 28, 0, 58, [0, '#7f8c95'], [0.2, '#4b565e'], [1, '#22292e'])).p(blok(24, 28, 432, 4), '#c3ced4').p(blok(36, 58, 408, 14), '#1a0a05', { o: 0.35 });
  // The hall inside: a lit floor, racks at the back
  p.v(blok(118, 116, 244, 276), p.lin(0, 116, 0, 392, [0, '#2b353b'], [0.6, '#4b575f'], [1, '#6b767c']), () => {
    p.p('M118 392L176 318H304L362 392Z', p.lin(0, 318, 0, 392, [0, '#7f8a8f'], [1, '#aab3b6'])).p('M118 116L176 160H304L362 116Z', '#1a2226');
    p.p(blok(176, 160, 128, 158), '#39444b');
    for (const x of [150, 200, 250]) p.p(`M${x + 20} 138h32l4 6h-40z`, '#fff8dc').gloed(x + 36, 150, 46, 22, '#fff2c0', 0.4);
    for (let r = 0; r < 3; r++) { p.p(blok(180, 196 + r * 40, 120, 5), '#d8722c'); for (let c = 0; c < 4; c++) p.p(blok(184 + c * 29, 172 + r * 40, 25, 24, 1), ['#c49a64', '#b0864f', '#d0a878'][(r + c) % 3]).p(blok(194 + c * 29, 172 + r * 40, 4, 24), '#e3c79a', { o: 0.7 }); }
    for (const x of [178, 238, 298]) p.p(blok(x, 160, 4, 158), '#2f6f9f');
    p.p(blok(118, 116, 244, 24), '#000000', { o: 0.35 });
  });
  // The glass doors, slid to the sides, and the frame
  for (const x of [118, 318]) p.p(blok(x, 116, 44, 276), p.lin(x, 116, x + 44, 392, [0, '#e6f5fb', 0.75], [0.5, '#8fc0d6', 0.55], [1, '#5f94ad', 0.7])).p(`M${x + 4} 300L${x + 40} 150V200L${x + 4} 350Z`, '#ffffff', { o: 0.4 }).l(`M${x} 118H${x + 44}V390H${x}Z`, '#c3ced4', 5).p(blok(x === 118 ? 152 : 322, 236, 6, 50, 3), '#22292e');
  p.l('M114 392V112H366V392', '#59656d', 9).l('M111 392V109H363', '#dfe5e8', 2.4);
  // The canopy
  p.p('M100 112H380V124H100Z', '#1a0a05', { o: 0.4 }).p('M92 82H388L396 106H84Z', p.lin(0, 82, 0, 106, [0, '#ffe07a'], [0.5, '#f2b81c'], [1, '#c98a0c'])).p('M84 106H396V114H84Z', '#a06c04');
  p.p(blok(222, 118, 36, 9, 2), '#22292e').e(240, 122, 4, 3, '#e0402f');
  // Windows and lamps beside it
  for (const x of [52, 392]) { p.p(blok(x - 3, 132, 42, 66, 1), '#f3f1ea').p(blok(x, 135, 36, 56), p.lin(x, 135, x + 36, 191, [0, '#cfe9f6'], [0.5, '#7fb4cf'], [1, '#3e6e88'])).p(`M${x} 180L${x + 28} 135H${x + 36}L${x} 191Z`, '#ffffff', { o: 0.4 }).p(blok(x + 16, 135, 4, 56), '#f3f1ea').p(blok(x - 6, 196, 48, 7), '#d9d4c8').p(blok(x - 6, 203, 48, 4), '#3a140a', { o: 0.4 }); }
});

/** A long bench of a changing room, its seat at y 352. */
export const kleedbank = teken('kleedbank', (p) => {
  p.grond(240, 436, 204, 14, 0.35);
  for (const x of [66, 384]) p.p(`M${x} 374H${x + 30}V434H${x}Z`, '#59656d').p(`M${x + 5} 380H${x + 25}V434H${x + 19}V390H${x + 11}V434H${x + 5}Z`, '#22292e').p(`M${x} 374H${x + 4}V434H${x}Z`, '#c3ced4');
  for (let i = 0; i < 3; i++) { const [y, o] = [340 + i * 11, i * 8]; p.p(`M${34 - o} ${y}H${446 + o}L${449 + o} ${y + 9}H${31 - o}Z`, p.lin(0, y, 0, y + 9, [0, '#edc892'], [1, '#cf9c5e'])); }
  p.p('M15 371H465V384H15Z', p.lin(0, 371, 0, 384, [0, '#c08a4c'], [1, '#7a4a1f']));
});
