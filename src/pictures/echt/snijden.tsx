import { Move } from '../kit';
import { at, blok, r1, teken, tint, type Teken } from './teken';

/** Tools that cut and grip, garden machines and small steel things, drawn as they are (25 December 2026). */

const HOUT = '#c58a4c';
const ORANJE = '#e8702a';
const DONKER = '#2b343a';
const blad = (p: Teken, y0: number, y1: number) => p.lin(0, y0, 0, y1, [0, '#f4f7f8'], [0.3, '#c3ccd2'], [0.55, '#dde4e8'], [1, '#8b979f']);
const donker = (p: Teken, y0: number, y1: number) => p.lin(0, y0, 0, y1, [0, '#59656d'], [0.35, DONKER], [1, '#101416']);

/** Saw teeth from x0 to x1 along a line from height y0 to y1, `d` deep. */
function tanden(x0: number, y0: number, x1: number, y1: number, n: number, d: number): string {
  let s = `M${x0} ${y0 - 3}`;
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n];
    s += `L${r1(x0 + (x1 - x0) * (a + (b - a) * 0.25))} ${r1(y0 + (y1 - y0) * a + d)}L${r1(x0 + (x1 - x0) * b)} ${r1(y0 + (y1 - y0) * b)}`;
  }
  return `${s}L${x1} ${y1 - 3}Z`;
}
/** The closed grip of a saw: `c` its colour; the hole is where the fingers go. */
function greep(p: Teken, c: string, hout: boolean): void {
  const om = 'M96 166C70 158 40 166 30 188C24 202 38 214 36 232C32 256 14 270 20 296C26 318 48 326 66 316C82 306 96 316 116 320C132 322 140 312 140 300V182Q140 168 126 168Z';
  // The hole runs the other way round, so that it stays open
  const gat = 'M78 204C92 198 108 202 110 216V262C110 276 98 284 84 280C70 276 62 262 66 246C68 234 62 212 78 204Z';
  p.p(`${om}${gat}`, tint(c, -0.55), { t: 'translate(3 6)' });
  p.v(`${om}${gat}`, p.lin(20, 160, 140, 320, [0, tint(c, 0.35)], [0.45, c], [1, tint(c, -0.4)]), () => {
    if (hout) p.l('M36 190C60 178 100 182 134 190M30 296C60 288 100 304 136 302M44 220C48 240 40 260 36 280', tint(c, -0.4), 2.2, { o: 0.6 });
    else p.p('M30 188C24 202 38 214 36 232C32 256 14 270 20 296L50 300C44 280 60 250 60 230C60 214 54 200 62 186Z', p.lin(20, 0, 62, 0, [0, '#4d5860'], [1, '#14191c']));
    p.l('M40 184C60 168 90 172 124 178', '#ffffff', 5, { o: 0.45 });
  });
}
/** A screw head. */
const schroef = (p: Teken, x: number, y: number) => p.e(x, y, 7, 7, p.rad(x - 2, y - 2, 9, 9, [0, '#ffffff'], [1, '#6b777f'])).l(`M${x - 4} ${y - 3}L${x + 4} ${y + 3}`, '#4d5860', 2);

const zaag = (id: string, naam?: string) => teken(id, (p) => {
  p.p(tanden(120, 318, 456, 282, 26, 15), '#6b777f');
  p.v('M116 176L452 232Q460 234 460 242V276Q460 283 452 284L116 320Z', blad(p, 180, 316), () => {
    p.l('M130 188L450 240', '#ffffff', 5, { o: 0.75 });
    p.p('M116 292L460 262V286L116 322Z', '#5f6c74', { o: 0.35 });
    if (naam) p.text(290, 262, 26, naam, '#4d5860', { o: 0.6 });
  });
  greep(p, ORANJE, false);
  schroef(p, 126, 196);
  schroef(p, 126, 300);
});
const handzaagArt = zaag('handzaag', 'HOUT 550 mm');
const zaagArt = zaag('zaag');
const kapzaagArt = teken('kapzaag', (p) => {
  p.p(tanden(140, 330, 446, 330, 40, 9), '#6b777f');
  p.v('M130 180H448V332H130Z', blad(p, 180, 332), () => {
    p.p('M130 196H448V206H130Z', '#4d5860', { o: 0.4 }).l('M150 226L430 226', '#ffffff', 5, { o: 0.5 });
  });
  p.p(blok(126, 164, 328, 36, 5), p.lin(0, 164, 0, 200, [0, '#fbe7a3'], [0.35, '#d5a633'], [1, '#80590f'])).l('M136 172H444', '#fff6d8', 4, { o: 0.8 });
  greep(p, HOUT, true);
  schroef(p, 126, 222);
  schroef(p, 126, 296);
});
export const handzaag = () => (
  <g transform="rotate(-10 60 60)">
    <Move kind="from" dx={-18}>
      <Move kind="then" dx={18}>{handzaagArt()}</Move>
    </Move>
  </g>
);
export const kapzaag = () => (
  <g transform="rotate(-6 60 60)">
    <Move kind="from" dx={-18}>
      <Move kind="then" dx={18}>{kapzaagArt()}</Move>
    </Move>
  </g>
);

