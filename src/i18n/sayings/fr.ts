import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Comment on le dit',
    tagSaying: 'Expression',
    literally: 'Mot à mot :',
    itMeans: 'Ça veut dire :',
  },
  gloss: {
    'u.sayings': 'Dictons et expressions',
    'l.easy': 'Quand le travail va bien',
    'w.eitje': 'très facile',
    'w.eitje.lit': 'un petit œuf',
    'w.alseentrein': 'très bien, sans problème',
    'w.alseentrein.lit': 'comme un train',
    'w.mouwen': 'se mettre au travail, travailler dur',
    'w.mouwen.lit': 'les mains hors des manches',
    'w.handje': 'aider un peu, donner un coup de main',
    'w.handje.lit': 'aider avec une petite main',
    'w.knie': 'savoir bien le faire',
    'w.knie.lit': 'l’avoir sous le genou',
    'w.bakker': 'fait, réglé',
    'w.bakker.lit': 'pour le boulanger',
    's.easy.1': 'Ce petit travail est très facile.',
    's.easy.2': 'Le travail marche très bien.',
    's.easy.3': 'Allez, on se met au travail.',
    'c.easy.q': 'Tu peux aider un moment ?',
    'c.easy.a': 'Oui, bien sûr, j’arrive.',
    'c.easy.a.why': '“Een handje helpen”, c’est demander de l’aide : un oui, et on vient.',
    'l.plain': 'Dire les choses comme elles sont',
    'w.aandebel': 'prévenir les autres que quelque chose ne va pas',
    'w.aandebel.lit': 'tirer la sonnette',
    'w.tandvlees': 'être très fatigué',
    'w.tandvlees.lit': 'marcher sur les gencives',
    'w.deur': 'le dire tout de suite, sans longue introduction',
    'w.deur.lit': 'tomber dans la maison avec la porte',
    'w.blad': 'dire honnêtement ce qu’on pense',
    'w.blad.lit': 'ne pas mettre de feuille devant sa bouche',
    'w.pijpenstelen': 'il pleut très fort',
    'w.pijpenstelen.lit': 'il pleut des tuyaux de pipe',
    'w.hart': 'des mots gentils qui donnent du courage',
    'w.hart.lit': 'un cœur sous la ceinture',
    's.plain.1': 'Préviens quand ce n’est pas sûr.',
    's.plain.2': { m: 'Je suis vraiment très fatigué.', f: 'Je suis vraiment très fatiguée.', x: 'Je suis vraiment à bout de forces.' }, // nieuw, nalezen // nagelezen AI 15 dec
    's.plain.3': 'Je vais droit au but.',
    'c.plain.q': 'Il pleut très fort !',
    'c.plain.a': 'Alors aujourd’hui, je prends le bus.',
    'c.plain.a.why': 'Une très forte pluie : dans le bus, tu restes au sec.',
    'c.easy': 'Les expressions : les mots veulent dire autre chose',
    'c.easy.b': 'Ici, les gens utilisent souvent des expressions, aussi au travail. Les mots disent une chose, mais ils veulent dire autre chose. “Een eitje”, c’est un petit œuf, mais ça veut dire : très facile. Tu n’as pas besoin d’utiliser des expressions toi-même. Tu ne comprends pas une expression ? Alors demande simplement ce qu’elle veut dire.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'Tu veux dire quoi par là ?',
    'c.easy.s': 'Ton collègue regarde la nouvelle tâche et dit : “Dat is een eitje!” Qu’est-ce qu’il veut dire ?',
    'c.easy.o1': 'La tâche est très facile.',
    'c.easy.o2': 'Il veut manger un œuf.',
    'c.easy.o3': 'La tâche est très difficile.',
    'c.easy.w': '“Een eitje” veut dire : très facile. Ton collègue pense que la tâche ira vite.',
    'c.plain': 'Dire les choses franchement',
    'c.plain.b': 'Les collègues néerlandais disent souvent directement ce qu’ils pensent. Parfois, ils commencent par une expression : “Ik neem geen blad voor de mond.” Ça veut dire : je vais dire honnêtement ce que je pense. Ce n’est pas pour être impoli. Toi aussi, tu peux dire honnêtement ce que tu penses, avec calme.',
    'c.plain.p': 'Je peux dire honnêtement ce que je pense ?',
    'c.plain.s': 'Ta responsable dit : “Ik neem geen blad voor de mond.” Qu’est-ce qu’elle veut dire ?',
    'c.plain.o1': 'Elle va dire honnêtement ce qu’elle pense.',
    'c.plain.o2': 'Elle ne veut pas parler.',
    'c.plain.o3': 'Elle mange une feuille.',
    'c.plain.w': '“Geen blad voor de mond nemen” veut dire : dire honnêtement et directement ce qu’on pense. Beaucoup de Néerlandais trouvent ça normal au travail.',
    'zg.zeil.lit': 'Tu gardes un petit œil sur la voile ?',
    'zg.zeil.m': 'Tu surveilles que tout se passe bien et en sécurité ?',
    'zg.zeil.s': 'Ta responsable doit partir un moment. Elle dit : “Hou je een oogje in het zeil?” Qu’est-ce qu’elle veut dire ?',
    'zg.zeil.o1': "Surveille pendant qu’elle est absente.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Va regarder un bateau.',
    'zg.zeil.o3': 'Ferme les yeux un moment.',
    'zg.zeil.w': '“Een oogje in het zeil houden” veut dire : faire attention que tout se passe bien. Tu ne sais pas quoi surveiller ? Demande-lui avant qu’elle parte.',
    'zg.lekker.lit': 'Je ne me sens pas savoureux.',
    'zg.lekker.m': 'Je ne me sens pas très bien.',
    'zg.lekker.s': 'Un collègue t’appelle le matin : “Ik voel me niet lekker.” Qu’est-ce qu’il veut dire ?',
    'zg.lekker.o1': 'Il se sent malade.',
    'zg.lekker.o2': 'Il n’a pas aimé son petit-déjeuner.',
    'zg.lekker.o3': 'Il est très content.',
    'zg.lekker.w': '“Lekker” se dit aussi pour la nourriture, mais ici “niet lekker” veut dire : un peu malade. Tu peux le dire toi-même quand tu te déclares malade.',
    'zg.batterij.lit': 'Je vais recharger ma batterie.',
    'zg.batterij.m': 'Je vais me reposer, pour avoir de nouveau de l’énergie.',
    'zg.batterij.s': 'Avant ses jours de congé, ta collègue dit : “Ik ga even mijn batterij opladen.” Qu’est-ce qu’elle veut dire ?',
    'zg.batterij.o1': 'Elle va se reposer.',
    'zg.batterij.o2': 'Son téléphone n’a plus de batterie.',
    'zg.batterij.o3': 'Elle va faire des heures en plus.',
    'zg.batterij.w': 'Dans cette expression, les gens sont comme des téléphones : après le repos, tu as de nouveau de l’énergie. Les jours de congé servent à ça.',
    'zg.pluis.lit': 'Quelque chose n’est pas duveteux.',
    'zg.pluis.m': 'Quelque chose ne va pas, ou n’est pas fiable.',
    'zg.pluis.s': 'Tu parles d’un travail à un ami : pas de contrat, paiement en liquide, et tu dois donner ton passeport. Ton ami dit : “Er is iets niet pluis.” Qu’est-ce qu’il veut dire ?',
    'zg.pluis.o1': 'Quelque chose ne va pas dans ce travail.',
    'zg.pluis.o2': 'Le travail est doux et agréable.',
    'zg.pluis.o3': 'Tu dois acheter de nouveaux vêtements.',
    'zg.pluis.w': '“Niet pluis” veut dire : pas normal, pas fiable. Pas de contrat et donner son passeport, ce sont des signaux d’alerte.',
    'zg.oefening.lit': 'La pratique donne naissance à l’art.',
    'zg.oefening.m': 'Plus on pratique, plus on devient bon.',
    'zg.oefening.s': 'Tu trouves le cours difficile. Ta professeure dit : “Oefening baart kunst.” Qu’est-ce qu’elle veut dire ?',
    'zg.oefening.o1': { m: 'Continue à pratiquer, alors tu deviendras bon.', f: 'Continue à pratiquer, alors tu deviendras bonne.', x: 'Continue à pratiquer, alors tu feras des progrès.' }, // nieuw, nalezen // nagelezen AI 15 dec
    'zg.oefening.o2': 'Tu dois aller à un cours d’art.',
    'zg.oefening.o3': 'Arrête, c’est trop difficile pour toi.',
    'zg.oefening.w': 'C’est un proverbe : avec la pratique, on devient meilleur. C’est vrai aussi pour apprendre le néerlandais.',
    'zg.zwartwit.lit': "Fais en sorte de l’avoir noir sur blanc.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Fais en sorte de l’avoir sur papier, par écrit.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'Ton patron te promet plus de salaire. Ta collègue dit : “Zorg dat je het zwart op wit hebt.” Qu’est-ce qu’elle veut dire ?',
    'zg.zwartwit.o1': 'Demande la promesse par écrit.',
    'zg.zwartwit.o2': 'Demande du papier noir et blanc.',
    'zg.zwartwit.o3': 'Ne demande rien.',
    'zg.zwartwit.w': 'Un écrit, c’est une preuve. Pour le salaire, les heures et ton contrat, demande-le “zwart op wit”.',
    'zg.temooi.lit': 'C’est trop beau pour être vrai.',
    'zg.temooi.m': 'Ça a l’air si bien que ce n’est sans doute pas vrai.',
    'zg.temooi.s': 'Tu reçois un message : “Tu as gagné 1000 euros ! Envoie tes coordonnées bancaires.” Ta voisine dit : “Dat is te mooi om waar te zijn.” Qu’est-ce qu’elle veut dire ?',
    'zg.temooi.o1': 'C’est sans doute une arnaque.',
    'zg.temooi.o2': 'Tu as de la chance : envoie-les vite.',
    'zg.temooi.o3': 'Le message est très joli.',
    'zg.temooi.w': 'Les offres qui ont l’air trop belles sont souvent des arnaques. N’envoie jamais tes coordonnées bancaires.',
    'zg.haast.lit': 'La hâte pressée est rarement bonne.',
    'zg.haast.m': 'Quand tu te dépêches, les choses tournent souvent mal.',
    'zg.haast.s': 'Tu es en retard et tu veux passer au feu rouge à vélo. Ton collègue dit : “Haastige spoed is zelden goed.” Qu’est-ce qu’il veut dire ?',
    'zg.haast.o1': 'Ne te dépêche pas : ce n’est pas sûr.',
    'zg.haast.o2': 'Roule plus vite à vélo.',
    'zg.haast.o3': 'Prends le train la prochaine fois.',
    'zg.haast.w': 'Ce proverbe veut dire : se dépêcher tourne souvent mal. Mieux vaut quelques minutes de retard qu’un accident.',
    'zg.waagt.lit': 'Qui n’ose pas ne gagne pas.',
    'zg.waagt.m': 'Il faut essayer, sinon tu ne peux jamais réussir.',
    'zg.waagt.s': 'Tu vois une offre d’emploi, mais tu penses que ton néerlandais n’est pas assez bon. Ta coach dit : “Wie niet waagt, die niet wint.” Qu’est-ce qu’elle veut dire ?',
    'zg.waagt.o1': 'Postule : tu peux l’avoir seulement si tu essaies.',
    'zg.waagt.o2': 'Ne postule pas pour ce travail.',
    'zg.waagt.o3': 'Tu dois jouer à un jeu pour gagner.',
    'zg.waagt.w': 'Ce proverbe te dit d’essayer. Postuler coûte peu, et tu apprends quelque chose à chaque essai.',
    'zg.koning.lit': 'Le client est roi.',
    'zg.koning.m': 'Le client est très important : aide-le bien et avec gentillesse.',
    'zg.koning.s': 'Un client est un peu désagréable. Ton responsable dit : “De klant is koning.” Qu’est-ce qu’il veut dire ?',
    'zg.koning.o1': 'Reste aimable et aide bien le client.',
    'zg.koning.o2': 'Le client est un vrai roi.',
    'zg.koning.o3': 'Demande au client de partir.',
    'zg.koning.w': 'Dans un magasin, le client passe en premier, alors tu restes aimable. Un client est grossier ou menaçant ? Alors va chercher ton responsable.',
    'zg.tijdgeld.lit': 'Le temps, c’est de l’argent.',
    'zg.tijdgeld.m': 'Le temps est précieux : ne le perds pas.',
    'zg.tijdgeld.s': 'Ton patron veut que le camion soit chargé vite. Il dit : “Tijd is geld.” Qu’est-ce qu’il veut dire ?',
    'zg.tijdgeld.o1': "Travaille vite, ne perds pas de temps.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Tu reçois de l’argent quand tu arrives en retard.',
    'zg.tijdgeld.o3': 'L’horloge est très chère.',
    'zg.tijdgeld.w': 'Cette expression veut dire que le temps est précieux. Ce n’est jamais une raison pour un travail dangereux ou des heures non payées.',
    'zg.eindjes.lit': 'C’est difficile de nouer les petits bouts ensemble.',
    'zg.eindjes.m': 'C’est difficile de tout payer avec l’argent que tu as.',
    'zg.eindjes.s': 'Une collègue dit : “Het is moeilijk om de eindjes aan elkaar te knopen.” Qu’est-ce qu’elle veut dire ?',
    'zg.eindjes.o1': 'Elle a trop peu d’argent pour tout.',
    'zg.eindjes.o2': 'Elle n’arrive pas à nouer ses lacets.',
    'zg.eindjes.o3': 'Elle apprend à coudre.',
    'zg.eindjes.w': 'Beaucoup de gens connaissent ça. Des problèmes d’argent ? Demande de l’aide tôt, par exemple à ta mairie (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Quand il y a beaucoup de travail", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "travailler un peu plus vite", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "ajouter une petite dent (d’un engrenage)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "devenir incontrôlable", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "marcher hors de la main", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "s’adapter vite à quelque chose de nouveau", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "changer de vitesse vite", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "bien se passer, sans problèmes", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "rouler sur des petites roues", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "travailler le moins possible", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "en enlever les petits bords en marchant", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "travailler jour et nuit, sans s’arrêter", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "travailler l’horloge en rond", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "On doit travailler un peu plus vite.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Ça devient incontrôlable. J’ai besoin d’aide.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Heureusement, tout se passe de nouveau bien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Le planning a changé. Tu peux t’adapter vite ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Oui, bien sûr. Je fais quoi en premier maintenant ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Les expressions quand il y a beaucoup de travail", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Quand il y a beaucoup de travail, tu entends souvent des expressions sur la vitesse. “Een tandje bijzetten” veut dire : travailler un peu plus vite. “Het loopt uit de hand” veut dire : ça devient incontrôlable. C’est trop pour toi ? Dis-le à temps. Travailler plus vite ne doit jamais rendre le travail moins sûr.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Ça devient trop. Tu peux m’aider ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Ta responsable dit : “We moeten een tandje bijzetten.” Qu’est-ce qu’elle veut dire ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "On doit aller un peu plus vite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "On doit réparer une machine.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "On peut rentrer plus tôt.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "“Een tandje bijzetten” vient sans doute des engrenages d’une machine ou d’un vélo. Ça veut dire : aller un peu plus vite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Accepter le changement, et demander ce qui passe en premier.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Quand quelque chose se passe mal", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "faire une petite erreur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "laisser tomber une petite maille", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "on oublie, c’est pardonné", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "du sable dessus", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "être démasqué (un mensonge ou une ruse)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "tomber à travers le panier", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "parler ensemble pour trouver une solution", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "mettre les têtes ensemble", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "faire plus que ce qu’on a le droit de faire", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "sortir de son petit livre", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "réparer les dégâts (souvent faits par quelqu’un d’autre)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.puinruimen.lit': "déblayer les gravats", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Pardon, j’ai fait une petite erreur.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Parlons ensemble pour trouver une solution.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Ce n’est pas moi qui décide ça. Ce serait plus que ce qui m’est permis.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Tout s’est bien terminé. On oublie !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Merci. La prochaine fois, je ferai plus attention.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Après une erreur : “zand erover”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Tout le monde fait des erreurs au travail. Dis-le tout de suite, et excuse-toi. Souvent, la réponse est une expression : “Zand erover.” Ça veut dire : c’est pardonné, on oublie. “Een steekje laten vallen” veut dire : faire une petite erreur. Ici, tu n’as pas besoin d’avoir honte d’une erreur. La cacher, c’est pire.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Pardon, c’était mon erreur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': "Tu as fait une erreur et tu as dit pardon. Ta responsable dit : “Zand erover.” Qu’est-ce qu’elle veut dire ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "C’est pardonné, on oublie.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Tu dois balayer le sol.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Elle est encore fâchée contre toi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "“Zand erover” veut dire : on n’en parle plus. Ton erreur est pardonnée.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Remercier, et promettre de faire plus attention.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
