import type { JSX } from 'react';
import { Hand, Motion, PAL, SKIN, Shade, Shine } from '../kit';
import { Bust } from '../bust';

/** A light tint of ice for snow and frost: white would vanish on the white card. */
const SNOW = '#e3f5ff';

/** A snowflake: six arms with a pair of short branches each, as lines in `color`. */
const flake = (cx: number, cy: number, r: number, color: string = PAL.sky, width = r * 0.2) => {
  const arms = Array.from({ length: 6 }, (_, i) => {
    const a = ((i * 60 - 90) * Math.PI) / 180;
    const at = (d: number, off = 0) => {
      const b = a + off;
      return `${Math.round((cx + Math.cos(b) * d) * 10) / 10} ${Math.round((cy + Math.sin(b) * d) * 10) / 10}`;
    };
    const k = r * 0.55;
    const bx = (s: number) => {
      const b = a + (s * Math.PI) / 4;
      const px = cx + Math.cos(a) * k;
      const py = cy + Math.sin(a) * k;
      return `M${Math.round(px * 10) / 10} ${Math.round(py * 10) / 10}L${Math.round((px + Math.cos(b) * r * 0.36) * 10) / 10} ${Math.round((py + Math.sin(b) * r * 0.36) * 10) / 10}`;
    };
    return `M${at(0)}L${at(r)}${bx(1)}${bx(-1)}`;
  });
  return <path d={arms.join('')} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;
};

