import type { JSX } from 'react';
import { teken, tint } from './teken';

const plassen: Record<string, () => JSX.Element> = {};
/** Thick wet paint in one colour, as it lies when it is poured: the picture of a colour word. */
export function Verfplas({ kleur }: { kleur: string }) {
  plassen[kleur] ??= teken(`verf${kleur.slice(1)}`, (p) => {
    const d = 'M90 226C62 178 104 122 164 124C182 82 246 56 294 86C330 74 372 96 374 134C424 142 452 190 430 236C458 278 430 332 382 336C366 384 302 404 258 378C216 408 146 396 126 350C74 344 50 280 90 226Z';
    p.grond(246, 300, 214, 116, 0.3);
    p.p(d, tint(kleur, -0.5), { t: 'translate(4 12)' });
    p.v(d, p.lin(120, 80, 380, 400, [0, tint(kleur, 0.2)], [0.4, kleur], [1, tint(kleur, -0.25)]), () => {
      // The thick edge: lighter where it catches the light, darker where it turns away
      p.l(d, tint(kleur, 0.55), 12, { t: 'translate(9 11)', o: 0.4 });
      p.l(d, tint(kleur, -0.5), 18, { t: 'translate(-7 -9)', o: 0.3 });
      p.gloed(214, 196, 130, 84, tint(kleur, 0.6), 0.45, 'rotate(-18 214 196)');
      p.gloed(330, 310, 110, 60, tint(kleur, -0.5), 0.3, 'rotate(-18 330 310)');
    });
    p.l('M122 196C120 166 146 150 176 152', '#ffffff', 11, { o: 0.75 }).l('M206 116C224 100 250 94 270 102', '#ffffff', 9, { o: 0.65 }).e(118, 224, 6, 8, '#ffffff', { o: 0.7 });
    p.p('M420 372C436 364 452 376 446 392C438 406 416 402 414 388C413 380 415 375 420 372Z', p.vol(kleur, 414, 366, 448, 404)).e(426, 380, 4, 3, '#ffffff', { o: 0.7 });
    p.p('M60 150C48 146 42 130 52 122C64 116 78 126 74 140C72 148 66 152 60 150Z', p.vol(kleur, 46, 118, 76, 152)).e(57, 129, 3.4, 2.6, '#ffffff', { o: 0.7 });
  });
  return plassen[kleur]();
}