/** The plank, cut from its edge: what lies before the saw, over its blade. */
const plankAchter = teken('zaagplank-achter', (p) => {
  p.grond(240, 440, 220, 18, 0.42);
  p.p('M20 340L70 290H464L414 340Z', p.lin(0, 290, 0, 340, [0, '#e9c491'], [1, '#d8a868']));
  p.l('M60 322C160 312 260 326 400 316M80 304C180 298 300 308 440 300', '#a9753a', 2.4, { o: 0.55 });
  p.p('M36 334L46 324H300L296 334Z', '#3f2812');
});
const plankVoor = teken('zaagplank-voor', (p) => {
  p.p('M414 340L464 290V338L414 388Z', '#8f5f2c').p('M20 340H414V388H20Z', p.lin(0, 340, 0, 388, [0, '#d8a868'], [1, '#a9753a']));
  p.l('M30 356C120 348 220 364 400 352M30 374C140 368 260 380 404 372', '#8a5a28', 2.4, { o: 0.55 });
});
const zaagsel = teken('zaagsel', (p) => {
  p.p('M150 440Q170 408 206 402Q246 408 262 440Z', p.lin(0, 402, 0, 440, [0, '#f0d3a0'], [1, '#c08a4e']));
  for (const [x, y] of [[196, 392], [222, 396], [208, 406], [178, 420], [240, 422], [136, 436], [276, 436]]) p.e(x, y, 5, 4, '#e6c08a');
});
export const zagen = () => (
  <g>
    {plankAchter()}
    <g transform="translate(120 0) scale(-1 1) translate(4 -6) rotate(27 54 88) translate(-2 22)">
      <Move kind="from" dx={-20}>
        <Move kind="then" dx={20}>{zaagArt()}</Move>
      </Move>
    </g>
    {plankVoor()}
    <Move kind="show">{zaagsel()}</Move>
  </g>
);

/* ---- The chain saw ---- */

const zwaard = teken('zaagblad', (p) => {
  p.p('M210 214H432C462 214 470 236 470 250C470 266 462 288 432 288H210Z', '#1b2125');
  p.p('M210 225H430C452 225 459 240 459 251C459 262 452 277 430 277H210Z', blad(p, 225, 277));
  p.l('M230 232H430', '#ffffff', 4, { o: 0.7 }).l('M280 251H404', '#7f8b93', 14).l('M280 254H404', '#dfe6ea', 8);
  p.e(440, 251, 6, 6, '#4d5860');
});
const schakels = (id: string, y: number, op: number) =>
  teken(id, (p) => {
    for (let x = 60; x < 640; x += 30) p.p(`M${x} ${y}L${x + op * 4} ${y - op * 13}L${x + op * 14} ${y - op * 11}L${x + 17 * op} ${y}Z`, '#59656d').p(blok(x + (op > 0 ? 0 : -16), y - 5, 17, 10, 3), '#8d99a1');
  })();
