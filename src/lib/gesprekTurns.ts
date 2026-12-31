import type { ChatLine, Unit } from '../content/types';
import { isMixLesson } from '../content/review';
import { GESPREKKEN } from '../content/gesprekken';
import { taalBeId, taalNlId } from '../content/taalBe/ids';

/** One turn of a topic's conversation: what is said, and by whom. */
export interface GesprekTurn {
  line: ChatLine;
  /** 'them': the colleague; 'me': the learner, aloud. */
  role: 'them' | 'me';
}

/**
 * The turns of a topic's conversation, from the learner's own course (`units`; in Belgium a lesson
 * or line may be its Belgian twin, "be." in front). Empty: this topic has none, or one of its lines
 * is not in this course: then there is no conversation, never half of one.
 */
export function gesprekTurns(unitId: string, units: readonly Unit[]): GesprekTurn[] {
  const plan = GESPREKKEN[taalNlId(unitId)];
  if (!plan) return [];
  const lessons = units.flatMap((u) => u.lessons).filter((l) => !isMixLesson(l));
  const lesson = (id: string) => lessons.find((l) => l.id === id);
  const line = (id: string): ChatLine | undefined => {
    for (const l of lessons) {
      const found = [...l.sentences, ...(l.dialogues ?? []).flatMap((d) => [d.prompt, d.reply])].find((s) => s.id === id);
      if (found) return found;
    }
    return undefined;
  };
  const turns: GesprekTurn[] = [];
  for (const part of plan.split(' ')) {
    const mark = part[0];
    if (mark === '>' || mark === '*') {
      const id = part.slice(1);
      const said = line(id) ?? line(taalBeId(id));
      if (!said) return [];
      turns.push({ line: said, role: mark === '>' ? 'them' : 'me' });
    } else {
      const chat = (lesson(`l.${part}`) ?? lesson(taalBeId(`l.${part}`)))?.dialogues?.[0];
      if (!chat) return [];
      turns.push({ line: chat.prompt, role: 'them' }, { line: chat.reply, role: 'me' });
    }
  }
  return turns;
}
