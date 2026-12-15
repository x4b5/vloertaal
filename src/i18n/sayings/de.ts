import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'So sagt man das',
    tagSaying: 'Redewendung',
    literally: 'Wörtlich:',
    itMeans: 'Es bedeutet:',
  },
  gloss: {
    'u.sayings': 'Redewendungen und Sprichwörter',
    'l.easy': 'Wenn die Arbeit gut läuft',
    'w.eitje': 'sehr leicht',
    'w.eitje.lit': 'ein kleines Ei',
    'w.alseentrein': 'sehr gut, ohne Probleme',
    'w.alseentrein.lit': 'wie ein Zug',
    'w.mouwen': 'kräftig mit der Arbeit anfangen',
    'w.mouwen.lit': 'die Hände aus den Ärmeln',
    'w.handje': 'ein bisschen helfen',
    'w.handje.lit': 'mit einem Händchen helfen',
    'w.knie': 'etwas gut können',
    'w.knie.lit': 'es unter dem Knie haben',
    'w.bakker': 'erledigt, geregelt',
    'w.bakker.lit': 'für den Bäcker',
    's.easy.1': 'Diese kleine Arbeit ist sehr leicht.',
    's.easy.2': 'Die Arbeit läuft sehr gut.',
    's.easy.3': 'Komm, wir packen es an.',
    'c.easy.q': 'Kannst du kurz helfen?',
    'c.easy.a': 'Ja, klar, ich komme.',
    'c.easy.a.why': '„Een handje helpen“ ist eine Bitte um Hilfe: ein Ja und hinkommen.',
    'l.plain': 'Sagen, wie es ist',
    'w.aandebel': 'andere warnen, dass etwas nicht stimmt',
    'w.aandebel.lit': 'an der Glocke ziehen',
    'w.tandvlees': 'sehr müde sein',
    'w.tandvlees.lit': 'auf dem Zahnfleisch gehen',
    'w.deur': 'es sofort sagen, ohne lange Einleitung',
    'w.deur.lit': 'mit der Tür ins Haus fallen',
    'w.blad': 'ehrlich sagen, was man denkt',
    'w.blad.lit': 'kein Blatt vor den Mund nehmen',
    'w.pijpenstelen': 'es regnet sehr stark',
    'w.pijpenstelen.lit': 'es regnet Pfeifenstiele',
    'w.hart': 'nette Worte, die Mut machen',
    'w.hart.lit': 'ein Herz unter den Gürtel',
    's.plain.1': 'Sag Bescheid, wenn es nicht sicher ist.',
    's.plain.2': 'Ich bin wirklich sehr müde.',
    's.plain.3': 'Ich komme gleich zur Sache.',
    'c.plain.q': 'Es regnet sehr stark!',
    'c.plain.a': 'Dann nehme ich heute den Bus.',
    'c.plain.a.why': 'Sehr starker Regen: Im Bus bleibt man trocken.',
    'c.easy': 'Redewendungen: Die Wörter meinen etwas anderes',
    'c.easy.b': 'Hier benutzen die Leute oft Redewendungen, auch bei der Arbeit. Die Wörter sagen das eine, aber sie meinen etwas anderes. „Een eitje“ ist ein kleines Ei, aber es bedeutet: sehr leicht. Du musst selbst keine Redewendungen benutzen. Du verstehst eine Redewendung nicht? Dann frag einfach, was sie bedeutet.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'Was meinst du damit?',
    'c.easy.s': 'Dein Kollege sieht sich die neue Aufgabe an und sagt: „Dat is een eitje!“ Was meint er?',
    'c.easy.o1': 'Die Aufgabe ist sehr leicht.',
    'c.easy.o2': 'Er will ein Ei essen.',
    'c.easy.o3': 'Die Aufgabe ist sehr schwer.',
    'c.easy.w': '„Een eitje“ bedeutet: sehr leicht. Dein Kollege denkt, dass die Aufgabe schnell geht.',
    'c.plain': 'Es direkt sagen',
    'c.plain.b': 'Niederländische Kollegen sagen oft direkt, was sie denken. Manchmal beginnen sie mit einer Redewendung: „Ik neem geen blad voor de mond.“ Das bedeutet: Ich sage ehrlich, was ich denke. Das ist nicht unhöflich gemeint. Du darfst auch ehrlich sagen, was du denkst, auf ruhige Art.',
    'c.plain.p': 'Darf ich ehrlich sagen, was ich denke?',
    'c.plain.s': 'Deine Vorgesetzte sagt: „Ik neem geen blad voor de mond.“ Was meint sie?',
    'c.plain.o1': 'Sie sagt ehrlich, was sie denkt.',
    'c.plain.o2': 'Sie will nicht reden.',
    'c.plain.o3': 'Sie isst ein Blatt.',
    'c.plain.w': '„Geen blad voor de mond nemen“ bedeutet: ehrlich und direkt sagen, was man denkt. Viele Niederländer finden das bei der Arbeit normal.',
    'zg.zeil.lit': 'Hältst du ein Äuglein auf das Segel?',
    'zg.zeil.m': 'Passt du auf, dass alles gut und sicher läuft?',
    'zg.zeil.s': 'Deine Vorgesetzte muss kurz weg. Sie sagt: „Hou je een oogje in het zeil?“ Was meint sie?',
    'zg.zeil.o1': "Pass auf, solange sie weg ist.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Geh ein Boot anschauen.',
    'zg.zeil.o3': 'Mach kurz die Augen zu.',
    'zg.zeil.w': '„Een oogje in het zeil houden“ bedeutet: aufpassen, dass alles gut läuft. Nicht sicher, worauf du achten sollst? Frag sie, bevor sie geht.',
    'zg.lekker.lit': 'Ich fühle mich nicht lecker.',
    'zg.lekker.m': 'Ich fühle mich ein bisschen krank.',
    'zg.lekker.s': 'Ein Kollege ruft dich am Morgen an: „Ik voel me niet lekker.“ Was meint er?',
    'zg.lekker.o1': 'Er fühlt sich krank.',
    'zg.lekker.o2': 'Sein Frühstück hat ihm nicht geschmeckt.',
    'zg.lekker.o3': 'Er ist sehr glücklich.',
    'zg.lekker.w': '„Lekker“ sagt man auch über Essen, aber „niet lekker“ heißt hier: ein bisschen krank. Du kannst es selbst sagen, wenn du dich krankmeldest.',
    'zg.batterij.lit': 'Ich lade mal meinen Akku auf.',
    'zg.batterij.m': 'Ich ruhe mich aus, damit ich wieder Energie habe.',
    'zg.batterij.s': 'Vor ihren freien Tagen sagt deine Kollegin: „Ik ga even mijn batterij opladen.“ Was meint sie?',
    'zg.batterij.o1': 'Sie ruht sich aus.',
    'zg.batterij.o2': 'Ihr Handy ist leer.',
    'zg.batterij.o3': 'Sie arbeitet Überstunden.',
    'zg.batterij.w': 'In dieser Redewendung sind Menschen wie Handys: Nach der Ruhe hast du wieder Energie. Dafür sind freie Tage da.',
    'zg.pluis.lit': 'Etwas ist nicht flauschig.',
    'zg.pluis.m': 'Etwas stimmt nicht, oder man kann ihm nicht trauen.',
    'zg.pluis.s': 'Du erzählst einem Freund von einer Arbeit: kein Vertrag, Lohn bar auf die Hand, und du musst deinen Pass abgeben. Dein Freund sagt: „Er is iets niet pluis.“ Was meint er?',
    'zg.pluis.o1': 'Mit dieser Arbeit stimmt etwas nicht.',
    'zg.pluis.o2': 'Die Arbeit ist weich und angenehm.',
    'zg.pluis.o3': 'Du musst neue Kleidung kaufen.',
    'zg.pluis.w': '„Niet pluis“ bedeutet: nicht in Ordnung, nicht vertrauenswürdig. Kein Vertrag und den Pass abgeben müssen: Das sind Warnzeichen.',
    'zg.oefening.lit': 'Übung gebiert Kunst.',
    'zg.oefening.m': 'Wenn du viel übst, wirst du gut darin.',
    'zg.oefening.s': 'Du findest den Kurs schwer. Deine Lehrerin sagt: „Oefening baart kunst.“ Was meint sie?',
    'zg.oefening.o1': 'Üb weiter, dann wirst du gut darin.',
    'zg.oefening.o2': 'Du musst zu einem Kunstkurs gehen.',
    'zg.oefening.o3': 'Hör auf, es ist zu schwer für dich.',
    'zg.oefening.w': 'Das ist ein Sprichwort: Mit Übung wirst du besser. Das gilt auch für Niederländisch lernen.',
    'zg.zwartwit.lit': "Sorg dafür, dass du es schwarz auf weiß hast.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Sorg dafür, dass du es auf Papier hast, schriftlich.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'Dein Chef verspricht dir mehr Lohn. Deine Kollegin sagt: „Zorg dat je het zwart op wit hebt.“ Was meint sie?',
    'zg.zwartwit.o1': 'Bitte um das Versprechen schriftlich.',
    'zg.zwartwit.o2': 'Bitte um schwarzes und weißes Papier.',
    'zg.zwartwit.o3': 'Frag gar nichts.',
    'zg.zwartwit.w': 'Etwas Schriftliches ist ein Beweis. Bei Lohn, Stunden und deinem Vertrag: Frag danach „zwart op wit“.',
    'zg.temooi.lit': 'Das ist zu schön, um wahr zu sein.',
    'zg.temooi.m': 'Es klingt so gut, dass es wahrscheinlich nicht stimmt.',
    'zg.temooi.s': 'Du bekommst eine Nachricht: „Du hast 1.000 Euro gewonnen! Schick deine Bankdaten.“ Deine Nachbarin sagt: „Dat is te mooi om waar te zijn.“ Was meint sie?',
    'zg.temooi.o1': 'Es ist wahrscheinlich ein Trick.',
    'zg.temooi.o2': 'Du hast Glück: Schick sie schnell.',
    'zg.temooi.o3': 'Die Nachricht ist sehr hübsch.',
    'zg.temooi.w': 'Angebote, die zu gut klingen, sind oft Betrug. Schick nie deine Bankdaten.',
    'zg.haast.lit': 'Eilige Eile ist selten gut.',
    'zg.haast.m': 'Wenn man sich beeilt, geht oft etwas schief.',
    'zg.haast.s': 'Du bist spät dran und willst mit dem Fahrrad über Rot fahren. Dein Kollege sagt: „Haastige spoed is zelden goed.“ Was meint er?',
    'zg.haast.o1': 'Hetz dich nicht: Das ist nicht sicher.',
    'zg.haast.o2': 'Fahr schneller Fahrrad.',
    'zg.haast.o3': 'Nimm nächstes Mal den Zug.',
    'zg.haast.w': 'Dieses Sprichwort bedeutet: Wer sich hetzt, macht oft Fehler. Lieber ein paar Minuten zu spät als ein Unfall.',
    'zg.waagt.lit': 'Wer nicht wagt, der nicht gewinnt.',
    'zg.waagt.m': 'Du musst es versuchen, sonst kannst du es nie schaffen.',
    'zg.waagt.s': 'Du siehst eine Stelle, aber du denkst, dein Niederländisch ist nicht gut genug. Deine Coachin sagt: „Wie niet waagt, die niet wint.“ Was meint sie?',
    'zg.waagt.o1': 'Bewirb dich einfach: Du bekommst sie nur, wenn du es versuchst.',
    'zg.waagt.o2': 'Bewirb dich nicht auf diese Stelle.',
    'zg.waagt.o3': 'Du musst ein Spiel spielen, um zu gewinnen.',
    'zg.waagt.w': 'Dieses Sprichwort sagt dir: Versuch es. Eine Bewerbung kostet wenig, und bei jedem Versuch lernst du etwas.',
    'zg.koning.lit': 'Der Kunde ist König.',
    'zg.koning.m': 'Der Kunde ist sehr wichtig: Hilf ihm gut und freundlich.',
    'zg.koning.s': 'Ein Kunde ist etwas unfreundlich. Dein Vorgesetzter sagt: „De klant is koning.“ Was meint er?',
    'zg.koning.o1': 'Bleib freundlich und hilf dem Kunden gut.',
    'zg.koning.o2': 'Der Kunde ist ein echter König.',
    'zg.koning.o3': 'Bitte den Kunden zu gehen.',
    'zg.koning.w': 'Im Geschäft kommt der Kunde zuerst, darum bleibst du höflich. Ist ein Kunde grob oder bedrohlich? Dann hol deinen Vorgesetzten.',
    'zg.tijdgeld.lit': 'Zeit ist Geld.',
    'zg.tijdgeld.m': 'Zeit ist wertvoll: Verschwende sie nicht.',
    'zg.tijdgeld.s': 'Dein Chef will, dass der Lkw schnell beladen wird. Er sagt: „Tijd is geld.“ Was meint er?',
    'zg.tijdgeld.o1': "Arbeite schnell, verschwende keine Zeit.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Du bekommst Geld, wenn du zu spät kommst.',
    'zg.tijdgeld.o3': 'Die Uhr ist sehr teuer.',
    'zg.tijdgeld.w': 'Diese Redewendung bedeutet, dass Zeit wertvoll ist. Sie ist nie ein Grund für unsichere Arbeit oder Stunden ohne Lohn.',
    'zg.eindjes.lit': 'Es ist schwer, die Endchen zusammenzuknoten.',
    'zg.eindjes.m': 'Es ist schwer, mit dem Geld, das man hat, alles zu bezahlen.',
    'zg.eindjes.s': 'Eine Kollegin sagt: „Het is moeilijk om de eindjes aan elkaar te knopen.“ Was meint sie?',
    'zg.eindjes.o1': 'Sie hat zu wenig Geld für alles.',
    'zg.eindjes.o2': 'Sie kann ihre Schuhe nicht binden.',
    'zg.eindjes.o3': 'Sie lernt nähen.',
    'zg.eindjes.w': 'Das kennen viele. Geldprobleme? Bitte früh um Hilfe, zum Beispiel bei deiner Gemeinde (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Wenn viel los ist", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "etwas schneller arbeiten", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "ein Zähnchen (eines Zahnrads) dazusetzen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "außer Kontrolle geraten", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "aus der Hand laufen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "sich schnell auf etwas Neues einstellen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "schnell den Gang wechseln", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "ohne Probleme laufen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "auf Röllchen laufen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "so wenig wie möglich arbeiten", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "die Käntchen davon ablaufen", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.klokrond': "Tag und Nacht arbeiten, ohne Pause", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "die Uhr rund arbeiten", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Wir müssen etwas schneller arbeiten.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Es gerät außer Kontrolle. Ich brauche Hilfe.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Zum Glück läuft jetzt wieder alles ohne Probleme.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Die Planung hat sich geändert. Kannst du dich schnell umstellen?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Ja, klar. Was soll ich jetzt zuerst machen?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Redewendungen, wenn viel los ist", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Wenn viel los ist, hörst du oft Redewendungen über das Tempo. „Een tandje bijzetten“ bedeutet: etwas schneller arbeiten. „Het loopt uit de hand“ bedeutet: Es gerät außer Kontrolle. Ist es zu viel für dich? Sag es rechtzeitig. Schneller arbeiten darf die Arbeit nie unsicherer machen.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Es wird mir zu viel. Kannst du mir helfen?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Deine Vorgesetzte sagt: „We moeten een tandje bijzetten.“ Was meint sie?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Wir müssen etwas schneller arbeiten.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Wir müssen eine Maschine reparieren.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Wir dürfen früher nach Hause gehen.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "„Een tandje bijzetten“ kommt wahrscheinlich von den Zahnrädern einer Maschine oder eines Fahrrads. Es bedeutet: etwas schneller machen.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Bereit umzustellen, und fragt, was zuerst kommt.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Wenn etwas schiefgeht", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "einen kleinen Fehler machen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "eine kleine Masche fallen lassen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "vergessen wir es, es ist verziehen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "Sand darüber", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "entdeckt werden (eine Lüge oder ein Trick)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "durch den Korb fallen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "zusammen reden, um eine Lösung zu finden", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "die Köpfe zueinander stecken", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "mehr tun, als du darfst", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.boekje.lit': "außerhalb deines Büchleins gehen", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "ein Chaos in Ordnung bringen (oft das Chaos von jemand anderem)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "Schutt wegräumen", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Entschuldigung, ich habe einen kleinen Fehler gemacht.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Lasst uns zusammen reden und eine Lösung finden.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Das entscheide ich nicht selbst. Das wäre mehr, als ich darf.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Es ist gut ausgegangen. Vergessen wir es!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Danke. Nächstes Mal passe ich besser auf.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Nach einem Fehler: „zand erover“", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Jeder macht bei der Arbeit Fehler. Sag es sofort und entschuldige dich. Oft ist die Antwort eine Redewendung: „Zand erover.“ Das bedeutet: Es ist verziehen, vergessen wir es. „Een steekje laten vallen“ bedeutet: einen kleinen Fehler machen. Du musst dich hier für einen Fehler nicht schämen. Ihn zu verstecken ist schlimmer.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Entschuldigung, das war mein Fehler.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': "Du hast einen Fehler gemacht und dich entschuldigt. Deine Vorgesetzte sagt: „Zand erover.“ Was meint sie?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "Es ist verziehen, vergessen wir es.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Du musst den Boden fegen.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Sie ist noch böse auf dich.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "„Zand erover“ bedeutet: Wir reden nicht mehr darüber. Dein Fehler ist verziehen.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Bedankt sich und verspricht, besser aufzupassen.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};

export default t;