const motor = teken('zaagmotor', (p) => {
  // Rear handle with its trigger, the front bow and the hand guard
  p.p('M150 212C110 200 60 204 40 224C26 238 28 300 40 318C54 336 110 334 156 330V300C120 302 86 304 72 296C62 288 62 252 72 244C86 236 120 240 150 246Z', donker(p, 200, 334));
  p.l('M54 226C74 212 116 212 144 220', '#8b979f', 5, { o: 0.7 }).p('M96 246L122 248L116 268L100 264Z', '#c9402c');
  p.l('M166 190C166 116 196 96 232 98C262 100 274 130 276 196', '#14181b', 26).l('M162 186C164 118 194 92 230 94', '#7b878f', 6, { o: 0.75 });
  p.p('M276 104L300 110L306 206L276 206Z', p.lin(276, 0, 306, 0, [0, '#59656d'], [1, '#14181b']));
  const om = 'M136 200Q138 182 158 180H262Q284 182 286 204V318Q284 340 262 340H150Q134 338 132 320Z';
  p.p(om, tint(ORANJE, -0.6), { t: 'translate(4 8)' });
  p.v(om, p.lin(130, 180, 290, 340, [0, tint(ORANJE, 0.4)], [0.4, ORANJE], [1, tint(ORANJE, -0.42)]), () => {
    p.l('M150 192H262', '#ffffff', 6, { o: 0.55 });
    for (let i = 0; i < 5; i++) p.l(`M${150 + i * 13} 210V252`, tint(ORANJE, -0.55), 6);
    p.e(168, 300, 18, 18, DONKER).e(168, 298, 12, 12, '#59656d').l('M160 298H176', '#cfd7db', 4);
  });
  p.p('M214 222H300Q310 224 310 236V296Q310 306 300 306H226Q214 304 214 292Z', p.lin(214, 222, 310, 306, [0, '#6b777f'], [0.4, '#39434a'], [1, '#14181b']));
  schroef(p, 242, 282);
  schroef(p, 276, 282);
  p.text(258, 254, 20, '40 cm', '#ffffff');
});
export const kettingzaag = () => (
  <g transform="translate(-1 -2)">
    <ellipse className="pic-ground" cx="58" cy="90" rx="52" ry="4.5" fill="#000" opacity=".2" />
    <clipPath id="kettingzaag-loop"><rect x="60" y="46" width="49" height="34" /></clipPath>
    <g clipPath="url(#kettingzaag-loop)">
      <Move kind="from" dx={-22}>{schakels('zaagketting-op', 214, 1)}</Move>
      <Move kind="from" dx={22}>{schakels('zaagketting-neer', 288, -1)}</Move>
    </g>
    {zwaard()}
    {motor()}
  </g>
);

/* ---- The hedge trimmer and the leaf blower ---- */

export const heggenschaar = () => (
  <g>
    <ellipse className="pic-ground" cx="50" cy="92" rx="42" ry="4.5" fill="#000" opacity=".2" />
    <Move kind="from" dx={-20}><g transform="rotate(-10 60 60)">{heg()}</g></Move>
  </g>
);
const heg = teken('heggenschaar', (p) => {
  // The two blades with their teeth, the bar between them
  for (let x = 226; x < 456; x += 26) p.p(`M${x} 232L${x + 5} 204L${x + 13} 204L${x + 18} 232ZM${x} 258L${x + 5} 288L${x + 13} 288L${x + 18} 258Z`, p.lin(x, 0, x + 18, 0, [0, '#f1f4f5'], [1, '#7b878f']));
  p.p('M200 228H456Q472 232 472 245Q472 258 456 262H200Z', blad(p, 228, 262)).l('M210 245H452', '#6b777f', 3);
  for (let x = 240; x < 450; x += 52) p.e(x, 245, 5, 5, '#4d5860');
  // The rear loop handle, the motor, the shield and the front bow
  p.p('M112 196C96 132 40 126 24 160C12 190 14 262 30 286C46 306 90 300 112 290V262C88 268 62 268 54 254C48 238 48 192 56 178C66 164 80 176 86 200Z', donker(p, 130, 300));
  p.l('M30 170C38 146 70 144 88 162', '#8b979f', 5, { o: 0.7 });
  const om = 'M84 214Q86 190 112 186H176Q206 190 208 218V276Q206 304 176 306H110Q84 300 82 274Z';
  p.p(om, '#6e500a', { t: 'translate(3 7)' });
  p.v(om, p.lin(84, 186, 208, 306, [0, '#fbe18a'], [0.4, '#eeb21e'], [1, '#996c0b']), () => {
    p.l('M108 196H176', '#ffffff', 6, { o: 0.6 });
    p.p(blok(100, 246, 84, 34, 6), DONKER).text(142, 270, 20, '55 cm', '#ffffff');
    for (let i = 0; i < 4; i++) p.l(`M${108 + i * 16} 212V230`, '#8a620a', 6);
  });
  p.l('M190 190C190 124 214 104 244 110C268 116 262 168 252 196', '#14181b', 24).l('M187 186C188 126 212 100 240 106', '#7b878f', 6, { o: 0.75 });
  p.p('M206 176Q222 170 236 180L230 316Q216 322 204 312Z', p.lin(204, 0, 236, 0, [0, '#6b777f'], [0.5, '#39434a'], [1, '#14181b']));
});
export const Blazer = teken('bladblazer', (p) => {
  p.p('M300 236L166 330L128 356L160 398L196 372L342 286Z', p.lin(210, 270, 256, 340, [0, '#6b777f'], [0.35, '#39434a'], [1, '#0f1316']));
  p.p('M140 346L124 358Q126 384 152 402L170 390Q148 374 140 346Z', '#14181b').l('M150 350L290 254', '#97a3ab', 6, { o: 0.6 });
  p.l('M286 150C286 92 312 70 352 70C400 70 414 96 412 140', '#14181b', 28).l('M282 146C284 88 312 64 350 64', '#7b878f', 6, { o: 0.75 });
  const om = 'M250 176Q254 132 300 128H384Q438 132 440 186V228Q438 280 384 284H318Q264 280 252 236Z';
  p.p(om, tint(ORANJE, -0.6), { t: 'translate(4 9)' });
  p.v(om, p.lin(250, 128, 440, 284, [0, tint(ORANJE, 0.42)], [0.4, ORANJE], [1, tint(ORANJE, -0.42)]), () => p.l('M274 158Q282 142 306 140H380', '#ffffff', 7, { o: 0.55 }));
  p.e(362, 212, 50, 50, '#14181b').e(360, 209, 46, 46, p.rad(344, 192, 54, 54, [0, '#6b777f'], [1, '#20272c']));
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    p.l(`M${at([360 + Math.cos(a) * 14, 209 + Math.sin(a) * 14])}L${at([360 + Math.cos(a + 0.3) * 38, 209 + Math.sin(a + 0.3) * 38])}`, '#0d1012', 6);
  }
  p.e(360, 209, 9, 9, '#8d99a1');
});

