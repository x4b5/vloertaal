import type { ReactNode } from 'react';
import { themeOf, type ThemeId } from '../content/themes';
import { inkOn } from '../lib/inkStyle';

/**
 * The place behind a topic's picture on its sign (the home and the topic page): the gate of a hall,
 * a building site, an office street, canal houses. One quiet drawing per theme (22 December 2026,
 * the owner's request: make the app look more attractive), so a new topic looks like a new place.
 *
 * Scenery, not a signal (docs/rustiger.md): one muted colour per theme in three strengths, never the
 * yellow, blue, green or red that mean something, nothing that moves, no text and nothing to tap.
 * The colour is --scene (styles.css), at low opacity over the card, so it works in every theme.
 *
 * Drawn on 360 x 120 with the floor at the bottom; the left half stays empty for the title, and the
 * topic's picture stands at about x 262 to 350. In right-to-left text the drawing is mirrored.
 */
const FAR = 0.2;
const MID = 0.34;
const NEAR = 0.52;

/** Windows in rows: `c` across and `r` down from (x, y), each w x h, with a step of dx and dy. */
const windows = (x: number, y: number, c: number, r: number, w: number, h: number, dx: number, dy: number, o = NEAR) => (
  <path opacity={o} d={Array.from({ length: c * r }, (_, i) => `M${x + (i % c) * dx} ${y + Math.floor(i / c) * dy}h${w}v${h}h-${w}z`).join('')} />
);

