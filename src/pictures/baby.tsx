import { useId } from 'react';
import { PAL, SKIN } from './kit';
import { ChildHead, type HairTone } from './child';
import { toward } from './licht';

/**
 * A newborn asleep in a blanket: the head at the left in a soft hat, a little fist at the chin, and the
 * blanket wrapped around the body, one corner over the other, its end tucked in at the feet. (x, y) is
 * the middle; about 50 wide at scale 1. Put a forearm under it and a hand on it.
 */
export function BabyInDoek({ x, y, s = 1, rot = -8, skin = SKIN.bram, tone = 'brown', cloth = [PAL.ice, '#a9d4ea'], line = PAL.sky }: {
  x: number; y: number; s?: number; rot?: number; skin?: [string, string]; tone?: HairTone; cloth?: [string, string]; line?: string;
}) {
  const id = `bd${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [wit, diep] = [toward(cloth[0], [255, 255, 255], 0.5), toward(line, [30, 30, 40], 0.12)];
  const vouw = (d: string, w = 0.6, o = 0.6) => <path d={d} fill="none" stroke={diep} strokeWidth={w} opacity={o} />;
  const licht = (d: string, w = 1.1) => <path d={d} fill="none" stroke={wit} strokeWidth={w} opacity=".75" />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".18" y2="1"><stop stopColor={wit} /><stop offset=".45" stopColor={cloth[0]} /><stop offset="1" stopColor={cloth[1]} /></linearGradient>
      </defs>
      {/* The corner of the blanket behind the head */}
      <path d="M-9 -11C-15 -13.6 -22 -12.4 -25.4 -7.6C-28 -3.4 -27.4 3.4 -24.4 7.6C-21 11.4 -14 12.4 -4 11.4L-4 -12Z" fill={cloth[1]} />
      {vouw('M-24.6 -5C-26 -1 -25.4 3.6 -23 6.8M-19 -11C-22 -9.6 -23.6 -8 -24.6 -6')}
      <ChildHead x={-9.8} y={6} s={0.4} age="baby" hair="none" tone={tone} skin={skin} emotion="rest" bold rot={-58} />
      {/* The soft hat, in the head's own box */}
      <g transform="translate(-9.8 6) rotate(-58) scale(.4) translate(-60 -96)">
        <path d="M36.6 60C33.4 42.6 43.6 27.4 59 27C75.6 26.6 87 41 83.6 59.4C70 53.6 50.4 53.8 36.6 60Z" fill="#bfe0d3" />
        <path d="M74 32C83 39 86.4 48.6 83.6 59.4L75 56.6C78 48 77.6 39 74 32Z" fill="#8fbfae" opacity=".7" />
        <path d="M35.8 61.4C34.4 58.6 35 55 37.6 53.8C51 48 69 47.8 82.6 53.2C85.2 54.4 86 58 84.6 60.6C70 54.8 50.4 55.2 35.8 61.4Z" fill="#dff1ea" />
        <path d="M42 53.4L41.4 58.2M49 51.4L48.6 55.8M56 50.4V54.8M63.4 50.2V54.8M70.6 51L71 55.6M77.4 52.8L78 57.4M40.4 45C49 40 70 39.6 81 45.4M45 36.4C53 32.6 67 32.4 75.6 36.6" fill="none" stroke="#7fae9d" strokeWidth="1.3" />
      </g>
      {/* The body in the blanket: broad at the shoulders, the knees drawn up, narrow at the feet */}
      <path d="M-11.4 9.8C-9 5.4 -7.6 1.4 -7.8 -3.4C-7.9 -6.6 -9 -9.4 -10.4 -11.2C-5.4 -13.4 0.4 -13.6 5.4 -12.2C9.6 -13 14 -12.4 17.6 -10C22.6 -8.4 26.8 -5 27.8 -.8C28.6 3 26.8 6.2 23.4 7.4C18.4 10.4 12.4 11.4 6.6 11C.4 12.4 -6.4 12.2 -11.4 9.8Z" fill={`url(#${id})`} />
      {/* A little fist under the chin */}
      <path d="M-7.6 -.6C-6.4 -2.2 -4.2 -2.6 -2.7 -1.6C-1 -.8 -.5 1.2 -1.2 2.8C-2 4.6 -4.2 5.4 -6 4.6C-7.8 3.8 -8.6 1.2 -7.6 -.6Z" fill={skin[0]} />
      <path d="M-7.3 .6L-5.2 .9M-7.6 2L-5.4 2.2M-7 3.4L-5.2 3.3" fill="none" stroke={skin[1]} strokeWidth=".5" />
      {/* The top corner lies over it, from the shoulder down to the other side */}
      <path d="M-10.4 -11.2C-5.4 -13.4 .4 -13.6 5.4 -12.2C12.4 -8.4 16.6 -1.4 15.4 9.6C12.6 10.8 9.4 11.2 6.6 11C6 6.6 3.4 3 -.4 .6C-3.6 -1.6 -5.8 -4.6 -6.6 -7.4C-7.6 -9 -8.8 -10.2 -10.4 -11.2Z" fill={`url(#${id})`} />
      {vouw('M-9.4 -10.6C-7.8 -9.4 -7 -8.2 -6.4 -6.8C-5.4 -4 -3.2 -1.4 -.2 .7C3.4 3.1 5.9 6.7 6.5 11', 0.9, 0.75)}
      {licht('M-7.4 -11.4C-6 -10 -5 -8.4 -4.4 -6.8C-3.2 -4.4 -1.4 -2.4 1.2 -.8')}
      {vouw('M1.4 -10.8C5.4 -7.6 8 -3 8.8 1.8M7.4 -9.8C10.6 -6.4 12.6 -1.6 12.8 3.4M9.4 5C10.2 7 10.4 9 10.2 10.8M-8.8 7.4C-4.4 8.6 .4 8.4 4.6 7M-6.6 4.4C-3.6 5.2 -.4 5 2.4 4', 0.5, 0.5)}
      {vouw('M17.4 -9.6C19.6 -6.6 20.4 -3 19.8 .6M26.6 -3.6C23.8 -3.4 21.2 -2.2 19.4 -.2M27.6 1.4C24.4 .6 21.4 1.2 18.8 3M24 7C22 5.2 19.6 4.8 17 5.6', 0.6, 0.6)}
      {licht('M9 -11.2C12.6 -11 15.6 -9.6 17.6 -7.4M21.4 -7.4C23.8 -6.2 25.4 -4.6 26 -2.8')}
    </g>
  );
}