/* ---- The plug, the hex key ---- */

export const stekker = teken('stekker', (p) => {
  // The socket on the wall, seen from its side a little
  p.p('M388 104L456 92Q466 92 466 102V346Q466 356 456 356L388 340Q382 338 382 330V114Q382 106 388 104Z', p.lin(382, 0, 466, 0, [0, '#ffffff'], [1, '#c9ced0']), { stroke: '#a3abb0', sw: 2.5 });
  p.p('M382 114V330L370 324V120Z', '#a3abb0');
  p.e(424, 222, 29, 74, '#a9b1b6').e(427, 222, 25, 67, p.lin(400, 0, 452, 0, [0, '#8b959b'], [0.6, '#d4d9dc'], [1, '#eef0f1']));
  p.e(428, 194, 6, 11, '#14181b').e(428, 250, 6, 11, '#14181b').p('M416 156H434V166H416ZM416 278H434V288H416Z', '#b98a2c');
  // The cable
  p.l('M112 226C40 226 30 300 70 336C110 372 200 350 220 408', '#14181b', 24).l('M110 221C38 222 24 300 66 338', '#6b777f', 6, { o: 0.8 });
  // The two pins and the earth clips
  for (const y of [190, 246]) p.p(blok(318, y, 64, 15, 7), p.buis('#c9ced2', 0, y, 0, y + 15)).p(blok(318, y, 28, 15), '#39434a');
  // The body: the round front, the grip with its ridges, the sleeve round the cable
  p.p('M100 210H166V244H100Z', p.buis('#39434a', 0, 208, 0, 246));
  for (let x = 108; x < 164; x += 12) p.l(`M${x} 209V245`, '#0f1316', 3.4);
  p.p('M160 200C190 176 220 166 268 150H304Q318 150 318 164V290Q318 304 304 304H268C220 288 190 278 160 254Z', p.lin(0, 150, 0, 304, [0, '#8b979f'], [0.28, '#59656d'], [0.7, '#2f393f'], [1, '#14181b']));
  p.p('M286 150H304Q318 150 318 164V290Q318 304 304 304H286Z', p.lin(0, 150, 0, 304, [0, '#a9b3b9'], [0.4, '#6b777f'], [1, '#20272c']));
  for (let x = 204; x < 270; x += 18) p.l(`M${x} ${196 - (x - 204) * 0.25}V${258 + (x - 204) * 0.25}`, '#14181b', 6, { o: 0.75 }).l(`M${x + 4} ${198 - (x - 204) * 0.25}V${256 + (x - 204) * 0.25}`, '#97a3ab', 2.4, { o: 0.6 });
});
/** One hex key: a six-sided steel bar bent to an L, with three of its faces in sight. */
function sleutel(p: Teken, lang: number, dik: number, hoog: number): void {
  const R0 = dik * 1.4;
  const lijn = (o: number, w: number, c: string) => p.l(`M${lang} ${o}H${R0}Q${o} ${o} ${o} ${R0}V${hoog}`, c, w, { cap: 'butt' });
  lijn(0, dik, '#39434a');
  lijn(-dik * 0.02, dik * 0.88, '#7b878f');
  lijn(-dik * 0.28, dik * 0.34, '#dfe6ea');
  lijn(dik * 0.3, dik * 0.24, '#4d5860');
  p.p(`M${lang} ${-dik / 2}L${lang + dik * 0.34} ${-dik * 0.25}V${dik * 0.25}L${lang} ${dik / 2}L${lang - dik * 0.34} ${dik * 0.25}V${-dik * 0.25}Z`, p.lin(lang - dik * 0.3, -dik / 2, lang + dik * 0.3, dik / 2, [0, '#ffffff'], [1, '#97a3ab']), { stroke: '#59656d', sw: 1.5 });
}
export const inbussleutel = teken('inbussleutel', (p) => {
  p.grond(250, 414, 180, 18, 0.35);
  p.g('translate(84 130) rotate(8)', () => sleutel(p, 340, 44, 232));
  p.g('translate(196 232) rotate(8)', () => sleutel(p, 220, 28, 150));
});

