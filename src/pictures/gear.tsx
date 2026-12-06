import { useId, type ReactNode } from 'react';
import { Move, PAL, Shine, fingerPath, r1 } from './kit';

// The hard hat lives in the kit (it is on a unit banner of the learning path, so the first screen
// needs it, and the kit is in the file that stays the same between deploys); the rest of the gear
// comes with the word pictures. Import all gear from here.
export { HardHat } from './kit';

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

/** A finger: base centre (x, base), tip at `top`, width w0 at the base and w1 at the tip (the kit's, shared with Hand). */
const finger = fingerPath;
/** The lower part of a finger, from its base up to `cut` with a flat top: the knit under a dipped tip. */
function fingerLow(x: number, base: number, top: number, cut: number, w0: number, w1: number) {
  const k = (base - cut) / (base - top);
  const wc = w0 + (w1 - w0) * k;
  return `M${r1(x - w0 / 2)} ${r1(base)}L${r1(x - wc / 2)} ${r1(cut)}H${r1(x + wc / 2)}L${r1(x + w0 / 2)} ${r1(base)}Z`;
}
/** Fingers of one glove, wrist at (0, 0): [x, tip, base width, tip width]. */
const FINGERS: [number, number, number, number][] = [[-9.4, -61, 7.8, 6.8], [-1.6, -65, 7.8, 6.8], [6.1, -62.5, 7.6, 6.6], [12.6, -54, 6.4, 5.6]];
const FINGER_BASE = -29;
const GLOVE_BACK = 'M-14 -1L-14.8 -29Q-14.8 -33 -11 -33.6H12.6Q16 -33 16 -29L14.6 -1Z';
const THUMB_TURN = 'rotate(-27 -12 -10)';

/** The knitted cuff with its ribs and a darker hem. */
const cuff = (
  <>
    <rect x="-14.5" y="-3" width="29.5" height="15" rx="2" fill={PAL.navy} />
    <rect x="-14.5" y="9" width="29.5" height="3" rx="1" fill={PAL.navyShade} />
    <path d="M-9 0V8M-3.5 0V8M2 0V8M7.5 0V8" stroke={PAL.navyShade} strokeWidth="1.3" strokeLinecap="round" />
  </>
);

/** The whole hand of a glove in one colour (thumb, fingers, back), for the special gloves. */
const gloveHand = (fill: string) => (
  <g fill={fill}>
    <path d={finger(-12.4, -6, -33, 8.6, 7.4)} transform={THUMB_TURN} />
    {FINGERS.map(([fx, top, w0, w1]) => <path key={fx} d={finger(fx, FINGER_BASE, top, w0, w1)} />)}
    <path d={GLOVE_BACK} />
  </g>
);

/** The kind of glove: what it protects against decides what it looks like. */
export type GloveKind = 'work' | 'mesh' | 'heat' | 'thermo' | 'rubber';

/**
 * A work glove, wrist at (x, y), fingers up; about 31 wide and 77 tall at s = 1 (cuff included).
 * The thumb is on the viewer's left; `mirror` puts it on the right (the other hand of a pair).
 *  - `kind="work"` (default): orange knit with a grey grip coating. `side="back"` shows the back of
 *    the hand: dipped fingertips and knuckle pads; `side="palm"` the palm, coated up to a clear edge
 *    above the cuff.
 *  - `kind="mesh"`: the cut-resistant glove of steel rings, with a strap and buckle at the wrist.
 *  - `kind="heat"`: the aluminised heat glove: silver, with a long gauntlet over the sleeve.
 *  - `kind="thermo"`: the thick insulated glove for the freezer: quilted navy, a knitted cuff.
 *  - `kind="rubber"`: the insulating glove for high-voltage work (6 December 2026): smooth red rubber,
 *    a long flared gauntlet with a yellow label and a black lightning bolt on it.
 * All kinds have the same hand, so a glove is always recognisably the same shape.
 */
