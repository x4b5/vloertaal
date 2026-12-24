import { PAL, Shine, r1 } from './kit';

// The hard hat lives in the kit (it is on a unit banner of the learning path, so the first screen
// needs it, and the kit is in the file that stays the same between deploys); the rest of the gear
// comes with the word pictures. Import all gear from here.
export { HardHat } from './kit';
export { Glove } from './echt/handschoen';

/**
 * Work gear for the word pictures, in style B "Volwassener" (docs/tekenstijl.md, 2 December 2026):
 * the hard hat (drawn in ./kit.tsx), the work glove, the safety boot, the hi-vis vest and the forklift. One drawing each,
 * so a helmet is the same helmet in every picture of the app.
 *
 * Each block carries the details that say WHICH thing it is (the harness and ratchet under a hard
 * hat, the grip coating on a glove's palm, the steel toe cap of a boot, the silver bands and ID
 * holder of a vest, the mast chain and counterweight of a forklift) and leaves out what only
 * decorates. Detail lines are at least 1.2 units in the shape's own shade colour; below about 40 %
 * of their full size the blocks drop the finest details, so a small icon stays clean.
 */

/* ------------------------------------------------------------------------------------------
 * Work glove
 * ---------------------------------------------------------------------------------------- */

/** The kind of glove: what it protects against decides what it looks like. */

/* ------------------------------------------------------------------------------------------
 * Safety boot
 * ---------------------------------------------------------------------------------------- */

/**
 * A leather safety boot seen from the side, toe to the right: padded collar and pull tab, laces in
 * eyelets, a silver steel toe cap, a yellow welt and a thick sole with a heel and deep tread (what
 * makes it a safety boot and not a shoe). Drawn in the 120 box, 90 wide and 81 tall at s = 1, with
 * its top left corner (the pull tab) near (16, 18); (x, y) moves it, s scales it from (0, 0).
 * `dark` gives the second boot of a pair, a step darker.
 */