const SCENES: Record<ThemeId, ReactNode> = {
  // The hall on the first morning: a low sun, a saw-tooth roof, a roller door.
  'theme.start': (
    <>
      <circle cx="206" cy="46" r="17" opacity={MID} />
      <path opacity={FAR} d="M176 120V88l14-8 14 8v32zM214 120V52l34-20v20l34-20v20l34-20v20l34-20h10v88z" />
      <path opacity={MID} d="M226 74h30v46h-30z" />
      <path opacity={NEAR} d="M226 80h30v2h-30zM226 89h30v2h-30zM226 98h30v2h-30zM226 107h30v2h-30zM184 96h8v8h-8z" />
    </>
  ),
  // A building site behind a fence, with cones.
  'theme.safe': (
    <>
      <path opacity={FAR} d="M262 120V24h5v14h70v4h-22v12h-3V42h-45v78zM232 34l30-8v4l-30 8zM300 120V66h50v54z" />
      <path opacity={MID} d="M176 82h92v5h-92zM176 102h92v5h-92zM182 74h5v46h-5zM218 74h5v46h-5zM254 74h5v46h-5z" />
      <path opacity={NEAR} d="M196 120l7-26h5l7 26h4v0zM192 117h27v3h-27zM232 120l6-20h4l6 20zM228 117h24v3h-24z" />
    </>
  ),
  // An office street.
  'theme.find': (
    <>
      <path opacity={FAR} d="M178 120V72h30v48zM246 120V20h42v100zM318 120V44h42v76z" />
      <path opacity={MID} d="M210 120V44h38v76zM286 120V56h34v64z" />
      {windows(184, 80, 3, 3, 5, 6, 7.5, 11, MID)}
      {windows(217, 53, 3, 4, 6, 7, 9, 13)}
      {windows(254, 28, 4, 2, 5, 7, 8, 12, MID)}
      <path opacity={NEAR} d="M224 106h10v14h-10z" />
    </>
  ),
  // Racks with boxes, and the clock on the wall.
  'theme.job': (
    <>
      <path opacity={NEAR} fillRule="evenodd" d="M192 18a17 17 0 1 0 .1 0zM192 22a13 13 0 1 1-.1 0zM190.500 26h3v9l6 4-1.600 2.600-7.400-4.800z" />
      <path opacity={FAR} d="M178 120V68h4v52zM250 120V36h4v84zM354 120V36h4v84z" />
      <path opacity={MID} d="M178 92h76v4h-76zM250 58h108v4H250zM250 88h108v4H250z" />
      <path opacity={FAR} d="M186 76h20v16h-20zM210 70h26v22h-26zM184 104h24v16h-24zM258 40h26v18h-26zM290 44h20v14h-20zM318 38h30v20h-30z" />
      <path opacity={MID} d="M212 102h30v18h-30zM222 70h4v8h-4zM225 102h4v7h-4zM269 40h4v7h-4zM331 38h4v7h-4z" />
    </>
  ),
  // The canteen: a window, a lamp, a table with cups, two speech bubbles.
  'theme.together': (
    <>
      <path opacity={FAR} d="M264 20h76v52h-76z" />
      <path opacity={MID} d="M300 20h4v52h-4zM264 44h76v4h-76zM172 100h100v5H172zM180 105h5v15h-5zM258 105h5v15h-5z" />
      <path opacity={MID} d="M184 34h36a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-22l-8 8v-8h-6a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z" />
      <path opacity={FAR} d="M224 62h28a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-4v7l-7-7h-17a6 6 0 0 1-6-6V68a6 6 0 0 1 6-6z" />
      <path opacity={NEAR} d="M196 90h10v10h-10zM240 90h10v10h-10zM187 44h30v3h-30zM187 51h20v3h-20z" />
    </>
  ),
  // The town hall: steps, columns, a gable.
  'theme.rights': (
    <>
      <path opacity={FAR} d="M196 54h150v58H196z" />
      <path opacity={MID} d="M188 54l83-36 83 36zM204 60h10v46h-10zM226 60h10v46h-10zM248 60h10v46h-10zM270 60h10v46h-10zM292 60h10v46h-10zM314 60h10v46h-10z" />
      <path opacity={NEAR} d="M188 54h166v5H188zM190 106h162v5H190zM182 111h172v9H182zM271 32a7 7 0 1 0 .1 0z" />
    </>
  ),
  // Canal houses and a mill.
  'theme.life': (
    <>
      <path opacity={FAR} d="M182 120l5-44h14l5 44zM192.500 44h3v64h-3zM162 74.500h64v3h-64zM256 120V50l6-6v-8h8v-8h12v8h8v8l6 6v70zM322 120V54l19-18 19 18v66z" />
      <path opacity={MID} d="M218 120V64l8-8v-9h22v9l8 8v56zM296 120V48c0-7 7-5 7-12h12c0 7 7 5 7 12v72z" />
      {windows(225, 70, 2, 3, 8, 9, 15, 15)}
      {windows(302, 56, 2, 2, 5, 8, 10, 15)}
      {windows(264, 56, 2, 1, 8, 10, 16, 15, MID)}
    </>
  ),
  // The works: chimneys, a tank, pipes.
  'theme.sector': (
    <>
      <path opacity={FAR} d="M236 120V26h14v94zM262 120V38h12v82zM226 22c0-10 16-10 20-16 6 6-2 12-6 14zM284 120V60h76v60z" />
      <path opacity={MID} d="M176 120V80c0-10 44-10 44 0v40zM220 92h64v6h-64zM216 120v-14h80v14zM284 60l19-14v14l19-14v14l19-14v14l19-14v14z" />
      <path opacity={NEAR} d="M176 88h44v3h-44zM176 104h44v3h-44zM236 40h14v5h-14zM262 50h12v5h-12zM240 88h5v14h-5z" />
    </>
  ),
};

/** An uneven pen line in the scene's own colour. */
const pen = (d: string, w = 1.1, o = 0.85) => <path d={d} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

/**
 * The hall on the first morning, drawn in ink ("Inkt en kleur", src/lib/inkStyle.ts): the same place
 * as 'theme.start' above, now with roof windows, a rolled-up door, bricks, a shed and a bicycle.
 */
