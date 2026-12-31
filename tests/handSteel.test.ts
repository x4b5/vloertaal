import { describe, expect, it } from 'vitest';
import handen from '../src/pictures/mens/handen.json';
import steel from '../src/pictures/mens/handSteel.json';

describe('the grip of the first screen', () => {
  it('is the grip `steel` of all the grips', () => {
    expect(steel).toEqual(handen.steel);
  });
});