/* ---- The knife, the bulb, the wheel with a flat tyre ---- */

/** A cook's knife, its tip at (30, 214), its edge along y = 300. */
export const mes = teken('koksmes', (p) => {
  p.p('M20 292C60 236 140 200 220 196H300V300H60Q30 300 20 292Z', '#4d5860', { t: 'translate(0 5)' });
  p.v('M20 292C60 236 140 200 220 196H300V300H60Q30 300 20 292Z', blad(p, 196, 300), () => {
    p.p('M20 292C100 276 200 272 300 272V302H20Z', '#ffffff', { o: 0.7 }).l('M60 256C110 224 170 210 296 208', '#ffffff', 5, { o: 0.7 });
  });
  p.p('M296 190H318V276H296Z', p.buis('#8d99a1', 0, 190, 0, 276));
  p.p('M316 194C360 188 420 192 456 200Q472 206 470 226Q468 250 446 248C420 244 400 236 370 240C350 242 330 244 316 242Z', donker(p, 190, 248)).l('M326 203C370 197 420 200 452 208', '#8b979f', 5, { o: 0.7 });
  for (const x of [344, 384, 424]) p.e(x, 220, 6, 6, '#cfd7db');
});
/** The board with the carrot half cut: slices at the left, under the knife, the rest at the right. */
const snijplank = teken('snijplank', (p) => {
  p.grond(240, 410, 226, 22, 0.42);
  p.p('M24 372H456V398Q456 406 446 406H34Q24 406 24 398Z', p.lin(0, 372, 0, 406, [0, '#c48f50'], [1, '#80552a']));
  p.p('M24 374L74 296Q78 290 88 290H400Q410 290 414 296L456 374Z', p.lin(60, 290, 420, 374, [0, '#efd0a0'], [1, '#d3a365']));
  p.l('M60 352C160 344 280 358 430 346M84 320C180 312 300 324 410 314', '#a9753a', 2.4, { o: 0.45 }).e(408, 306, 11, 5, '#8a5a28');
});
const wortel = teken('wortel-heel', (p) => {
  p.e(330, 348, 116, 9, '#4d2f0c', { o: 0.35 });
  p.p('M426 300C440 280 462 268 474 270C462 284 456 290 450 300C462 296 474 298 478 304C466 312 448 318 430 318Z', p.lin(426, 268, 470, 318, [0, '#7cc25a'], [1, '#2f7a34']));
  p.p('M222 304C280 288 380 282 420 290Q438 296 438 312Q438 328 420 334C380 346 280 348 222 338Z', p.lin(0, 284, 0, 346, [0, '#ffb35c'], [0.4, '#ee7f22'], [1, '#a94a0c']));
  p.l('M270 300Q276 308 272 316M320 294Q326 302 322 310M374 292Q380 300 376 310M300 330Q304 336 300 342M352 326Q356 332 352 338', '#b5560f', 3, { o: 0.7 });
  p.e(222, 321, 9, 17, '#d9661a').e(221, 321, 7, 15, '#ffc27c').e(221, 321, 3, 8, '#f08a35');
});
const schijfjes = teken('wortel-schijfjes', (p) => {
  for (const [x, y] of [[176, 344], [142, 334], [106, 348], [140, 362]]) p.e(x, y + 6, 23, 11, '#a94a0c').e(x, y, 23, 11, p.rad(x - 5, y - 3, 26, 13, [0, '#ffcf95'], [1, '#f0903a'])).e(x, y, 9, 4.5, '#e87a22');
});
export const snijden = () => (
  <g>
    {snijplank()}
    {schijfjes()}
    {wortel()}
    <Move kind="from" dy={-18} dx={4}>
      <g transform="translate(17 13) rotate(-14 30 70) scale(.92)">{mes()}</g>
    </Move>
  </g>
);