export function Glove({ x, y, rotate = 0, s = 1, side = 'back', mirror = false, kind = 'work' }: {
  x: number; y: number; rotate?: number; s?: number; side?: 'back' | 'palm'; mirror?: boolean; kind?: GloveKind;
}) {
  const id = `gl-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const fine = s >= 0.4;
  const place = `translate(${r1(x)} ${r1(y)}) rotate(${rotate}) scale(${mirror ? -s : s} ${s})`;
  if (kind !== 'work') {
    const [base, shade, line] = {
      mesh: [PAL.mist, PAL.steel, PAL.steel],
      heat: [PAL.silver, PAL.silverShade, PAL.silverShade],
      thermo: [PAL.navyLight, PAL.navy, PAL.navyShade],
      rubber: [PAL.red, PAL.redShade, PAL.redShade],
    }[kind];
    return (
      <g transform={place}>
        {kind === 'heat' && (
          // The gauntlet: a long flared cuff that goes over the sleeve
          <>
            <path d="M-15 -4H16.5L19 22H-17.5Z" fill={PAL.silver} />
            <path d="M8 -4H16.5L19 22H10Z" fill={PAL.silverShade} />
            {fine && <path d="M-16 6H17.6" stroke={PAL.silverShade} strokeWidth="1.3" />}
          </>
        )}
        {kind === 'rubber' && (
          // The gauntlet: long and flared, smooth rubber; its yellow label with the lightning bolt
          <>
            <path d="M-15 -4H16.5L20 26H-18.5Z" fill={PAL.red} />
            <path d="M8 -4H16.5L20 26H11Z" fill={PAL.redShade} />
            <rect x="-10" y="5" width="15" height="14" rx="1.4" fill={PAL.yellow} />
            <path d="M-1 7L-6 13H-2.6L-4.4 17.6L1.6 11H-1.8L0.6 7Z" fill={PAL.ink} />
          </>
        )}
        <mask id={id} style={{ maskType: 'alpha' }}>{gloveHand('#000')}</mask>
        {gloveHand(base)}
        <g mask={`url(#${id})`}>
          {/* The shade side */}
          <path d="M9 -70H24V0H9Z" fill={shade} opacity={kind === 'thermo' ? 1 : 0.55} />
          {kind === 'mesh' && fine && (
            // The rings of the steel mesh, as a fine grid
            <path
              d={Array.from({ length: 11 }, (_, i) => `M-24 ${-66 + i * 6.4}H24`).join('') + Array.from({ length: 8 }, (_, i) => `M${-20 + i * 6.4} -70V2`).join('')}
              stroke={PAL.steel} strokeWidth="1.3"
            />
          )}
          {kind === 'thermo' && (
            // The quilting of the padding: stitched lines across the back and down the fingers
            <path d="M-15 -14H17M-15 -24H17M-9.4 -34V-55M-1.6 -34V-59M6.1 -34V-56" stroke={line} strokeWidth="1.4" strokeLinecap="round" />
          )}
          {kind === 'heat' && fine && <path d="M-15 -30H17" stroke={line} strokeWidth="1.3" />}
        </g>
        {kind === 'mesh' && (
          // The strap round the wrist, and its buckle
          <>
            <rect x="-15" y="-4" width="30.5" height="11" rx="1.5" fill={PAL.red} />
            <rect x="-15" y="4" width="30.5" height="3" rx="1" fill={PAL.redShade} />
            <rect x="5" y="-3" width="7" height="9" rx="1" fill={PAL.slate} />
          </>
        )}
        {kind === 'thermo' && (
          <>
            <rect x="-14.5" y="-3" width="29.5" height="15" rx="2" fill={PAL.slate} />
            <rect x="-14.5" y="9" width="29.5" height="3" rx="1" fill={PAL.slateDark} />
            {fine && <path d="M-9 0V8M-3.5 0V8M2 0V8M7.5 0V8" stroke={PAL.slateDark} strokeWidth="1.3" strokeLinecap="round" />}
          </>
        )}
        <Shine d="M-11.4 -52V-40" width={2.2} opacity={kind === 'thermo' ? 0.35 : kind === 'rubber' ? 0.5 : 0.7} />
      </g>
    );
  }
  const palm = side === 'palm';
  const thumb = (
    <g transform={THUMB_TURN}>
      <path d={finger(-12.4, -6, -33, 8.6, 7.4)} fill={PAL.coat} />
      {!palm && <path d={fingerLow(-12.4, -6, -33, -23, 8.6, 7.4)} fill={PAL.orange} />}
    </g>
  );
  return (
    <g transform={place}>
      {thumb}
      {FINGERS.map(([fx, top, w0, w1], i) => (
        <g key={fx}>
          <path d={finger(fx, FINGER_BASE, top, w0, w1)} fill={palm && i === 3 ? PAL.coatShade : PAL.coat} />
          {!palm && <path d={fingerLow(fx, FINGER_BASE, top, top + 12, w0, w1)} fill={i === 3 ? PAL.orangeShade : PAL.orange} />}
        </g>
      ))}
      <path d={GLOVE_BACK} fill={PAL.orange} />
      {palm ? (
        <>
          <path d="M-14.4 -12L-14.8 -29Q-14.8 -33 -11 -33.6H12.6Q16 -33 16 -29L15.3 -12Q8 -9.5 0 -11Q-8 -12.5 -14.4 -12Z" fill={PAL.coat} />
          <path d="M-14.8 -29Q-14.8 -33 -11 -33.6H-6V-12.3Q-11 -12.4 -14.4 -12Z" fill={PAL.coatShade} />
          <path
            d={FINGERS.slice(0, 3).map(([fx, top]) => `M${r1(fx - 2.3)} ${r1(top + 13)}H${r1(fx + 2.3)}M${r1(fx - 2.6)} ${r1(top + 24)}H${r1(fx + 2.6)}`).join('')}
            stroke={PAL.coatShade} strokeWidth="1.3" strokeLinecap="round"
          />
          <path d="M-14 -12Q-8 -12.5 0 -11Q8 -9.5 14 -12" fill="none" stroke={PAL.coatLight} strokeWidth="1.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M9 -33.6H12.6Q16 -33 16 -29L14.6 -1H9.5Z" fill={PAL.orangeShade} />
          {FINGERS.map(([fx], i) => (
            <rect key={fx} x={r1(fx - 3.4)} y={i === 3 ? -36 : -38.5} width="6.8" height="6" rx="1.8" fill={PAL.coat} />
          ))}
        </>
      )}
      {cuff}
      {!palm && <Shine d="M-11.4 -44V-36" width={2.2} opacity={0.5} />}
    </g>
  );
}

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