const START_IN_INK = (
  <>
    <path opacity={MID} d="M206 27c8-1 14 5 14 13s-6 14-14 13c-8 0-13-6-13-13s5-13 13-13z" />
    {pen('M206 21l.4-7M189 30l-6-3.500M224 28l5-5M186 42l-7 .6M192 53l-5 4.500', 1.1, 0.6)}
    <path opacity={FAR} d="M213 120l.6-68 33.400-20 .4 20.300L281 32l.5 20L315 32.400l.2 19.600 33.600-20 .4 20H360v68z" />
    <path opacity={FAR} d="M238 38l9-6 .4 20h-9.600zM272 38l9-6 .5 20h-9.700zM306 38l9-5.600.2 19.600h-9.400zM340 37.500l8.800-5.500.4 20h-9.400z" />
    {pen('M213 120.500l.8-68.500 33.200-20.200.5 20.500L281 31.600l.4 20.700L315 32l.4 20.200 33.400-20.400.3 20.500 11.400-.3M212 56.600l74-.5 74.500.7', 1.5)}
    {pen('M238.500 38.500l-.4 13.600M242.800 35.600l.2 16.300M272.400 38.300l.3 13.700M276.800 35.500l-.2 16.500M306.300 38.400l-.2 13.600M310.700 35.700l.3 16.200M340.400 37.700l.2 14.200M344.600 35l-.3 17', 0.9, 0.7)}
    <path opacity={MID} d="M224 72.500l34-.7.5 48.200h-34.300z" />
    <path opacity={NEAR} d="M226.500 98l29.500-.4.3 22.400h-29.600z" />
    {pen('M223.600 120.400l.3-48.200 34.500-.5.4 48.600M224 78.400l34.200-.5M224.200 84.300l34 .3M224 90.600l34.300-.4M224.300 97.300l34-.5', 1.3)}
    {pen('M264 64.500l8-.3M269 68.600l8 .2M264.500 72.800l7.500-.2M274 88.600l8-.2M270 92.700l8 .3M216 62.300l5.500-.2M215.500 104.500l5.500.3M217 108.600l5-.2M348 66.400l8-.3M352 70.500l7 .2M346 100.500l8 .2M350 104.600l8-.3', 0.9, 0.6)}
    <path opacity={FAR} d="M176 120l.3-24 8.700-7.500 9 7.300.2 24.200z" />
    {pen('M176.200 120.300l.2-24M193.800 96l.3 24.300M173 98.700l12-10.500 12.300 10M182 120l.2-11.800 6.300-.2.3 12', 1.3)}
    {pen('M203 109.500c3.300-.2 5.600 2.200 5.500 5.300 0 3-2.400 5.300-5.500 5.200-3 0-5.200-2.300-5.200-5.300 0-2.900 2.300-5.100 5.200-5.200zM217.500 109.600c3-.1 5.300 2.200 5.200 5.200 0 3-2.300 5.200-5.200 5.200-3 0-5.300-2.300-5.200-5.300 0-2.900 2.300-5 5.200-5.100zM203 114.700l3.700-8 7.600-.2-4.300 8.300zM206.700 106.700l3.300 8M217.500 114.800l-4.300-10.500 4-.4M204.500 104.700l4.300-.2', 1)}
  </>
);

export function ThemeScene({ unit }: { unit: string }) {
  return <ThemeBackdrop theme={themeOf(unit)?.id ?? 'theme.start'} />;
}

/** The drawing of a theme by itself (also the places of "Het verhaal", src/components/Verhaal.tsx). */
export function ThemeBackdrop({ theme }: { theme: ThemeId }) {
  return (
    <span className={`scene-back scene-${theme.slice('theme.'.length)}`} aria-hidden>
      <svg viewBox="0 0 360 120" preserveAspectRatio="xMaxYMax slice" focusable="false" fill="currentColor">{theme === 'theme.start' && inkOn() ? START_IN_INK : SCENES[theme]}</svg>
    </span>
  );
}