export function Boot({ x = 0, y = 0, s = 1, dark = false }: { x?: number; y?: number; s?: number; dark?: boolean }) {
  const upper = dark ? PAL.brown : PAL.cardDark;
  const upperShade = dark ? '#4f2e18' : PAL.brown;
  const fine = s >= 0.4;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s})`}>
      {/* Pull tab and padded collar */}
      <rect x="16" y="18" width="7" height="12" rx="1.5" fill={upperShade} />
      {/* Upper */}
      <path d="M20 26H50Q52 26 52.3 28L56 55Q57.5 62 66 63L84 65.5Q100 68 100 82V88H18V28Q18 26 20 26Z" fill={upper} />
      {/* The heel counter, shaded */}
      <path d="M18 60Q31 62 35 88H18Z" fill={upperShade} opacity=".55" />
      <rect x="18" y="24" width="36" height="8" rx="2" fill={upperShade} />
      {/* Tongue and laces through the eyelets */}
      <path d="M46 32H52.6L56 54L49 55Z" fill={upperShade} />
      {fine && (
        <g fill={PAL.mist}>
          <circle cx="46.6" cy="37" r="1.5" />
          <circle cx="47.6" cy="44.5" r="1.5" />
          <circle cx="48.8" cy="52" r="1.5" />
        </g>
      )}
      <path d="M46.6 37L54 39.6M47.6 44.5L55 47M48.8 52L56 54.4" stroke={PAL.yellow} strokeWidth="2.4" strokeLinecap="round" />
      {/* Seam along the vamp */}
      {fine && <path d="M57 60Q60 68 68 69.5L74 70" fill="none" stroke={upperShade} strokeWidth="1.4" strokeLinecap="round" />}
      {/* Steel toe cap */}
      <path d="M74 64.8L84 65.5Q100 68 100 82V88H70Q68 74 74 64.8Z" fill={PAL.silver} />
      <path d="M90 68.4Q100 72 100 82V88H88Q92 78 90 68.4Z" fill={PAL.silverShade} />
      <Shine d="M75.5 72Q78 68 84 68" width={2.4} opacity={0.9} />
      {/* Welt, sole with a heel, deep tread */}
      <rect x="16" y="86" width="86" height="3" rx="1" fill={PAL.yellow} />
      <rect x="14" y="89" width="90" height="7" rx="1.5" fill={PAL.slate} />
      <path d="M15 95H40V101H15Q14 101 14 100V96Q14 95 15 95ZM58 95H103Q104 95 104 96V100Q104 101 103 101H58Z" fill={PAL.tyre} />
      {fine && <path d="M22 98V101M30 98V101M66 98V101M75 98V101M84 98V101M93 98V101" stroke={PAL.slateDark} strokeWidth="2.2" />}
      <Shine d="M24 38V54" width={3} opacity={0.35} />
    </g>
  );
}

/* ------------------------------------------------------------------------------------------
 * Hi-vis vest
 * ---------------------------------------------------------------------------------------- */

const VEST = 'M37 13Q43 11.4 50 12L60 58L70 12Q77 11.4 83 13Q82.6 38 97 46L97 100.5Q97 104 93.5 104H26.5Q23 104 23 100.5L23 46Q37.4 38 37 13Z';

/**
 * An orange hi-vis vest seen from the front: silver reflective braces and two bands (silver, never
 * white), a zip with its pull, bound edges, two lower pockets and a clear ID holder on the chest.
 * About 74 wide and 92 tall at s = 1; (x, y) is the middle of its neckline at the top.
 */
export function Vest({ x = 60, y = 12, s = 1 }: { x?: number; y?: number; s?: number }) {
  const fine = s >= 0.4;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s}) translate(-60 -12)`}>
      {/* The back collar, seen through the V */}
      <path d="M50 13H70L60 34Z" fill={PAL.orangeShade} />
      <path d={VEST} fill={PAL.orange} />
      <path d="M83 26Q85 40 97 46L97 100.5Q97 104 93.5 104H85Z" fill={PAL.orangeShade} />
      {fine && (
        <g fill="none" stroke={PAL.orangeShade} strokeLinecap="round" strokeLinejoin="round">
          {/* Binding along the neckline and the armholes; the lower pockets */}
          <path d="M50.4 13.5L60 57L69.6 13.5M37.8 15Q38 38 24 45.4M82.2 15Q82 38 96 45.4" strokeWidth="1.6" />
          <path d="M29 77V99.5Q29 101 30.5 101H48.5Q50 101 50 99.5V77M71 77V99.5Q71 101 72.5 101H89.5Q91 101 91 99.5V77" strokeWidth="1.5" />
        </g>
      )}
      {/* Zip and its pull */}
      <path d="M60 58V104" stroke={PAL.slate} strokeWidth="2" />
      <rect x="58.3" y="60" width="3.4" height="7" rx="1.2" fill={PAL.steel} />
      {/* Reflective braces and bands */}
      <path d="M41 13L36.4 66M79 13L83.6 66" stroke={PAL.silver} strokeWidth="6" />
      <rect x="23.4" y="66" width="73.2" height="7.5" fill={PAL.silver} />
      <rect x="23.4" y="71.4" width="73.2" height="2.1" fill={PAL.silverShade} />
      <rect x="23.2" y="85" width="73.6" height="7.5" fill={PAL.silver} />
      <rect x="23.2" y="90.4" width="73.6" height="2.1" fill={PAL.silverShade} />
      {fine && (
        <>
          {/* The ID holder on the chest: a clear sleeve with a badge, on a clip */}
          <rect x="64.5" y="38" width="14" height="18" rx="1.6" fill="#e3f0f7" />
          <rect x="66.5" y="41" width="10" height="13" rx="1" fill={PAL.white} />
          <rect x="68" y="43" width="7" height="4.6" rx=".8" fill={PAL.sky} />
          <path d="M68 50.4H75" stroke={PAL.line} strokeWidth="1.3" strokeLinecap="round" />
          <rect x="69.5" y="34.5" width="4" height="4.5" rx="1" fill={PAL.slate} />
        </>
      )}
      <Shine d="M27.5 56Q28.5 51 31 49" color={PAL.yellowShine} width={3} opacity={0.8} />
    </g>
  );
}

/* ------------------------------------------------------------------------------------------
 * Forklift
 * ---------------------------------------------------------------------------------------- */

export { Forklift } from './echt/heffen';
