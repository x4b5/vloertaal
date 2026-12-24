/**
 * "Een gesprek" (src/components/Gesprek.tsx) is offered for this topic of the language track. This
 * file is in the app's start file, the conversations themselves are not (src/content/gesprekken.ts).
 *
 * These topics have none yet: their lines are not recorded (24 December 2026), or they are the
 * rules track's. tests/gesprek.test.ts keeps this list and the conversations the same.
 */
const NONE_YET = 'family groceries clock peoplebody dayandtown parent feast caseworker doctor findhome digid safehome alert'.split(' ');

/** A Belgian topic of its own ("be.u.society") has the conversation of its Dutch twin. */
export const hasGesprek = (unitId: string): boolean => /^(be\.)?u\./.test(unitId) && !NONE_YET.includes(unitId.replace(/^(be\.)?u\./, ''));
