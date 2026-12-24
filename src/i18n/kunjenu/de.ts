import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in German (src/content/kunJeNu.ts): the heading, the note, the coach card's line and
 *  the can-do sentences of all eight themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "Was kannst du jetzt?", // nieuw, nalezen // nagelezen AI 28 nov
    kunNote: "Das Niveau bei jedem Satz ist eine Orientierung, kein offizielles Niveau.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "Wie viele „Ich kann …“-Sätze du aus fertigen Themen hast", // nieuw, nalezen // nagelezen AI 28 nov
    kunLuisteren: "Hören", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "Sprechen", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "Lesen", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "Schreiben", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "Gespräche", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "Ich kann mich einem Kollegen vorstellen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "Ich kann fragen, bei wem ich mich melden muss.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.1': "Ich kann sagen, dass ich es nicht verstehe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "Ich kann jemanden bitten, langsamer zu sprechen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "Ich kann die Zahlen bis zwanzig verstehen und sagen.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "Ich kann sagen, wer ich bin und was ich habe.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "Ich kann sagen, was ich muss, darf und will.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.do.1': "Ich kann eine kurze Anweisung wie „Zet het neer“ verstehen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': "Ich kann sagen, dass ich mit einer Aufgabe fertig bin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "Ich kann jemanden bitten, es aufzuschreiben oder zu zeigen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "Ich kann eine Anweisung wiederholen, um zu prüfen, ob ich sie verstanden habe.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.tools.3': "Ich kann sagen, dass ich Niederländisch üben will.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "Ich kann meinen Namen buchstabieren.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "Ich kann sagen, an welchen Tagen ich arbeiten kann.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "Ich kann ein Datum verstehen, wenn ich es höre.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "Ich kann Wörter wie man und maan unterscheiden.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "Ich kann kurze Sätze mit schwierigen Lauten nachsprechen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "Ich kann eine Warnung wie „Pas op!“ verstehen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "Ich kann sagen, dass ich etwas noch nicht gelernt habe.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "Ich kann um Hilfe bitten, wenn etwas zu schwer ist.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "Ich kann fragen, wo der Feuerlöscher hängt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.emergency.2': "Ich kann einen Unfall melden.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "Ich kann sagen, welche Erfahrung ich habe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "Ich kann im Vorstellungsgespräch etwas über mich erzählen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "Ich kann fragen, wie viele Stunden pro Woche ich arbeite.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "Ich kann fragen, ob mein Vertrag befristet oder unbefristet ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.3': "Ich kann sagen, wann ich arbeiten kann und wann nicht.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "Ich kann sagen, welche Diplome und Zertifikate ich habe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "Ich kann sagen, was ich gut kann.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "Ich kann sagen, dass mein Vertrag endet.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "Ich kann fragen, ob mein Urlaubsgeld ausgezahlt wird.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.1': "Ich kann fragen, wer mein Ausbilder im Betrieb ist.", // nieuw, nalezen // nagelezen AI 31 okt
    'kjn.u.stage.2': "Ich kann um Feedback und ein Beispiel bitten.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "Ich kann sagen, wann meine Schicht beginnt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': "Ich kann sagen, dass ich krank bin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.1': "Ich kann sagen, dass meine Lohnabrechnung nicht stimmt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "Ich kann Wörter wie bruto und netto lesen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "Ich kann Urlaub beantragen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "Ich kann sagen, dass mein Kind krank ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "Ich kann anrufen und sagen, wer ich bin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.2': "Ich kann jemanden bitten, mich zurückzurufen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "Ich kann meinem Arbeitgeber eine kurze Nachricht schreiben.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.house.1': "Ich kann Regeln wie „Roken verboden“ lesen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "Ich kann fragen, wo ich rauchen darf.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "Ich kann sagen, dass etwas nicht erlaubt ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "Ich kann Uhrzeiten wie „kwart over vier“ verstehen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "Ich kann sagen, wie viel etwas kostet oder wiegt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "Ich kann Zahlen wie 13 und 30 unterscheiden.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.1': "Ich kann einen Kunden fragen, ob er mit Karte zahlen will.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "Ich kann einem Kunden den Weg im Laden zeigen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.1': "Ich kann fragen, ob eine Antwort stimmt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "Ich kann sagen, dass ich mit einem Menschen sprechen will.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "Ich kann fragen, was ein Wort auf dem Arbeitsauftrag bedeutet.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "Ich kann sagen, was fertig ist und was nicht.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "Ich kann sagen, dass mein Passwort nicht funktioniert.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "Ich kann eine verdächtige E-Mail erkennen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "Ich kann sagen, dass mich etwas beschäftigt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "Ich kann ruhig Nein zu Extraarbeit sagen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "Ich kann fragen, was ich zuerst machen muss.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.1': "Ich kann erklären, was nicht stimmt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': "Ich kann sagen, was ich gehört habe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': "Ich kann rechtzeitig um ein Gespräch bitten.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': "Ich kann bei Feedback um ein Beispiel bitten.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': "Ich kann freundlich sagen, was besser sein kann.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': "Ich kann in einer Teambesprechung eine Frage stellen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "Ich kann in der Pause ein bisschen plaudern.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "Ich kann sagen, dass ich einen Fehler gemacht habe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "Ich kann sagen, dass mir etwas zu weit geht.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.sayings.1': "Ich kann ein paar übliche Redewendungen verstehen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "Ich kann sagen, dass etwas sehr leicht ist (een eitje).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "Ich kann sagen, dass ich ein Recht auf Pause habe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "Ich kann sagen, dass ich mich beschweren will.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "Ich kann sagen, dass ich meinen Pass selbst behalte.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "Ich kann fragen, ob ich etwas anonym melden kann.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "Ich kann sagen, dass sich meine Adresse geändert hat.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "Ich kann fragen, wie hoch die Miete ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "Ich kann sagen, wo es wehtut.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "Ich kann um einen Termin beim Hausarzt bitten.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "Ich kann sagen, dass ich einen Brief nicht verstehe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "Ich kann am Telefon Nein zu einem Betrüger sagen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.1': "Ich kann erzählen, wie ich zur Arbeit komme.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "Ich kann fragen, wo die Bushaltestelle ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "Ich kann fragen, ob ich wählen darf.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.2': "Ich kann sagen, dass ich Widerspruch einlegen will.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.1': "Ich kann kurze Anweisungen im Lager verstehen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "Ich kann sagen, wo etwas steht: links oder rechts.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "Ich kann eine Warnung auf der Baustelle verstehen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "Ich kann nach Werkzeug fragen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "Ich kann sagen, dass es eine Störung gibt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "Ich kann sagen, was mit einem Produkt nicht stimmt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "Ich kann einen Klienten fragen, ob ich helfen darf.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.2': "Ich kann etwas an die Pflegefachkraft weitergeben.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.1': "Ich kann Gäste fragen, was sie trinken möchten.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "Ich kann sagen, dass ich den Küchenchef frage.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.1': "Ich kann fragen, wo die Putzsachen sind.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "Ich kann jemanden warnen, dass der Boden rutschig ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.1': "Ich kann fragen, in welcher Reihe ich anfange.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "Ich kann fragen, ob ein Gewächshaus gespritzt wurde.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.1': "Ich kann fragen, ob noch Strom drauf ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "Ich kann sagen, dass ein Kabel kaputt ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "Ich kann sagen, dass ein Reifen platt ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "Ich kann sagen, dass der Kunde erst einverstanden sein muss.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.1': "Ich kann mich krankmelden und wieder gesund melden.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "Ich kann sagen, was ich noch nicht kann.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "Ich kann sagen, dass ich zuerst halbe Tage arbeite.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "Ich kann sagen, dass mir die Arbeit zu viel wird.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "Ich kann melden, dass ich eine kleine Schnittwunde habe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.1': "Ich kann sagen, dass der Kunde nicht zu Hause ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "Ich kann die Nachbarn bitten, ein Paket anzunehmen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "Ich kann fragen, wer meine Route und meine Zeiten bestimmt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "Ich kann nach der Zahnkelle oder der Kelle fragen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "Ich kann fragen, wo ich mit den Fliesen anfange.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "Ich kann sagen, dass die Wand noch nicht trocken ist.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "Ich kann nach der Handsäge oder dem Akkuschrauber fragen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "Ich kann fragen, wie ich ein Brett befestige.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "Ich kann sagen, dass die Schutzabdeckung kaputt ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "Ich kann fragen, wie oft ich eine Probe nehme.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "Ich kann fragen, ob ich den Sicherungskasten aufmachen darf.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "Ich kann sagen, dass ein Fitting undicht ist.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "Ich kann sagen, dass die Teilekiste fast leer ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "Ich kann fragen, wie fest ein Bolzen sein muss.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "Ich kann sagen, dass an einer Pflanze Schimmel ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "Ich kann fragen, ob eine Tomate reif genug ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "Ich kann sagen, dass die Warnleuchte an ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "Ich kann fragen, wie viel Öl rein muss.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "Ich kann sagen, dass das Gras zu nass ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "Ich kann fragen, welche Äste abmüssen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "Ich kann sagen, dass da Scherben liegen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "Ich kann fragen, ob ich über die Straße gehen darf.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "Ich kann einen Besucher begrüßen und ihm helfen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "Ich kann fragen, für wen ein Paket ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "Ich kann eine Störung melden.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "Ich kann fragen, wohin ein Schreibtisch muss.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "Ich kann fragen, ob ich jemandes Ausweis sehen darf.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "Ich kann über Funk sagen, was ich sehe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "Ich kann 112 anrufen und sagen, was los ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.2': "Ich kann ruhig mit einem wütenden Kunden sprechen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "Ich kann sagen, dass der Kühlraum zu warm ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "Ich kann fragen, ob Nüsse drin sind.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "Ich kann sagen, dass das Etikett nicht stimmt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "Ich kann fragen, wie viel in einen Behälter muss.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "Ich kann dem Fahrer beim Rückwärtsfahren helfen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "Ich kann sagen, dass eine Mülltonne zu schwer ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "Ich kann einem Besucher sagen, wohin sein Müll kommt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "Ich kann sagen, dass die Presse klemmt.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.1': "Ich kann sagen, dass ich ein Kind wickle.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.2': "Ich kann fragen, ob ein Kind schon schläft.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "Ich kann einem Elternteil erzählen, wie der Tag war.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "Ich kann fragen, wer ein Kind abholt.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "Ich kann fragen, in welcher Phase ich bin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "Ich kann fragen, wofür ein Abzug von meinem Lohn ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "Ich kann sagen, dass eine Toilette verstopft ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "Ich kann fragen, wie viel Mittel in den Eimer muss.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "Ich kann den Koch fragen, wie ich etwas schneiden soll.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "Ich kann einen Gast fragen, ob er getrennt zahlen möchte.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "Ich kann einen Klienten fragen, was er anziehen möchte.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "Ich kann der Pflegefachkraft sagen, was ich gesehen habe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "Ich kann einen Kunden nach dem Kassenbon fragen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "Ich kann sagen, dass das Geschäft bald schließt.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "Ich kann einige Wörter über Sicherheitsschilder und Feuer erkennen.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "Ich kann fragen, ob ein Mittel giftig ist.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "Ich kann einen Kollegen bitten, die Leiter festzuhalten.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "Ich kann sagen, dass der Druck zu hoch ist.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "Ich kann bei der Übergabe erzählen, was passiert ist.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "Ich kann sagen, dass ich anders behandelt werde.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "Ich kann um eine Ratenzahlung bitten.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "Ich kann sagen, dass ich ohne Schulung keinen Schubmaststapler fahre.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "Ich kann fragen, wie viel von einem Rohstoff hinein muss.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "Ich kann sagen, was ich gemacht habe.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "Ich kann erzählen, was passiert ist.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': "Ich kann sagen, warum ich zu spät bin.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "Ich kann fragen, warum etwas sein muss.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "Ich kann einem Besucher den Weg zeigen.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "Ich kann ruhig reagieren, wenn ein Kunde sich beschwert.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "Ich kann sagen, dass eine Tränke kaputt ist.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "Ich kann fragen, welche Kuh Medikamente bekommt.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "Ich kann sagen, was ich an einem kranken Tier sehe.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "Ich kann einem Besitzer erzählen, wie es war.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "Ich kann einen Gast fragen, wann ich das Zimmer machen soll.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "Ich kann sagen, wo ich etwas gefunden habe.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "Ich kann einem Besucher freundlich erklären, dass etwas nicht erlaubt ist.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "Ich kann sagen, was ein Kind anhat.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "Ich kann einem Kunden erklären, was ich mache.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.homeinstall.2': "Ich kann sagen, dass der Wasserdruck zu niedrig ist.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.1': "Ich kann sagen, dass ich nicht befugt bin.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.2': "Ich kann fragen, ob ein Auto die Fahrzeugprüfung bestanden hat.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "Ich kann fragen, ob eine Lieferung mit dem Lieferschein übereinstimmt.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "Ich kann sagen, dass eine Maschine zuerst aus sein muss.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "Ich kann sagen, dass der Bestand nicht stimmt.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "Ich kann fragen, was eine Fehlermeldung bedeutet.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "Ich kann sagen, dass mir die Hitze Probleme macht.", // nieuw, nalezen
    'kjn.u.weather.2': "Ich kann fragen, ob die Arbeit bei schlechtem Wetter stattfindet.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "Ich kann sagen, was ich später machen werde.", // nieuw, nalezen
    'kjn.u.future.2': "Ich kann sagen, was ich lieber mache.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "Ich kann fragen, wie ich das Obst pflücken muss.", // nieuw, nalezen
    'kjn.u.field.2': "Ich kann fragen, ob ich Stücklohn oder Stundenlohn bekomme.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "Ich kann sagen, dass meine Lenkzeit um ist.", // nieuw, nalezen
    'kjn.u.truck.2': "Ich kann sagen, wo ich mit einer Panne stehe.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "Ich kann der Schule sagen, dass mein Kind krank ist.", // nieuw, nalezen
    'kjn.u.parent.2': "Ich kann die Lehrerin fragen, wie es meinem Kind geht.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "Ich kann um einen freien Tag für mein Fest bitten.", // nieuw, nalezen
    'kjn.u.feast.2': "Ich kann freundlich Nein zu Alkohol sagen.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "Ich kann einen Termin bei der Gemeinde verschieben.", // nieuw, nalezen
    'kjn.u.caseworker.2': "Ich kann sagen, in welcher Branche ich Arbeit suche.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "Ich kann sagen, woher ich komme und wo ich wohne.", // nieuw, nalezen
    'kjn.u.family.2': "Ich kann etwas über meine Familie erzählen.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "Ich kann im Geschäft fragen, wo etwas ist.", // nieuw, nalezen
    'kjn.u.groceries.2': "Ich kann nach einer anderen Größe fragen.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "Ich kann sagen, wie spät es ist.", // nieuw, nalezen
    'kjn.u.clock.2': "Ich kann ein Datum mit Tag und Monat verstehen.", // nieuw, nalezen
    'kjn.u.clock.3': "Ich kann Zahlen bis tausend verstehen.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "Ich kann sagen, wer jemand ist.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "Ich kann sagen, wo es wehtut.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "Ich kann sagen, wann ich arbeite: am Tag, am Nachmittag oder in der Nacht.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "Ich kann erzählen, was ich in meiner Freizeit gern mache.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "Ich kann beim Arzt sagen, was mir fehlt.", // nieuw, nalezen
    'kjn.u.doctor.2': "Ich kann einen Termin beim Hausarzt machen.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "Ich kann sagen, was in meiner Wohnung kaputt ist.", // nieuw, nalezen
    'kjn.u.findhome.2': "Ich kann fragen, ob ich in Raten zahlen darf.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "Ich kann sagen, dass sich mein Einkommen geändert hat.", // nieuw, nalezen
    'kjn.u.digid.2': "Ich kann sagen, dass ich meinen Code nicht teile.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "Ich kann sagen, dass ich Hilfe brauche.", // nieuw, nalezen
    'kjn.u.safehome.2': "Ich kann fragen, ob ein Gespräch geheim ist.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "Ich kann fragen, was in einer Warnung steht.", // nieuw, nalezen
    'kjn.u.alert.2': "Ich kann sagen, was in einem Notfallpaket ist.", // nieuw, nalezen
  },
};

export default t;