/* ---- A lit bulb, a full glass, a flat tyre ---- */

export const peerUit = teken('peer-uit', (p) => {
  p.l('M144 -20V50', '#2c353a', 10).p('M120 46H168L174 104H114Z', p.buis('#59656d', 114, 0, 174, 0));
  p.p('M122 100H166V122H122Z', p.buis('#c9ced2', 122, 0, 166, 0)).l('M120 106H168M120 114H168', '#7b878f', 3);
  p.p('M124 122H164C166 150 212 164 212 212A68 68 0 0 1 76 212C76 164 122 150 124 122Z', p.rad(126, 190, 86, 100, [0, '#ffffff'], [0.6, '#dfe6ea'], [1, '#97a5ad']));
  p.l('M132 124L122 200L136 188L144 204L154 188L166 200L156 124', '#6b777f', 3.4);
});
export const peerAan = teken('peer-aan', (p) => {
  p.gloed(144, 210, 138, 130, '#ffd95e', 0.8);
  p.p('M124 122H164C166 150 212 164 212 212A68 68 0 0 1 76 212C76 164 122 150 124 122Z', p.rad(136, 200, 80, 90, [0, '#ffffff'], [0.45, '#fff2ae'], [1, '#f5b921']));
  p.l('M132 124L122 200L136 188L144 204L154 188L166 200L156 124', '#e08a12', 4);
});
const glasOm = 'M126 148L156 402Q158 420 176 420H304Q322 420 324 402L354 148Z';
export const Vol = teken('volglas', (p) => {
  // The puddle, the water in the glass, the glass itself, the water over its rim
  p.p('M40 424C60 396 150 392 240 392S430 396 448 424C440 446 330 448 240 448S50 446 40 424Z', p.lin(0, 392, 0, 448, [0, '#bfe4f5'], [1, '#5fa9cf']), { o: 0.9 }).l('M84 420C130 410 180 408 220 410', '#ffffff', 5, { o: 0.7 });
  p.v(glasOm, p.lin(126, 0, 354, 0, [0, '#8cc8e6'], [0.25, '#c9e9f7'], [0.6, '#7cbfe0'], [1, '#4590b8']), () => {
    p.p('M126 392H354V424H126Z', '#e9f6fc', { o: 0.7 }).p('M150 160L176 396H196L176 160Z', '#ffffff', { o: 0.6 }).p('M322 170L306 380H314L336 170Z', '#ffffff', { o: 0.4 });
    for (const [x, y, s] of [[232, 330, 6], [262, 280, 5], [222, 250, 4], [282, 350, 5], [250, 218, 4]]) p.e(x, y, s, s, '#ffffff', { o: 0.7 });
  });
  p.p(glasOm, 'none', { stroke: '#6c97ad', sw: 5 });
  p.p('M112 158C110 200 124 238 118 300C116 318 104 316 104 300C106 250 92 200 100 154ZM366 158C372 220 356 280 364 356C366 374 380 372 380 354C376 290 392 214 380 154Z', p.lin(100, 0, 380, 0, [0, '#bfe4f5'], [1, '#5fa9cf']));
  p.e(240, 148, 142, 27, '#5fa9cf').e(240, 143, 138, 25, p.rad(220, 138, 140, 28, [0, '#eaf7fd'], [1, '#9dd3ec']));
});
export const straal = teken('waterstraal', (p) => {
  p.p('M222 -10H258L254 140Q240 150 226 140Z', p.lin(222, 0, 258, 0, [0, '#8cc8e6'], [0.4, '#eaf7fd'], [1, '#5fa9cf'])).e(240, 143, 40, 8, '#ffffff', { o: 0.8 });
});
