import { pakt } from '../mens/meet';
import { parka } from '../echt/streng';
import { sneeuwlucht, sneeuwvlokken } from '../echt/huisspul';
import { Thermometer } from '../echt/thermometer';
import { ijsplek, zoutKorrels, zoutSchep } from '../echt/werktuig';
import { adem } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Motion, PAL, r1 } from '../kit';
import { Bust, Figure } from '../bust';
import { gladheid } from '../echt/weg';
import { Film } from '../film';
import { Valt } from '../film';

/** A light tint of ice for snow and frost: white would vanish on the white card. */
const SNOW = '#e3f5ff';

export default {
  // "de kou": the cold — Jada in her T-shirt in the cold: her arms wrapped round herself, her face
  // tense, short blue shiver lines on both sides and a puff of cold breath. (Also the icon of the tip
  // emoji 🥶: someone shivering.)
  'w.kou': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Film ms={3200} draw={(t) => <g transform={`translate(${r1(0.8 * Math.sin(t * 100 * Math.PI / 4) * (1 - t))} 0)`}><Bust who="jada" x={60} y={128} scale={0.82} emotion="worried" arms="crossed" bold /></g>} />
      {/* The shiver lines */}
      <Motion x={60} y={74} dir={180} spread={40} n={3} len={9} gap={40} color={PAL.sky} width={4} />
      <Motion x={60} y={74} dir={-12} spread={16} n={2} len={9} gap={40} color={PAL.sky} width={4} />
      {/* The cold breath */}
      {adem()}
    </g>
  ),

  // "vriezen": to freeze ("het vriest": it is below zero) — a thermometer whose blue column has gone
  // down past the thick zero line, and next to it a gutter with long icicles hanging from it.
  // A memory picture ('hook').
  'w.vriezen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The thermometer */}
      <Thermometer x={30} y={112} h={106} stand={0.24} koud />
      {/* The zero line, thick, across the tube */}
      <path d="M12 60H48" stroke={PAL.slate} strokeWidth="3.4" />
      {/* The gutter and the icicles hanging from it */}
      <rect x="58" y="14" width="54" height="12" rx="2" fill={PAL.steel} />
      <rect x="58" y="22" width="54" height="4" fill={PAL.steelDark} />
      <g fill={PAL.ice}>
        <path d="M61 26H73L67 74Z" />
        <path d="M75 26H85L80 54Z" />
        <path d="M87 26H99L93 86Z" />
        <path d="M101 26H109L105 48Z" />
      </g>
      <g fill={PAL.sky} opacity=".55">
        <path d="M68.5 26H73L67 74Z" />
        <path d="M81 26H85L80 54Z" />
        <path d="M94.5 26H99L93 86Z" />
        <path d="M105.5 26H109L105 48Z" />
      </g>
      <path d="M64 30L66 50M90 30L92 56" stroke={PAL.white} strokeWidth="2.2" opacity=".85" />
      {/* Frost on the gutter */}
      <path d="M58 16Q60 12 64 14Q68 10 72 14Q78 11 82 14Q88 10 94 14Q100 11 104 14Q108 11 112 15V18H58Z" fill={SNOW} />
    </g>
  ),

  // "de sneeuw": the snow — big snowflakes falling onto a thick white layer of snow on the ground.
  // On the intro card the snow falls.
  'w.sneeuw': () => (
    <g>
      {sneeuwlucht()}
      <Valt h={83} n={1} ms={4400} vak={[6, 6, 108, 101]}>{sneeuwvlokken()}</Valt>
    </g>
  ),
  'w.gladheid': gladheid,

  // "strooien": to grit (put salt on ice) — a hand comes in with a metal scoop and throws the white
  // grains of salt in an arc onto a patch of ice on the ground.
  // On the intro card the salt falls on the ice.
  'w.strooien': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {ijsplek()}
      <clipPath id="strooi-val"><path d="M0 62H62V112H0Z" /></clipPath>
      {/* The grains keep falling while she shakes the scoop */}
      <g clipPath="url(#strooi-val)">
        <Film ms={3600} draw={(t) => (
          <>
            {[0, 1].map((k) => {
              const q = t >= 1 ? 0 : ((t * 5) % 1) - k;
              return (t < 1 || k === 0) && <g key={k} transform={`translate(${r1(-6 * q)} ${r1(42 * q)})`}><g transform="translate(23 30.500) scale(1 .955) scale(.72)">{zoutKorrels()}</g></g>;
            })}
          </>
        )} />
      </g>
      <Film ms={3600} draw={(t) => {
        const s = t < 1 ? Math.sin(t * Math.PI * 12) : 0;
        // Her hand round the handle of the scoop: we see its back
        const g = pakt('amina', 'rug', [21 + 1.6 * s, -55 - 0.8 * s], 180 - 5 * s);
        return (
      <Figure who="amina" x={89} y={108} s={0.98} step={0.4} left expr="neutral" gaze={[1, 1]} hand={false} near={[[7, -64], g.pols]} far={[[-14, -58], [-12, -45]]}>
        <g transform={`translate(${r1(1.6 * s)} ${r1(-0.8 * s)}) rotate(${r1(-5 * s)} 19 -55) translate(54.500 -68) scale(-.36 .36)`}>{zoutSchep()}</g>
        {g.hand}
      </Figure>
        );
      }} />
    </g>
  ),

  // "de winterjas": the winter coat — a long, thick padded coat in green: quilted in wide bands, the
  // hood up with a ring of fur round its opening, a zip and a stand-up collar. Not the red coat of
  // "de jas".
  'w.winterjas': () => (
    <g>{parka()}</g>
  ),
} as Record<string, () => JSX.Element>;