/**
 * A counterbalance forklift seen from the side, forks to the left, in the 120 box (place it with a
 * transform): the mast with its lift chain over a roller, the overhead guard with an amber beacon,
 * the seat and steering wheel, the heavy counterweight with a tow pin, wheels with rims. `load`
 * puts a box on a pallet on the forks; `lift` lets the forks and the load come down the mast on the
 * intro card (once). `detail={false}` leaves out the chain and the tow pin, for a small forklift.
 */
export function Forklift({ load = true, lift = false, detail = true }: { load?: boolean; lift?: boolean; detail?: boolean }) {
  const carriage: ReactNode = (
    <>
      <rect x="41" y="58" width="6" height="39" rx="1" fill={PAL.steel} />
      <path d="M44.5 60V101.8H14Q11 101.8 11 100.4Q11 99 13 98.6L15 97.8H40.4V60Z" fill={PAL.steelDark} />
      {load && (
        <>
          {/* The load: a box on a pallet */}
          <rect x="13" y="89.8" width="28" height="2.8" fill={PAL.wood} />
          <rect x="14" y="92.6" width="4.6" height="5.2" fill={PAL.woodShade} />
          <rect x="24.7" y="92.6" width="4.6" height="5.2" fill={PAL.woodShade} />
          <rect x="35.4" y="92.6" width="4.6" height="5.2" fill={PAL.woodShade} />
          <rect x="14" y="64.4" width="26" height="25.4" rx="1" fill={PAL.card} />
          <rect x="32" y="64.4" width="8" height="25.4" fill={PAL.cardShade} />
          <rect x="21.5" y="64.4" width="5" height="9" fill={PAL.tape} />
        </>
      )}
    </>
  );
  return (
    <g>
      {/* Amber beacon on the roof */}
      <path d="M97 17.5V14.6Q97 11.6 100 11.6Q103 11.6 103 14.6V17.5Z" fill={PAL.orange} />
      {/* Overhead guard: two legs, a roof of cross bars */}
      <path d="M60 68L66.5 21M102 61V21" stroke={PAL.steel} strokeWidth="3.6" strokeLinecap="round" />
      <rect x="63" y="19" width="43" height="2.6" rx="1" fill={PAL.steel} />
      <g fill={PAL.steel}>
        <rect x="65" y="16.4" width="5.6" height="3" rx=".8" />
        <rect x="74" y="16.4" width="5.6" height="3" rx=".8" />
        <rect x="83" y="16.4" width="5.6" height="3" rx=".8" />
      </g>
      {/* Seat and steering */}
      <path d="M85 61V56Q85 54 87 54H96V61Z" fill={PAL.slate} />
      <rect x="93.4" y="40" width="5.2" height="21" rx="2" fill={PAL.slate} />
      <path d="M68 67L73 50" stroke={PAL.slate} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M67 49.4L78.5 52" stroke={PAL.slate} strokeWidth="3" strokeLinecap="round" />
      {/* Body, and the counterweight: its own heavy block with a tow pin */}
      <path d="M54 98V70Q54 66 58 66H72L74.5 70H83L85 61H98Q108 61 110 70V92Q110 98 104 98Z" fill={PAL.yellow} />
      <path d="M91 61H98Q108 61 110 70V92Q110 98 104 98H91Z" fill={PAL.yellowShade} />
      <path d="M91 62V97" stroke={PAL.yellowDark} strokeWidth="1.4" strokeLinecap="round" />
      {detail && <circle cx="104.5" cy="88" r="2.2" fill={PAL.slate} />}
      <Shine d="M58 69.5H68" color={PAL.yellowShine} width={2.6} opacity={0.95} />
      {/* Mast, with the lift chain over its roller */}
      <rect x="46" y="11" width="8" height="90" rx="1" fill={PAL.mist} />
      <rect x="50.4" y="11" width="3.6" height="90" rx="1" fill={PAL.steel} />
      <rect x="45" y="9.6" width="10" height="3.6" rx="1" fill={PAL.steel} />
      {detail && <circle cx="45" cy="15.6" r="2.6" fill={PAL.steel} />}
      {detail && <path d="M43.4 16V58" stroke={PAL.steelDark} strokeWidth="1.8" strokeDasharray="2.4 1.4" />}
      {/* Carriage, forks and load */}
      {lift ? <Move kind="from" dy={-40} once>{carriage}</Move> : carriage}
      {/* Wheels: tyre, rim, hub */}
      <circle cx="64" cy="93" r="11" fill={PAL.tyre} />
      <circle cx="64" cy="93" r="6" fill={PAL.mist} />
      <circle cx="64" cy="93" r="2.4" fill={PAL.steel} />
      <circle cx="98" cy="95" r="9" fill={PAL.tyre} />
      <circle cx="98" cy="95" r="5" fill={PAL.mist} />
      <circle cx="98" cy="95" r="2" fill={PAL.steel} />
    </g>
  );
}
