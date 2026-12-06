/**
 * The closing lines of the tips in Dutch, for the coach's line (src/lib/coachDutch.ts), by the
 * ids the help languages use for them (src/lib/tipText.ts): a tip's Dutch text ends with one, and
 * a lesson cuts it off as it does in every language. The wording is the work-rules track's
 * (src/content/regels/disclaimer.ts). The Belgian course swaps in the Belgian line.
 */
export const closingsNl: Readonly<Record<string, string>> = {
  'be.closing.advice.nl': 'Algemene informatie. Vraag voor jouw situatie je werkgever, een vakbond of het Juridisch Loket.',
  'be.closing.abuse.nl': 'Algemene informatie. Vraag hulp bij een vakbond, het Juridisch Loket of FairWork.',
  'be.closing.advice': 'Algemene informatie. Vraag voor jouw situatie je werkgever, een vakbond of het justitiehuis (gratis juridisch advies).',
  'be.closing.abuse': 'Algemene informatie. Vraag hulp bij een vakbond, het justitiehuis (gratis juridisch advies) of Payoke.',
};
