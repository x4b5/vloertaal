import type { CultureTranslation } from '../culture/types';

/** Learning mechanics (G4 r1): speaking without a microphone, picture choice, build feedback, and why a chat reply fits (src/content/chatWhy.ts). */
const t: CultureTranslation = {
  ui: {
    sayAloud: "Pas besoin de micro. Dis-le à voix haute, puis continue.",
    micRetry: "Réessayer le micro",
    micFailed: "Le micro n’a pas marché. Dis-le à voix haute, puis continue.",
    micRefused: "L’appli n’a pas l’autorisation d’utiliser ton micro. Tu peux l’activer.", // nieuw, nalezen // nagelezen AI 15 dec
    micTurnOn: "Active le micro", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIos: "Touche « ••• » ou « aA » dans la barre d’adresse › Réglages du site web › Micro › Autoriser. Ou : Réglages › Apps › Safari › Micro. Puis touche le bouton ci-dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIosOther: "Touche l’icône à gauche de l’adresse web › Autorisations › Micro › Autoriser. Ou : Réglages › Apps › {app} › Micro. Puis touche le bouton ci-dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroid: "Touche l’icône à gauche de l’adresse web › Autorisations › Micro › Autoriser. Puis touche le bouton ci-dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroidApp: "Appuie longtemps sur l’icône de Vloertaal sur ton écran d’accueil › Infos sur l’appli › Autorisations › Micro › Autoriser. Puis touche le bouton ci-dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsDesktop: "Clique sur l’icône à gauche de l’adresse web › Micro › Autoriser. Puis clique sur le bouton ci-dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    whichPicture: "C’est quelle image ?",
    sayAloudInstead: "Dis-le plutôt à voix haute",
    wordsPractised: "Mots pratiqués",
    reviewComplete: "Révision terminée !",
    // "Meer Nederlands, buiten de app" (src/content/moreDutch.ts), 14 December 2026.
    moreDutch: "Plus de néerlandais, en dehors de l’appli", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchHint: "Entraîne-toi un peu chaque jour, aussi en dehors de l’appli.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLibrary: "La bibliothèque : demande s’il y a un café des langues. Là, tu parles néerlandais avec d’autres personnes. Ou demande un partenaire de langue : quelqu’un qui s’entraîne avec toi.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchIkdoemee: "Sur ce site, tu trouves des activités en Flandre. Vous marchez, cuisinez ou parlez ensemble. C’est comme ça que tu pratiques le néerlandais.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchMusic: "La musique : écoute des chansons en néerlandais. Chante avec, même si tu ne comprends pas tout.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchFilms: "Films et séries : mets les sous-titres en néerlandais. Comme ça, tu entends et tu lis les mots en même temps.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchBooks: "Livres pour enfants : lis un livre pour enfants. Les phrases sont courtes et les mots sont faciles.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLetters: "Une appli gratuite pour les lettres difficiles. Tu prends une photo de la lettre. L’appli dit avec des mots simples ce qui est écrit. Cache d’abord ton nom et ton adresse.", // nieuw, nalezen // nagelezen AI 15 dec
  },
  gloss: {
    'c.hello.a.why': "À un au revoir, on répond par un au revoir.",
    'c.people.a.why': "La question demande un nom. Cette réponse en donne un.",
    'c.arrive.a.why': "On te demande pourquoi tu viens : cette réponse dit que tu es une nouvelle recrue et que tu commences aujourd’hui.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.understand.a.why': "Pas compris ? C’est normal de demander à réentendre.",
    'c.translate.a.why': "Le petit mot n’est pas encore clair, alors on le traduit d’abord.",
    'c.understood.a.why': "Redire la tâche permet de vérifier que la consigne est claire.",
    'c.keeplearning.a.why': "Demander à parler néerlandais, c’est bien : la pratique aide.",
    'c.gear.a.why': "La question parle du casque : oui, il est sur la tête.",
    'c.danger.a.why': "En cas d’accident, on appelle d’abord le 112.",
    'c.alarm.a.why': "On demande si tout le monde est sorti : cette réponse dit qui manque encore.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.accident.a.why': "On demande ce qui s’est passé : cette réponse dit ce qui s’est passé et comment il va.",
    'c.notyet.a.why': "On te dit “essaie” : la réponse sûre, c’est de demander qu’on te montre d’abord.",
    'c.things.a.why': "La question demande où. Cette réponse donne un endroit.",
    'c.directions.a.why': "À gauche ou à droite ? Cette réponse en choisit un et dit où.",
    'c.shift.a.why': "Le service commence quand ? Cette réponse donne le jour et l’heure.",
    'c.sick.a.why': "Malade, ça veut dire rester à la maison, et le dire.",
    'd.speakup.a.why': "On demande si quelque chose ne va pas : un oui honnête, c’est bien.",
    'd.agree.a.why': "On a le droit de dire non. Proposer un autre jour aide.",
    'd.task.a.why': "On demande si c’est fini : cette réponse dit presque, et combien de temps encore.",
    'd.clear.a.why': 'On demande si c’est clair : d’abord oui, puis la seule question.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.a.why': "Une référence, c’est un ancien patron qui peut parler de ton travail.",
    'c.interview.a.why': "Dans un entretien d’embauche, c’est l’expérience de travail qui compte.",
    'c.findwork.a.why': "La question demande quel travail. Cette réponse le nomme.",
    'c.contract.a.why': "Un oui et une question sur l’heure : c’est clair et motivé.",
    'c.agency.a.why': "On pose une question sur les heures : oui, et la réponse dit quand et comment.",
    'c.bsn.a.why': "Un employeur peut demander à voir une pièce d’identité, comme un passeport.",
    'c.housing.a.why': "L’argent retiré du salaire doit être convenu par écrit.",
    'c.payslip.a.why': "Des heures qui manquent sur la fiche de paie, il faut le signaler.",
    'c.extra.a.why': "Les heures sup sont notées, pour pouvoir les vérifier sur la fiche de paie.",
    'c.phone.a.why': "Pas de téléphone près des machines : les messages attendent la pause.",
    'c.smoking.a.why': "Les pauses sont à heures fixes, pas avant.",
    'c.clock.a.why': "Pointer pour quelqu’un d’autre est interdit.",
    'c.hygiene.a.why': "Charlotte sur la tête, bijoux enlevés : des règles pour une nourriture propre.",
    'c.smalltalk.a.why': "La question parle du week-end : une seule chose suffit.",
    'c.mistakes.a.why': "À un compliment, on répond merci.",
    'c.respect.a.why': "Le harcèlement, il faut le dire, pour que quelqu’un puisse aider.",
    'c.gossip.a.why': "Ne pas participer aux ragots garde la confiance dans l’équipe.",
    'c.boundaries.a.why': "Une blague qui fait mal, on peut l’arrêter, clairement.",
    'c.health.a.why': "Une pause protège la santé, alors on la prend.",
    'c.rights.a.why': "On ne signe jamais un licenciement tout de suite. D’abord, on demande conseil.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.mustmay.a.why': "Volontaire veut dire qu’on peut choisir : travailler le samedi n’est pas nécessaire.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.leave.a.why': "Quand ? Cette réponse donne un mois et la durée.",
    'c.illness.a.why': "Les détails médicaux sont pour le médecin du travail, pas pour le patron.",
    'c.warning.a.why': "Un employeur peut copier un passeport, pas le garder.",
    'c.gethelp.a.why': "Dire clairement ce qui ne va pas leur permet d’aider.",
    'c.callin.a.why': "De retour quand ? Cette réponse donne un jour.",
    'c.texting.a.why': "Une réponse rapide dans l’appli aide le planning.",
    'c.certs.a.why': "Un non honnête, avec l’envie d’apprendre : une bonne réponse.",
    'c.diploma.a.why': "Dire oui à une formation et demander qui paie, c’est normal.",
    'c.doctor.a.why': "Le service de garde des médecins doit savoir qui est malade et ce qui ne va pas.",
    'c.insurance.a.why': "Le nom de l’assureur est sur la carte d’assurance maladie.",
    'c.letters.a.why': "La déclaration d’impôts est à faire avant le 1er mai.",
    'c.scams.a.why': "Une banque ne demande jamais un code PIN. Raccrocher, c’est bien.",
    'c.bike.a.why': "Comment ? Cette réponse donne le moyen de transport et la durée.",
    'c.transit.a.why': "Pas le train : cette réponse nomme le bus à la place.",
    'c.ww.a.why': "L’allocation chômage (WW), il faut la demander tout de suite.",
    'c.newjob.a.why': "Un numéro de téléphone leur permet de rappeler.",
    'c.tools.a.why': "Où ? Cette réponse donne l’endroit : dans la camionnette.",
    'c.site.a.why': "Sur un toit, la protection contre les chutes passe toujours en premier.",
    'c.line.a.why': "Ça va comment ? Cette réponse dit comment, et nomme le problème.",
    'c.quality.a.why': "Pourquoi mis de côté ? Cette réponse donne le défaut.",
    'c.client.a.why': "Un résident demande de l’aide : un oui poli, avec “u”.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.privacy.a.why': "Les médicaments, c’est pour le personnel formé : c’est l’infirmière qui les donne.",
    'c.kitchen.a.why': "Une allergie, c’est sérieux : le chef doit le savoir.",
    'c.service.a.why': "On demande l’addition : un oui court, et on y va.",
    'c.cleaning.a.why': "Fini ? Cette réponse dit presque, et combien il en reste.",
    'c.cleansafe.a.why': "Un sol mouillé est glissant : prévenir aide.",
    'c.shelves.a.why': "On demande où : cette réponse nomme le rayon et aide.",
    'c.checkout.a.why': "On demande si on peut payer par carte : un oui aimable.",
    'c.counting.a.why': "On demande combien : cette réponse donne le nombre et le vérifie chiffre par chiffre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.hours.a.why': "On demande l’heure : cette réponse donne une heure.",
    'c.measures.a.why': "On demande la longueur : cette réponse donne une longueur.",
    'c.aihelp.a.why': "On demande qui l’a écrit : un oui honnête qui nomme l’aide.",
    'c.aiprivate.a.why': "On demande de mettre des noms dans un chatbot : cette réponse dit non, et pourquoi.",
    'c.aifake.a.why': "Un nouveau numéro demande de l’argent : cette réponse vérifie d’abord.",
    'c.aiplan.a.why': "Une appli a fait le planning : cette réponse demande à parler à une personne.",
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'c.harvest.a.why': "On demande combien de rangées : cette réponse donne un nombre, et ce qui reste.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.a.why': "Elle vient d’être traitée : cette réponse dit “pas encore” et pourquoi.", // nagelezen (2e lezing) // nagelezen AI ronde 3 // nagelezen AI 22 nov
    // nagelezen (2e lezing): why the chat replies of the new lessons fit (30 October 2026).
    'c.details.a.why': "On demande le nom de famille : cette réponse le donne et propose de l’épeler.", // nagelezen AI 22 nov
    'c.dates.a.why': "On demande la date : cette réponse donne le jour et la date.", // nagelezen AI 22 nov
    'c.permit.a.why': "Dire non, ça va si tu donnes une raison. Proposer un autre jour, ça aide.", // nagelezen AI 22 nov
    'c.kids.a.why': "On demande pourquoi : cette réponse donne la raison, la crèche a appelé.", // nagelezen AI 22 nov
    'c.body.a.why': "On demande où tu as mal : cette réponse dit l’endroit et la cause.", // nagelezen AI 22 nov
    'c.jobends.a.why': "Le logement va avec le travail : cette réponse demande quel est le préavis.", // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026), why the chat replies fit: nieuw, nalezen.
    'c.workorder.a.why': "Un mot n’est pas clair : demander avant de commencer, c’est la bonne réponse.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.a.why': "On demande si tout est fini : cette réponse dit ce qui ne l’est pas, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.a.why': "On demande pourquoi : cette réponse donne la raison, les yeux doivent être protégés.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.a.why': "Un travail sur une lampe : cette réponse demande d’abord si le courant est coupé.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.a.why': "On demande de changer les pneus : un oui, et une question sur où ils sont.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.a.why': "Du travail en plus : le client doit d’abord être d’accord, donc cette réponse demande au chef.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.a.why': "On demande quand : cette réponse donne le jour, et la convention passe d’abord.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.a.why': "Le retour n’est pas encore clair : demander qu’on montre, c’est une bonne réponse.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.a.why': "On parle du vote : un oui, et les deux choses à prendre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.a.why': "La police demande la pièce d’identité : la montrer et demander ce qui se passe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.a.why': "On demande si la connexion marche : cette réponse dit non, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.a.why': "On pose une question sur le lien : un oui honnête, et un appel au service informatique.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.mychoice.a.why': "On demande les points forts : cette réponse en nomme un, avec un exemple.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.a.why': "On demande le projet : cette réponse nomme la bbl et ce que ça veut dire.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.a.why': "On demande s’il est envoyé : pas encore, il est d’abord vérifié.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.a.why': "On propose de payer plus tard : un non poli, avec la raison.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.a.why': "On propose un cachet : un non poli, avec la raison.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.newcolleague.a.why': "“Je crois”, ce n’est pas encore sûr : demander à voir permet de vérifier que ça marche.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.explain.a.why': 'On demande ce qui ne va pas : cette réponse dit quoi, et ce qu’il faut.', // nieuw, nalezen // nagelezen AI 22 nov
    'd.listen.a.why': 'Tu ne sais pas si c’est une blague : demander vaut mieux que deviner.', // nieuw, nalezen // nagelezen AI 22 nov
    'd.bodylang.a.why': "On te demande si tu es en colère : tu dis non, et tu expliques ton air sérieux.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.handsigns.a.why': "On te demande les gestes : le plus important tout de suite, le reste plus tard.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.calm.a.why': 'On demande pourquoi ce n’est pas fini : une raison dite calmement, et ce qui passe d’abord.', // nieuw, nalezen // nagelezen AI 22 nov
    'd.talkintime.a.why': 'Quelqu’un demande un moment : un oui, et une question pour qu’il puisse raconter.', // nieuw, nalezen // nagelezen AI 22 nov
    'd.reachable.a.why': 'Tu rappelles après un appel manqué : un bonjour, et pourquoi tu appelles.', // nieuw, nalezen // nagelezen AI 22 nov
    'd.getfeedback.a.why': 'On te propose un feedback : un oui, et que tu veux bien faire.', // nieuw, nalezen // nagelezen AI 22 nov
    'd.givefeedback.a.why': 'On te demande ce que tu penses du travail : d’abord ce qui est bien, puis ce qui peut être mieux.', // nieuw, nalezen // nagelezen AI 22 nov
    'd.meeting.a.why': 'On demande s’il y a des questions : cette réponse en pose une, sur le planning.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.a.why': "On demande pourquoi on nettoie la ligne : le produit suivant est sans noix.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.a.why': "On demande si le colis est pour eux : oui, puis la signature.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.a.why': "On demande une tournée de plus : non, car la pause passe d’abord.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.a.why': "On demande la largeur : un chiffre avec son unité, et tu le notes.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.a.why': "On demande où va le bois : un endroit, et où il se trouve.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.a.why': "On demande ce qui s’est passé : oui, et quoi, et pendant combien de temps.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.a.why': "On demande comment il va : ce que tu vois, et que c’est nouveau.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.a.why': "On demande de soulever une personne : pas sans aide, d’abord le lève-personne.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.a.why': "On demande des verres propres : oui, et quand ils arrivent.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.a.why': "Un ordre du chef : tu le répètes, pour qu’il sache que tu as entendu.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.a.why': "On demande si le bureau est fait : non, avec la raison.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.a.why': "On demande pour un chiffon : non, car le rouge est pour les toilettes.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.a.why': "On demande du lait : pas “non”, mais aller voir dans la réserve.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.a.why': "Un client en colère : des mots calmes, et un collègue arrive.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.a.why': "On demande lesquelles cueillir : la couleur dit ce qui est mûr.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.a.why': "Un orage arrive : arrêter et rentrer, c’est le choix sûr.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.a.why': "On demande si ça rentre : non, et mesurer encore avant de forcer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.a.why': "On demande de le prendre : pas encore, le métal chaud doit refroidir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.a.why': "On demande ce que tu entends : quelle pièce, et ce qu’elle fait.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.a.why': "On demande de commencer le travail : pas encore, car la voiture est électrique.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a.why': "On demande comment tu vas : un oui court, et que tu y vas doucement.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a.why': "On demande comment tu vas : un “pas très bien” honnête, c’est bien.", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'c.picking.a.why': "On demande quel emplacement : l’allée et la case.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.loading.a.why': "On demande si la palette est prête : non, et ce qu’il faut encore.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.a.why': "On demande si la camionnette va bien : non, et ce qui est cassé.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.a.why': "On demande où tu es : l’endroit, et combien de retard tu auras.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'c.howto.a.why': "On demande si tu sais comment : non, pas encore, dit honnêtement.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mayask.a.why': "On demande si tu as une question : oui, et d’abord s’il y a le temps.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.whereis.a.why': "On demande si tu trouves : non, et une demande de montrer du doigt.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'c.putdown.a.why': "On te demande de tenir quelque chose : oui, et où le poser.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.a.why': "On demande si la porte est fermée : non, et on la ferme maintenant.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.a.why': "On demande s’il est plein : oui, et on le vide.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.a.why': "On te demande de le faire maintenant : oui, et ce qui vient après.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Tegels, stuc en verf", a new sector unit of Bouw (u.afbouw, 20 November 2026).
    'c.tiletools.a.why': "On demande où est le malaxeur : un endroit, et ce qui est tout près.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.a.why': "On demande où commencer : au milieu, sur la ligne d’axe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.a.why': "On demande si le mur est sec : non, et combien de temps attendre.", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint, l.prep, "Metselen, hout en vastmaken", three lessons of Rekenen and "Machines en gereedschap" (20-21 November 2026).
    'c.shapes.a.why': "On demande si c’est un carré : non, un rectangle, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.a.why': "On demande combien de degrés : le chiffre, et de quoi c’est la moitié.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.a.why': "On demande la taille du sol : le calcul, et la réponse.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.a.why': "On demande quel pinceau : le large pour le mur, le petit pour les coins.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.a.why': "On demande si on peut peindre : non, et ce qui vient d’abord.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.a.why': "On demande combien de briques il reste : une palette, et que c’est assez.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.a.why': "On demande à quelle hauteur doit être le rang : où on peut le voir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.a.why': "On demande quelle scie : la scie à dos, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.a.why': "On demande si l’angle est droit : oui, et comment on le sait.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.a.why': "On demande où est la perceuse : un endroit, et qu’elle est presque pleine.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.a.why': "On demande comment fixer l’étagère : avec quoi, et combien.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.a.why': "On demande pourquoi elle s’arrête : le capteur, et ce qu’il ne voit pas.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.a.why': "On demande tous les combien : une fois par heure, et où le noter.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.a.why': "On demande combien par carton : le nombre, et où c’est écrit.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.a.why': "On demande quand : le jour de la semaine, et le moment dans ce jour.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'c.wiring.a.why': "On demande quel fil va où : la même couleur avec la même couleur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.a.why': "On demande si on peut l’ouvrir : non, et qui le fait.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.a.why': "On demande si ça fuit encore : un peu, et ce qu’on fait pour ça.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.a.why': "On demande pourquoi c’est coupant : il y a encore une bavure.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'c.assembly.a.why': "On demande quelle étape : le numéro, et où regarder.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.a.why': "On demande à quel point serrer : jusqu’au clic de la clé.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.a.why': "On demande si on peut se mettre là : non, jamais, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.a.why': "On demande si c’est bon : non, et ce qui ne va pas.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'c.sowing.a.why': "On demande à quelle profondeur : la profondeur, et pas plus.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.a.why': "On demande si elle est mûre : non, trop verte, et quoi faire.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.a.why': "On demande pourquoi il fait chaud : l’écran et les ouvrants sont fermés.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.a.why': "On demande si on peut la tuer : non, et pourquoi elle aide.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.a.why': "On demande s’ils doivent être changés : oui, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.a.why': "On demande combien : les litres, et comment contrôler.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.a.why': "On demande s’il doit être changé : oui, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.a.why': "On demande ce qu’il faut faire : regarder le bon de travail.", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
    'c.mowing.a.why': "On demande si on peut la prendre : oui, et ce qu’il faut faire d’abord.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a.why': "On demande quelles branches : seulement les mortes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a.why': "On demande à quelle hauteur : jusqu’à la corde, pas plus bas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a.why': "On demande si on peut : pas encore, et ce qui vient d’abord.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a.why': "On demande si c’est une mauvaise herbe : non, et quoi en faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a.why': "On demande où elle va : l’endroit dans le parterre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a.why': "On demande si on peut traverser : non, attendre, et pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a.why': "Un habitant demande quand : on ne sait pas, et qui le sait.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.a.why': "Un visiteur a rendez-vous : un moment, on appelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.a.why': "On demande où va le manteau : l’endroit, et où il se trouve.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a.why': "On demande pour qui c’est : le service, et l’étage.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a.why': "On demande à quelle heure : l’heure, et ce qu’il faut faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a.why': "On demande pourquoi il fait froid : ce qui est en panne, et quand l’aide arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.a.why': "On demande si ça bipe : oui, et pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a.why': "On demande où ça va : le bureau, et où regarder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a.why': "On demande s’il y a quelqu’un : non, et ce qu’on fait maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.a.why': "On demande si on a vu quelque chose : oui, quoi, et où.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.a.why': "On demande à entrer sans carte : on regrette, pas sans carte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a.why': "On demande ce qu’on voit : qui, où, et ce qu’on fait.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.a.why': "On demande ce qui va dans le rapport : quoi, où et quand.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a.why': "On demande si tout le monde est sorti : non, combien manquent.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a.why': "On demande où est le défibrillateur : l’endroit, et ce qu’il y a à côté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a.why': "On demande si on peut fouiller un sac : non, et qui fait ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a.why': "On demande pourquoi pas : la raison, dite calmement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a.why': "On demande pour une montre : non, et la règle derrière.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a.why': "On demande si ça peut aller ensemble : non, et pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a.why': "On demande pourquoi ça bipe : la cause, et quoi faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a.why': "On demande quoi faire : à qui le montrer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a.why': "On demande combien : le poids, et où regarder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a.why': "On demande quelle date : quand, et où regarder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a.why': "On demande si c’est propre : pas encore, et ce qui reste à faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a.why': "On demande pourquoi : pour savoir que la nourriture est sûre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a.why': "On demande si on peut monter à l’arrière : non, et où monter.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a.why': "On demande de l’aide : oui, où on se trouve, et quoi faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.a.why': "On demande où ça va : la poubelle, et pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a.why': "On demande quoi faire après une coupure : laver, et le dire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a.why': "On demande où ça va : le conteneur, et où il se trouve.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a.why': "On demande ce qu’il y a dedans : on ne sait pas, alors on le met de côté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.a.why': "On demande si on peut regarder : non, et ce qui vient d’abord.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a.why': "On demande si on peut passer : seulement si le conducteur voit la personne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.a.why': "On demande quand : l’heure, et où c’est noté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a.why': "On demande s’il peut en avoir : non, pourquoi, et où regarder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a.why': "On demande si elle dort : oui, depuis quand, et qu’on va vérifier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.a.why': "On demande si l’enfant peut jouer : oui, où, et quoi ensuite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a.why': "On demande qui vient chercher : la personne, et qu’elle est sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a.why': "On demande si elle est tombée : oui, ce qu’elle a, et qui on appelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.a.why': "On demande comment il va : ce qu’on voit, et ce qu’on fait.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.a.why': "On demande si on peut sortir sans collègue : oui, mais en prévenant d’abord un collègue.", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and the uitzendbureau (23 November 2026).
    'c.sanitary.a.why': "On demande si c’est fini : pas encore, et pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a.why': "On demande combien il en reste : le nombre, et quand on aura fini.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.a.why': "On dit d’en mettre plus : non, plus n’est pas mieux, et ce qu’on utilise.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.a.why': "On demande si on travaille seul : oui, et on enverra un message.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.a.why': "On demande de couper : oui, chef, et une question sur comment.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.a.why': "On demande si c’est sans gluten : pas sûr, alors on regarde la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.a.why': "On demande où est le plat : au passe, et on l’apporte maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.a.why': "On demande à payer séparément : oui, et on va chercher le terminal de paiement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.a.why': "Le résident dit non : c’est d’accord, et on propose autre chose.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.a.why': "On demande s’il y a quelque chose de spécial : oui, et quoi exactement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a.why': "On demande qui est là : un bonjour, qui on est, et est-ce que je peux entrer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.a.why': "On demande de le faire sans aide : oui, avec le drap de glisse, et on va le chercher.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.a.why': "On demande à rapporter un article : oui, et une question sur le ticket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a.why': "On demande si c’est fini : presque, et ce qui reste à faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.a.why': "On demande à regarder dans le sac : oui, et on montre le ticket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.a.why': "On demande à entrer : désolé, c’est fermé, et quand ça rouvre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.a.why': "On demande de commencer ailleurs : oui, et une question sur l’heure.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.a.why': "On dit que la mission s’arrête : d’accord, et on demande un autre travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.a.why': "On parle d’une retenue : on demande si c’est permis, et on vérifie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaking.a.why': "On demande ce qui s’est passé : tu dis honnêtement ce qui est tombé, et que c’est cassé.", // nieuw, nalezen
    'c.agencyhome.a.why': "On dit de partir bientôt : c’est court, et on demande d’abord conseil.", // nieuw, nalezen // nagelezen AI 28 nov
    // The basis units at four lessons (23 November 2026).
    'c.roster.a.why': "On dit que le planning a changé : d’accord, et quel jour.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a.why': "On demande la pause déjeuner : l’heure, et combien de temps.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a.why': "Quelqu’un va s’évanouir : on l’allonge, et on va chercher de l’aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.a.why': "On demande s’il réagit : non, il ne réagit pas.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'c.lift.a.why': "On te demande de soulever ensemble : oui, et vous comptez pour soulever en même temps.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a.why': "On demande si quelqu’un est blessé : non, mais ça a failli mal tourner.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vacancy.a.why': "On demande pourquoi on appelle : l’offre d’emploi, et est-ce qu’elle est encore libre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.a.why': "On dit non : une réponse calme, et on demande pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.a.why': "On dit que le titre de séjour expire bientôt : on en demande tout de suite un nouveau.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.a.why': "On demande où on habite : un nouveau logement, et la nouvelle adresse.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.a.why': "On demande le matricule : où il est sur la fiche de paie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a.why': "On dit que l’argent arrive plus tard : on le veut sur papier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.a.why': "On propose de partir en mai : on préfère juillet, et on dit pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.a.why': "On demande pour le congé de naissance : oui, et quand.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a.why': "On demande si ça va : non, et est-ce qu’on peut rentrer ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.a.why': "On demande une déclaration : oui, et une copie pour soi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.a.why': "On dit de rester jusqu’à ce que la dette soit payée : ce n’est pas permis, on demande de l’aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.a.why': "On propose de parler : oui, mais pas là où le patron peut entendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.a.why': "On demande qui conduit : c’est moi, et l’heure où je passe prendre l’autre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.a.why': "On demande pourquoi on est en retard : le train, et on a envoyé un message.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.a.why': "On demande si on a oublié quelque chose : encore un coup d’œil à la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.a.why': "On demande qui part en dernier : oui, tout est éteint et la porte est fermée à clé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.a.why': "On demande pourquoi on n’était pas là : malade, et on a appelé les deux.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.a.why': "On demande les projets : d’abord le diplôme, ensuite le travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.a.why': "Une nouvelle voisine dit bonjour : un plaisir de faire connaissance, et on donne son nom.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.a.why': "On demande si on vient : oui, et on veut parler à l’enseignant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.a.why': "On demande une photo pour internet : un non poli.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a.why': "On demande pour une nouvelle appli : d’abord demander au service informatique.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'c.safetysigns.a.why': "On demande ce que veut dire un panneau : attention, quel est le danger et ce qu’il ne faut pas faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a.why': "On demande si c’est toxique : on ne devine pas, on vérifie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.a.why': "On annonce un feu : il est petit, alors on va chercher l’extincteur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.a.why': "On demande qui reste dehors : moi, et quelle est ma tâche.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'c.height.a.why': "On demande de tenir l’échelle : oui, et jusqu’à quand.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vog.a.why': "On demande la VOG : pas encore, et ce qu’on attend.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Operator in de procesindustrie" (23 November 2026).
    'c.plantround.a.why': "On demande pourquoi il y a une alarme : ce qui est trop haut, et où.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a.why': "On demande si on peut démarrer : non, il y a encore un cadenas dessus.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a.why': "On demande ce qui s’est passé : la panne, et où c’est noté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a.why': "On demande pour le téléphone : non, à cause du danger ici.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'c.debthelp.a.why': "On dit que la facture n’est pas payée : oui, et on demande un plan de paiement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.a.why': "On dit qu’il y a une enveloppe bleue : merci, et on l’ouvre tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.a.why': "On demande si ça va : non, et on va le signaler.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.a.why': "On demande pourquoi on est membre : le syndicat nous défend.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.a.why': "On demande pour ramasser les éclats à la main : non, avec la balayette et la pelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a.why': "On demande si le lot est approuvé : pas encore, le labo le teste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a.why': "On demande pour la visite : presque tout, et une question.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a.why': "On demande de conduire le chariot à mât rétractable : non, pas de formation pour ça.", // nieuw, nalezen // nagelezen AI 28 nov
    // four new lessons (27 November 2026).
    'd.appraisal.a.why': "On demande l’objectif : une chose claire qu’on veut apprendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.a.why': "On demande pour le formulaire : presque, et où signer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.a.why': "On demande le nom et le numéro : le nom, et une demande de rappel.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.a.why': "On demande la dernière visite : quand, et on demande un contrôle.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Zeg dat het klaar is" (src/content/patterns.ts PAST_LINES): the course lines said as done.
    's.handover.1.past': "J’ai rangé mon poste.", // nieuw, nalezen // nagelezen AI 15 dec
    's.handover.3.past': "J’ai signalé au patron que j’avais fini.", // nieuw, nalezen // nagelezen AI 15 dec
    's.checklist.1.past': "J’ai tout coché sur la liste de contrôle.", // nieuw, nalezen // nagelezen AI 15 dec
    's.workorder.3.past': "J’ai préparé le matériel.", // nieuw, nalezen // nagelezen AI 15 dec
    's.parcel.1.past': "J’ai scanné chaque colis.", // nieuw, nalezen // nagelezen AI 15 dec
    's.faults.1.past': "J’ai signalé la panne.", // nieuw, nalezen // nagelezen AI 15 dec
    's.report.1.past': "J’ai écrit un rapport sur l’incident.", // nieuw, nalezen // nagelezen AI 15 dec
    's.observing.3.past': "Je l’ai écrit dans le dossier de soins.", // nieuw, nalezen // nagelezen AI 15 dec
    's.privacy.2.past': "Je l’ai transmis à l’infirmière.", // nieuw, nalezen // nagelezen AI 15 dec
    's.sick.3.past': "J’ai appelé le médecin.", // nieuw, nalezen // nagelezen AI 15 dec
    's.illness.1.past': { m: "Je me suis déclaré malade.", f: "Je me suis déclarée malade.", x: "J’ai signalé que je suis malade." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.service.3.past': "J’ai débarrassé la table.", // nieuw, nalezen // nagelezen AI 15 dec
    's.rounds.3.past': "J’ai remis du savon.", // nieuw, nalezen // nagelezen AI 15 dec
    's.plantround.3.past': "J’ai noté la valeur.", // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.2.past': "J’ai travaillé huit heures aujourd’hui.", // nieuw, nalezen // nagelezen AI 15 dec
    's.bike.1.past': { m: "Je suis venu au travail à vélo.", f: "Je suis venue au travail à vélo.", x: "J’ai pris le vélo pour venir au travail." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.carpool.3.past': { m: "Je suis descendu à la gare.", f: "Je suis descendue à la gare.", x: "J’ai quitté la voiture à la gare." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.1.past': "J’ai commencé à sept heures et demie (7 h 30).", // nieuw, nalezen // nagelezen AI 15 dec
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'c.donetoday.a.why': "On demande si le sol est fait : oui, et ce que tu as fait d’autre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a.why': "On demande qui l’a vu : toi, et tu l’as déjà signalé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a.why': "On demande où tu étais : malade, et tu as appelé à sept heures.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a.why': "On demande comment ça s’est passé : bien, et ce que vous avez fait.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'c.because.a.why': "On te demande pourquoi tu appelles : tu as du retard, et la raison.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a.why': "On te demande pourquoi la porte est fermée : le sol est mouillé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a.why': "On demande pourquoi le couloir est fermé : de l’eau, donc il faut faire le tour.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a.why': "On te demande pourquoi tu portes un gilet : pour que le chauffeur te voie.", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'c.lastday.a.why': "Un au revoir chaleureux pour ton dernier jour.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a.why': "Ce qui ne va pas : dit, et montré avec une photo.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'c.greetvisitor.a.why': "On te demande le chemin : l’étage, et où tourner.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a.why': "Un doute : pas de promesse, mais tu demandes au responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a.why': "Un client en colère : un mot gentil, et le responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.a.why': "On te demande combien de temps : environ une heure, et tout bien rangé à la fin.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'c.feeding.a.why': "On te demande s’ils ont mangé : oui, et les abreuvoirs vérifiés.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a.why': "On te demande pourquoi les portes sont ouvertes : mélanger dégage du gaz, alors reste dehors.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a.why': "On te demande quelle vache : le numéro, et son lait reste à part.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a.why': "On te demande si un ami peut regarder : non, et pourquoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.a.why': "On te demande quel chien : le nom, et quelle laisse prendre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a.why': "On te demande si on peut le caresser : mieux vaut pas, et pourquoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a.why': "On te demande ce qui ne va pas : ce que tu as vu, et noté.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a.why': "On te demande comment ça s’est passé : elle a mangé et joué.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'c.buffet.a.why': "On te demande du café : oui, et tout de suite une nouvelle cafetière.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a.why': "On te demande pourquoi : une tache, et ce n’est pas pour un client.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a.why': "On te demande de revenir plus tard : bien sûr, et à quelle heure.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a.why': "Une question sur le chargeur : quelle chambre, et remis à la réception.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.a.why': "Une question sur les déchets : où, et tu accompagnes le client.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.a.why': "On te demande une exception : un non gentil, et pourquoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.a.why': "On veut entrer quand même : ce n’est pas à toi de décider, et où aller.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a.why': "Un parent inquiet : du calme, une question et un signalement.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Basis" (u.basis, 5 December 2026).
    'c.pronouns.a.why': "On te demande s’ils sont nouveaux : oui, et nous les aidons.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a.why': "On te demande un moment : pas maintenant, dit poliment.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a.why': "On te demande si vous êtes trois : non, et le bon nombre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a.why': "On te demande de l’aide : oui, et ce que tu dois faire.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.a.why': "On te demande combien : un nombre, et qui ils sont.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a.why': "On te demande si tu commences à dix heures : non, et la bonne heure.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a.why': "On te demande ton âge : cette réponse donne un nombre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a.why': "On te demande si c’est beaucoup de travail : oui, mais pas difficile.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'c.housecall.a.why': "On te demande ce que tu vas faire : la première étape, et que tu vas expliquer.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a.why': "On te demande d’ouvrir la chaudière : non, c’est le technicien qui le fait.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a.why': "Une question sur une lumière rouge : une panne, et qui tu appelles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a.why': "On veut monter sans collègue : non, jamais, et d’abord le harnais.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a.why': "On te demande de débrancher un câble orange : non, tu n’as pas l’habilitation.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a.why': "On te demande si elle a passé : non, et pourquoi elle est refusée.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.a.why': "On te demande si la voiture est prête : presque, et ce qui reste.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.a.why': "On te demande de réparer un pneu : oui, et les premières étapes.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'c.goodsin.a.why': "On te parle d’une livraison chaude : non, elle repart.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a.why': "On te demande si on peut prendre une plaque : non, elle est chaude, et pourquoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a.why': "On te dit que le hachoir est bloqué : d’abord l’éteindre, jamais la main dedans.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.a.why': "On te demande quel carton d’abord : le plus ancien, et où il est.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a.why': "On te demande quoi faire de chaussures portées : pas en stock, et qui décide.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a.why': "On te demande combien : le nombre, et l’écart avec la liste.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a.why': "On te demande pourquoi la commande est ouverte : ce que tu as sauté, et pourquoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a.why': "On te parle d’une fuite : ne pas toucher, et le signaler tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'c.heatwork.a.why': "On te demande si ça va : tu as la tête qui tourne, donc tu te rafraîchis à l’ombre.", // nieuw, nalezen
    'c.coldwork.a.why': "On te demande pourquoi si lentement : c’est glissant, et pourquoi c’est important.", // nieuw, nalezen
    'c.windrain.a.why': "On te demande si on continue : non, on s’abrite jusqu’à ce que ce soit fini.", // nieuw, nalezen
    'c.weatheralert.a.why': "On te demande si le travail a lieu : non, il est annulé, et pourquoi.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'c.goingto.a.why': "On te demande ce que tu fais maintenant : d’abord une pause, puis la tâche suivante.", // nieuw, nalezen
    'c.nextweek.a.why': "On te demande si tu travailles la semaine prochaine : oui, et quels jours.", // nieuw, nalezen
    'c.compare.a.why': "On te demande quelle échelle : la grande, et pourquoi.", // nieuw, nalezen
    'c.prefer.a.why': "On te demande quel service : ce que tu préfères, et pourquoi.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'c.fruitpick.a.why': "On te demande comment cueillir : tourner doucement, ne pas tirer.", // nieuw, nalezen
    'c.vegetables.a.why': "On te demande combien : le nombre, et pourquoi ça va lentement.", // nieuw, nalezen
    'c.fieldbody.a.why': "On te propose de vous relayer : oui, et pourquoi.", // nieuw, nalezen
    'c.season.a.why': "On te demande comment aller au champ : qui vient te chercher, quand et où.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'c.truckload.a.why': "On te demande si tu peux partir : pas encore, d’abord les sangles.", // nieuw, nalezen
    'c.drivetimes.a.why': "On te demande de faire encore un trajet : non, ton temps de conduite est fini.", // nieuw, nalezen
    'c.timeslot.a.why': "On te dit que tu es en retard : pardon, la raison, et une question.", // nieuw, nalezen
    'c.breakdown.a.why': "On te demande où tu es : l’endroit exact, et les feux de détresse.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'c.callschool.a.why': "On te demande ce qu’il a : de la fièvre, et tu appelleras quand il ira mieux.", // nieuw, nalezen
    'c.schoolapp.a.why': "On te demande pourquoi tu regardes ton téléphone : un message de l’école, et ce qu’il dit.", // nieuw, nalezen
    'c.teachertalk.a.why': "On te demande si tu as des questions : oui, comment aider à la maison.", // nieuw, nalezen
    'c.schooltimes.a.why': "On te demande de commencer tôt : tu ne sais pas encore, d’abord organiser la garde.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'c.feastdays.a.why': "On te demande si tu travailles un jour férié : oui, mais en congé le lendemain.", // nieuw, nalezen
    'c.ownfeast.a.why': "On te demande pourquoi tu ne manges pas : tu jeûnes, et tu manges après le coucher du soleil.", // nieuw, nalezen
    'c.faithwork.a.why': "On te demande de commencer à une heure : plutôt à une heure et demie, après la mosquée.", // nieuw, nalezen
    'c.colleagueparty.a.why': "On t’invite au pot : oui, un moment, et sans alcool.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'c.citytalk.a.why': "On te demande pourquoi tu n’étais pas là : tu étais malade, et tu as annulé.", // nieuw, nalezen
    'c.langroute.a.why': "On te demande comment ça va à l’école : ce qui va bien, et ce qui est difficile.", // nieuw, nalezen
    'c.towork.a.why': "On te demande dans quel secteur : la technique, et le métier que tu avais avant.", // nieuw, nalezen
    'c.passon.a.why': "On te demande si quelque chose a changé : oui, tu travailles maintenant, et combien d’heures.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'c.aboutme.a.why': "On te demande d’où tu viens : ton pays, et où tu habites maintenant.", // nieuw, nalezen
    'c.myfamily.a.why': "On te demande si tu as des frères ou des sœurs : oui, et combien.", // nieuw, nalezen
    'c.together.a.why': "On te demande ce que tu fais ce week-end : chez qui tu vas, et la nouvelle.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'c.foodday.a.why': "On te demande ce que tu manges : tu le dis, et tu demandes la même chose.", // nieuw, nalezen
    'c.supermarket.a.why': "On te demande si tu veux le ticket : oui, et tu demandes un sac.", // nieuw, nalezen
    'c.clothes.a.why': "On te demande si tu as besoin d’aide : oui, et ce que tu cherches.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'c.clocktime.a.why': "On te demande à quelle heure tu commences : l’heure, et comment tu viens.", // nieuw, nalezen
    'c.months1.a.why': "On te demande ton anniversaire : le mois, et tu demandes la même chose.", // nieuw, nalezen
    'c.months2.a.why': "On te demande quand sont tes vacances : le mois, et combien de temps.", // nieuw, nalezen
    'c.bignumbers.a.why': "On te demande combien il y en a : le nombre, et que tu as vérifié.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'c.peoplearound.a.why': "On te demande qui elle est : ce qu’elle est pour toi, et son nom.", // nieuw, nalezen
    'c.feelings.a.why': "On demande pourquoi vous riez : tu donnes la raison.", // nieuw, nalezen
    'c.headtotoe.a.why': "On demande si c’est cassé : non, mais tu dis que ça fait mal.", // nieuw, nalezen
    'c.howitlooks.a.why': "On demande s’il est assez épais : non, et pourquoi.", // nieuw, nalezen
    'c.whatcolour.a.why': "On demande la couleur : tu dis la couleur.", // nieuw, nalezen
    'c.daynight.a.why': "On te demande pour la nuit : non, et quand tu travailles.", // nieuw, nalezen
    'c.seasons.a.why': "On te demande pour l’hiver : oui, et un peu plus.", // nieuw, nalezen
    'c.intown.a.why': "On demande où : tu dis l’endroit.", // nieuw, nalezen
    'c.lunchtime.a.why': "On te propose du sucre : non, dit poliment.", // nieuw, nalezen
    'c.freetime.a.why': "On te demande ton sport : tu le dis, et tu ajoutes quelque chose.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'c.symptoms.a.why': "On te demande depuis quand : combien de jours, et que ça empire.", // nieuw, nalezen
    'c.gpvisit.a.why': "On te demande si tu prends des médicaments : oui, combien et quand.", // nieuw, nalezen
    'c.pregnancy.a.why': "On te demande quand le bébé arrive : le mois, et que c’est le premier.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'c.homesearch.a.why': "On te demande si tu es sur la liste : oui, et depuis quand.", // nieuw, nalezen
    'c.rentproblem.a.why': "On te demande quel est le problème : ce que tu vois et où, avec des photos.", // nieuw, nalezen
    'c.energybill.a.why': "On te demande pourquoi la facture est élevée : tu donnes la raison.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'c.digidlogin.a.why': "On te demande ton DigiD : non, parce qu’il est seulement à toi.", // nieuw, nalezen
    'c.childmoney.a.why': "On te demande ton revenu : tu ne sais pas exactement, donc tu l’estimes.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'c.homesafe.a.why': "On te demande si ça va à la maison : non, et tu veux parler.", // nieuw, nalezen
    'c.safehelp.a.why': { m: "On te demande si quelqu’un doit venir : oui, tu préfères ne pas être seul.", f: "On te demande si quelqu’un doit venir : oui, tu préfères ne pas être seule.", x: "On te demande si quelqu’un doit venir : oui, tu préfères ne pas être sans personne." }, // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'c.nlalert.a.why': "On te demande ce qu’est ce bruit : une alerte, et ce qu’il faut faire.", // nieuw, nalezen
    'c.emergencykit.a.why': "On te demande si tu as un kit d’urgence : oui, et ce qu’il y a dedans.", // nieuw, nalezen
  },
};

export default t;