export default {
  // "de kou": the cold — Jada in her T-shirt in the cold: her arms wrapped round herself, her face
  // tense, short blue shiver lines on both sides and a puff of cold breath. (Also the icon of the tip
  // emoji 🥶: someone shivering.)
  'w.kou': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="jada" x={60} y={128} scale={0.82} emotion="worried" arms="crossed" bold />
      {/* The shiver lines */}
      <Motion x={60} y={74} dir={180} spread={40} n={3} len={9} gap={40} color={PAL.sky} width={4} />
      <Motion x={60} y={74} dir={0} spread={40} n={3} len={9} gap={40} color={PAL.sky} width={4} />
      {/* The cold breath */}
      <g fill={SNOW}>
        <circle cx="86" cy="64" r="5" />
        <circle cx="95" cy="58" r="7" />
        <circle cx="104" cy="62" r="5.4" />
      </g>
      <path d="M90 66Q97 68 106 65" fill="none" stroke={PAL.ice} strokeWidth="2" />
    </g>
  ),

  // "vriezen": to freeze ("het vriest": it is below zero) — a thermometer whose blue column has gone
  // down past the thick zero line, and next to it a gutter with long icicles hanging from it.
  // A memory picture ('hook').
  'w.vriezen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The thermometer */}
      <rect x="22" y="16" width="20" height="74" rx="5" fill={PAL.paperShade} />
      <rect x="20" y="14" width="20" height="74" rx="5" fill={PAL.paper} />
      <circle cx="31" cy="94" r="13" fill={PAL.paperShade} />
      <circle cx="30" cy="92" r="13" fill={PAL.paper} />
      <rect x="26.5" y="68" width="7" height="24" rx="2" fill={PAL.sky} />
      <circle cx="30" cy="92" r="8.6" fill={PAL.sky} />
      <path d="M33.5 72V90" stroke={PAL.skyShade} strokeWidth="2.4" />
      <path d="M40 26H45M40 38H45M40 50H45M40 72H45M40 82H45" stroke={PAL.line} strokeWidth="2" />
      {/* The zero line, thick, across the tube */}
      <path d="M15 61H50" stroke={PAL.slate} strokeWidth="4.4" />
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
  'w.sneeuw': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {flake(40, 32, 17, PAL.sky, 4)}
      {flake(84, 24, 12, PAL.blueLight, 3.4)}
      {flake(88, 62, 10, PAL.sky, 3)}
      {flake(26, 72, 8, PAL.blueLight, 2.8)}
      {/* The snow on the ground: a thick soft layer, its blue underside and shaded hollows */}
      <path d="M6 108V94Q14 82 30 86Q44 76 60 84Q74 74 90 82Q104 78 114 90V108Z" fill={PAL.ice} />
      <path d="M6 104V92Q14 80 30 84Q44 74 60 82Q74 72 90 80Q104 76 114 88V104Z" fill={SNOW} />
      <path d="M24 92Q32 90 40 94M64 90Q74 86 84 90M96 92Q102 91 106 94" fill="none" stroke={PAL.paperShade} strokeWidth="2.4" />
      <Shine d="M16 88Q24 82 32 85" width={3.4} opacity={0.9} />
      <Shine d="M50 80Q56 77 62 79" width={3.4} opacity={0.9} />
    </g>
  ),

  // "de gladheid": the slippery roads (ice or snow on the ground) — a road seen from behind a car, the
  // road shining with ice; the car skids sideways on it, its wavy tracks behind it. A memory picture
  // ('hook'); "glad" is the worker slipping on a wet floor.
  'w.gladheid': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The snowy verges and the road going away into the distance */}
      <path d="M4 110L52 12H68L116 110Z" fill={SNOW} />
      <path d="M14 110L55 12H65L106 110Z" fill={PAL.slate} />
      {/* The ice on it, shining */}
      <path d="M22 108L40 66Q60 60 80 66L98 108Z" fill={PAL.ice} opacity=".85" />
      <path d="M50 40L55 26H65L69 40Q60 44 50 40Z" fill={PAL.ice} opacity=".7" />
      <path d="M32 100L40 84M84 86L90 100M57 34L59 29" stroke={PAL.white} strokeWidth="2.4" opacity=".9" />
      {/* The wavy tracks from us to the car */}
      <path d="M40 110Q48 102 43 95Q38 88 47 82M74 110Q82 102 77 95Q72 88 80 78" fill="none" stroke={PAL.slateDark} strokeWidth="3.4" opacity=".75" />
      {/* The car from behind, turned sideways as it skids */}
      <g transform="translate(60 64) rotate(-18) scale(0.8) translate(-60 -56)">
        <rect x="35" y="66" width="10" height="12" rx="2" fill={PAL.tyre} />
        <rect x="75" y="66" width="10" height="12" rx="2" fill={PAL.tyre} />
        <path d="M42 50L46 38Q47 34 51 34H69Q73 34 74 38L78 50Z" fill={PAL.blueShade} />
        <path d="M46 49L49 39Q49.6 37 52 37H68Q70.4 37 71 39L74 49Z" fill={PAL.ice} />
        <Shade color={PAL.blueShade} opacity={1} at={[86, 62, 10, 20]}>
          <rect x="34" y="48" width="52" height="22" rx="3" fill={PAL.blue} />
        </Shade>
        <rect x="37" y="52" width="10" height="6" rx="1.5" fill={PAL.red} />
        <rect x="73" y="52" width="10" height="6" rx="1.5" fill={PAL.red} />
        <rect x="51" y="54" width="18" height="7" rx="1.5" fill={PAL.paper} />
        <rect x="34" y="63" width="52" height="5" rx="1.5" fill={PAL.slateDark} />
      </g>
    </g>
  ),

  // "strooien": to grit (put salt on ice) — a hand comes in with a metal scoop and throws the white
  // grains of salt in an arc onto a patch of ice on the ground.
  'w.strooien': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The ice on the ground */}
      <ellipse cx="46" cy="102" rx="40" ry="8" fill={PAL.ice} />
      <path d="M20 101Q30 98 40 99M60 104Q68 103 74 101" stroke={PAL.white} strokeWidth="2.4" opacity=".9" />
      {/* The scoop: handle and open cup, tipped */}
      <g transform="rotate(16 86 34)">
        <rect x="60" y="31" width="36" height="6" rx="2" fill={PAL.wood} />
        <path d="M34 22H62V46Q62 48 60 48H38Q34 48 34 44Z" fill={PAL.steel} />
        <path d="M34 22H62V28H34Z" fill={PAL.steelDark} />
        <path d="M36 30H60V34H36Z" fill={PAL.paper} />
      </g>
      <Hand pose="hold" x={110} y={40} rotate={-74} scale={0.86} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      {/* The grains of salt flying out */}
      <g fill={PAL.white} stroke={PAL.line} strokeWidth="1.2">
        <circle cx="34" cy="46" r="2.8" />
        <circle cx="26" cy="56" r="2.8" />
        <circle cx="38" cy="58" r="2.6" />
        <circle cx="20" cy="70" r="2.8" />
        <circle cx="32" cy="72" r="2.6" />
        <circle cx="44" cy="70" r="2.6" />
        <circle cx="26" cy="86" r="2.6" />
        <circle cx="40" cy="86" r="2.8" />
        <circle cx="52" cy="84" r="2.4" />
        <circle cx="30" cy="100" r="2.4" />
        <circle cx="46" cy="100" r="2.4" />
        <circle cx="60" cy="99" r="2.4" />
      </g>
    </g>
  ),

  // "de winterjas": the winter coat — a long, thick padded coat in green: quilted in wide bands, the
  // hood up with a ring of fur round its opening, a zip and a stand-up collar. Not the red coat of
  // "de jas".
  'w.winterjas': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sleeves, quilted, with knitted cuffs */}
      <path d="M36 30L26 34Q21 37 20 44L10 94L28 98L38 58Z" fill={PAL.green} />
      <path d="M84 30L94 34Q99 37 100 44L110 94L92 98L82 58Z" fill={PAL.greenShade} />
      <path d="M17 58L33 62M14 76L30 80M103 58L87 62M106 76L90 80" stroke={PAL.greenShade} strokeWidth="2" />
      <path d="M11.4 88L28.6 92L28 98L10 94Z" fill={PAL.slate} />
      <path d="M108.6 88L91.4 92L92 98L110 94Z" fill={PAL.slateDark} />
      {/* The body, long, its shade side */}
      <path d="M40 26L32 30Q27 33 28 40L30 106Q30 110 34 110H86Q90 110 90 106L92 40Q93 33 88 30L80 26Z" fill={PAL.green} />
      <path d="M76 27L88 30Q93 33 92 40L90 106Q90 110 86 110H78Z" fill={PAL.greenShade} />
      {/* The quilting bands */}
      <path d="M29 48H91M29.4 64H90.6M29.8 80H90.2M30.2 96H89.8" stroke={PAL.greenShade} strokeWidth="2.2" />
      {/* The hood, up, with the fur round its opening */}
      <path d="M38 34Q32 8 60 6Q88 8 82 34Z" fill={PAL.green} />
      <path d="M72 9Q88 14 82 34H70Z" fill={PAL.greenShade} />
      <path d="M41 32Q36 12 60 11Q84 12 79 32Z" fill={PAL.cardLight} />
      <path d="M41 32Q36 12 60 11Q84 12 79 32" fill="none" stroke={PAL.cardLight} strokeWidth="5" strokeDasharray="0.1 5" />
      <path d="M47 30Q44 18 60 17Q76 18 73 30Z" fill={PAL.slate} />
      <path d="M70 21Q74 24 73 30H66Z" fill={PAL.card} opacity=".6" />
      {/* The zip and its pull, the pockets */}
      <path d="M60 32V110" stroke={PAL.greenShade} strokeWidth="3.4" />
      <path d="M60 32V110" stroke={PAL.steel} strokeWidth="1.4" />
      <rect x="57.6" y="38" width="4.8" height="8" rx="1.2" fill={PAL.steelDark} />
      <path d="M38 70L44 86M82 70L76 86" stroke={PAL.greenShade} strokeWidth="2.4" />
      <Shine d="M33 44Q33 37 38 34" color={PAL.lime} width={3} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
