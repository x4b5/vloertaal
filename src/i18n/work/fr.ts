import type { CultureTranslation } from '../culture/types';

/** Work-and-rights units (src/content/work.ts): lessons, words, sentences, chats and tips. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'u.apply': 'Postuler à un emploi', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'l.cv': 'Ton CV et ta lettre',
    'w.cv': 'le CV',
    'w.motivatie': 'la motivation (pourquoi tu veux ce travail)',
    'w.ervaring': 'l’expérience',
    'w.opleiding': 'la formation, les études',
    'w.vaardigheden': 'les compétences',
    'w.referentie': 'la référence (quelqu’un qui peut parler de ton travail)',
    's.cv.1': 'Voici mon CV.',
    's.cv.2': 'J’ai de l’expérience dans la construction.',
    's.cv.3': 'Je parle trois langues.',
    'c.cv.q': 'Tu as une référence ?',
    'c.cv.a': 'Oui, mon ancien patron est ma référence.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.interview': 'L’entretien d’embauche',
    'w.sollicitatiegesprek': 'l’entretien d’embauche',
    'w.begroeten': 'saluer',
    'w.vertellen': 'raconter',
    'w.vraagstellen': 'poser une question',
    'w.salaris': 'le salaire',
    'w.functie': 'le poste, la fonction',
    's.interview.1': 'J’ai un entretien d’embauche.',
    's.interview.2': 'J’apprends encore le néerlandais.',
    's.interview.3': 'Quand est-ce que j’aurai de vos nouvelles ?',
    'c.interview.q': 'Parle-moi un peu de toi.',
    'c.interview.a': 'J’ai travaillé cinq ans dans un entrepôt.',
    'u.contract': 'Le travail et les contrats',
    'l.findwork': 'Trouver du travail',
    'w.vacature': 'l’offre d’emploi',
    'w.uitzendbureau': 'l’agence d’intérim',
    'w.solliciteren': 'postuler (à un emploi)',
    'w.contract': 'le contrat',
    'w.tekenen': 'signer',
    'w.tijdelijk': 'temporaire',
    's.findwork.1': 'Je veux postuler.',
    's.findwork.2': 'Le contrat est temporaire ou à durée indéterminée ?',
    's.findwork.3': 'Je peux avoir une copie du contrat ?',
    'c.findwork.q': 'Quel genre de travail tu cherches ?',
    'c.findwork.a': 'Je cherche du travail dans un entrepôt.',
    'l.contract': 'Ton contrat',
    'w.werkgever': 'l’employeur',
    'w.uren': 'les heures',
    'w.oproepkracht': 'le travailleur sur appel',
    'w.proeftijd': 'la période d’essai',
    'w.opzegtermijn': 'le préavis',
    'w.cao': 'la convention collective',
    's.contract.1': 'Je travaille combien d’heures par semaine ?',
    's.contract.2': 'La période d’essai dure combien de temps ?',
    's.contract.3': 'Quelle convention collective s’applique à moi ?',
    'c.contract.q': 'Tu peux venir travailler demain ?',
    'c.contract.a': 'Oui, je dois être là à quelle heure ?',
    'l.agency': 'Travailler via une agence d’intérim', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'w.uitzendkracht': 'l’intérimaire',
    'w.intercedent': 'la personne de contact à l’agence',
    'w.urenbriefje': 'la feuille d’heures',
    'w.opdracht': 'la mission (le travail dans une entreprise)',
    'w.verlengen': 'prolonger',
    'w.uitbetalen': 'payer, verser',
    's.agency.1': 'Je travaille via une agence d’intérim.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    's.agency.2': 'Ma mission va être prolongée ?',
    's.agency.3': 'Ma mission se termine quand ?',
    'c.agency.q': 'Tu as envoyé tes heures ?',
    'c.agency.a': 'Oui, je les ai envoyées hier dans l’appli.', // nieuw, nalezen // nagelezen AI 15 dec
    'u.papers': 'Le logement et les papiers',
    'l.bsn': 'Ton BSN et tes papiers',
    'w.bsn': 'le numéro de service citoyen (BSN)',
    'w.identiteitsbewijs': 'la pièce d’identité',
    'w.gemeente': 'la mairie, la commune',
    'w.inschrijven': 's’inscrire',
    'w.adres': 'l’adresse',
    'w.zorgverzekering': 'l’assurance maladie',
    's.bsn.1': 'Je m’inscris à la mairie.',
    's.bsn.2': 'Mon adresse a changé.',
    's.bsn.3': 'Je me connecte avec DigiD.',
    'c.bsn.q': 'Je peux voir ta pièce d’identité ?',
    'c.bsn.a': 'Oui, voici mon passeport.',
    'l.housing': 'Le logement',
    'w.kamer': 'la chambre',
    'w.huur': 'le loyer',
    'w.huurcontract': 'le contrat de location, le bail',
    'w.borg': 'la caution',
    'w.huisbaas': 'le propriétaire',
    'w.inhouden': 'retenir (sur ton salaire)',
    's.housing.1': 'Le loyer est de combien par semaine ?',
    's.housing.2': 'Je récupère la caution ?',
    's.housing.3': 'Je veux un contrat de location à part.',
    'c.housing.q': 'On retient le loyer sur ton salaire.',
    'c.housing.a': 'Alors je veux ça par écrit.',
    'u.pay': 'Le salaire',
    'l.payslip': 'Ta fiche de paie',
    'w.loon': 'le salaire, la paie',
    'w.bruto': 'brut (avant impôts)',
    'w.netto': 'net (ce que tu reçois)',
    'w.loonstrook': 'la fiche de paie',
    'w.belasting': 'l’impôt',
    'w.uurloon': 'le salaire horaire',
    's.payslip.1': 'Quel est mon salaire horaire ?',
    's.payslip.2': 'Ma fiche de paie n’est pas correcte.',
    's.payslip.3': 'Le net est plus bas que le brut.',
    'c.payslip.q': 'Tu as reçu ta fiche de paie ?',
    'c.payslip.a': 'Oui, mais il manque des heures.',
    'l.extra': 'L’argent en plus',
    'w.vakantiegeld': 'la prime de vacances',
    'w.overuren': 'les heures supplémentaires',
    'w.toeslag': 'la prime, le supplément',
    'w.minimumloon': 'le salaire minimum',
    'w.bankrekening': 'le compte bancaire',
    'w.betalen': 'payer',
    's.extra.1': 'J’ai une prime pour le travail de nuit ?',
    's.extra.2': 'Les heures supplémentaires sont payées ?',
    's.extra.3': 'Mon salaire arrive sur mon compte bancaire.',
    'c.extra.q': 'Tu peux rester deux heures de plus aujourd’hui ?',
    'c.extra.a': 'Oui, tu notes les heures sup ?',
    'u.house': 'Le règlement intérieur',
    'l.phone': 'Ton téléphone au travail',
    'w.telefoon': 'le téléphone',
    'w.appen': 'envoyer un message (appli)',
    'w.kluisje': 'le casier',
    'w.uitzetten': 'éteindre',
    'w.prive': 'privé, personnel',
    'w.foto': 'la photo',
    's.phone.1': 'Mon téléphone est dans mon casier.',
    's.phone.2': 'J’éteins mon téléphone.',
    's.phone.3': 'Je peux prendre une photo ici ?',
    'c.phone.q': 'N’utilise pas ton téléphone près de la machine, d’accord ?', // nieuw, nalezen // nagelezen AI 15 dec
    'c.phone.a': 'D’accord, j’enverrai mes messages pendant la pause.',
    'l.smoking': 'Fumer',
    'w.roken': 'fumer',
    'w.rookplek': 'le coin fumeurs',
    'w.verboden': 'interdit',
    'w.buiten': 'dehors',
    'w.esigaret': 'la cigarette électronique (vape)',
    'w.brandbaar': 'qui brûle facilement (inflammable)',
    's.smoking.1': 'Ici, il est interdit de fumer.',
    's.smoking.2': 'Où est le coin fumeurs ?',
    's.smoking.3': 'Je fume seulement dehors, pendant la pause.',
    'c.smoking.q': 'Tu viens fumer ?',
    'c.smoking.a': 'Non, je n’ai pas encore ma pause.',
    'l.clock': 'Pointer et être à l’heure',
    'w.inklokken': 'pointer (à l’arrivée)',
    'w.uitklokken': 'pointer (au départ)',
    'w.pasje': 'le badge',
    'w.prikklok': 'la pointeuse',
    'w.optijd': 'à l’heure',
    'w.rooster': 'le planning',
    's.clock.1': 'Je pointe à six heures.',
    's.clock.2': 'J’ai oublié mon badge.',
    's.clock.3': 'Où est affiché le planning ?',
    'c.clock.q': 'Tu peux pointer pour moi ?',
    'c.clock.a': 'Non, ce n’est pas permis.',
    'l.hygiene': 'L’alcool, la drogue et l’hygiène',
    'w.alcohol': 'l’alcool',
    'w.medicijn': 'le médicament',
    'w.handenwassen': 'se laver les mains',
    'w.werkkleding': 'les vêtements de travail',
    'w.haarnetje': 'la charlotte (filet à cheveux)',
    'w.schoon': 'propre',
    's.hygiene.1': 'Lave-toi les mains avant le travail.',
    's.hygiene.2': 'L’alcool et la drogue sont interdits.',
    's.hygiene.3': 'Mes vêtements de travail sont propres.',
    'c.hygiene.q': 'Tu as mis ta charlotte ?',
    'c.hygiene.a': 'Oui, et j’ai enlevé ma bague.',
    'u.social': 'Bien s’entendre',
    'l.smalltalk': 'Bavarder et les pauses',
    'w.weekend': 'le week-end',
    'w.koffie': 'le café',
    'w.gezellig': 'convivial, agréable ensemble',
    'w.weer': 'le temps (météo)',
    'w.verjaardag': 'l’anniversaire',
    'w.gefeliciteerd': 'félicitations',
    's.smalltalk.1': 'C’était comment, ton week-end ?',
    's.smalltalk.2': 'Je peux m’asseoir avec vous ?',
    's.smalltalk.3': 'Il fait beau aujourd’hui.',
    'c.smalltalk.q': 'Qu’est-ce que tu as fait ce week-end ?',
    'c.smalltalk.a': 'J’ai joué au foot avec des amis.',
    'l.mistakes': 'Les remarques et les erreurs',
    'w.fout': 'l’erreur',
    'w.compliment': 'le compliment',
    'w.feedback': 'le feedback, les retours (ce que quelqu’un dit de ton travail)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitleggen': 'expliquer',
    'w.leren': 'apprendre',
    'w.verbeteren': 'améliorer, corriger',
    's.mistakes.1': 'Pardon, j’ai fait une erreur.',
    's.mistakes.2': 'Tu peux l’expliquer ?',
    's.mistakes.3': 'Merci pour le compliment !',
    'c.mistakes.q': 'Bien joué !',
    'c.mistakes.a': 'Merci, ça fait plaisir à entendre.',
    'l.respect': 'Le respect pour tout le monde',
    'w.respect': 'le respect',
    'w.gelijk': 'égal',
    'w.grens': 'la limite',
    'w.neezeggen': 'dire non',
    'w.pesten': 'harceler',
    'w.vertrouwenspersoon': 'la personne de confiance (au travail)',
    's.respect.1': 'Ici, tout le monde est égal.',
    's.respect.2': 'Je ne trouve pas ça correct.',
    's.respect.3': 'Stop, c’est ma limite.',
    'c.respect.q': 'Qu’est-ce qu’il y a ? Tu as l’air triste.',
    'c.respect.a': 'Un collègue me harcèle.',
    'u.rights': 'Règles et droits',
    'l.health': 'Un travail sûr et sain',
    'w.arbowet': 'la loi sur la santé et la sécurité au travail',
    'w.veilig': 'sûr, sans danger',
    'w.werktijden': 'les horaires de travail',
    'w.rust': 'le repos',
    'w.beschermingsmiddelen': 'les équipements de protection',
    'w.arbeidsinspectie': 'l’Inspection du travail',
    's.health.1': 'J’ai droit à une pause.',
    's.health.2': 'Le travail doit être sûr.',
    's.health.3': 'Je le signale à l’Inspection du travail.',
    'c.health.q': 'Tu dois prendre une pause maintenant.',
    'c.health.a': 'D’accord, je vais m’asseoir un peu.',
    'l.rights': 'Tes droits',
    'w.recht': 'le droit',
    'w.discriminatie': 'la discrimination',
    'w.vakbond': 'le syndicat',
    'w.juridischloket': 'le service gratuit d’aide juridique',
    'w.klacht': 'la plainte, la réclamation',
    'w.ontslag': 'le licenciement',
    's.rights.1': 'Je veux faire une réclamation.',
    's.rights.2': 'Je suis membre du syndicat.',
    's.rights.3': 'C’est de la discrimination.',
    'c.rights.q': 'Signe ici pour ton licenciement.',
    'c.rights.a': 'Non, je ne signe pas encore.',
    'l.mustmay': 'Tu dois, ou tu peux choisir ?', // nieuw, nalezen // nagelezen AI 22 nov
    'w.moeten': 'devoir, être obligé de', // nieuw, nalezen // nagelezen AI 22 nov
    'w.niethoeven': 'ne pas avoir à, ne pas avoir besoin de', // nieuw, nalezen // nagelezen AI 22 nov
    'w.nodig': 'nécessaire', // nieuw, nalezen // nagelezen AI 22 nov
    'w.vrijwillig': 'volontaire, au choix', // nieuw, nalezen // nagelezen AI 22 nov
    'w.keuze': 'le choix', // nieuw, nalezen // nagelezen AI 22 nov
    'w.regel': 'la règle', // nieuw, nalezen // nagelezen AI 22 nov
    's.mustmay.1': 'Est-ce que je dois signer ça ?', // nieuw, nalezen // nagelezen AI 22 nov
    's.mustmay.2': 'Non, tu n’as pas besoin de signer.', // nieuw, nalezen // nagelezen AI 22 nov
    's.mustmay.3': 'C’est la règle : le casque est obligatoire.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.q': 'Est-ce que je dois faire des heures sup samedi ?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.a': 'Non, ce n’est pas nécessaire. C’est volontaire.', // nieuw, nalezen // nagelezen AI 22 nov
    'u.leave': "Congés", // nieuw, nalezen // nagelezen AI 22 nov
    'l.leave': 'Les jours de congé',
    'w.vakantiedagen': 'les jours de congé (vacances)',
    'w.verlof': 'le congé',
    'w.aanvragen': 'demander, faire une demande',
    'w.feestdag': 'le jour férié',
    'w.vrij': 'libre, en congé',
    'w.calamiteitenverlof': 'le congé d’urgence',
    's.leave.1': 'Je veux demander un congé.',
    's.leave.2': 'Je suis libre le jour férié ?',
    's.leave.3': 'J’ai une urgence à la maison.',
    'c.leave.q': 'Tu veux partir en vacances quand ?',
    'c.leave.a': 'Je veux partir trois semaines en juillet.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.illness': 'Malade à la maison',
    'w.ziekmelden': 'se déclarer malade',
    'w.betermelden': 'dire que tu vas mieux (fin de l’arrêt maladie)',
    'w.bedrijfsarts': 'le médecin du travail',
    'w.ziekte': 'la maladie',
    'w.doorbetalen': 'continuer à payer',
    'w.wachtdag': 'le jour de carence (sans salaire)',
    's.illness.1': 'Je me déclare malade.',
    's.illness.2': 'J’ai rendez-vous avec le médecin du travail.',
    's.illness.3': 'Demain, je reviens travailler.',
    'c.illness.q': 'Qu’est-ce que tu as exactement ?',
    'c.illness.a': 'J’en parlerai avec le médecin du travail.',
    'u.exploit': 'Connais tes droits : l’exploitation',
    'l.warning': 'Les signaux d’alerte',
    'w.uitbuiting': 'l’exploitation',
    'w.paspoort': 'le passeport',
    'w.schuld': 'la dette',
    'w.dreigen': 'menacer',
    'w.onderbetaald': 'pas assez payé',
    'w.afpakken': 'prendre, enlever (à quelqu’un)',
    's.warning.1': 'Mon patron a mon passeport.',
    's.warning.2': 'Je ne reçois pas de fiche de paie.',
    's.warning.3': 'Je dois rembourser une dette.',
    'c.warning.q': 'Donne-moi ton passeport.',
    'c.warning.a': 'Non, vous pouvez seulement faire une copie.',
    'l.gethelp': 'Trouver de l’aide',
    'w.politie': 'la police',
    'w.anoniem': 'sans ton nom (anonyme)',
    'w.melden': 'signaler',
    'w.hulp': 'l’aide',
    'w.gevaar': 'le danger',
    'w.bang': 'avoir peur',
    's.gethelp.1': 'Je veux signaler quelque chose.',
    's.gethelp.2': 'Je peux le faire sans donner mon nom ?',
    's.gethelp.3': 'J’ai peur de mon patron.',
    'c.gethelp.q': 'Comment est-ce que je peux t’aider ?',
    'c.gethelp.a': 'On me traite mal au travail.',
    'u.contact': 'Appels et messages avec ton travail', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'l.callin': 'Appeler le travail',
    'w.telefoontje': 'le coup de téléphone',
    'w.terugbellen': 'rappeler',
    'w.bereikbaar': 'joignable (au téléphone)',
    'w.reden': 'la raison',
    'w.overmorgen': 'après-demain',
    'w.inspreken': 'laisser un message vocal',
    's.callin.1': 'Bonjour, c’est Bram.',
    's.callin.2': 'Je pense que je reviens après-demain.',
    's.callin.3': 'Vous pouvez me rappeler ?',
    'c.callin.q': 'Tu reviens quand ?',
    'c.callin.a': 'Je pense lundi.',
    'l.texting': 'Les messages et l’appli de planning',
    'w.bericht': 'le message',
    'w.app': 'l’appli',
    'w.reageren': 'répondre, réagir',
    'w.ruilen': 'échanger',
    'w.kijken': 'regarder, vérifier',
    'w.groet': 'la salutation (à la fin d’un message)',
    's.texting.1': 'J’ai dix minutes de retard.',
    's.texting.2': 'Quelqu’un veut échanger son service avec moi ?',
    's.texting.3': 'Je regarde l’appli tous les jours.',
    'c.texting.q': 'Tu peux faire un service en plus samedi ?',
    'c.texting.a': 'Oui, je réponds tout de suite dans l’appli.',
    'u.grow': 'Diplômes et progresser',
    'l.certs': 'Les certificats',
    'w.certificaat': 'le certificat',
    'w.cursus': 'le cours, la formation',
    'w.examen': 'l’examen',
    'w.slagen': 'réussir (un examen)',
    'w.heftruckcertificaat': 'le certificat de cariste (chariot élévateur)',
    'w.halen': 'obtenir (un certificat)',
    's.certs.1': 'J’ai un certificat de sécurité VCA.',
    's.certs.2': 'Je veux suivre une formation.',
    's.certs.3': 'L’employeur paie la formation ?',
    'c.certs.q': 'Tu as un certificat de cariste ?',
    'c.certs.a': 'Non, mais j’aimerais bien l’obtenir.',
    'l.diploma': 'Ton diplôme et ta formation',
    'w.diploma': 'le diplôme',
    'w.waarderen': 'faire évaluer (un diplôme)',
    'w.training': 'la formation',
    'w.verplicht': 'obligatoire',
    'w.werktijd': 'le temps de travail',
    'w.verderkomen': 'progresser',
    's.diploma.1': 'J’ai un diplôme de mon pays.',
    's.diploma.2': 'Cette formation est obligatoire ?',
    's.diploma.3': 'Je veux progresser dans mon travail.',
    'c.diploma.q': 'Tu veux suivre une formation ?',
    'c.diploma.a': 'Oui, volontiers ! Qui la paie ?',
    'u.health': 'La santé',
    'l.doctor': 'Médecin ou 112 ?',
    'w.huisarts': 'le médecin généraliste',
    'w.huisartsenpost': 'le service de garde des médecins (soir, nuit et week-end)',
    'w.apotheek': 'la pharmacie',
    'w.recept': 'l’ordonnance',
    'w.spoed': 'urgent',
    'w.ambulance': 'l’ambulance',
    's.doctor.1': 'Je veux un rendez-vous chez le médecin généraliste.',
    's.doctor.2': 'Où est la pharmacie ?',
    's.doctor.3': 'C’est urgent.',
    'c.doctor.q': 'Service de garde, que puis-je faire pour vous ?',
    'c.doctor.a': 'Mon fils a beaucoup de fièvre.',
    'l.insurance': 'L’assurance maladie',
    'w.premie': 'la prime (paiement mensuel)',
    'w.eigenrisico': 'la franchise (les frais que tu paies d’abord)',
    'w.zorgtoeslag': 'l’allocation pour l’assurance maladie',
    'w.verzekeraar': 'l’assureur',
    'w.permaand': 'par mois',
    'w.vergoeden': 'rembourser (des frais)',
    's.insurance.1': 'Je paie une prime chaque mois.',
    's.insurance.2': 'C’est remboursé ?',
    's.insurance.3': 'Je demande l’allocation pour l’assurance maladie.',
    'c.insurance.q': 'Tu es chez quel assureur ?',
    'c.insurance.a': 'C’est écrit sur ma carte d’assurance maladie.',
    'u.money': 'L’argent et les lettres',
    'l.letters': 'Les lettres officielles',
    'w.brief': 'la lettre',
    'w.post': 'le courrier',
    'w.belastingdienst': 'l’administration des impôts',
    'w.aangifte': 'la déclaration d’impôts',
    'w.inkomen': 'le revenu',
    'w.terugbetalen': 'rembourser',
    's.letters.1': 'Je ne comprends pas cette lettre.',
    's.letters.2': 'Tu peux m’aider avec cette lettre ?',
    's.letters.3': 'Mon revenu a changé.',
    'c.letters.q': 'Tu as déjà fait ta déclaration d’impôts ?',
    'c.letters.a': 'Non, je la fais avant le 1er mai.',
    'l.scams': 'Attention aux arnaques',
    'w.pincode': 'le code PIN',
    'w.link': 'le lien',
    'w.oplichter': 'l’escroc',
    'w.sms': 'le SMS',
    'w.controleren': 'vérifier',
    'w.nep': 'faux',
    's.scams.1': 'Je ne donne jamais mon code PIN.',
    's.scams.2': 'Je ne clique pas sur le lien.',
    's.scams.3': 'C’est un faux message.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'c.scams.q': 'Ici la banque. Quel est votre code PIN ?',
    'c.scams.a': 'Je ne le donne pas. Je raccroche.',
    'u.travel': 'Aller au travail',
    'l.bike': 'À vélo',
    'w.fiets': 'le vélo',
    'w.fietspad': 'la piste cyclable',
    'w.licht': 'la lumière, le phare',
    'w.slot': 'l’antivol, la serrure',
    'w.stoplicht': 'le feu (de circulation)',
    'w.bel': 'la sonnette',
    's.bike.1': 'Je vais au travail à vélo.',
    's.bike.2': 'Allume ta lumière !',
    's.bike.3': 'Attache ton vélo avec l’antivol.',
    'c.bike.q': 'Comment tu vas au travail ?',
    'c.bike.a': 'Je viens à vélo. Je roule vingt minutes.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.transit': 'Les transports en commun et les frais de trajet',
    'w.bus': 'le bus',
    'w.trein': 'le train',
    'w.inchecken': 'valider (au départ)',
    'w.uitchecken': 'valider (à l’arrivée)',
    'w.bankpas': 'la carte bancaire',
    'w.reiskosten': 'le remboursement des frais de trajet',
    's.transit.1': 'Je valide avec ma carte bancaire.',
    's.transit.2': 'N’oublie pas de valider à l’arrivée.',
    's.transit.3': 'Où est l’arrêt de bus ?',
    'c.transit.q': 'Tu viens en train ?',
    'c.transit.a': 'Non, en bus. Il s’arrête devant la porte.',
    'u.lost': 'Perdre ton emploi',
    'l.ww': 'L’allocation chômage',
    'w.uitkering': 'l’allocation (argent de l’État)',
    'w.ww': 'l’allocation chômage',
    'w.werkloos': 'au chômage',
    'w.uwv': 'UWV (l’organisme pour l’emploi et les allocations)',
    'w.ontslagnemen': 'démissionner',
    'w.werkzoekende': 'le demandeur d’emploi',
    's.ww.1': 'Je demande l’allocation chômage à l’UWV.',
    's.ww.2': 'Je suis au chômage.',
    's.ww.3': 'Mon contrat se termine.',
    'c.ww.q': 'Qu’est-ce que tu vas faire, maintenant que ton contrat se termine ?',
    'c.ww.a': 'Je demande tout de suite l’allocation chômage.',
    'l.newjob': 'Chercher un nouveau travail',
    'w.baan': 'l’emploi, le poste',
    'w.zoeken': 'chercher',
    'w.bewaren': 'garder',
    'w.bijwerken': 'mettre à jour',
    'w.gratis': 'gratuit',
    'w.nooit': 'jamais',
    's.newjob.1': 'Je cherche un nouvel emploi.',
    's.newjob.2': 'Je garde mes fiches de paie.',
    's.newjob.3': 'Chercher du travail, c’est gratuit.',
    'c.newjob.q': 'On peut t’appeler quand il y a du travail ?',
    'c.newjob.a': 'Oui, volontiers. Voici mon numéro.',
    'u.build': 'Sur le chantier',
    'l.tools': 'Les outils et les matériaux',
    'w.steiger': 'l’échafaudage',
    'w.ladder': 'l’échelle',
    'w.boor': 'la perceuse',
    'w.hamer': 'le marteau',
    'w.beton': 'le béton',
    'w.kraan': 'la grue',
    's.tools.1': 'Passe-moi le marteau.',
    's.tools.2': 'L’échelle est contre l’échafaudage.',
    's.tools.3': 'Le béton est encore mouillé.',
    'c.tools.q': 'Où est la perceuse ?',
    'c.tools.a': 'La perceuse est dans la camionnette, à l’arrière.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.site': 'La sécurité sur le chantier',
    'w.valbeveiliging': 'la protection antichute (harnais)',
    'w.last': 'la charge',
    'w.gat': 'le trou',
    'w.vallen': 'tomber',
    'w.risico': 'le risque',
    'w.weigeren': 'refuser',
    's.site.1': 'Attention, charge au-dessus de ta tête !',
    's.site.2': 'Porte ta protection antichute.',
    's.site.3': 'D’abord, je fais une analyse rapide des risques (LMRA).',
    'c.site.q': 'Tu peux aider un moment sur le toit ?',
    'c.site.a': 'Oui, mais je mets d’abord ma protection antichute.', // nieuw, nalezen // nagelezen AI 15 dec
    'u.factory': 'À l’usine',
    'l.line': 'La chaîne et les machines',
    'w.lopendeband': 'le tapis roulant, la chaîne',
    'w.machine': 'la machine',
    'w.storing': 'la panne',
    'w.noodstop': 'l’arrêt d’urgence',
    'w.inpakken': 'emballer',
    'w.productie': 'la production',
    's.line.1': 'La chaîne est à l’arrêt.',
    's.line.2': 'Il y a une panne.',
    's.line.3': 'J’emballe les produits.',
    'c.line.q': 'Ça va comment sur la chaîne ?',
    'c.line.a': 'Bien, mais la machine est très lente.',
    'l.quality': 'La qualité',
    'w.kwaliteit': 'la qualité',
    'w.product': 'le produit',
    'w.afkeuren': 'refuser, mettre au rebut',
    'w.beschadigd': 'abîmé, endommagé',
    'w.etiket': 'l’étiquette',
    'w.lijst': 'la liste',
    's.quality.1': 'Ce produit est abîmé.',
    's.quality.2': 'L’étiquette n’est pas bonne.',
    's.quality.3': 'Je dois mettre ça au rebut ?',
    'c.quality.q': 'Pourquoi c’est mis de côté ?',
    'c.quality.a': 'L’étiquette est de travers.',
    'u.care': 'Dans les soins',
    'l.client': 'Le résident et les soins de tous les jours',
    'w.client': 'le résident, le patient (la personne dont tu t’occupes)',
    'w.wassen': 'laver',
    'w.aankleden': 's’habiller, habiller quelqu’un',
    'w.eten': 'la nourriture, le repas',
    'w.rolstoel': 'le fauteuil roulant',
    'w.verpleegkundige': 'l’infirmier, l’infirmière',
    's.client.1': 'Vous avez bien dormi ?',
    's.client.2': 'Je vous aide à vous habiller.',
    's.client.3': 'Vous voulez encore manger quelque chose ?',
    'c.client.q': 'Vous pouvez m’aider avec mon manteau ?',
    'c.client.a': 'Bien sûr, je vous aide.',
    'l.privacy': 'La vie privée et la sécurité dans les soins',
    'w.privacy': 'la vie privée',
    'w.hygiene': 'l’hygiène',
    'w.doorgeven': 'transmettre (une information)',
    'w.geheim': 'secret',
    'w.toestemming': 'l’autorisation, l’accord',
    'w.gevallen': 'tombé',
    's.privacy.1': 'La dame est tombée.',
    's.privacy.2': 'Je le transmets à l’infirmière.',
    's.privacy.3': 'À la maison, je ne parle pas des résidents.',
    'c.privacy.q': 'Tu peux donner ses médicaments à monsieur Jansen ?',
    'c.privacy.a': 'Non, je n’ai pas le droit. Je vais chercher l’infirmière.',
    'u.horeca': 'Dans l’hôtellerie et la restauration',
    'l.kitchen': 'En cuisine',
    'w.keuken': 'la cuisine',
    'w.snijden': 'couper',
    'w.pan': 'la casserole, la poêle',
    'w.koelcel': 'la chambre froide',
    'w.allergie': 'l’allergie',
    'w.datum': 'la date',
    's.kitchen.1': 'Mets la viande dans la chambre froide.',
    's.kitchen.2': 'Coupe les oignons en petits morceaux.',
    's.kitchen.3': 'Il y a des fruits à coque (noix, noisettes…) là-dedans ?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'c.kitchen.q': 'Un client est allergique aux fruits à coque (noix, noisettes…).', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'c.kitchen.a': 'Je demande au chef.',
    'l.service': 'Servir les clients',
    'w.gast': 'le client (au restaurant, à l’hôtel)',
    'w.bestelling': 'la commande',
    'w.rekening': 'l’addition',
    'w.menu': 'le menu',
    'w.afruimen': 'débarrasser (la table)',
    'w.fooi': 'le pourboire',
    's.service.1': 'Qu’est-ce que vous voulez boire ?',
    's.service.2': 'Je peux prendre votre commande ?',
    's.service.3': 'Je débarrasse la table.',
    'c.service.q': 'On peut avoir l’addition ?',
    'c.service.a': 'Bien sûr, j’arrive.',
    'u.clean': 'Le nettoyage',
    'l.cleaning': 'Le matériel de nettoyage',
    'w.dweil': 'la serpillière',
    'w.emmer': 'le seau',
    'w.schoonmaakmiddel': 'le produit de nettoyage',
    'w.stofzuiger': 'l’aspirateur',
    'w.stoffen': 'faire la poussière',
    'w.prullenbak': 'la poubelle',
    's.cleaning.1': 'Où est le seau ?',
    's.cleaning.2': 'Je vais passer l’aspirateur dans le couloir.',
    's.cleaning.3': 'Vide la poubelle.',
    'c.cleaning.q': 'Tu as fini les toilettes ?',
    'c.cleaning.a': 'Presque. Je dois encore en faire deux.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.cleansafe': 'Nettoyer en sécurité',
    'w.glad': 'glissant',
    'w.bordje': 'le panneau',
    'w.mengen': 'mélanger',
    'w.damp': 'les vapeurs',
    'w.luchten': 'aérer',
    'w.spoelen': 'rincer',
    's.cleansafe.1': 'Attention, ça glisse !',
    's.cleansafe.2': 'Pose le panneau.',
    's.cleansafe.3': 'Ne mélange jamais les produits de nettoyage.',
    'c.cleansafe.q': 'Je peux marcher ici ?',
    'c.cleansafe.a': 'Attention, le sol est encore glissant.',
    'c.cv': 'Un CV court', // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.b': 'Ici, un CV est court : 1 ou 2 pages. Écris tes coordonnées, ton expérience de travail, ta formation, tes langues et tes compétences. Une photo n’est pas nécessaire. Tu n’as pas besoin d’écrire ta religion, ton âge ou ta situation familiale. Sois honnête sur ce que tu sais faire. Demande à quelqu’un de vérifier ton néerlandais.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.p': 'Tu peux lire mon CV ? Mon néerlandais est correct ?',
    'c.cv.s': 'Tu as travaillé 3 ans dans une usine dans ton pays, mais tu n’as pas de diplôme. Qu’est-ce que tu mets sur ton CV ?',
    'c.cv.o1': 'Écris honnêtement le travail et ce que tu y faisais.',
    'c.cv.o2': 'N’écris rien, parce que tu n’as pas de diplôme.',
    'c.cv.o3': 'Écris que tu as un diplôme, pour faire meilleure impression.',
    'c.cv.w': 'L’expérience de travail compte, même celle de l’étranger. L’honnêteté est importante : les employeurs peuvent vérifier.',
    'c.interview': 'L’entretien d’embauche',
    'c.interview.b': 'Arrive à l’heure : 5 à 10 minutes en avance. Salue poliment et regarde la personne. Dis en quelques mots ce que tu sais faire. Poser toi-même des questions est normal et positif, par exemple sur les horaires, le travail ou la formation. À la fin, tu peux demander quand tu auras des nouvelles. Tu peux dire que tu apprends encore le néerlandais. Un employeur n’a pas le droit de poser des questions sur ta religion, une grossesse ou ta santé. Tu n’as pas besoin de répondre : tu peux dire poliment que tu préfères ne pas répondre. Tu ne peux pas faire une partie de ce travail à cause de ta santé ? Alors tu dois le dire.', // nieuw, nalezen
    'c.interview.p': 'Je peux aussi poser une question ? Le travail, c’est combien d’heures par semaine ?',
    'c.interview.s': 'À la fin de l’entretien, l’employeur demande : “Heb je nog vragen?” Que fais-tu ?',
    'c.interview.o1': 'Pose une question sur les horaires ou la formation.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.interview.o2': 'Dis non, parce que poser des questions n’est pas poli.',
    'c.interview.o3': 'Parle plus de toi, pour montrer que tu travailles bien.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.interview.w': 'Les questions montrent que le travail t’intéresse. Ici, les employeurs en attendent souvent.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.findwork': 'Ton contrat par écrit',
    'c.findwork.b': 'Demande toujours un contrat écrit et une copie pour toi. Lis-le avant de signer, ou demande de l’aide à une personne de confiance. Avec l’appareil photo de Google Traduction, tu peux le lire dans ta langue. Cache d’abord ton BSN. L’appli fait des erreurs, alors demande aussi à une personne de te l’expliquer. Une agence d’intérim (uitzendbureau) n’a pas le droit de te demander de l’argent pour te trouver un emploi. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.findwork.p': 'Je peux d’abord lire le contrat ?',
    'c.findwork.s': 'Un nouvel employeur dit : “Signe ici maintenant. Tu pourras le lire plus tard.” Que fais-tu ?',
    'c.findwork.o1': 'Demande du temps pour le lire, ou une copie.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.findwork.o2': 'Signe vite, pour ne pas perdre le travail.',
    'c.findwork.o3': 'Signe, et demande une copie après.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.findwork.w': 'Ton contrat dit ce que tu gagnes et quels sont tes droits. Un bon employeur te donne le temps de le lire. Tu peux poser des questions sur tout ce que tu ne comprends pas.',
    'c.contract': 'Période d’essai et travail sur appel',
    'c.contract.b': 'Une période d’essai (proeftijd) doit être écrite. Elle est interdite dans un contrat de 6 mois ou moins. Dans un contrat plus long, de moins de 2 ans, elle dure au maximum 1 mois. Dans un contrat de 2 ans ou plus, ou un contrat à durée indéterminée, elle dure au maximum 2 mois. Tu travailles sur appel (oproepkracht) ? En général, ton employeur doit t’appeler au moins 4 jours avant. S’il appelle plus tard, tu n’as pas besoin de venir. Une cao peut réduire ces 4 jours, mais pas à moins de 1 jour. Si on annule ton travail plus tard que ça, on te paie quand même. Si on t’appelle pour moins de 3 heures de travail, on te paie en général 3 heures. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.', // nalezen: feit gelijk getrokken // nagelezen AI 22 nov
    'c.contract.p': 'La période d’essai est dans mon contrat ?',
    'c.contract.s': 'Ton contrat est de 3 mois. Il est écrit : “Proeftijd: 1 maand”. Que fais-tu ?',
    'c.contract.o1': 'Pose la question : cette période d’essai ne compte pas.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.contract.o2': 'Rien. Chaque contrat a une période d’essai.',
    'c.contract.o3': 'Signe et ne demande jamais rien, parce que le patron sait mieux que toi.',
    'c.contract.w': 'Une période d’essai dans un contrat de 6 mois ou moins ne compte pas. Poser calmement la question est normal. Si la réponse n’est pas claire, demande conseil au syndicat ou au Juridisch Loket.',
    'c.agency': 'Ton agence est ton employeur',
    'c.agency.b': 'Si tu travailles via une agence d’intérim (uitzendbureau), l’agence est ton employeur, pas l’entreprise où tu travailles. Ton contrat et ton salaire viennent de l’agence, et il y a une cao pour les intérimaires (uitzend-cao). Tu as droit au même salaire que les travailleurs de l’entreprise qui font le même travail. Tes autres conditions de travail doivent aussi être, dans l’ensemble, au moins aussi bonnes. Tu reçois aussi une prime de vacances (vakantiegeld) et tu accumules des jours de congé. Note toi-même tes heures de travail, et vérifie-les sur ta fiche de paie. À partir de 2027, chaque agence d’intérim doit demander une autorisation (toelating). À partir de 2028, une entreprise ne peut travailler qu’avec une agence qui a cette autorisation. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov // zin over gelijkwaardige afspraken (31 dec 2026): nieuw, nalezen
    'c.agency.x': 'Ton employeur d’un autre pays te fait travailler ici pour un temps ? Alors tu es en détachement (gedetacheerd). Demande-lui ton formulaire A1 : il montre où tu as ton assurance. Ici, tu reçois quand même au moins le salaire minimum néerlandais.', // nieuw, nalezen (uit een ander land, 10 nov 2026) // nagelezen AI 22 nov
    'c.agency.p': 'Sur ma fiche de paie, il y a trop peu d’heures.',
    'c.agency.s': 'Ta fiche de paie indique 32 heures, mais tu as travaillé 38 heures. Que fais-tu ?',
    'c.agency.o1': 'Montre ta propre liste d’heures à l’agence et demande de corriger.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.agency.o2': 'Ne dis rien, parce que ce n’est que 6 heures.',
    'c.agency.o3': 'Demande au patron de l’entreprise où tu travailles de payer les 6 heures.',
    'c.agency.w': 'C’est l’agence qui te paie, donc c’est l’agence qui doit corriger l’erreur. Ta propre liste de dates et d’heures aide. Poser la question, c’est ton droit.',
    'c.bsn': 'Ton BSN : protège-le',
    'c.bsn.b': 'Tu reçois un BSN (burgerservicenummer) quand tu t’inscris à la mairie (gemeente). Tu es ici seulement pour peu de temps ? Alors tu t’inscris à un guichet RNI. Tu as besoin de ton BSN pour travailler, pour les impôts, pour l’assurance maladie et pour un compte bancaire. Ton employeur a besoin de ta pièce d’identité et de ton BSN. Ne donne pas ton BSN ni une copie de ta pièce d’identité à n’importe qui. Demande d’abord pourquoi ils en ont besoin. Tu déménages ? Déclare ta nouvelle adresse à la gemeente dans les 5 jours. DigiD est ton identifiant pour les sites de l’État : ne le donne jamais à quelqu’un d’autre. Tu habites ou tu travailles ici ? Alors tu dois en général avoir une assurance maladie néerlandaise (zorgverzekering). Fais-le vite. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.bsn.p': 'Pourquoi avez-vous besoin de mon BSN ?',
    'c.bsn.s': 'Un inconnu te propose un travail sur WhatsApp. Il demande une photo de ton passeport et ton identifiant DigiD. Que fais-tu ?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.bsn.o1': 'Ne donne jamais ton identifiant DigiD. Vérifie qui il est.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.bsn.o2': 'Envoie tout vite pour avoir le travail.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.bsn.o3': 'Envoie seulement la photo du passeport.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.bsn.w': 'Avec ton DigiD ou une copie de ta pièce d’identité, d’autres personnes peuvent utiliser ton nom, par exemple pour des prêts ou des allocations. Un vrai employeur a besoin de ta pièce d’identité et de ton BSN, mais jamais de ton identifiant DigiD.',
    'c.housing': 'Le logement par ton employeur',
    'c.housing.b': 'Ton employeur ou ton agence s’occupe de ton logement ? Alors le contrat de location doit être séparé de ton contrat de travail. Demande un contrat de location écrit et une preuve de ce que tu paies. Le loyer peut être retenu sur ton salaire seulement si tu es d’accord par écrit, et dans les limites de la loi : vérifie-le sur ta fiche de paie. Une caution (borg) est au maximum de 2 mois de loyer de base. Tu la récupères quand tu pars, moins les vrais dégâts. Inscris-toi à ton adresse auprès de la gemeente. Logement dangereux, menaces ou frais injustes ? Signale-le à la gemeente (meldpunt), et demande un conseil gratuit au Juridisch Loket ou à un service de conseil logement. Pour un problème de loyer ou de charges, il y a la Huurcommissie. Ton travail se termine ? Demande conseil avant de quitter ton logement. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.',
    'c.housing.p': 'Je peux avoir une preuve que j’ai payé ?',
    'c.housing.s': 'Ton travail se termine. L’agence dit : “Tu dois quitter la maison demain.” Que fais-tu ?',
    'c.housing.o1': 'Demande d’abord conseil au Juridisch Loket.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.housing.o2': 'Pars tout de suite et oublie ta caution.',
    'c.housing.o3': 'Reste, et ne réponds plus à l’agence.',
    'c.housing.w': 'Ton contrat de location a ses propres règles, séparées de ton travail. Un conseil gratuit t’aide à connaître tes droits, par exemple sur le moment où tu dois partir et sur ta caution.',
    'c.payslip': 'Vérifie ta fiche de paie',
    'c.payslip.b': 'Le brut (bruto), c’est ton salaire avant les impôts. Le net (netto), c’est ce que tu reçois sur ton compte : le brut moins les impôts et les cotisations (loonheffing). Ton employeur doit te donner une fiche de paie (loonstrook). Vérifie les heures et le salaire sur chaque fiche de paie, et note les heures que tu travailles. Tu as deux emplois ? Utilise la réduction d’impôt (loonheffingskorting) chez un seul employeur. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.payslip.p': 'J’ai travaillé plus d’heures. Tu peux vérifier ?',
    'c.payslip.s': 'Ta fiche de paie indique moins d’heures que tu en as travaillé. Que fais-tu ?',
    'c.payslip.o1': 'Montre tes notes et demande à ton responsable de vérifier.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.payslip.o2': 'Ne dis rien, parce que tu ne veux pas de problèmes.',
    'c.payslip.o3': 'Attends un mois : ce sera juste sur la prochaine fiche de paie.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.payslip.w': 'Les erreurs sur une fiche de paie arrivent. Poser la question est normal, et c’est ton droit. Tes propres notes de dates et d’heures aident beaucoup.',
    'c.extra': 'La prime de vacances et le salaire minimum',
    'c.extra.b': 'Tu reçois une prime de vacances (vakantiegeld) : au moins 8 % de ton salaire brut. La plupart des employeurs la paient une fois par an, en mai ou en juin. Ton salaire ne peut jamais être plus bas que le salaire minimum légal (minimumloon) ; pour les travailleurs de moins de 21 ans, il est plus bas. Le montant change chaque année en janvier et en juillet : vérifie-le sur rijksoverheid.nl. Une cao donne souvent un supplément pour les heures sup ou le travail de nuit. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.', // nieuw, nalezen
    'c.extra.p': 'Quand est-ce que je reçois ma prime de vacances ?',
    'c.extra.s': 'Un collègue dit : “En mai, le patron te donne de l’argent en plus.” Qu’est-ce que c’est ?',
    'c.extra.o1': 'La prime de vacances : au moins 8 % de ton salaire brut.',
    'c.extra.o2': 'Un cadeau, seulement pour les meilleurs travailleurs.',
    'c.extra.o3': 'Un 13e mois : un mois de salaire en plus, pour tout le monde.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.extra.w': 'La prime de vacances est ton droit, pas un cadeau. Tu la gagnes avec chaque heure de travail. Si tu quittes ton emploi plus tôt, tu la reçois avec ton dernier salaire.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.phone': 'Ton téléphone au travail',
    'c.phone.b': 'Beaucoup de lieux de travail interdisent le téléphone pendant le travail, surtout près des machines et des chariots élévateurs, ou dans la production alimentaire. Ça peut être dangereux ou pas hygiénique. Utilise ton téléphone pendant ta pause. Tu attends un appel urgent de ta famille ? Préviens d’abord ton responsable. Ne prends pas de photos ni de vidéos au travail sans autorisation : pense à la vie privée des collègues et aux secrets de l’entreprise. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.phone.p': 'Mon enfant est malade. Je peux garder mon téléphone allumé ?',
    'c.phone.s': 'Ta mère est à l’hôpital et elle peut appeler aujourd’hui. Les téléphones sont interdits sur le lieu de travail. Que fais-tu ?',
    'c.phone.o1': 'Préviens ton responsable et demande comment on peut te joindre.',
    'c.phone.o2': 'Garde ton téléphone dans ta poche et réponds discrètement à la machine.',
    'c.phone.o3': 'Reste à la maison sans dire pourquoi à personne.',
    'c.phone.w': 'Les responsables comprennent en général une urgence familiale. Quand ils le savent, ils peuvent trouver une solution sûre, par exemple une heure fixe pour regarder ton téléphone.',
    'c.smoking': 'Fumer seulement dehors',
    'c.smoking.b': 'Aux Pays-Bas, la loi interdit de fumer à l’intérieur d’un lieu de travail. C’est vrai aussi pour la cigarette électronique (vape). Depuis 2022, les fumoirs à l’intérieur des entreprises ne sont plus autorisés. Fume seulement dehors, à l’endroit que ton employeur permet, et en général seulement pendant ta pause. Des pauses cigarette en plus ne sont pas un droit : mets-toi d’accord avec ton responsable. Ne fume jamais près de choses qui brûlent facilement, comme du carburant ou des cartons dans un entrepôt. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.smoking.p': 'Je peux fumer dehors pendant ma pause ?',
    'c.smoking.s': 'Il fait froid et il pleut. Un collègue dit : “Fume dans la réserve, personne ne le voit.” Que fais-tu ?',
    'c.smoking.o1': 'Dis non, et fume dehors pendant ta pause.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.smoking.o2': 'Fume vite dans la réserve, juste cette fois.',
    'c.smoking.o3': 'Utilise plutôt ta vape à l’intérieur, parce que c’est permis.',
    'c.smoking.w': 'Fumer à l’intérieur est contre la loi et peut provoquer un incendie. Une vape à l’intérieur est interdite aussi. Respecter la règle protège tout le monde.',
    'c.clock': 'Pointe toi-même',
    'c.clock.b': 'Pointe toi-même à l’arrivée et au départ, au moment où tu commences et finis vraiment de travailler. Ne pointe jamais pour un collègue, et ne laisse jamais quelqu’un d’autre utiliser ton badge. C’est considéré comme une fraude et ça peut mener au licenciement. Tu vas être en retard ? Appelle avant le début de ton service. Vérifie que tes heures pointées correspondent à ta fiche de paie. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.clock.p': 'J’ai oublié de pointer en partant. Tu peux corriger ?',
    'c.clock.s': 'Un collègue te donne son badge : “Pointe pour moi, j’aurai 20 minutes de retard.” Que fais-tu ?',
    'c.clock.o1': 'Dis non, et dis-lui d’appeler le responsable.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.clock.o2': 'Fais-le juste une fois, parce que c’est ton ami.',
    'c.clock.o3': 'Pointe pour lui et préviens le responsable plus tard.',
    'c.clock.w': 'Pointer pour quelqu’un d’autre est considéré comme une fraude, pour vous deux. Dire non protège ton collègue et ton propre emploi.',
    'c.hygiene': 'La tête claire, les mains propres',
    'c.hygiene.b': 'L’alcool et la drogue au travail, ou venir travailler après en avoir pris, sont interdits dans presque toutes les entreprises. C’est très dangereux près des machines et des chariots élévateurs, et ça peut mener au licenciement. Un médicament te donne sommeil ou des vertiges ? Dis-le à ton responsable, pour pouvoir faire un travail sans danger. Tu n’as pas besoin de dire quel médicament. Dans la production alimentaire, les règles d’hygiène sont strictes : lave-toi les mains, porte des vêtements de travail propres, une charlotte si nécessaire, et pas de bijoux. Vomissements ou diarrhée ? Signale-le avant de commencer. Garde ton poste de travail en ordre. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.hygiene.p': 'Je prends un médicament. Il me donne sommeil.',
    'c.hygiene.s': 'Ton médecin te donne un médicament qui donne sommeil. Demain, tu dois conduire un chariot élévateur. Que fais-tu ?',
    'c.hygiene.o1': 'Préviens ton responsable avant de commencer.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.hygiene.o2': 'Ne dis rien et conduis très lentement.',
    'c.hygiene.o3': 'Arrête le médicament sans demander à ton médecin.',
    'c.hygiene.w': 'Ton responsable n’a pas besoin de savoir quel médicament, seulement que tu ne peux pas conduire ou travailler avec des machines maintenant. Ça vous protège, toi et tes collègues.',
    'c.smalltalk': 'Bavarder pendant la pause',
    'c.smalltalk.b': 'Les petites conversations pendant la pause sont normales. Elles t’aident à te sentir membre de l’équipe. On t’accueille volontiers à la table du café ou du déjeuner. Les sujets faciles sont le week-end, la météo, le sport et les vacances. Les questions sur le salaire, la religion ou la vie privée de quelqu’un sont souvent trop personnelles au début. Pour leur anniversaire, les gens apportent souvent quelque chose pour l’équipe (trakteren), comme un gâteau. C’est l’anniversaire d’un collègue ? Dis “Gefeliciteerd!”.',
    'c.smalltalk.p': 'Joyeux anniversaire !',
    'c.smalltalk.s': 'Pendant la pause, tes collègues sont assis ensemble à une table. Tu ne les connais pas encore bien. Que fais-tu ?',
    'c.smalltalk.o1': 'Demande “Mag ik bij jullie zitten?” et joins-toi à eux avec une petite conversation.',
    'c.smalltalk.o2': { m: 'Mange seul dehors tous les jours, pour ne pas les déranger.', f: 'Mange seule dehors tous les jours, pour ne pas les déranger.', x: 'Mange dehors, à l’écart, tous les jours, pour ne pas les déranger.' }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.smalltalk.o3': 'Demande à chaque collègue combien il gagne.',
    'c.smalltalk.w': 'Venir à la table, c’est bien accueilli, et ça t’aide à connaître l’équipe. Une question simple comme “Hoe was je weekend?” est un bon début.',
    'c.mistakes': 'Les erreurs, c’est normal',
    'c.mistakes.b': 'Tout le monde fait des erreurs au travail. Dis-le vite, pour qu’on puisse corriger : “Sorry, ik heb een fout gemaakt.” Cacher une erreur est vu comme bien pire que l’erreur elle-même. Une remarque parle du travail, pas de toi comme personne. Tu as reçu un compliment ? Dis simplement merci. Tu ne sais pas bien quoi améliorer ? Demande : “Kun je het uitleggen?”',
    'c.mistakes.p': 'Pardon, j’ai fait une erreur. Comment je peux réparer ça ?',
    'c.mistakes.s': 'Tu as mis 20 cartons sur la mauvaise palette. Personne ne l’a encore vu. Que fais-tu ?',
    'c.mistakes.o1': 'Dis-le à ton responsable et aide à corriger.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.mistakes.o2': 'Ne dis rien et espère que personne ne le remarque.',
    'c.mistakes.o3': 'Dis que c’est un collègue qui l’a fait.',
    'c.mistakes.w': 'Une erreur dite tôt est facile à corriger. L’honnêteté crée la confiance, et ça compte plus que ne jamais faire d’erreur.',
    'c.respect': 'Le respect pour tout le monde',
    'c.respect.b': 'Au travail, tout le monde est égal et tout le monde est traité avec respect, quels que soient son genre, son origine, sa religion ou son orientation sexuelle. C’est toi qui décides du contact physique. On se serre souvent la main. Mais tu peux aussi saluer d’une autre façon polie, par exemple d’un signe de tête et d’un sourire. Ensuite, explique-le en quelques mots. Les blagues sur l’origine ou la religion de quelqu’un, les menaces, le harcèlement (pesten) et les comportements sexuels non voulus ne sont pas acceptés. Tu peux le signaler à ton responsable, ou à une personne de confiance (vertrouwenspersoon) si ton entreprise en a une.',
    'c.respect.p': 'Je préfère ne pas serrer la main, mais je te salue avec plaisir.',
    'c.respect.s': 'Un collègue fait souvent des blagues sur ta religion. Tu lui as demandé d’arrêter, mais il continue. Que fais-tu ?',
    'c.respect.o1': 'Dis-le à ton responsable ou au vertrouwenspersoon.',
    'c.respect.o2': 'Ris avec lui, pour éviter les problèmes.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.respect.o3': 'Fais toi aussi des blagues sur ses origines.',
    'c.respect.w': 'Ce genre de blagues n’est pas accepté au travail. Le signaler est normal : l’entreprise doit garder le lieu de travail sûr pour tout le monde.',
    'c.health': 'Les pauses et les horaires de travail',
    'c.health.b': 'La loi protège ta santé. Tu travailles plus de 5 h 30 ? Alors tu as au moins 30 minutes de pause (ça peut être 2 fois 15 minutes). Plus de 10 heures ? Alors au moins 45 minutes. Une cao peut avoir des règles de pause un peu différentes. Tu peux travailler au maximum 12 heures par service et 60 heures par semaine. Tu as moins de 18 ans ? Alors tu peux travailler moins d’heures au maximum. Ton employeur doit te donner gratuitement des équipements de protection, comme des chaussures de sécurité ou des gants. Travail dangereux ou salaire trop bas ? Tu peux le signaler à la Nederlandse Arbeidsinspectie, même sans donner ton nom. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.health.p': 'Je n’ai pas encore eu de pause.',
    'c.health.s': 'Tu as travaillé 6 heures sans pause. Ton responsable te demande de continuer. Que fais-tu ?',
    'c.health.o1': 'Dis que tu as besoin de ta pause maintenant.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.health.o2': 'Continue, et prends une pause plus longue plus tard.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.health.o3': 'Quitte le travail et rentre chez toi sans rien dire.',
    'c.health.w': 'Quand tu travailles plus de 5 h 30, la pause, c’est la loi, pas une faveur. Le repos t’aide aussi à travailler en sécurité.',
    'c.rights': 'Discrimination et licenciement',
    'c.rights.b': 'La discrimination au travail est interdite, par exemple à cause de ton origine, de ta religion ou de ton genre. Ton employeur ne peut pas simplement te licencier : normalement, il a besoin de l’autorisation de l’UWV ou d’un juge, ou de ton accord. (Pendant une période d’essai ou à la fin d’un contrat temporaire, d’autres règles s’appliquent.) Ne signe pas un papier sur ton licenciement que tu ne comprends pas. Tu as signé un accord pour mettre fin à ton emploi (vaststellingsovereenkomst) ? Alors en général, tu peux encore l’annuler par écrit dans les 14 jours. Demande d’abord de l’aide. Va au syndicat (par exemple la FNV), à un service contre la discrimination ou au Juridisch Loket. Le Juridisch Loket donne des conseils juridiques gratuits. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.',
    'c.rights.p': 'Je veux d’abord demander conseil.',
    'c.rights.s': 'Ton patron te donne un papier : “Signe aujourd’hui, et tu pars d’un commun accord.” Tu ne le comprends pas bien. Que fais-tu ?',
    'c.rights.o1': 'Ne signe pas encore. Demande d’abord conseil.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.rights.o2': 'Signe, parce que le patron dit que c’est bon.',
    'c.rights.o3': 'Range le papier et n’en parle jamais.',
    'c.rights.w': 'Il y a une erreur dedans ? Alors tu peux perdre des droits, par exemple à l’allocation chômage (WW). Demander du temps pour avoir un conseil est normal et permis.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay': 'Moet, hoeft niet, mag niet', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.b': 'En néerlandais, le contraire de “moeten” est “niet hoeven”. “Je moet tekenen” veut dire : tu n’as pas le choix. “Je hoeft niet te tekenen” veut dire : tu peux choisir. “Je mag niet tekenen” veut dire : c’est interdit. Attention : en anglais, “must not” veut dire “mag niet”. En français aussi, “tu ne dois pas” veut dire “mag niet”, et “hoeft niet” veut dire “tu n’as pas besoin”. Tu as un doute ? Demande.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.p': 'Je dois le faire, ou j’ai le choix ?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.s': 'Ton chef d’équipe dit : “Je hoeft zaterdag niet te komen.” Qu’est-ce qu’il veut dire ?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.o1': 'Tu n’as pas besoin de venir samedi. Tu peux choisir.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.o2': 'Tu n’as pas le droit de venir samedi.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.o3': 'Tu dois venir samedi.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay.w': '“Niet hoeven” veut dire que ce n’est pas obligatoire : tu peux choisir. “Niet mogen” voudrait dire que c’est interdit.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.leave': 'Les vacances et le congé d’urgence',
    'c.leave.b': 'La loi te donne des jours de congé payés : au moins 4 fois le nombre de jours que tu travailles par semaine. À temps plein, 5 jours par semaine ? Alors au moins 20 jours par an. Une cao peut donner plus. Demande ton congé à temps, et par écrit. Une urgence soudaine, comme un accident ou une maladie dans ta famille ? Alors tu peux avoir un court congé payé (calamiteitenverlof). Préviens tout de suite ton employeur. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.leave.p': 'Je voudrais demander un congé pour juillet.',
    'c.leave.s': 'Tu veux rendre visite à ta famille à l’étranger pendant trois semaines cet été. Que fais-tu ?',
    'c.leave.o1': 'Demande ton congé tôt à ton employeur, par écrit.',
    'c.leave.o2': 'Pars, et préviens ton patron à ton retour.',
    'c.leave.o3': 'Demande à un collègue de prévenir le patron la veille.',
    'c.leave.w': 'Ton employeur doit en général dire oui. Il ne peut refuser que pour une raison très importante, et il doit alors le faire par écrit dans les 2 semaines. Demander tôt donne le plus de chances d’avoir un oui.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness': 'Tes droits quand tu es malade',
    'c.illness.b': 'Quand tu es malade, ton employeur doit payer au moins 70 % de ton salaire, pendant 2 ans au maximum. Une cao donne souvent plus. Il peut y avoir jusqu’à 2 jours de carence (wachtdagen) sans salaire, mais seulement si ton contrat ou ta cao le dit. Ton patron n’a pas le droit de demander quelle maladie tu as. Tu parles de ta santé et de ton travail avec le médecin du travail (bedrijfsarts). Appelle ton employeur quand tu vas mieux (betermelden). La première année, tu reçois au moins le salaire minimum. Un contrat temporaire s’arrête à sa date de fin, même pendant une maladie. Tu travailles via une agence membre de l’ABU ou de la NBBU ? Alors ton contrat ne s’arrête pas parce que tu es malade, seulement à sa date de fin. Avec une autre agence, il peut s’arrêter, s’il a une clause d’intérim (uitzendbeding). Ton contrat est fini et tu es encore malade ? Pose tes questions sur la Ziektewet à l’agence ou à l’UWV, ou demande à un syndicat. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.', // nieuw, nalezen
    'c.illness.x': 'Tu es en arrêt maladie et tu veux aller dans ton pays ? Demande d’abord à ton employeur ou à l’agence. Sans accord, ton salaire peut s’arrêter. Donne ton adresse là-bas et réponds au téléphone.', // nieuw, nalezen (uit een ander land, 10 nov 2026) // nagelezen AI 22 nov
    'c.illness.p': 'Je vais mieux. Je viens travailler demain.',
    'c.illness.s': 'Tu es malade depuis une semaine. Ton employeur t’envoie chez le médecin du travail. Que fais-tu ?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.o1': 'Vas-y, et parle de ta santé et de ton travail.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.o2': 'N’y va pas : tu as ton propre médecin.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.o3': 'Retourne au travail alors que tu es encore malade.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.w': 'Le médecin du travail t’aide à reprendre le travail en bonne santé. Il ne donne pas tes détails médicaux à ton patron, seulement le travail que tu peux faire.',
    'c.warning': 'Les signes d’exploitation',
    'c.warning.b': 'Fais attention à ces signes. Ton employeur garde ton passeport ou ta pièce d’identité. C’est interdit : tu gardes toi-même tes papiers. Un employeur peut seulement faire une copie. Tu reçois beaucoup moins que le salaire convenu, ou pas de fiche de paie. Tu dois rembourser une grosse dette à l’employeur ou à l’agence. Tu dois faire des journées extrêmement longues, sans avoir le choix. Quelqu’un te menace, ou utilise ton logement pour faire pression sur toi. Ce n’est pas normal et c’est interdit. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.',
    'c.warning.p': 'Je veux récupérer mon passeport.',
    'c.warning.s': 'Le premier jour, l’agence dit : “On garde ton passeport, pour la sécurité.” Que fais-tu ?',
    'c.warning.o1': 'Garde-le toi-même. Ils peuvent faire une copie.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.warning.o2': 'Donne-le, parce que l’agence connaît les règles.',
    'c.warning.o3': 'Donne-le, mais prends-le d’abord en photo.',
    'c.warning.w': 'Ton passeport est à toi. Le garder est une façon de contrôler les travailleurs. Un employeur a seulement besoin d’une copie pour ses dossiers.',
    'c.gethelp': 'Où trouver de l’aide',
    'c.gethelp.b': 'Tu vois des signes d’exploitation, pour toi ou pour quelqu’un d’autre ? Demande de l’aide. Tu peux le signaler à la Nederlandse Arbeidsinspectie, même de façon anonyme, ou à la police. Meld Misdaad Anoniem : 0800-7000. Conseil juridique gratuit : le Juridisch Loket. En danger ? Appelle le 112. Toute personne qui travaille aux Pays-Bas peut avoir de l’aide, y compris les migrants. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.gethelp.p': 'J’ai besoin d’aide. On m’exploite.',
    'c.gethelp.s': 'Un ami travaille 14 heures par jour, presque sans salaire. Il a peur de son patron. Que peux-tu faire ?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.gethelp.o1': 'Aide-le à contacter l’Arbeidsinspectie ou le Juridisch Loket.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.gethelp.o2': 'Dis-lui que c’est normal pour les nouveaux travailleurs.',
    'c.gethelp.o3': 'Dis-lui d’attendre la fin de son contrat, puis de partir.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.gethelp.w': 'L’aide existe pour toute personne qui travaille aux Pays-Bas. On peut aussi faire un signalement sans donner de noms.',
    'c.callin': 'Appeler ton responsable',
    'c.callin.b': 'Quand tu appelles ton responsable, dis ton nom, la raison, et quand tu penses revenir. Malade ? Tu dois seulement dire que tu es malade, pas quelle maladie tu as. Appelle : n’envoie pas seulement un message, sauf si ton entreprise dit qu’un message suffit. Pas de réponse ? Laisse un message vocal et réessaie. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.callin.p': 'Bonjour, c’est Henk. Je ne peux pas venir aujourd’hui.',
    'c.callin.s': 'Ton enfant est malade et tu ne peux pas venir travailler. Ton entreprise veut que tu appelles. Que fais-tu ?',
    'c.callin.o1': 'Appelle ton responsable avant ton service.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.callin.o2': 'Envoie un petit message au début de ton service.',
    'c.callin.o3': 'Demande à ton voisin d’appeler pour toi.',
    'c.callin.w': 'Un appel est clair et rapide, et ton responsable peut poser des questions. Dire quand tu penses revenir l’aide à s’organiser. Dis aussi ton nom et la raison.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.texting': 'Les messages au travail : courts et polis',
    'c.texting.b': 'Écris des messages courts et polis au travail. Dis qui tu es et ce qui se passe, et termine par une salutation. Par exemple : “Hoi Mark, ik ben 10 minuten te laat. Sorry! Groet, Ali”. Regarde souvent ton planning (rooster) dans l’appli. Réponds à temps aux demandes de service. Pour échanger un service, ton responsable ou le planificateur doit d’abord être d’accord, alors demande : “Mag ik mijn dienst ruilen?” Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.texting.p': { m: 'Salut Mark, j’ai 10 minutes de retard. Désolé ! À plus, Ali', f: 'Salut Mark, j’ai 10 minutes de retard. Désolée ! À plus, Ali', x: 'Salut Mark, j’ai 10 minutes de retard. Pardon ! À plus, Ali' }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.texting.s': 'Tu vas avoir 10 minutes de retard. Quel message à ton responsable est le meilleur ?',
    'c.texting.o1': '“Hoi Mark, ik ben 10 minuten te laat. Sorry! Groet, Ali”',
    'c.texting.o2': '“Sorry, ik ben er zo!” (sans ton nom, sans l’heure).', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.texting.o3': 'Un message vocal de trois minutes sur la circulation.',
    'c.texting.w': 'Un bon message dit qui tu es et ce qui se passe, en quelques mots. Comme ça, ton responsable le sait tout de suite.',
    'c.certs': 'Les certificats t’aident',
    'c.certs.b': 'Dans la construction, l’industrie et l’intérim, tu as souvent besoin d’un certificat VCA (sécurité). Pour conduire un chariot élévateur, tu as en général besoin d’un certificat de cariste (heftruckcertificaat). Demande à ton employeur s’il paie le cours et l’examen.',
    'c.certs.p': 'Je peux faire un cours VCA ici ?',
    'c.certs.s': 'Une offre d’emploi demande un certificat VCA. Tu ne l’as pas encore. Que fais-tu ?',
    'c.certs.o1': 'Demande à l’employeur ou à l’agence de t’aider à l’obtenir.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.certs.o2': 'Ne postule pas, parce que tu n’auras jamais le travail.',
    'c.certs.o3': 'Dis que tu l’as, et espère que personne ne vérifie.',
    'c.certs.w': 'Beaucoup d’employeurs et d’agences aident pour le VCA. Demander montre que tu veux apprendre.',
    'c.diploma': 'Ton diplôme compte',
    'c.diploma.b': 'Tu as un diplôme d’un autre pays ? Tu peux le faire évaluer par l’IDW (Internationale Diplomawaardering). Alors les employeurs peuvent voir ce qu’il vaut ici. Une formation est obligatoire pour ton travail ? Alors ton employeur doit la payer, et elle compte comme temps de travail. Demande à ton responsable s’il y a des cours. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.diploma.p': 'Il y a des cours pour moi ?',
    'c.diploma.s': 'Ton employeur dit que tu dois faire une formation de sécurité obligatoire samedi, sans salaire. Qu’est-ce qui est vrai ?',
    'c.diploma.o1': 'L’employeur la paie, et c’est du temps de travail.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.diploma.o2': 'Une formation est toujours pendant ton temps libre.',
    'c.diploma.o3': 'Tu dois payer la formation toi-même.',
    'c.diploma.w': 'Si une formation est obligatoire pour ton travail, l’employeur paie et elle compte comme temps de travail. Si ce n’est pas clair, demande conseil.',
    'c.doctor': 'Médecin ou 112 ?',
    'c.doctor.b': 'Inscris-toi chez un médecin généraliste (huisarts) près de chez toi. Tu as besoin de soins urgents le soir, la nuit ou le week-end ? Appelle la huisartsenpost. Appelle le 112 seulement en cas d’urgence : danger de mort, incendie ou crime en train de se passer. Tu reçois les médicaments à la pharmacie (apotheek).', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.doctor.p': 'Je veux m’inscrire chez le médecin généraliste.',
    'c.doctor.s': 'C’est samedi soir. Ton enfant a beaucoup de fièvre, mais il est réveillé et respire normalement. Que fais-tu ?',
    'c.doctor.o1': 'Appelle la huisartsenpost.',
    'c.doctor.o2': 'Appelle le 112.',
    'c.doctor.o3': 'Attends lundi et ne fais rien.',
    'c.doctor.w': 'La huisartsenpost aide pour les soins urgents en dehors des heures de bureau. Le 112, c’est pour les urgences : danger de mort, incendie ou crime en train de se passer.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.insurance': 'L’assurance maladie',
    'c.insurance.b': 'Quand tu habites ou travailles aux Pays-Bas, une assurance maladie de base est en général obligatoire. Tu paies une prime chaque mois. Chaque année, il y a une franchise (eigen risico) : les premiers frais, tu les paies toi-même. Le montant change : vérifie-le chez ton assureur. Les visites chez le médecin généraliste (huisarts) ne comptent pas pour la franchise. Avec un petit revenu, tu peux peut-être recevoir une allocation (zorgtoeslag). Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.insurance.p': 'J’ai besoin d’une assurance maladie. Vous pouvez m’aider ?',
    'c.insurance.s': 'Tu as commencé à travailler ici il y a deux semaines et tu n’as pas encore d’assurance maladie. Que fais-tu ?',
    'c.insurance.o1': 'Prends vite une assurance maladie.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.insurance.o2': 'Attends : l’assurance de ton pays suffit.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.insurance.o3': 'Utilise la carte d’assurance d’un ami.',
    'c.insurance.w': 'Sans assurance, un médecin ou un hôpital peut coûter très cher, et tu peux avoir une amende. Le faire vite te protège. Ton employeur ou ton agence peut t’aider.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.letters': 'N’ignore pas les lettres',
    'c.letters.b': 'N’ignore pas les lettres de la Belastingdienst, de la gemeente ou de l’UWV. Demande à une personne de confiance de t’aider à les lire. La déclaration d’impôts (aangifte) pour l’année passée doit en général être faite avant le 1er mai. Tu peux demander plus de temps. Les allocations (toeslagen) comme la zorgtoeslag et la huurtoeslag dépendent de ton revenu. Si tu reçois trop, tu dois rembourser, alors garde tes informations de revenu à jour. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.letters.p': 'J’ai reçu une lettre. Tu peux m’aider ?',
    'c.letters.s': 'Tu reçois une lettre de la Belastingdienst. Tu ne la comprends pas. Que fais-tu ?',
    'c.letters.o1': 'Demande de l’aide à une personne de confiance.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.letters.o2': 'Mets-la dans un tiroir et attends.',
    'c.letters.o3': 'Jette-la, parce que c’est sûrement de la publicité.',
    'c.letters.w': 'Les lettres officielles ont souvent une date limite. Si tu réagis à temps, les problèmes sont en général plus faciles à régler.',
    'c.scams': 'Attention aux arnaques',
    'c.scams.b': 'Ta banque ne demande jamais tes codes ou ton code PIN par téléphone, SMS ou e-mail. Ne clique pas sur les liens dans des messages que tu n’attendais pas. Quelqu’un te pousse à payer vite ? Arrête et vérifie d’abord. Appelle ta banque au numéro officiel, par exemple le numéro sur ta carte bancaire ou sur son site.',
    'c.scams.p': 'Je rappelle moi-même la banque.',
    'c.scams.s': 'Tu reçois un SMS : “Ton compte bancaire va être bloqué. Clique sur ce lien maintenant.” Que fais-tu ?',
    'c.scams.o1': 'Ne clique pas. Appelle ta banque au numéro officiel.',
    'c.scams.o2': 'Clique vite, pour que ton compte ne soit pas bloqué.',
    'c.scams.o3': 'Réponds au SMS et demande si c’est vrai.',
    'c.scams.w': 'Les escrocs mettent la pression et utilisent de faux liens. Ta banque ne demande jamais tes codes par un lien ou un message.',
    'c.bike': 'Aller au travail à vélo',
    'c.bike.b': 'Allume tes lumières quand il fait noir. Roule sur la piste cyclable et respecte les feux et les panneaux. Attache toujours ton vélo avec un antivol. Il est interdit de tenir ton téléphone à la main quand tu roules à vélo.',
    'c.bike.p': 'Où est-ce que je peux garer mon vélo ?',
    'c.bike.s': 'Il fait noir et tu vas à vélo à ton service de nuit. Ton téléphone sonne. Que fais-tu ?',
    'c.bike.o1': 'Arrête-toi à un endroit sûr avant de répondre.',
    'c.bike.o2': 'Réponds avec le téléphone à la main en roulant.',
    'c.bike.o3': 'Continue de rouler, et regarde vite ton téléphone.',
    'c.bike.w': 'Un téléphone à la main à vélo, c’est interdit et dangereux. S’arrêter d’abord ne prend qu’un moment.',
    'c.transit': 'Bus, train et frais de trajet',
    'c.transit.b': 'Dans la plupart des bus et des trains, tu peux payer avec ta carte bancaire (OVpay). Valide au départ ET à l’arrivée avec la même carte, sinon tu paies trop. Le remboursement des frais de trajet (reiskostenvergoeding) n’est pas un droit légal : ça dépend de ton employeur ou de ta cao. Pose la question. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.transit.p': 'Est-ce que mes frais de trajet sont remboursés ?',
    'c.transit.s': 'Tu vas au travail en bus tous les jours. Un collègue reçoit de l’argent pour le trajet, toi non. Que fais-tu ?',
    'c.transit.o1': 'Demande à ton responsable les règles de l’entreprise ou de la cao.',
    'c.transit.o2': 'Ne dis rien, parce que ce n’est sûrement pas pour toi.',
    'c.transit.o3': 'Dis à ton responsable : la loi dit que tu dois l’avoir aussi.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.transit.w': 'Le remboursement des frais de trajet dépend de l’employeur ou de la cao. Poser la question est normal et t’aide à connaître tes droits.',
    'c.ww': 'L’allocation chômage (WW)',
    'c.ww.b': 'Tu as perdu ton emploi ? Demande la WW à l’UWV le plus vite possible, dans la semaine après ton premier jour sans travail. En général, tu dois avoir travaillé au moins 26 des 36 dernières semaines. Si tu démissionnes toi-même, en général tu n’as pas la WW. Inscris-toi comme demandeur d’emploi sur werk.nl. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.ww.x': 'Tu cherches du travail dans un autre pays de l’UE ? Parfois, tu peux emporter ton WW. Avant de partir, demande le formulaire U2 à l’UWV. Sans U2, ton WW s’arrête.', // nieuw, nalezen (uit een ander land, 10 nov 2026) // nagelezen AI 22 nov
    'c.ww.p': 'Je veux demander l’allocation chômage. Qu’est-ce que je dois faire ?',
    'c.ww.s': 'Ton travail t’énerve et tu veux démissionner aujourd’hui. Que vaut-il mieux faire ?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.ww.o1': 'Demande d’abord conseil, avant de démissionner.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.ww.o2': 'Démissionne aujourd’hui : tu auras quand même la WW.',
    'c.ww.o3': 'Ne viens plus au travail sans rien dire.',
    'c.ww.w': 'Démissionner peut te faire perdre ton allocation. Parler d’abord avec ton responsable, le syndicat ou le Juridisch Loket peut t’aider à trouver une meilleure solution.',
    'c.newjob': 'Chercher un nouveau travail',
    'c.newjob.b': 'Avant de partir, demande une référence (referentie). Garde tes fiches de paie et ton contrat. Mets ton CV à jour. Cherche du travail dans les agences d’intérim (uitzendbureaus) et sur werk.nl. Ne paie jamais pour avoir un emploi. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.',
    'c.newjob.p': 'Je peux donner votre nom comme référence ?',
    'c.newjob.s': 'Quelqu’un te propose un travail, mais d’abord tu dois payer 300 euros “pour le travail”. Que fais-tu ?',
    'c.newjob.o1': 'Ne paie pas. Cherche une vraie agence.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.newjob.o2': 'Paie, parce qu’un bon travail le vaut bien.',
    'c.newjob.o3': 'Paie la moitié maintenant et le reste plus tard.',
    'c.newjob.w': 'Demander de l’argent pour un emploi est un signal d’alerte. Une agence d’intérim n’a pas le droit de te faire payer pour te trouver du travail. Tu peux aussi chercher du travail sur werk.nl.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.tools': 'La réunion toolbox',
    'c.tools.b': 'Sur beaucoup de chantiers, il y a régulièrement une courte réunion de sécurité : la réunion toolbox. On y parle des risques et des nouvelles règles. Vas-y, écoute, et pose des questions si tu ne comprends pas. Vérifie tes outils avant de les utiliser. Un outil est cassé ? Dis-le à ton responsable.',
    'c.tools.p': 'Cette perceuse est cassée. Il y en a une autre ?',
    'c.tools.s': 'Il y a une réunion toolbox, mais ton néerlandais n’est pas encore bon. Que fais-tu ?',
    'c.tools.o1': 'Vas-y, et demande ensuite à un collègue ce que tu as manqué.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.tools.o2': 'N’y va pas, parce que de toute façon tu ne vas pas comprendre.',
    'c.tools.o3': 'Signe la liste de présence sans y aller.',
    'c.tools.w': 'Les informations de sécurité sont pour tout le monde. Une appli de traduction peut t’aider à suivre la réunion, si les téléphones y sont permis. Demander ensuite à un collègue est normal et permet de vérifier que tu as bien compris.',
    'c.site': 'Arrête-toi et vérifie : la LMRA',
    'c.site.b': 'Avant de commencer un travail, arrête-toi un moment et vérifie : qu’est-ce qui peut mal tourner ici ? C’est la LMRA (analyse des risques de dernière minute). Porte toujours ton casque, et une protection antichute quand tu travailles en hauteur. Ne te mets jamais sous une charge suspendue. Le travail est vraiment dangereux ? Alors tu peux arrêter, et tu dois le dire tout de suite à ton responsable. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.site.p': 'Je ne commence pas encore. Ce n’est pas sûr.',
    'c.site.s': 'Tu dois travailler sur un échafaudage, mais il manque un garde-corps. Un collègue dit : “Fais juste attention.” Que fais-tu ?',
    'c.site.o1': 'Ne commence pas, et dis-le à ton responsable.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.site.o2': 'Commence, mais fais très attention.',
    'c.site.o3': 'Répare toi-même le garde-corps avec une corde.',
    'c.site.w': 'Une chute de hauteur peut causer des blessures très graves. Tu as le droit d’arrêter un travail dangereux, et le signaler protège toute l’équipe.',
    'c.line': 'Les mains loin des machines en marche',
    'c.line.b': 'Ne mets jamais la main dans une machine en marche, même pas une seconde. En cas de panne (storing) : appuie sur l’arrêt d’urgence (noodstop) et appelle ton responsable. L’entretien et les réparations se font seulement quand la machine est consignée (lock-out), et seulement par des personnes formées. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.line.p': 'Il y a une panne. J’ai appuyé sur l’arrêt d’urgence.',
    'c.line.s': 'Un produit est coincé dans la machine. La machine tourne encore. Que fais-tu ?',
    'c.line.o1': 'Appuie sur l’arrêt d’urgence et appelle ton responsable.',
    'c.line.o2': 'Retire-le vite avec la main, avant qu’il se casse.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.line.o3': 'Laisse-le et espère que la machine règle le problème.',
    'c.line.w': 'Les machines en marche peuvent causer des accidents graves en une seconde. Arrêter la machine est toujours permis et toujours mieux.',
    'c.quality': 'La qualité : dis ce que tu vois',
    'c.quality.b': 'Tu vois un problème sur un produit, comme un dégât ou une mauvaise étiquette ? Signale-le et mets-le de côté. Ne le laisse pas passer juste pour que la chaîne continue. Trouver un problème tôt économise beaucoup de travail et d’argent. Ton responsable sera content que tu l’aies dit.',
    'c.quality.p': 'Je pense qu’il y a un problème avec ces produits.',
    'c.quality.s': 'Tu vois que beaucoup de produits ont une mauvaise date sur l’étiquette. La chaîne est très chargée. Que fais-tu ?',
    'c.quality.o1': 'Dis-le tout de suite à ton responsable ou à la personne de la qualité.',
    'c.quality.o2': 'Laisse-les passer, parce que ce n’est pas ton travail.',
    'c.quality.o3': 'Jette-les discrètement.',
    'c.quality.w': 'Une mauvaise étiquette peut obliger à faire revenir tous les produits des magasins. Le dire tôt, c’est ce que fait un bon membre de l’équipe.',
    'c.client': 'Le respect pour le résident',
    'c.client.b': 'Frappe avant d’entrer dans la chambre d’un résident. Dis qui tu es, explique ce que tu vas faire et demande la permission. Dis “u” aux résidents, sauf s’ils te demandent de dire “je”. Laisse les résidents faire ce qu’ils peuvent faire eux-mêmes.',
    'c.client.p': 'Je peux entrer ? Je viens vous aider à vous laver.',
    'c.client.s': 'Tu dois aider une résidente à se laver. La porte de sa chambre est fermée. Que fais-tu ?',
    'c.client.o1': 'Frappe, attends, et dis qui tu es et pourquoi.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.client.o2': 'Entre vite, parce que tu as beaucoup de travail.',
    'c.client.o3': 'Saute la toilette, pour ne pas la déranger.',
    'c.client.w': 'La chambre, c’est la maison du résident. Frapper et expliquer montre du respect et rend les soins plus calmes.',
    'c.privacy': 'La vie privée, l’hygiène et les médicaments',
    'c.privacy.b': 'Ce que tu vois et entends sur les résidents reste au travail. Ne parle pas des résidents en dehors du travail, et ne publie jamais de photos d’eux. Lave-toi les mains avant et après les soins. Tu remarques un changement chez un résident, comme de la douleur ou une chute ? Dis-le tout de suite à l’infirmière. Ne donne jamais de médicaments, sauf si tu as la formation et l’autorisation. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.privacy.p': 'Le monsieur a plus mal qu’hier.',
    'c.privacy.s': 'Une résidente te demande ses médicaments. Tu n’as pas la formation pour donner des médicaments. Que fais-tu ?',
    'c.privacy.o1': 'Dis gentiment que tu vas chercher l’infirmière.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.privacy.o2': 'Donne les médicaments, parce qu’elle sait ce dont elle a besoin.',
    'c.privacy.o3': 'Dis non et pars.',
    'c.privacy.w': 'Un mauvais médicament peut être dangereux. Aller vite chercher la bonne personne aide le résident et protège tout le monde.',
    'c.kitchen': 'La sécurité alimentaire',
    'c.kitchen.b': 'Lave-toi souvent les mains, aussi après les toilettes et après avoir touché de la viande crue. Garde le froid au froid et le chaud au chaud. Mets une étiquette avec la date sur la nourriture que tu ranges. Ces règles s’appellent HACCP. Les allergies, c’est sérieux : tu ne sais pas ce qu’il y a dans un plat ? Demande toujours au chef. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.kitchen.p': 'Chef, il y a du gluten dans cette sauce ?',
    'c.kitchen.s': 'Un client demande s’il y a des noix dans un plat. Tu as un doute. Que fais-tu ?',
    'c.kitchen.o1': 'Dis que tu vas vérifier, et demande au chef.',
    'c.kitchen.o2': 'Dis “non”, pour que le client soit content.',
    'c.kitchen.o3': 'Dis au client d’enlever les noix.',
    'c.kitchen.w': 'Pour un client allergique, une petite erreur peut être très dangereuse. Vérifier avec le chef, c’est toujours la bonne chose.',
    'c.service': 'La politesse avec les clients',
    'c.service.b': 'Dis “u” aux clients, sauf s’ils te demandent de dire “je”. Sois aimable et calme, même quand il y a beaucoup de monde. Tu ne connais pas la réponse à une question ? Dis que tu vas vérifier. Les pourboires (fooi) : les règles changent selon l’endroit. Demande comment les pourboires sont partagés là où tu travailles.',
    'c.service.p': 'Un moment, j’arrive tout de suite.',
    'c.service.s': 'Il y a beaucoup de monde. Un client t’appelle, mais tu portes des assiettes à une autre table. Que fais-tu ?',
    'c.service.o1': 'Regarde le client et dis : “Een moment, ik kom zo bij u.”',
    'c.service.o2': 'Ignore le client jusqu’à ce que tu aies le temps.',
    'c.service.o3': 'Pose les assiettes sur une table libre et va d’abord voir le client.',
    'c.service.w': 'Un petit signe montre au client que tu l’as vu. Ensuite, tu peux finir ta tâche calmement.',
    'c.cleaning': 'Lis l’étiquette',
    'c.cleaning.b': 'Chaque produit de nettoyage a une étiquette. Les pictogrammes (petits dessins dans un losange rouge) montrent le danger, par exemple pour ta peau, tes yeux ou tes poumons. Lis l’étiquette, ou demande à quoi sert le produit et comment l’utiliser. Porte les gants que ton employeur te donne. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.cleaning.p': 'Ce produit sert à quoi ?',
    'c.cleaning.s': 'Tu reçois un nouveau produit de nettoyage. Tu n’arrives pas bien à lire l’étiquette. Que fais-tu ?',
    'c.cleaning.o1': 'Demande comment l’utiliser sans danger.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.cleaning.o2': 'Mets-en beaucoup, ça marche mieux.',
    'c.cleaning.o3': 'Essaie-le sans gants.',
    'c.cleaning.w': 'Le mauvais produit, ou trop de produit, peut abîmer ta peau, tes yeux ou tes poumons. Demander prend une minute.',
    'c.cleansafe': 'Ne mélange jamais les produits',
    'c.cleansafe.b': 'Ne mélange jamais les produits de nettoyage, par exemple de l’eau de Javel et un nettoyant pour toilettes. Ça peut faire des gaz dangereux. Aère. Tu laves un sol ? Pose le panneau “sol mouillé” (Pas op, glad!), pour que personne ne glisse. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.cleansafe.p': 'Je pose le panneau. Le sol est mouillé.',
    'c.cleansafe.s': 'Les toilettes sont très sales. Un collègue dit : “Mélange deux produits, ça marche mieux.” Que fais-tu ?',
    'c.cleansafe.o1': 'Ne les mélange pas. Utilise un seul produit.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.cleansafe.o2': 'Mélange-les, mais ouvre une fenêtre.',
    'c.cleansafe.o3': 'Mélange-les vite et sors de la pièce.',
    'c.cleansafe.w': 'Mélanger des produits peut faire un gaz toxique, même avec une fenêtre ouverte. Un seul produit, bien utilisé, suffit.',
    'u.tools': 'Des outils malins',
    'l.translate': 'Traduire avec ton téléphone',
    'w.vertaalapp': 'l’appli de traduction',
    'w.vertalen': 'traduire',
    'w.camera': 'l’appareil photo',
    'w.briefje': 'le petit mot (un petit papier)',
    'w.spreken': 'parler',
    'w.vertaling': 'la traduction',
    's.translate.1': 'Je le traduis avec mon téléphone.',
    's.translate.2': 'Je peux traduire ça rapidement ?',
    's.translate.3': 'Vous pouvez parler un moment dans mon téléphone ?',
    'c.translate.q': 'Qu’est-ce qui est écrit sur ce petit mot ?',
    'c.translate.a': 'Attends un moment, je le traduis.',
    'l.understood': 'Comprendre et se faire comprendre',
    'w.herhalen': 'répéter',
    'w.opschrijven': 'écrire, noter',
    'w.latenzien': 'montrer',
    'w.ondertiteling': 'les sous-titres (la parole en texte)',
    'w.instructie': 'la consigne',
    'w.plaatje': 'l’image',
    's.understood.1': 'Vous pouvez l’écrire ?',
    's.understood.2': 'Vous pouvez le montrer ?',
    's.understood.3': 'Il y a une consigne avec des images ?',
    'c.understood.q': 'Tu dois d’abord ranger et ensuite emballer.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.understood.a': 'Donc je dois d’abord ranger ?',
    'l.keeplearning': 'Continuer à apprendre',
    'w.bibliotheek': 'la bibliothèque (publique)',
    'w.taalhuis': 'le Taalhuis (aide gratuite pour le néerlandais)',
    'w.oefenen': 'pratiquer, s’entraîner',
    'w.luisteren': 'écouter',
    'w.elkedag': 'chaque jour',
    'w.woord': 'le mot',
    's.keeplearning.1': 'Je pratique dix minutes chaque jour.',
    's.keeplearning.2': 'Qu’est-ce que ce mot veut dire ?',
    's.keeplearning.3': 'Tu veux bien parler néerlandais avec moi ?',
    'c.keeplearning.q': 'Tu veux que je parle anglais ?',
    'c.keeplearning.a': 'Non, plutôt néerlandais. Je veux pratiquer.',
    'c.translate': 'Les applis de traduction : malines, mais vérifie',
    'c.translate.b': 'Une appli de traduction, comme Google Traduction, aide beaucoup. Tu peux écrire, parler, ou utiliser le mode conversation pour parler avec un collègue. Avec l’appareil photo, tu peux traduire des panneaux, des petits mots et des consignes. Sur beaucoup de téléphones, WhatsApp peut aussi traduire les messages. Utilise ton téléphone seulement là où c’est sûr et permis. Jamais près des machines ou des chariots élévateurs. Demande toujours d’abord. Les applis font des erreurs. Pour les choses importantes, comme ton contrat, une lettre ou une consigne de sécurité, demande aussi à une personne de te l’expliquer. Ne prends pas en photo des papiers de travail confidentiels sans autorisation.',
    'c.translate.p': 'Je peux utiliser mon téléphone pour traduire ?',
    'c.translate.s': 'Ton responsable te donne des consignes de sécurité en néerlandais. Tu comprends seulement quelques mots. Que fais-tu ?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.o1': 'Demande une explication, et si tu peux utiliser une appli.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.o2': 'Dis “ja, ja” et commence à travailler.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.o3': 'Prends une photo et envoie-la à tes amis, pour qu’ils la traduisent.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.w': 'Une appli de traduction t’aide à comprendre vite, mais elle peut faire des erreurs. Pour la sécurité, l’explication d’une personne est la meilleure vérification. Les papiers de travail peuvent être confidentiels, alors ne les partage pas sans autorisation.',
    'c.understood': 'Vérifie que tu as compris',
    'c.understood.b': 'Ton téléphone peut transformer la parole en texte (sous-titres en direct) : Transcription instantanée sur Android, Sous-titres en direct sur iPhone. Vérifie quelles langues ton téléphone connaît. Tu peux aussi demander à quelqu’un de l’écrire, de le montrer ou de parler lentement. Demande s’il y a une consigne avec des images, ou dans ta langue. Puis redis ce que tu as compris : “Dus ik moet eerst …?” C’est normal ici, et ça évite les erreurs.',
    'c.understood.p': 'Donc je dois d’abord compter les cartons ?',
    'c.understood.s': 'Une collègue explique comment marche une nouvelle machine. Elle parle vite et tu rates des mots. Que fais-tu ?',
    'c.understood.o1': 'Demande-lui de te montrer ou de l’écrire, puis répète.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.understood.o2': 'Fais oui de la tête et dis “ja, ja”, pour qu’elle ne perde pas de temps.',
    'c.understood.o3': 'Essaie la machine plus tard sans aide et vois ce qui se passe.',
    'c.understood.w': 'Montrer, écrire et redire, ce sont des vérifications rapides. Ta collègue peut te corriger avant qu’il y ait un problème. Ici, on voit ça comme du sérieux, pas comme de la lenteur.',
    'c.keeplearning': 'Continue à apprendre, un peu chaque jour',
    'c.keeplearning.b': 'Quelques minutes chaque jour aident plus qu’une longue heure par semaine. Note les nouveaux mots du travail dans une appli de notes sur ton téléphone. Écoute du néerlandais facile, par exemple le NOS Jeugdjournaal (les infos pour enfants) ou un podcast en néerlandais lent. Beaucoup de bibliothèques ont un Taalhuis : une aide gratuite pour le néerlandais, souvent avec un taalcafé (un lieu pour pratiquer l’oral) ou un partenaire de langue (taalmaatje). Les collègues passent souvent à l’anglais pour t’aider. Demande-leur gentiment de parler néerlandais avec toi : la plupart des gens aiment aider.',
    'c.keeplearning.p': 'Parle-moi en néerlandais, comme ça j’apprends plus vite.',
    'c.keeplearning.s': 'Tes collègues passent toujours à l’anglais quand ils te parlent. Tu veux apprendre le néerlandais. Que fais-tu ?',
    'c.keeplearning.o1': 'Remercie-les, et demande-leur de parler néerlandais avec toi.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.keeplearning.o2': 'Ne dis rien. Le néerlandais viendra tout seul.',
    'c.keeplearning.o3': 'Réponds aussi en anglais, parce que c’est plus poli.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.keeplearning.w': 'Les collègues passent souvent à l’anglais pour être gentils. Quand tu demandes du néerlandais, la plupart sont contents d’aider. Parler un peu chaque jour au travail est une des façons les plus rapides d’apprendre.',
    'l.gossip': 'Les ragots et les réseaux sociaux',
    'w.roddelen': 'faire des ragots',
    'w.posten': 'publier (en ligne)',
    'w.groepsapp': 'le groupe de discussion (dans une appli)',
    'w.socialemedia': 'les réseaux sociaux',
    'w.delen': 'partager',
    'w.screenshot': 'la capture d’écran',
    's.gossip.1': 'Je ne fais pas de ragots sur les collègues.',
    's.gossip.2': 'Je ne mets pas de photos du travail en ligne.',
    's.gossip.3': 'Je préfère que tu me le dises directement.',
    'c.gossip.q': 'Tu as entendu ce que Mark a fait ?',
    'c.gossip.a': 'Non, et je préfère ne pas parler de lui.',
    'l.boundaries': 'Dépasser les limites',
    'w.aanraken': 'toucher',
    'w.ongewenst': 'non voulu, non désiré',
    'w.opmerking': 'la remarque',
    'w.intimidatie': 'le harcèlement, l’intimidation',
    'w.getuige': 'le témoin',
    'w.grapje': 'la blague',
    's.boundaries.1': 'Ne me touche pas.', // nieuw, nalezen ("Blijf van me af.", 4 nov 2026) // nagelezen AI 28 nov
    's.boundaries.2': 'Je ne trouve pas cette remarque drôle.',
    's.boundaries.3': 'Je veux signaler quelque chose à la personne de confiance.',
    'c.boundaries.q': 'Ne fais pas tant d’histoires, c’était juste une blague.',
    'c.boundaries.a': 'Pas pour moi. Je veux que tu arrêtes.',
    'c.gossip': 'Les ragots et les réseaux sociaux',
    'c.gossip.b': 'Parler d’un collègue dans son dos (roddelen) abîme la confiance dans une équipe. Tu as un problème avec quelqu’un ? Parle à cette personne, ou à ton responsable. En ligne, ce sont les mêmes règles qu’au travail. Ne publie rien sur des collègues, des clients ou l’entreprise sans autorisation. Ça inclut les photos, les vidéos et les messages. Ton patron peut voir ce que tu publies, et ça peut rester en ligne pendant des années. Beaucoup d’équipes ont un groupe de discussion (groepsapp) pour le travail : parles-y seulement du travail, et ne partage pas de captures d’écran avec d’autres. Partager des choses privées d’un collègue ou se moquer de quelqu’un en ligne, c’est aussi du harcèlement.',
    'c.gossip.p': 'Je ne veux pas ça en ligne.',
    'c.gossip.s': 'Un collègue te filme quand tu glisses sur le sol mouillé. Il veut mettre la vidéo sur TikTok. Que fais-tu ?',
    'c.gossip.o1': 'Dis “Nee, dat wil ik niet” et demande-lui de l’effacer.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.gossip.o2': 'Ris et laisse-le la publier, pour ne pas faire d’histoires.',
    'c.gossip.o3': 'Demande-lui de la publier sans ton nom.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.gossip.w': 'En général, personne n’a le droit de mettre une vidéo de toi en ligne sans ton autorisation. Dire non est normal, et ton employeur doit agir quand des collègues se moquent les uns des autres en ligne. S’il la publie quand même, dis-le à ton responsable.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.boundaries': 'Dépasser les limites',
    'c.boundaries.b': 'Le grensoverschrijdend gedrag, c’est un comportement qui dépasse les limites de quelqu’un. Par exemple : toucher sans accord, remarques ou blagues sexuelles, regards insistants, images non voulues, menaces ou cris. Peu importe si l’autre personne “voulait juste plaisanter” : ce qui compte, c’est ce que toi, tu ressens. Si tu peux, dis clairement que tu veux que ça s’arrête. Note ce qui s’est passé, quand, et qui l’a vu. Parle à ton responsable, à la personne de confiance (vertrouwenspersoon, s’il y en a une) ou aux RH. Ton employeur doit te protéger, et on n’a pas le droit de te punir parce que tu l’as signalé. Tu as vu ça arriver à un collègue ? Demande-lui si ça va, et propose d’être témoin.',
    'c.boundaries.p': 'Je veux que tu arrêtes.',
    'c.boundaries.s': { m: 'Ton chef d’équipe met souvent la main dans ton dos et dit que tu es “beau”. Tu te sens mal à l’aise. C’est lui qui décide de tes horaires. Que fais-tu ?', f: 'Ton chef d’équipe met souvent la main dans ton dos et dit que tu es “jolie”. Tu te sens mal à l’aise. C’est lui qui décide de tes horaires. Que fais-tu ?', x: 'Ton chef d’équipe met souvent la main dans ton dos et dit que tu es “joli(e)”. Tu te sens mal à l’aise. C’est lui qui décide de tes horaires. Que fais-tu ?' },
    'c.boundaries.o1': 'Note ce qui se passe et parles-en au vertrouwenspersoon.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.boundaries.o2': 'Ne dis rien, parce que c’est lui qui décide de tes horaires.',
    'c.boundaries.o3': 'Démissionne sans dire pourquoi à personne.',
    'c.boundaries.w': 'C’est un comportement non voulu, et ce n’est pas ta faute. Une personne de confiance t’écoute en toute discrétion et t’aide à choisir la suite. La loi te protège quand tu le signales. Tu peux aussi parler aux RH.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'u.shop': 'Au magasin',
    'l.shelves': 'Les rayons et le stock',
    'w.schap': 'l’étagère (dans un magasin)',
    'w.vakkenvullen': 'remplir les rayons',
    'w.voorraad': 'le stock',
    'w.houdbaarheidsdatum': 'la date de péremption',
    'w.prijskaartje': 'l’étiquette de prix',
    'w.achteraan': 'à l’arrière, au fond',
    's.shelves.1': 'Mets les nouveaux produits derrière.',
    's.shelves.2': 'Ce produit a dépassé sa date.',
    's.shelves.3': 'Il reste du stock ?',
    'c.shelves.q': 'Où est-ce que je trouve le riz ?',
    'c.shelves.a': 'Dans l’allée quatre. Je vous accompagne.',
    'l.checkout': 'À la caisse',
    'w.klant': 'le client',
    'w.kassa': 'la caisse',
    'w.wisselgeld': 'la monnaie (l’argent que tu rends)',
    'w.bonnetje': 'le ticket de caisse',
    'w.pinnen': 'payer par carte',
    'w.contant': 'en liquide',
    's.checkout.1': 'Vous voulez payer par carte ou en liquide ?',
    's.checkout.2': 'Voici votre monnaie.',
    's.checkout.3': 'Je peux voir votre pièce d’identité, s’il vous plaît ?',
    'c.checkout.q': 'Je peux payer par carte ici ?',
    'c.checkout.a': 'Oui, bien sûr, c’est possible.',
    'u.numbers': 'L’heure, l’argent et les mesures',
    'l.counting': 'Les nombres', // nieuw, nalezen // nagelezen AI 28 nov
    'w.dertien': 'treize (13)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.dertig': 'trente (30)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeventien': 'dix-sept (17)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeventig': 'soixante-dix (70)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.zevenenveertig': 'quarante-sept (47)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.vierenzeventig': 'soixante-quatorze (74)', // nieuw, nalezen // nagelezen AI 28 nov
    's.counting.1': 'J’ai treize cartons, pas trente.', // nieuw, nalezen // nagelezen AI 28 nov
    's.counting.2': 'L’emplacement soixante-quatorze est vide.', // nieuw, nalezen // nagelezen AI 28 nov
    's.counting.3': 'Vous pouvez le dire chiffre par chiffre ?', // nieuw, nalezen // nagelezen AI 28 nov
    'c.counting.q': 'Combien de cartons reste-t-il ?', // nieuw, nalezen // nagelezen AI 28 nov
    'c.counting.a': 'Soixante-dix. Sept, zéro.', // nieuw, nalezen // nagelezen AI 28 nov
    'l.hours': 'Les heures et l’heure',
    'w.uur': 'l’heure',
    'w.minuut': 'la minute',
    'w.kwartier': 'un quart d’heure (15 minutes)',
    'w.halfuur': 'une demi-heure (30 minutes)',
    'w.duren': 'durer',
    'w.optellen': 'additionner',
    's.hours.1': 'Je commence à sept heures et demie (7 h 30).',
    's.hours.2': 'Je travaille huit heures aujourd’hui.',
    's.hours.3': 'La pause dure une demi-heure.',
    'c.hours.q': 'Tu finis à quelle heure ?',
    'c.hours.a': 'Je finis à quatre heures et quart.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.measures': 'L’argent et les mesures',
    'w.euro': 'l’euro',
    'w.cent': 'le centime',
    'w.kilo': 'le kilo',
    'w.liter': 'le litre',
    'w.meter': 'le mètre',
    'w.tellen': 'compter',
    's.measures.1': 'Ça coûte six euros cinquante.',
    's.measures.2': 'Ce carton pèse dix kilos.',
    's.measures.3': 'J’ai compté quarante cartons.',
    'c.measures.q': 'Cette planche fait combien de long ?',
    'c.measures.a': 'La planche fait exactement deux mètres de long.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.shelves': 'L’ancien devant',
    'c.shelves.b': 'Quand tu remplis les rayons, regarde la date sur les produits. Mets devant les produits avec la date la plus proche, et les nouveaux derrière. Les clients prennent devant, alors les anciens produits partent en premier. Un produit a dépassé sa date, ou il est abîmé ? Enlève-le du rayon et demande ce qu’il faut en faire. Garde les allées libres de cartons et de chariots. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.shelves.p': 'Qu’est-ce que je fais avec les produits qui ont dépassé leur date ?',
    'c.shelves.s': 'Tu mets du lait neuf dans le rayon. Devant, il y a du lait avec une date plus proche. Que fais-tu ?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.o1': 'Le lait neuf derrière, l’ancien lait devant.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.o2': 'Le lait neuf devant, parce qu’il est plus frais.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.o3': 'Jette l’ancien lait.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.w': 'Les clients prennent devant. Quand les anciens produits partent en premier, on jette moins de nourriture.',
    'c.checkout': 'Pièce d’identité pour l’alcool et le tabac',
    'c.checkout.b': 'Tu n’as pas le droit de vendre de l’alcool ou du tabac à une personne de moins de 18 ans : c’est la loi. Tu as un doute sur l’âge d’un client ? Demande sa pièce d’identité. Beaucoup de magasins demandent une pièce d’identité à toute personne qui a l’air d’avoir moins de 25 ans. Pas de pièce d’identité, ou moins de 18 ans ? Alors tu ne vends pas, et tu restes aimable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.checkout.p': 'Sans pièce d’identité, je n’ai pas le droit de vendre ça.',
    'c.checkout.s': 'Un jeune homme veut acheter de la bière. Il a l’air d’avoir environ 17 ans. Il dit qu’il a 19 ans, mais il n’a pas de pièce d’identité sur lui. Que fais-tu ?',
    'c.checkout.o1': 'Dis que tu ne peux pas vendre sans pièce d’identité.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.checkout.o2': 'Vends-la, parce qu’il dit qu’il a 19 ans.',
    'c.checkout.o3': 'Vends, mais seulement une canette.',
    'c.checkout.w': 'Sans pièce d’identité, tu ne peux pas connaître son âge. Vendre de l’alcool à une personne de moins de 18 ans est contre la loi, et le magasin peut avoir une amende.',
    'c.counting': 'Vijfentwintig : d’abord le 5, puis le 20', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.b': 'En néerlandais, de 0 à 12, chaque nombre a son propre mot : nul, een, twee, drie, vier, vijf, zes, zeven, acht, negen, tien, elf, twaalf. De 13 à 19, ils finissent en -tien : dertien, veertien, vijftien, zestien, zeventien, achttien, negentien. Les dizaines finissent en -tig : twintig, dertig, veertig, vijftig, zestig, zeventig, tachtig, negentig. De 21 à 99, on dit d’abord le dernier chiffre : 25 se dit vijfentwintig, “cinq et vingt”. Donc 47 se dit zevenenveertig, et 74 vierenzeventig. Dertien et dertig se ressemblent beaucoup : écoute la fin. Un doute ? Répète les chiffres un par un.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.p': 'Quatre, sept ? Donc quarante-sept ?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.s': 'Ton responsable dit : “Ga naar gang zevenenveertig.” C’est quelle allée ?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.o1': 'L’allée 47.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.o2': 'L’allée 74.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.o3': 'L’allée 40.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.w': '“Zevenenveertig”, c’est “sept et quarante” : d’abord le 7, puis le 40. Donc c’est l’allée 47. Beaucoup de nouveaux venus entendent 74 et vont dans la mauvaise allée.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.hours': 'Half acht, c’est 7 h 30',
    'c.hours.b': 'En néerlandais, “half” compte vers l’heure suivante : half acht, c’est 7 h 30, pas 8 h 30. Kwart over acht, c’est 8 h 15, et kwart voor acht, c’est 7 h 45. Vérifie tes heures toi-même : l’heure de fin moins l’heure de début, moins la pause. La pause n’est souvent pas payée. Note tes heures chaque jour.',
    'c.hours.p': 'Half acht ? Donc une demi-heure avant huit heures ?',
    'c.hours.s': 'Ton responsable dit : “Morgen begin je om half negen.” Tu commences à quelle heure demain ?',
    'c.hours.o1': 'À 8 h 30.',
    'c.hours.o2': 'À 9 h 30.',
    'c.hours.o3': 'À 8 h 00.',
    'c.hours.w': '“Half negen” veut dire une demi-heure avant neuf heures : 8 h 30. Beaucoup de nouveaux arrivants pensent que c’est 9 h 30, et arrivent une heure en retard.',
    'c.measures': 'Compter malin, mesurer, ne pas deviner',
    'c.measures.b': 'Beaucoup de cartons à compter ? Compte les cartons d’une couche, et le nombre de couches. Puis multiplie : 8 cartons par couche et 5 couches, ça fait 40 cartons. Pour les produits de nettoyage, mesure la quantité que dit l’étiquette. Plus, ce n’est pas mieux : ça peut abîmer ta peau et ça coûte de l’argent. Tu as un doute sur un nombre ? Recompte, ou demande. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.measures.p': 'Je l’ai compté deux fois.',
    'c.measures.s': 'Une palette a 6 couches. Chaque couche a 8 cartons. Ton responsable demande combien il y a de cartons. Que dis-tu ?',
    'c.measures.o1': '48 cartons.',
    'c.measures.o2': '14 cartons.',
    'c.measures.o3': 'Environ 50, je pense.',
    'c.measures.w': '6 couches de 8 cartons, c’est 6 fois 8 : 48. Compter une couche et multiplier, c’est rapide, et un vrai nombre vaut mieux qu’une supposition.',
    'u.ai': 'L’IA et les applis intelligentes',
    'l.aihelp': 'L’IA comme aide',
    'w.ai': 'l’IA (intelligence artificielle)',
    'w.chatbot': 'le chatbot (une appli avec laquelle tu peux discuter)',
    'w.antwoord': 'la réponse',
    'w.meekijken': 'regarder avec quelqu’un',
    'w.kloppen': 'être juste, être correct',
    'w.zeker': 'sûr, certain',
    's.aihelp.1': 'Tu peux expliquer cette lettre ?',
    's.aihelp.2': 'Cette réponse est juste ?',
    's.aihelp.3': 'Vous pouvez regarder avec moi ?',
    'c.aihelp.q': 'Tu as écrit ça toi-même ?',
    'c.aihelp.a': 'Oui, je l’ai écrit avec l’aide de l’IA.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.aiprivate': 'Ce que tu ne partages pas',
    'w.persoonlijk': 'personnel',
    'w.gegevens': 'les données (nom, adresse, numéro)',
    'w.wachtwoord': 'le mot de passe',
    'w.typen': 'taper (au clavier)',
    'w.opslaan': 'enregistrer, sauvegarder',
    'w.inloggen': 'se connecter',
    's.aiprivate.1': 'Je ne partage pas les noms des clients.',
    's.aiprivate.2': 'Je peux utiliser l’IA pour mon travail ?',
    's.aiprivate.3': 'Mon mot de passe est secret.',
    'c.aiprivate.q': 'Mets ça dans le chatbot.',
    'c.aiprivate.a': 'Je préfère ne pas le faire, il y a des noms de clients dedans.',
    'l.aifake': 'Faux ou vrai ?',
    'w.echt': 'vrai',
    'w.stem': 'la voix',
    'w.filmpje': 'la (petite) vidéo',
    'w.ophangen': 'raccrocher',
    'w.nummer': 'le numéro (de téléphone)',
    'w.haast': 'la hâte, l’urgence',
    's.aifake.1': 'C’est vrai ou faux ?',
    's.aifake.2': 'Je raccroche et je rappelle moi-même.',
    's.aifake.3': 'Je n’envoie pas d’argent.',
    'c.aifake.q': 'Salut, c’est mon nouveau numéro. Tu peux vite m’envoyer de l’argent ?',
    'c.aifake.a': 'D’abord, je t’appelle sur ton ancien numéro.',
    'l.aiplan': 'Quand une appli décide',
    'w.planning': 'le planning',
    'w.mens': 'l’humain, la personne',
    'w.computer': 'l’ordinateur',
    'w.tempo': 'le rythme (de travail)',
    'w.automatisch': 'automatique, tout seul',
    'w.besluit': 'la décision',
    's.aiplan.1': 'Qui a pris cette décision ?',
    's.aiplan.2': 'Je veux parler à une personne.',
    's.aiplan.3': 'Pourquoi j’ai moins d’heures dans mon planning ?',
    'c.aiplan.q': 'C’est l’appli qui a fait ton planning.',
    'c.aiplan.a': 'Je peux en parler avec une personne ?',
    'c.aihelp': 'L’IA aide, une personne vérifie',
    'c.aihelp.b': 'Les applis d’IA et les chatbots, comme ChatGPT, peuvent traduire, expliquer une lettre ou t’aider à écrire un message. C’est utile. Mais l’IA fait parfois des erreurs, tout en ayant l’air très sûre d’elle. Il s’agit de ton contrat, de ton salaire, de médicaments ou de sécurité ? Alors vérifie toujours la réponse avec une personne. Par exemple ton responsable, les RH ou le Juridisch Loket.',
    'c.aihelp.p': 'C’est juste ? Vous pouvez regarder avec moi ?',
    'c.aihelp.s': 'Tu poses une question à un chatbot sur ton contrat. Il dit que tu n’as pas de prime de vacances. Que fais-tu ?',
    'c.aihelp.o1': 'Demande aux RH ou au Juridisch Loket de vérifier.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aihelp.o2': 'Crois-le : le chatbot a l’air très sûr de lui.',
    'c.aihelp.o3': 'Ne dis rien et oublie ça.',
    'c.aihelp.w': 'Un chatbot peut se tromper sur les règles et les contrats. Aux Pays-Bas, presque tous les travailleurs reçoivent une prime de vacances. Une personne qui connaît les règles peut vérifier.',
    'c.aiprivate': 'Réfléchis avant de taper',
    'c.aiprivate.b': 'Ce que tu tapes dans un chatbot peut être enregistré et utilisé par l’entreprise qui le fabrique. Alors ne tape jamais ton BSN, un mot de passe ou tes coordonnées bancaires. Ne mets pas de noms ou de photos de clients, de patients ou de collègues, ni de papiers du travail. Beaucoup d’employeurs ont des règles sur l’IA. Demande d’abord si tu peux l’utiliser pour ton travail. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.',
    'c.aiprivate.p': 'Je peux utiliser l’IA pour ça ?',
    'c.aiprivate.s': 'Tu veux qu’un chatbot écrive un rapport sur un client. Le rapport contient le nom et l’adresse du client. Que fais-tu ?',
    'c.aiprivate.o1': 'Demande d’abord, et enlève le nom et l’adresse.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aiprivate.o2': 'Mets tout dans le chatbot : c’est plus rapide.',
    'c.aiprivate.o3': 'Envoie le rapport à un ami pour qu’il le vérifie.',
    'c.aiprivate.w': 'Les noms et les adresses sont des données personnelles. Ils ne peuvent pas simplement aller à une autre entreprise. Ton employeur sait quelles applis sont permises.',
    'c.aifake': 'Fausses voix et fausses vidéos',
    'c.aifake.b': 'Avec l’IA, des criminels peuvent copier une voix et faire de fausses photos et vidéos. Un appel ou un message qui ressemble à ton patron, ta banque ou quelqu’un de ta famille peut être faux. Fais attention quand il y a de l’urgence, de l’argent et un nouveau numéro. Raccroche, et rappelle toi-même au numéro que tu connais. Une vraie banque, un vrai employeur ou la police ne demande jamais tes codes.',
    'c.aifake.p': 'Je raccroche et je rappelle moi-même.',
    'c.aifake.s': 'Ton téléphone sonne. Une voix qui ressemble tout à fait à ton patron dit : “Paie cette facture maintenant, c’est urgent.” Que fais-tu ?',
    'c.aifake.o1': 'Raccroche et rappelle toi-même ton patron.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aifake.o2': 'Paie vite : c’est ton patron.',
    'c.aifake.o3': 'Donne ton code bancaire, pour que ton patron puisse payer.',
    'c.aifake.w': 'Une voix peut être copiée avec l’IA. L’urgence et l’argent ensemble, c’est un signal d’alerte. Rappeler à un numéro que tu connais est une vérification rapide et sûre.',
    'c.aiplan': 'Qui a décidé ça ?',
    'c.aiplan.b': 'De plus en plus d’entreprises laissent une appli ou un ordinateur décider des choses. Par exemple, il fait le planning ou mesure ta vitesse avec le scanner. Tu peux demander quelles informations sur toi sont collectées. Il y a une grosse décision sur toi, comme moins d’heures, un avertissement ou un licenciement ? Demande qui l’a prise. Un ordinateur a pris seul cette décision ? Alors tu peux demander qu’une personne la vérifie de nouveau et te l’explique. Note toi-même tes heures. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.',
    'c.aiplan.p': 'Une personne peut regarder ça ?',
    'c.aiplan.s': 'L’appli de planning te donne beaucoup moins d’heures le mois prochain. Personne ne te dit pourquoi. Que fais-tu ?',
    'c.aiplan.o1': 'Demande qu’une personne te l’explique.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aiplan.o2': 'Accepte : l’appli a toujours raison.',
    'c.aiplan.o3': 'Demande au chatbot de l’appli pourquoi.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aiplan.w': 'Les applis font des erreurs, et elles ne savent pas tout sur toi. Tu peux demander une explication, et une personne peut regarder de nouveau.',
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'u.kas': "Dans la serre", // nagelezen (2e lezing)
    'l.harvest': "Récolter et trier", // nagelezen (2e lezing)
    'w.kas': "la serre", // nagelezen (2e lezing)
    'w.gewas': "la culture (les plantes qui poussent)", // nagelezen (2e lezing)
    'w.rij': "la rangée (de plantes)", // nagelezen (2e lezing)
    'w.oogsten': "récolter", // nagelezen (2e lezing)
    'w.sorteren': "trier", // nagelezen (2e lezing)
    'w.krat': "la caisse", // nagelezen (2e lezing)
    's.harvest.1': "Je travaille dans la serre.", // nagelezen (2e lezing)
    's.harvest.2': "Je commence dans quelle rangée ?", // nagelezen (2e lezing)
    's.harvest.3': "La caisse est pleine.", // nagelezen (2e lezing)
    'c.harvest.q': "Tu as fait combien de rangées ?", // nagelezen (2e lezing)
    'c.harvest.a': "J’ai fait quatre rangées. Je dois encore en faire deux.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.greensafe': "En sécurité dans la serre", // nagelezen (2e lezing)
    'w.spuitmiddelen': "les produits de traitement (des produits chimiques pour les plantes)", // nagelezen (2e lezing)
    'w.bespoten': "traité (avec des produits pour les plantes)", // nagelezen (2e lezing)
    'w.plukkar': "le chariot de cueillette", // nagelezen (2e lezing)
    'w.bukken': "se pencher", // nagelezen (2e lezing)
    'w.drinken': "boire", // nagelezen (2e lezing)
    'w.hitte': "la chaleur (quand il fait très chaud)", // nagelezen (2e lezing)
    's.greensafe.1': "Cette serre a été traitée ?", // nagelezen (2e lezing)
    's.greensafe.2': "Je vais boire un peu d’eau.", // nagelezen (2e lezing)
    's.greensafe.3': "Où est le chariot de cueillette ?", // nagelezen (2e lezing)
    'c.greensafe.q': "Je peux travailler dans la serre trois ?", // nagelezen (2e lezing)
    'c.greensafe.a': "Non, pas encore. Elle vient d’être traitée.", // nagelezen (2e lezing)
    'c.harvest': "Le rythme et le salaire à la pièce", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.harvest.b': "Dans une serre, tu travailles souvent à un rythme fixe (tempo). Certains employeurs paient par caisse, par rangée ou par kilo : c’est le salaire à la pièce (stukloon). Même avec un salaire à la pièce, tu dois gagner au moins le salaire minimum pour chaque heure de travail. Vérifie le montant sur rijksoverheid.nl. Note chaque jour tes heures et tes caisses, et compare-les avec ta fiche de paie. Travailler vite, c’est bien, mais travailler en sécurité passe avant. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.harvest.p': "J’ai fait combien de caisses aujourd’hui ?", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.harvest.s': "On te paie par caisse. Cette semaine, tu gagnes moins que le salaire minimum par heure. Que fais-tu ?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.o1': "Montre ta propre liste d’heures et de caisses.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.o2': "Ne dis rien et travaille plus vite.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.o3': "Accepte : avec un salaire à la pièce, c’est normal.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.w': "Avec un salaire à la pièce, tu dois quand même recevoir au moins le salaire minimum pour chaque heure de travail. Ta propre liste d’heures et de caisses t’aide à montrer ce que tu as fait. Si ce n’est pas corrigé, demande de l’aide.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe': "La chaleur et les produits de traitement", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.b': "Dans une serre, il peut faire très chaud, même au printemps. Bois souvent de l’eau, même avant d’avoir soif, et prends tes pauses dans un endroit frais. Tu as la tête qui tourne, tu te sens mal ou tu as mal à la tête ? Arrête-toi et dis-le à quelqu’un. Les plantes sont parfois traitées avec des produits chimiques (spuitmiddelen). Une serre qui vient d’être traitée a souvent un panneau sur la porte. N’entre pas avant que ton responsable dise que c’est de nouveau sans danger. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.p': "Je peux déjà travailler dans cette serre ?", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.s': "Une serre a été traitée ce matin. Il y a un panneau sur la porte. Un collègue dit : “Allez, c’est juste un moment.” Que fais-tu ?", // nagelezen (2e lezing) // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.greensafe.o1': "Reste dehors et demande quand c’est sans danger.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.o2': "Entre vite et retiens ta respiration.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.o3': "Entre, et lave-toi bien les mains après.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.w': "Les produits de traitement peuvent abîmer ta peau, tes yeux et tes poumons, même quand tu ne sens rien. Après le traitement, il y a un temps d’attente avant de pouvoir entrer de nouveau. Ton responsable sait quand il est fini.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    // nagelezen (2e lezing): Getallen en gegevens (u.data), l.permit, l.kids, l.body, l.jobends and their tips (30 October 2026).
    'u.data': "Les chiffres et tes informations",
    'l.details': "Tes informations",
    'w.voornaam': "le prénom",
    'w.achternaam': "le nom de famille",
    'w.spellen': "épeler (dire les lettres une par une)",
    'w.telefoonnummer': "le numéro de téléphone",
    'w.geboortedatum': "la date de naissance",
    'w.formulier': "le formulaire (un papier ou une page à remplir)",
    's.details.1': "Vous pouvez épeler ça ?",
    's.details.2': "Je donne mon nouveau numéro de téléphone.",
    's.details.3': "Ce formulaire est pour l’administration fiscale (Belastingdienst).",
    'c.details.q': "Quel est ton nom de famille ?",
    'c.details.a': "Haddad. Je l’épelle ?",
    'l.dates': "Les jours et les dates",
    'w.maandag': "lundi",
    'w.week': "la semaine",
    'w.maand': "le mois",
    'w.volgendeweek': "la semaine prochaine",
    'w.vorigeweek': "la semaine dernière",
    'w.totenmet': "jusqu’à … inclus (le dernier jour compte aussi)",
    's.dates.1': "Je peux travailler du lundi au jeudi (jeudi compris).",
    's.dates.2': "La semaine prochaine, je travaille quatre jours.",
    's.dates.3': "La semaine dernière, j’ai travaillé quarante heures.",
    'c.dates.q': "On est quel jour aujourd’hui ?",
    'c.dates.a': "On est lundi 3 juin.",
    'l.permit': "Les papiers, l’intégration et ton travail", // nagelezen AI 22 nov
    'w.papieren': "les papiers (les documents)", // nagelezen AI 22 nov
    'w.werkvergunning': "le permis de travail", // nagelezen AI 22 nov
    'w.werknemer': "le salarié (tu travailles pour un employeur)", // nagelezen AI 22 nov
    'w.zzper': "le travailleur indépendant (tu travailles pour toi-même)", // nagelezen AI 22 nov
    'w.inburgering': "l’intégration civique (les cours et les examens pour les nouveaux arrivants)", // nagelezen AI 22 nov
    'w.taalles': "le cours de langue", // nagelezen AI 22 nov
    's.permit.1': "Je peux travailler ici avec mes papiers ?", // nagelezen AI 22 nov
    's.permit.2': { m: "Je suis salarié ou indépendant ?", f: "Je suis salariée ou indépendante ?", x: 'Je travaille avec un contrat de travail ou à mon compte ?' }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    's.permit.3': "Je travaille sur appel.", // nagelezen AI 22 nov
    'c.permit.q': "Tu peux travailler mardi ?", // nagelezen AI 22 nov
    'c.permit.a': "Non, j’ai un cours de langue ce jour-là. Mercredi, je peux.", // nagelezen AI 22 nov
    'l.kids': "Les enfants et le travail", // nagelezen AI 22 nov
    'w.zwanger': "enceinte", // nagelezen AI 22 nov
    'w.kinderopvang': "la garde d’enfants, la crèche", // nagelezen AI 22 nov
    'w.ophalen': "aller chercher (quelqu’un)", // nagelezen AI 22 nov
    'w.ziekkind': "un enfant malade", // nagelezen AI 22 nov
    'w.ouderschapsverlof': "le congé parental", // nagelezen AI 22 nov
    'w.zorgverlof': "le congé pour soins (du temps libre pour s’occuper d’un proche malade)", // nagelezen AI 22 nov
    's.kids.1': "Mon enfant est malade. Je dois aller le chercher.", // nagelezen AI 22 nov
    's.kids.2': "Je peux prendre un congé d’urgence ?", // nagelezen AI 22 nov
    's.kids.3': "Est-ce que mon employeur continue à payer mon salaire ?", // nagelezen AI 22 nov
    'c.kids.q': "Pourquoi tu dois partir maintenant ?", // nagelezen AI 22 nov
    'c.kids.a': "La crèche a appelé. Mon fils a de la fièvre.", // nagelezen AI 22 nov
    'l.body': "Le corps et la douleur", // nagelezen AI 22 nov
    'w.hoofd': "la tête", // nagelezen AI 22 nov
    'w.rug': "le dos", // nagelezen AI 22 nov
    'w.arm': "le bras", // nagelezen AI 22 nov
    'w.hand': "la main", // nagelezen AI 22 nov
    'w.buik': "le ventre", // nagelezen AI 22 nov
    'w.oog': "l’œil", // nagelezen AI 22 nov
    's.body.1': "J’ai mal à la main.", // nagelezen AI 22 nov
    's.body.2': "Je ne me sens pas bien.", // nagelezen AI 22 nov
    's.body.3': { m: "Je suis tombé sur le bras.", f: "Je suis tombée sur le bras.", x: 'J’ai fait une chute sur le bras.' }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.body.q': "Où est-ce que tu as mal ?", // nagelezen AI 22 nov
    'c.body.a': "Au dos. J’ai soulevé un carton lourd.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'l.jobends': "Quand ton travail s’arrête", // nagelezen AI 22 nov
    'w.eindafrekening': "le solde de tout compte (ta dernière paie quand un travail s’arrête)", // nagelezen AI 22 nov
    'w.opzeggen': "résilier (un contrat), annuler", // nagelezen AI 22 nov
    'w.uitschrijven': "se désinscrire (retirer ton nom d’une liste)", // nagelezen AI 22 nov
    'w.sleutel': "la clé", // nagelezen AI 22 nov
    'w.verhuizen': "déménager", // nagelezen AI 22 nov
    'w.busje': "le minibus, la camionnette", // nagelezen AI 22 nov
    's.jobends.1': "Est-ce qu’on me paie ma prime de vacances et mes jours de congé ?", // nagelezen AI 22 nov
    's.jobends.2': "Je demande conseil au Juridisch Loket.", // nagelezen AI 22 nov
    's.jobends.3': "Je prends moi-même une nouvelle assurance maladie.", // nagelezen AI 22 nov
    'c.jobends.q': "Ton travail s’arrête vendredi. Ce jour-là, tu dois aussi quitter le logement.", // nagelezen AI 22 nov
    'c.jobends.a': "Quel est le préavis de mon contrat de location ?", // nagelezen AI 22 nov
    'c.details': "Tes informations : donne-les correctement", // nagelezen AI 22 nov
    'c.details.b': "Au début d’un travail, tu donnes tes informations. C’est ton nom, ton adresse, ton numéro de téléphone, ta date de naissance et ton BSN. Épelle ton nom lentement, lettre par lettre. Ensuite, vérifie ton nom sur ton contrat et sur ta fiche de paie. Une erreur dans ton nom ou ton BSN peut poser des problèmes pour ta paie ou tes impôts. Nouvelle adresse ou nouveau numéro de téléphone ? Dis-le à ton employeur.", // nagelezen AI 22 nov
    'c.details.p': "Je l’épelle : A, L, I.", // nagelezen AI 22 nov
    'c.details.s': "Au téléphone, l’agence note ton nom de famille. Tu entends qu’ils l’écrivent mal. Que fais-tu ?", // nagelezen AI 22 nov
    'c.details.o1': "Épelle ton nom lentement et demande-leur de le relire.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.details.o2': "Ne dis rien : une petite erreur dans ton nom, ce n’est pas grave.", // nagelezen AI 22 nov
    'c.details.o3': "Raccroche, et espère qu’ils trouveront l’erreur plus tard.", // nagelezen AI 22 nov
    'c.details.w': "Ton nom doit être le même sur ton contrat, ta fiche de paie et ta pièce d’identité. Comme ça, ta paie et tes impôts sont corrects. Épeler et faire relire, c’est une vérification rapide.", // nagelezen AI 22 nov
    'c.dates': "Les dates : le jour vient d’abord", // nagelezen AI 22 nov
    'c.dates.b': "En néerlandais, le jour vient avant le mois : 3-6, c’est le 3 juin, pas le 6 mars. “Tot en met” veut dire que le dernier jour compte aussi. Les jours et les mois s’écrivent avec une minuscule : maandag, juni. Un doute sur une date ? Demande, et répète-la.", // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.dates.p': "Tu veux dire le 3 juin ?", // nagelezen AI 22 nov
    'c.dates.s': "Sur ton planning, il est écrit : “Vrij: 3-6 tot en met 5-6”. Quand es-tu libre ?", // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.dates.o1': "Le 3, le 4 et le 5 juin.", // nagelezen AI 22 nov
    'c.dates.o2': "Seulement le 3 et le 4 juin.", // nagelezen AI 22 nov
    'c.dates.o3': "Du 6 mars au 6 mai.", // nagelezen AI 22 nov
    'c.dates.w': "Le jour vient d’abord, puis le mois : 3-6, c’est le 3 juin. “Tot en met” veut dire que le 5 juin compte aussi, donc tu es libre trois jours.", // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.permit': "Le travail et l’intégration", // nagelezen AI 22 nov
    'c.permit.b': "Tu dois faire l’intégration civique (inburgering) ? Dis-le à ton employeur, et dis à la gemeente (la mairie) que tu travailles. Demande tôt si tes cours de langue peuvent s’organiser autour de ton planning. Tu ne sais pas si tu as le droit de travailler ici ? Vérifie-le avant de commencer, par exemple auprès de l’IND, de l’UWV ou de VluchtelingenWerk. On te demande de t’inscrire comme indépendant (zzp’er) pour ce travail ? Demande d’abord conseil. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nagelezen AI 22 nov
    'c.permit.p': "J’ai un cours de langue le mardi. Pouvez-vous en tenir compte dans mon planning ?", // nagelezen AI 22 nov
    'c.permit.s': "Ton cours de langue est le mardi matin. Ton nouveau planning te fait travailler à ce moment-là. Que fais-tu ?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.permit.o1': "Demande à ton responsable de changer le planning.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.permit.o2': "Ne va pas au cours : le travail passe avant.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.permit.o3': "Reste à la maison le mardi sans rien dire.", // nagelezen AI 22 nov
    'c.permit.w': "Ton intégration est aussi une obligation. Beaucoup d’employeurs aident quand ils le savent tôt. La gemeente peut aussi t’aider à organiser ton plan autour de ton travail.", // nagelezen AI 22 nov
    'c.kids': "Ton enfant est malade", // nagelezen AI 22 nov
    'c.kids.b': "Ton enfant tombe malade tout à coup ? Dis-le tout de suite à ton employeur. Pour les premières heures ou les premiers jours, tu peux prendre un congé d’urgence (calamiteitenverlof), et ton employeur continue à te payer. Ton enfant a besoin de soins plus longtemps ? Alors tu peux demander un congé pour soins (zorgverlof). Enceinte ? Ton employeur n’a pas le droit de te licencier pour ça. Renseigne-toi à temps sur le congé de grossesse et le congé parental (ouderschapsverlof). Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nagelezen AI 22 nov
    'c.kids.p': "Mon enfant est malade. Je peux partir plus tôt aujourd’hui ?", // nagelezen AI 22 nov
    'c.kids.s': "La crèche (kinderopvang) t’appelle au travail. Ton enfant a de la fièvre et doit rentrer à la maison. Que fais-tu ?", // nagelezen AI 22 nov
    'c.kids.o1': "Préviens ton responsable, et demande un congé d’urgence.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.kids.o2': "Pars sans rien dire, et explique-le demain.", // nagelezen AI 22 nov
    'c.kids.o3': "Reste au travail, et laisse ton enfant attendre la fin de ton service.", // nagelezen AI 22 nov
    'c.kids.w': "Un enfant malade, c’est une urgence à la maison. Quand tu préviens d’abord ton responsable, il peut organiser le travail. Le congé d’urgence est fait pour ces moments-là.", // nagelezen AI 22 nov
    'c.body': "Dis ce qui s’est passé et où tu as mal", // nagelezen AI 22 nov
    'c.body.b': "Chez le médecin, dis ce qui s’est passé et où tu as mal. Par exemple : “Ik ben gevallen. Mijn arm doet pijn.” Dis aussi depuis combien de temps tu as mal. Tu n’as pas besoin de deviner ce que tu as : c’est le médecin qui vérifie. C’est arrivé au travail ? Dis-le à ton responsable le jour même.", // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.body.p': { m: "Je suis tombé. J’ai mal au bras.", f: "Je suis tombée. J’ai mal au bras.", x: 'J’ai fait une chute. J’ai mal au bras.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'c.body.s': "Au travail, tu as soulevé un carton lourd. Maintenant, tu as très mal au dos. Tu es chez le médecin généraliste (huisarts). Que dis-tu ?", // nagelezen AI 22 nov
    'c.body.o1': "Où tu as mal, et ce qui s’est passé : tu as soulevé un carton lourd.", // nagelezen AI 22 nov
    'c.body.o2': "Seulement que tu te sens mal, rien de plus.", // nagelezen AI 22 nov
    'c.body.o3': "Le nom d’une maladie que tu as trouvée sur internet.", // nagelezen AI 22 nov
    'c.body.w': "Quand tu dis où tu as mal et ce qui s’est passé, le médecin te comprend plus vite. C’est le médecin qui vérifie ce que c’est. C’est arrivé au travail ? Dis-le aussi à ton responsable.", // nagelezen AI 22 nov
    'c.jobends': "Ton travail s’arrête : qu’est-ce qui s’arrête aussi ?", // nagelezen AI 22 nov
    'c.jobends.b': "Quand ton travail s’arrête, vérifie ton solde de tout compte (eindafrekening). Les jours de congé que tu n’as pas pris et ta prime de vacances sont en général payés avec. Le logement, l’assurance maladie ou le minibus de l’agence peuvent s’arrêter en même temps. Prends toi-même une assurance maladie à temps. Ton contrat de location a ses propres règles : demande conseil avant de quitter le logement. Tu déménages, ou tu quittes les Pays-Bas ? Dis-le à la gemeente. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nagelezen AI 22 nov
    'c.jobends.p': "Quand est-ce que je reçois mon solde de tout compte ?", // nagelezen AI 22 nov
    'c.jobends.s': "Ton travail s’arrête vendredi. Ton assurance maladie passe par l’agence. Que fais-tu ?", // nagelezen AI 22 nov
    'c.jobends.o1': "Demande quand elle s’arrête, et prends la tienne à temps.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.jobends.o2': "Rien : l’assurance continue toute seule.", // nagelezen AI 22 nov
    'c.jobends.o3': "Attends de tomber malade, et règle ça à ce moment-là.", // nagelezen AI 22 nov
    'c.jobends.w': "L’assurance par l’agence s’arrête souvent quand ton travail s’arrête. Quand tu vis ou travailles aux Pays-Bas, tu dois en général avoir une assurance maladie. En t’en occupant à temps, tu as toujours une assurance.", // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026): nieuw, nalezen.
    'u.finish': "Finir ton travail", // nieuw, nalezen // nagelezen AI 28 nov
    'l.workorder': "Le bon de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkbon': "le bon de travail (un papier ou une appli avec ta tâche)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lezen': "lire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aantal': "le nombre (combien)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.materiaal': "le matériel (ce qu’il te faut pour le travail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klaarleggen': "préparer (sortir ce qu’il te faut)", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.handtekening': "la signature", // nieuw, nalezen // nagelezen AI 28 nov
    's.workorder.1': "Je lis d’abord le bon de travail.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workorder.2': "Ce nombre est juste ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.workorder.3': "Je prépare le matériel.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workorder.q': "Tu sais ce que tu dois faire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workorder.a': "Presque. Que veut dire ce mot sur le bon de travail ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.handover': "Fini, ou pas encore ?", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opruimen': "ranger (remettre les choses en place)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nakijken': "vérifier (regarder le travail encore une fois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afmelden': "signaler la fin (dire que le travail est fait et partir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kapot': "cassé, en panne", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opslot': "fermé à clé", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijzonderheid': "la porte", // nieuw, nalezen // nagelezen AI 28 nov
    's.handover.1': "Je range mon poste.", // nieuw, nalezen // nagelezen AI 31 okt
    's.handover.2': "Vous pouvez vérifier mon travail ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.handover.3': "Je signale au patron que j’ai fini.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handover.q': "Tout est fini ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.handover.a': "Presque. La chambre quatre était fermée à clé.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.tech': "À l’atelier", // nieuw, nalezen // nagelezen AI 28 nov
    'l.workshop': "Les outils de l’atelier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gereedschap': "les outils", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zagen': "scier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slijpen': "meuler (lisser ou couper du métal avec une machine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vonk': "l’étincelle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gehoorbescherming': "la protection auditive (pour tes oreilles)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lawaai': "le bruit (beaucoup de son fort)", // nieuw, nalezen // nagelezen AI 28 nov
    's.workshop.1': "Où sont les outils ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.workshop.2': "Je porte une protection auditive quand je meule.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workshop.3': "Attention aux étincelles !", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workshop.q': "Pourquoi tu portes des lunettes ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workshop.a': "Quand je scie, des petits bouts peuvent m’entrer dans l’œil.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.power': "D’abord couper le courant", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stroom': "le courant, l’électricité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kabel': "le câble", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stekker': "la prise (la fiche)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderspanning': "sous tension (il y a du courant dedans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spanningsloos': "hors tension, sûr (il n’y a pas de courant)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.elektricien': "l’électricien", // nieuw, nalezen // nagelezen AI 28 nov
    's.power.1': "Il y a encore du courant ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.power.2': "Ce câble est abîmé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.power.3': "J’attends qu’il soit hors tension.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.power.q': "Tu peux changer cette lampe ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.power.a': "Le courant est coupé ? Sinon, j’attends l’électricien.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.garage': "Au garage", // nieuw, nalezen // nagelezen AI 28 nov
    'l.garage': "Pneus, huile et le pont élévateur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.band': "le pneu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.olie': "l’huile", // nieuw, nalezen // nagelezen AI 28 nov
    'w.accu': "la batterie de voiture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.monteur': "le mécanicien", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hefbrug': "le pont élévateur (il soulève la voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lek': "crevé, qui fuit (l’air ou l’eau sort)", // nieuw, nalezen // nagelezen AI 28 nov
    's.garage.1': "Le pneu est crevé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.garage.2': "Où est la nouvelle huile ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.garage.3': "La voiture est sur le pont élévateur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.garage.q': "Tu peux changer les pneus de cette voiture ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.garage.a': "Oui. Où sont les pneus d’hiver ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.carjob': "C’est le client qui décide", // nieuw, nalezen // nagelezen AI 28 nov
    'w.proefrit': "l’essai sur route (un tour pour tester la voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rijbewijs': "le permis de conduire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.akkoord': "d’accord, OK (tu dis oui)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kosten': "les frais (ce qu’il faut payer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.repareren': "réparer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderdeel': "la pièce (d’une voiture ou d’une machine)", // nieuw, nalezen // nagelezen AI 28 nov
    's.carjob.1': "Le client est d’accord avec les frais ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.carjob.2': "Cette pièce est cassée.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carjob.3': "Je peux faire un essai sur route ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carjob.q': "Les freins sont mauvais aussi. Tu les fais tout de suite ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carjob.a': "D’abord je demande à mon chef. Le client doit être d’accord.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.stage': "Faire un stage", // nieuw, nalezen // nagelezen AI 28 nov
    'l.placement': "Ton stage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stage': "le stage (tu apprends dans une entreprise)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.praktijkopleider': "le tuteur en entreprise (il te guide dans l’entreprise)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stagebegeleider': "le référent de stage de l’école (il te guide pour l’école)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pok': "la convention de stage (toi, l’école et l’entreprise, vous la signez)", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.school': "l’école", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leerbedrijf': "l’entreprise formatrice (une entreprise où des élèves peuvent apprendre)", // nieuw, nalezen // nagelezen AI 28 nov
    's.placement.1': "Je fais mon stage dans un entrepôt.", // nieuw, nalezen // nagelezen AI 28 nov
    's.placement.2': "Qui est mon tuteur en entreprise ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.placement.3': "Je n’ai pas encore signé la convention de stage.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.placement.q': "Quand est-ce que tu commences ton stage ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.placement.a': "Lundi. D’abord on signe la convention de stage.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.review': "Des retours sur ton stage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beoordeling': "l’évaluation (si tu fais bien)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leerdoel': "l’objectif d’apprentissage (ce que tu veux apprendre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorbeeld': "l’exemple", // nieuw, nalezen // nagelezen AI 28 nov
    'w.portfolio': "le portfolio (un dossier avec ton travail et des preuves)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cijfer': "la note", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verslag': "le rapport (un texte sur ton travail)", // nieuw, nalezen // nagelezen AI 28 nov
    's.review.1': "Qu’est-ce que je peux faire mieux ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.review.2': "Vous pouvez me donner un exemple ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.review.3': "Mon évaluation est la semaine prochaine.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.review.q': "Tu dois travailler plus vite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.review.a': "D’accord. Vous pouvez me montrer comment faire plus vite ?", // nieuw, nalezen // nagelezen AI 28 nov
    'u.society': "Participer à la vie aux Pays-Bas", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'l.council': "La commune et le vote", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stemmen': "voter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verkiezing': "l’élection", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gemeenteraad': "le conseil municipal (il décide pour ta ville)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parlement': "le parlement (il fait les lois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stempas': "la carte de vote (la carte qu’il te faut pour voter)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.burgemeester': "le maire", // nieuw, nalezen // nagelezen AI 28 nov
    's.council.1': "J’ai le droit de voter ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.council.2': "Ma carte de vote est arrivée par la poste.", // nieuw, nalezen // nagelezen AI 28 nov
    's.council.3': "Le conseil municipal décide pour mon quartier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.council.q': "Tu vas voter mercredi ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.council.a': "Oui. J’ai ma carte de vote et ma pièce d’identité.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.police': "La police et tes droits", // nieuw, nalezen // nagelezen AI 28 nov
    'w.agent': "l’agent de police", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boete': "l’amende (de l’argent à payer comme sanction)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezwaar': "la contestation (tu dis par écrit que tu n’es pas d’accord)", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.rechter': "le juge", // nieuw, nalezen // nagelezen AI 28 nov
    'w.advocaat': "l’avocat", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wet': "la loi", // nieuw, nalezen // nagelezen AI 28 nov
    's.police.1': "J’ai eu une amende.", // nieuw, nalezen // nagelezen AI 28 nov
    's.police.2': "Je veux contester la décision.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.police.3': "Je veux parler à un avocat.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.police.q': "Je peux voir votre pièce d’identité ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.police.a': "Oui, la voici. Qu’est-ce qui se passe ?", // nieuw, nalezen // nagelezen AI 28 nov
    'u.online': "En ligne au travail", // nieuw, nalezen // nagelezen AI 28 nov
    'l.login': "Se connecter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitloggen': "se déconnecter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.account': "le compte", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherm': "l’écran", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vergrendelen': "verrouiller (un écran ou un téléphone)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gebruikersnaam': "le nom d’utilisateur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inlogcode': "le code de connexion (un code par SMS ou dans une appli)", // nieuw, nalezen // nagelezen AI 28 nov
    's.login.1': "J’ai oublié mon mot de passe.", // nieuw, nalezen // nagelezen AI 28 nov
    's.login.2': "Je me déconnecte toujours.", // nieuw, nalezen // nagelezen AI 28 nov
    's.login.3': "Je ne donne mon DigiD à personne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.login.q': "Tu arrives à te connecter ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.login.a': "Non, mon mot de passe ne marche pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.phish': "Les faux e-mails", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afzender': "l’expéditeur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klikken': "cliquer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijlage': "la pièce jointe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verdacht': "suspect", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ictafdeling': "le service informatique", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wijzigen': "changer, modifier", // nieuw, nalezen // nagelezen AI 28 nov
    's.phish.1': "Cet e-mail est suspect.", // nieuw, nalezen // nagelezen AI 28 nov
    's.phish.2': "Je n’ouvre pas la pièce jointe.", // nieuw, nalezen // nagelezen AI 28 nov
    's.phish.3': "Je change mon mot de passe tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phish.q': "Tu as cliqué sur le lien ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phish.a': "Oui. J’appelle le service informatique.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mychoice': "Ce que je fais bien", // nieuw, nalezen // nagelezen AI 28 nov
    'w.goedin': "doué pour (quelque chose)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kiezen': "choisir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beroep': "le métier, le type de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijbaan': "le petit boulot (un petit travail pendant tes études)", // nieuw, nalezen // nagelezen AI ronde 3
    'w.nauwkeurig': "soigneux et précis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meeloopdag': "la journée d’observation (un jour où tu suis quelqu’un au travail)", // nieuw, nalezen // nagelezen AI 28 nov
    's.mychoice.1': "Je sais bien travailler de mes mains.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mychoice.2': "J’aime travailler avec des gens.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mychoice.3': "Je peux vous suivre une journée, pour voir le travail ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mychoice.q': "Qu’est-ce que tu fais bien ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mychoice.a': "Je sais bien m’occuper des gens. À la maison, je m’occupe de ma mère.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.nextstep': "Après Entree", // nieuw, nalezen // nagelezen AI 28 nov
    'w.niveau2': "le niveau 2 (le niveau suivant du mbo)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.startkwalificatie': "la qualification de base (un diplôme mbo de niveau 2 ou plus)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bbl': "la bbl (tu travailles dans une entreprise et tu vas à l’école environ un jour par semaine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorstromen': "continuer (vers un niveau plus haut)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanmelden': "s’inscrire (dans une école ou à une formation)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opendag': "la journée portes ouvertes (tu peux visiter une école)", // nieuw, nalezen // nagelezen AI 28 nov
    's.nextstep.1': "Après Entree, je veux aller au niveau 2.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nextstep.2': "Je veux travailler et apprendre en même temps.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nextstep.3': "Quand est la journée portes ouvertes ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nextstep.q': "Qu’est-ce que tu vas faire après Entree ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nextstep.a': "Je veux faire la bbl. Comme ça, je travaille et j’apprends.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.email': "Écrire à ton employeur", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.mail': "l’e-mail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderwerp': "l’objet (d’un e-mail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beste': "cher, chère (au début d’une lettre ou d’un e-mail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beleefd': "poli", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nalezen': "relire (vérifier avant d’envoyer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.versturen': "envoyer", // nieuw, nalezen // nagelezen AI 28 nov
    's.email.1': "Qu’est-ce que je mets dans l’objet ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.email.2': "Je relis mon e-mail encore une fois.", // nieuw, nalezen // nagelezen AI 28 nov
    's.email.3': "J’envoie l’e-mail demain.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.email.q': "Tu as envoyé l’e-mail pour ton jour de congé ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.email.a': "Pas encore. Je le relis d’abord.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.budget': "Ton argent chaque mois", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastelasten': "les charges fixes (loyer, assurance, téléphone : chaque mois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sparen': "épargner (de l’argent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.abonnement': "l’abonnement (tu le paies chaque mois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterafbetalen': "payer plus tard (acheter maintenant, payer plus tard)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedenktijd': "le délai de rétractation (le temps de changer d’avis)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.garantie': "la garantie (ça doit marcher, sinon on te le répare)", // nieuw, nalezen // nagelezen AI 28 nov
    's.budget.1': "D’abord, je paie les charges fixes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.budget.2': "J’épargne un peu chaque mois.", // nieuw, nalezen // nagelezen AI 28 nov
    's.budget.3': "Je résilie cet abonnement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.budget.q': "Achète ce téléphone maintenant et paie plus tard !", // nieuw, nalezen // nagelezen AI 28 nov
    'c.budget.a': "Non, merci. Payer plus tard, c’est aussi une dette.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.healthy': "En forme pour le travail", // nieuw, nalezen // nagelezen AI 22 nov
    'w.slapen': "dormir", // nieuw, nalezen // nagelezen AI 22 nov
    'w.ontbijt': "le petit-déjeuner", // nieuw, nalezen // nagelezen AI 22 nov
    'w.bewegen': "bouger, être actif", // nieuw, nalezen // nagelezen AI 22 nov
    'w.moe': "fatigué", // nieuw, nalezen // nagelezen AI 22 nov
    'w.drugs': "la drogue", // nieuw, nalezen // nagelezen AI 22 nov
    'w.somber': "déprimé (triste depuis longtemps)", // nieuw, nalezen // nagelezen AI 22 nov
    's.healthy.1': { m: "Je suis très fatigué aujourd’hui.", f: "Je suis très fatiguée aujourd’hui.", x: "Aujourd’hui, je ressens une grande fatigue." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.healthy.2': "Je prends toujours d’abord un petit-déjeuner.", // nieuw, nalezen // nagelezen AI 22 nov
    's.healthy.3': "À la pause, je vais faire un petit tour à pied.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.q': { m: "Tu veux un cachet ? Comme ça, tu restes éveillé.", f: "Tu veux un cachet ? Comme ça, tu restes éveillée.", x: "Tu veux un cachet ? Comme ça, tu ne t’endors pas." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.healthy.a': "Non, merci. Je ne travaille pas sous l’effet de quoi que ce soit.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder': "D’abord lire, puis commencer", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.b': "Avant de commencer, lis le bon de travail (werkbon) ou la tâche dans l’appli. Vérifie l’adresse, la tâche et le nombre de choses. Quelque chose n’est pas clair ? Demande avant de commencer, pas au milieu. Ensuite, prépare tes outils et ton matériel. Ça fait gagner du temps, et tu fais moins d’erreurs. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.p': "Il y a dix cartons sur le bon de travail. C’est juste ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.s': "Ton bon de travail dit : peindre la chambre 3. Ton collègue dit que c’est la chambre 5. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.o1': "Tu demandes à ton responsable quelle chambre est la bonne.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.o2': "Tu peins la chambre 3, parce que c’est écrit sur le bon de travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.o3': "Tu peins les deux chambres, comme ça pas d’erreur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.w': "Quand deux choses ne collent pas, tu vérifies avant de commencer. Une petite question prend moins de temps que refaire le travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover': "Dis ce qui est fait, et ce qui ne l’est pas", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.b': "Ton travail n’est pas fini quand tu t’arrêtes. D’abord, range ton poste et tes outils. Ensuite, demande à quelqu’un de vérifier ton travail. Dis à ton responsable ce qui est fait et ce qui ne l’est pas. Quelque chose s’est mal passé, ou est cassé ? Dis-le maintenant, pas demain. Signaler la fin du travail fait partie de ton travail. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 31 okt // nagelezen AI 22 nov
    'c.handover.p': "La chambre quatre n’est pas encore finie. La porte était fermée à clé.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.s': "Tu as nettoyé cinq chambres. La chambre 4 était fermée à clé. Ton service se termine. Qu’est-ce que tu fais ?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.handover.o1': "Tu dis à ton responsable : la 4 n’est pas faite.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.handover.o2': "Tu rentres chez toi : la 4 était fermée, ce n’est pas ta faute.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.o3': "Tu écris “tout est fait” sur la liste.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.handover.w': "Ton responsable organise le travail. S’il sait que la chambre 4 n’est pas faite, il peut envoyer quelqu’un d’autre. Comme ça, aucun client ne trouve une chambre sale.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop': "Les yeux, les oreilles et le feu", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.b': "Meuler, scier et percer font des étincelles, des petits bouts et beaucoup de bruit. Porte des lunettes de sécurité et une protection auditive, même pour un travail court. Quand il y a beaucoup de bruit, ton employeur doit te donner une protection auditive. Les étincelles peuvent provoquer un incendie. Pour souder, ou meuler près de choses qui peuvent brûler, il y a des règles en plus (heet werk) : demande avant de commencer. Après le travail, ramasse les petits bouts de métal. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.p': "Je vais meuler. Où est la protection auditive ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.s': "Tu dois meuler une petite pièce de métal. Ça prend une minute. Tes lunettes de sécurité sont dans l’autre pièce. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.o1': "Tu vas d’abord chercher tes lunettes, même pour une minute.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.o2': "Tu meules les yeux à moitié fermés, c’est rapide.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.o3': "Tu mets ton autre main devant tes yeux.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.w': "Une étincelle ou un bout de métal dans l’œil peut abîmer ton œil pour toujours. Ça peut arriver en une seconde. Les lunettes de sécurité aident, même pour un travail court.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power': "L’électricité : jamais comme ça", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.b': { m: "Ne travaille jamais sur quelque chose qui est sous tension (onder spanning). D’abord, un collègue formé le met en sécurité : il coupe le courant et il vérifie. Seules les personnes qui ont la bonne formation ont le droit de faire ça. Tu vois un câble ou une prise abîmés ? Ne l’utilise pas, et dis-le tout de suite à ton responsable. Pas sûr que le courant soit coupé ? Alors il ne l’est pas. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", f: "Ne travaille jamais sur quelque chose qui est sous tension (onder spanning). D’abord, un collègue formé le met en sécurité : il coupe le courant et il vérifie. Seules les personnes qui ont la bonne formation ont le droit de faire ça. Tu vois un câble ou une prise abîmés ? Ne l’utilise pas, et dis-le tout de suite à ton responsable. Pas sûre que le courant soit coupé ? Alors il ne l’est pas. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", x: "Ne travaille jamais sur quelque chose qui est sous tension (onder spanning). D’abord, un collègue formé le met en sécurité : il coupe le courant et il vérifie. Seules les personnes qui ont la bonne formation ont le droit de faire ça. Tu vois un câble ou une prise abîmés ? Ne l’utilise pas, et dis-le tout de suite à ton responsable. Tu doutes que le courant soit coupé ? Alors il ne l’est pas. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.power.p': "Je vois un câble abîmé. Qui peut le regarder ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.s': "Tu dois accrocher une lampe. Un collègue dit : “Le courant est coupé, je crois.” Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.o1': "Tu demandes à un collègue formé de vérifier qu’il n’y a plus de courant.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.o2': "Tu commences, mais tu mets des gants épais pour toucher les fils.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.o3': "Tu allumes et éteins la lumière pour vérifier qu’il n’y a plus de courant.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.w': "“Je crois”, ce n’est pas assez avec l’électricité. Une décharge peut te tuer. Un collègue formé vérifie qu’il n’y a pas de courant, et après tu peux commencer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage': "En sécurité sous une voiture", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.b': "Ne va jamais sous une voiture qui est seulement sur un cric. La voiture doit être bien stable sur le pont élévateur ou sur des chandelles. L’huile renversée rend le sol glissant : nettoie-la tout de suite. La vieille huile, les batteries et les produits de nettoyage sont des déchets dangereux. Ils vont dans un endroit spécial, jamais dans la poubelle normale ni dans l’égout. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.p': "Il y a de l’huile par terre. Je la nettoie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.s': "Tu dois regarder sous une voiture qui est seulement sur un cric. Un collègue dit : “Ça va, fais vite.” Qu’est-ce que tu fais ?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.o1': "Tu attends le pont ou des chandelles.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.o2': "Tu vas dessous vite, les jambes dehors.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.o3': "Tu demandes au collègue de tenir la voiture.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.w': "Un cric peut glisser. Une voiture est très lourde, et dessous tu ne peux pas sortir vite. Les chandelles ou un pont élévateur gardent la voiture en place.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob': "Du travail en plus ? Demande d’abord au client", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.b': "Tu trouves plus de problèmes que ce qui est sur le bon de travail ? Ne les répare pas comme ça. Le client doit d’abord être d’accord avec le travail en plus et les frais. Ton responsable ou l’accueil appelle le client. Un essai sur route, c’est seulement avec une autorisation, et seulement avec un permis de conduire valable. Note ce que tu as fait et quelles pièces tu as utilisées. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.p': "Je vois encore un problème. Qui appelle le client ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.s': "Tu fais la vidange d’une voiture. Les freins sont mauvais aussi. Elle doit être prête dans une heure. Qu’est-ce que tu fais ?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.carjob.o1': "Tu le dis à ton responsable, pour qu’il appelle le client.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.o2': "Tu répares aussi les freins, par sécurité.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.carjob.o3': "Tu ne dis rien : ils ne sont pas sur le bon.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.carjob.w': "Le client paie, donc c’est le client qui décide. Sans son accord, le garage ne peut pas faire du travail en plus comme ça. Des mauvais freins sont dangereux, donc il est important d’en parler.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement': "D’abord signer, puis commencer", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.b': "En Entree, tu apprends beaucoup dans une entreprise : c’est ton stage (stage, ou bpv). Avant de commencer, toi, l’école et l’entreprise, vous signez une convention : la POK. Dans l’entreprise, ton tuteur (praktijkopleider) t’aide. À l’école, ton référent de stage (stagebegeleider) t’aide. Malade ? Appelle l’entreprise avant ton heure de début, et préviens aussi l’école. Les règles changent d’une école à l’autre : demande à ton référent de stage.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.p': "Je commence seulement quand la convention de stage est signée.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.s': "L’entreprise te demande de commencer demain. La POK n’est pas encore signée. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.o1': "Tu demandes à ton référent de régler d’abord la POK.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.o2': "Tu commences demain, et tu signes la POK quand tu as le temps.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.o3': "Tu commences, mais tu ne dis rien à l’école pour l’instant.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.w': "La POK dit ce que tu apprends et qui t’aide. Sans POK signée, ton stage peut ne pas compter pour ton diplôme. C’est pour ça que tu la signes avant de commencer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review': "Demande des retours, et un exemple", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.b': "En stage, on te dit ce qui va bien et ce qui peut être mieux : ce sont des retours (feedback). C’est normal, et ça t’aide à apprendre. Tu ne comprends pas ? Demande un exemple. Demande toi aussi des retours, par exemple une fois par semaine. Quelque chose va vraiment mal dans ton stage ? D’abord, parle à ton tuteur en entreprise. Ça n’aide pas ? Alors va voir ton référent de stage à l’école.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.p': "Qu’est-ce qui s’est bien passé, et qu’est-ce qui peut être mieux ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.s': "Ton tuteur te dit : “Tu dois travailler plus soigneusement.” Tu ne sais pas ce qu’il veut dire. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.o1': "Tu demandes un exemple de ce que tu dois faire autrement.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.o2': { m: "Tu dis oui, et tu espères comprendre seul.", f: "Tu dis oui, et tu espères comprendre seule.", x: "Tu dis oui, et tu espères comprendre sans aide." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.review.o3': "Désormais, tu travailles beaucoup plus lentement, pour ne rien rater.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.w': "Avec un exemple, tu sais quoi changer. Demander montre que tu veux apprendre. Les tuteurs aiment ça.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council': "Qui a le droit de voter ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.b': "Aux Pays-Bas, tu choisis qui décide, en votant. Le conseil municipal (gemeenteraad) décide pour ta ville. La Tweede Kamer fait les lois pour tout le pays. Avec la nationalité néerlandaise, tu peux voter à toutes les élections, à partir de 18 ans. Plus de personnes peuvent voter pour le conseil municipal. Les gens d’un autre pays de l’UE qui habitent ici peuvent voter. Les gens hors UE peuvent voter après 5 ans de séjour légal. La commune (gemeente) t’envoie une carte de vote (stempas). Prends-la avec ta pièce d’identité. Tu ne sais pas si tu peux voter ? Demande à la commune.", // nagelezen AI 22 nov
    'c.council.p': "J’ai le droit de voter pour le conseil municipal ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.s': "Tu viens du Maroc et tu vis ici légalement depuis six ans, sans la nationalité néerlandaise. Qu’est-ce qui est vrai ?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.council.o1': "Tu peux voter pour le conseil municipal.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.o2': "Tu peux aussi voter pour la Tweede Kamer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.o3': "Sans passeport néerlandais, tu ne peux pas voter.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.council.w': "Après 5 ans de séjour légal, tu peux voter pour le conseil municipal. Pour la Tweede Kamer, il faut la nationalité néerlandaise.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police': "Ta pièce d’identité et tes droits", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.b': { m: "À partir de 14 ans, tu dois montrer ta pièce d’identité quand la police la demande. Alors garde-la toujours sur toi. Tu as reçu une lettre de la commune ou de l’UWV, par exemple ? Tu n’acceptes pas la décision dans cette lettre ? Alors tu peux la contester par écrit (bezwaar maken). Fais-le avant la date indiquée dans la lettre. La police et le juge doivent traiter tout le monde de la même façon. Tu es arrêté ? Tu peux demander un avocat. Le Juridisch Loket donne des conseils gratuits.", f: "À partir de 14 ans, tu dois montrer ta pièce d’identité quand la police la demande. Alors garde-la toujours sur toi. Tu as reçu une lettre de la commune ou de l’UWV, par exemple ? Tu n’acceptes pas la décision dans cette lettre ? Alors tu peux la contester par écrit (bezwaar maken). Fais-le avant la date indiquée dans la lettre. La police et le juge doivent traiter tout le monde de la même façon. Tu es arrêtée ? Tu peux demander un avocat. Le Juridisch Loket donne des conseils gratuits.", x: "À partir de 14 ans, tu dois montrer ta pièce d’identité quand la police la demande. Alors garde-la toujours sur toi. Tu as reçu une lettre de la commune ou de l’UWV, par exemple ? Tu n’acceptes pas la décision dans cette lettre ? Alors tu peux la contester par écrit (bezwaar maken). Fais-le avant la date indiquée dans la lettre. La police et le juge doivent traiter tout le monde de la même façon. La police t’arrête ? Tu peux demander un avocat. Le Juridisch Loket donne des conseils gratuits." }, // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.police.p': "Je ne suis pas d’accord avec cette décision. Je fais une réclamation.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.s': "Tu reçois une lettre de la commune. Tu n’es pas d’accord avec leur décision. La lettre dit que tu as six semaines. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.o1': "Tu écris une lettre de réclamation, avant la date.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.o2': "Tu les appelles une fois, et tu attends qu’ils te rappellent.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.o3': "Tu attends : après six semaines, ça s’arrête tout seul.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.w': "La réclamation se fait par écrit, avant la date indiquée dans la lettre. Après cette date, c’est souvent trop tard. Le Juridisch Loket peut t’aider à l’écrire.", // nieuw, nalezen // nagelezen AI 31 okt // nagelezen AI 22 nov
    'c.login': "Ton accès, c’est le tien", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.b': "Ton mot de passe et ton DigiD sont seulement pour toi. Ne les donne à personne, même pas à ton employeur ou à un collègue. Sur un ordinateur partagé, déconnecte-toi toujours quand tu as fini. Tu t’en vas un moment ? Verrouille ton écran. Tu as oublié ton mot de passe ? Demande-en un nouveau au service informatique (ICT-afdeling). Les règles pour les ordinateurs changent d’une entreprise à l’autre : demande au service informatique quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.p': "Je m’en vais un moment. Je verrouille mon écran.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.s': "Ton responsable te demande ton DigiD et ton mot de passe, pour régler vite tes papiers. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.o1': "Tu dis non, et tu te connectes toi-même pendant qu’il aide.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.o2': "Tu les donnes cette fois, parce que c’est ton chef.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.o3': "Tu les écris sur un papier, pour qu’il les utilise plus tard.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.w': "Avec ton DigiD, quelqu’un peut voir et changer tes impôts, tes allocations et tes papiers de santé. Il est seulement pour toi. Tu peux te connecter toi-même et laisser quelqu’un t’aider.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish': "Vite, un bouton ? Ne clique pas", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.b': "Un faux e-mail (phishing) a souvent l’air vrai. Il veut que tu agisses vite : “Votre compte sera fermé aujourd’hui !” Vérifie l’expéditeur. Ne clique pas sur un lien et n’ouvre pas une pièce jointe que tu n’attendais pas. Va toi-même sur le vrai site ou dans la vraie appli. Tu as quand même cliqué ? Change tout de suite ton mot de passe, et appelle le service informatique. Ce n’est pas une honte : plus tôt ils savent, mieux c’est. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.p': "J’ai cliqué sur un lien suspect.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.s': "Tu as cliqué sur un lien dans un e-mail et tu as tapé ton mot de passe. Ensuite, tu vois que l’e-mail était faux. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.o1': "Tu changes ton mot de passe, et tu appelles l’informatique.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.o2': "Tu supprimes l’e-mail, pour que personne d’autre ne clique dessus.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.o3': "Tu attends un jour pour voir si quelque chose se passe mal.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.w': "Avec ton mot de passe, quelqu’un d’autre peut entrer dans les systèmes de ton travail. Si tu le changes vite et que tu préviens l’informatique, ils peuvent arrêter ça à temps.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice': "Tes points forts comptent", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.b': "Qu’est-ce que tu fais bien ? Pense au travail, à l’école et à la maison. S’occuper de sa famille, un petit boulot ou du bénévolat, ça compte aussi. Qu’est-ce que tu aimes, et qu’est-ce que tu n’aimes pas ? Tu ne sais pas quel travail te va ? Demande à suivre quelqu’un au travail pendant une journée (meeloopdag). Ton référent à l’école peut t’aider à choisir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.p': "Je sais bien m’y prendre avec les gens. À la maison, j’aide beaucoup.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.s': "À l’école, on te demande : “Qu’est-ce que tu fais bien ?” Tu n’as jamais eu de travail payé. Qu’est-ce que tu dis ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.o1': "Ce que tu fais bien à la maison, comme t’occuper des autres.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.o2': "Que tu ne sais pas encore, car tu n’as jamais travaillé.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.o3': "Que tu peux faire n’importe quel travail, vraiment tout.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.w': "Ce que tu sais faire à la maison compte aussi. S’occuper des autres, organiser et aider, ce sont des compétences dont les employeurs ont besoin. Dis ce que tu as fait, avec un exemple.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep': "Après Entree : niveau 2 ou travail", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.b': "Avec un diplôme Entree, tu peux continuer au niveau 2 du mbo. Un diplôme de niveau 2 ou plus, c’est une qualification de base (startkwalificatie). Ça t’aide à trouver du travail et à le garder. En bbl, tu travailles dans une entreprise et tu vas à l’école environ un jour par semaine. Pour ça, il te faut un travail ou une place en alternance (leerwerkbaan). Va à une journée portes ouvertes, et parle avec ton référent à l’école.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.p': "Je peux aller au niveau 2 après Entree ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.s': "Tu as ton diplôme Entree. Une entreprise te propose un travail sans formation. Toi, tu veux aussi continuer à apprendre. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.o1': "Tu demandes à l’entreprise si une place en bbl est possible.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.o2': "Tu prends le travail, et tu arrêtes d’apprendre pour toujours.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.o3': "Tu restes chez toi jusqu’à ce qu’une école t’appelle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.w': "En bbl, tu travailles et tu apprends en même temps. Tu gagnes de l’argent, et tu obtiens un diplôme de niveau 2. Beaucoup d’entreprises aiment ça.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email': "Un e-mail court : qui, quoi, quand", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.b': "Un e-mail au travail est court et poli. Commence par une salutation, comme “Beste Karin,”. Ensuite, dis ce que tu veux, et quand. Termine par une formule de politesse et ton nom complet. Écris un objet court, comme “Vrij op vrijdag”. Relis ton e-mail avant de l’envoyer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.p': "Chère Karin, est-ce que je peux avoir vendredi en congé ? Cordialement, Ali Haddad", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.s': "Tu veux un jour de congé vendredi prochain. Quel e-mail à ton responsable est le meilleur ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.o1': "“Beste Karin, mag ik vrijdag vrij? Groet, Ali Haddad”", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.o2': "“Vrijdag ben ik er niet.” (sans salutation et sans ton nom).", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.o3': "Un long e-mail sur ta semaine, avec la question à la fin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.w': "Un bon e-mail a une salutation, une question claire et ton nom. Comme ça, ton responsable peut répondre vite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget': "D’abord les charges fixes", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.b': "Quand tu reçois ta paie, paie d’abord les charges fixes : le loyer, l’assurance et ton téléphone. Essaie de mettre de côté une petite somme chaque mois, même 10 euros. Acheter maintenant et payer plus tard, c’est aussi une dette. Tu as acheté quelque chose en ligne ? Alors en général, tu peux changer d’avis dans les 14 jours. Garde le ticket de caisse : tu en as besoin pour la garantie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.p': "Je préfère payer maintenant. Comme ça, je n’ai pas de dette.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.s': "Tu reçois ta paie aujourd’hui. Tu veux des chaussures neuves, et ton loyer n’est pas encore payé. Qu’est-ce que tu fais ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.o1': "Tu paies d’abord le loyer, puis tu vois ce qui reste.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.o2': "Tu achètes les chaussures, et tu paies le loyer plus tard.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.o3': "Tu achètes les chaussures en “payer plus tard”.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.w': "Le loyer, l’assurance et ton téléphone reviennent chaque mois. Si tu les paies d’abord, tu sais combien d’argent il reste. Comme ça, tu n’as pas de dettes.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy': "Sommeil, repas et pas de drogue", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.b': { m: "Tu travailles mieux et plus en sécurité quand tu dors assez, même après un service du soir. Prends un petit-déjeuner, et bois de l’eau pendant la journée. Bouge pendant ta pause, par exemple un petit tour à pied. Travailler sous l’effet de l’alcool ou de la drogue est dangereux, et la plupart des employeurs l’interdisent. Tu te sens déprimé depuis longtemps, ou tu n’arrives pas à arrêter de boire ou de consommer ? Parle à ton médecin généraliste (huisarts). Il peut t’aider, et il garde le secret.", f: "Tu travailles mieux et plus en sécurité quand tu dors assez, même après un service du soir. Prends un petit-déjeuner, et bois de l’eau pendant la journée. Bouge pendant ta pause, par exemple un petit tour à pied. Travailler sous l’effet de l’alcool ou de la drogue est dangereux, et la plupart des employeurs l’interdisent. Tu te sens déprimée depuis longtemps, ou tu n’arrives pas à arrêter de boire ou de consommer ? Parle à ton médecin généraliste (huisarts). Il peut t’aider, et il garde le secret.", x: "Tu travailles mieux et plus en sécurité quand tu dors assez, même après un service du soir. Prends un petit-déjeuner, et bois de l’eau pendant la journée. Bouge pendant ta pause, par exemple un petit tour à pied. Travailler sous l’effet de l’alcool ou de la drogue est dangereux, et la plupart des employeurs l’interdisent. Tu n’as pas le moral depuis longtemps, ou tu n’arrives pas à arrêter de boire ou de consommer ? Parle à ton médecin généraliste (huisarts). Il peut t’aider, et il garde le secret." }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.healthy.p': { m: "Je me sens déprimé depuis longtemps. Je peux prendre rendez-vous ?", f: "Je me sens déprimée depuis longtemps. Je peux prendre rendez-vous ?", x: "Je n’ai pas le moral depuis longtemps. Je peux prendre rendez-vous ?" }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.healthy.s': { m: "Ce soir, tu as un service de nuit. Un collègue te propose un cachet pour rester éveillé. Qu’est-ce que tu fais ?", f: "Ce soir, tu as un service de nuit. Un collègue te propose un cachet pour rester éveillée. Qu’est-ce que tu fais ?", x: "Ce soir, tu as un service de nuit. Un collègue te propose un cachet pour ne pas t’endormir. Qu’est-ce que tu fais ?" }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.healthy.o1': "Tu dis non, et tu dors quelques heures avant ton service.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.o2': "Tu prends un demi-cachet, ce n’est pas dangereux.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.o3': "Tu le prends, mais tu ne le dis à personne au travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.w': "Les cachets d’un collègue peuvent être de la drogue. Ils peuvent te rendre malade ou te faire faire des erreurs au travail. Dormir, c’est la façon sûre de rester alerte.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.sick': "La maladie", // nieuw, nalezen // nagelezen AI 22 nov
    'l.food': "Travailler avec des aliments", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mes': "le couteau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snijhandschoen': "le gant anti-coupure (un gant contre les coupures)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vriescel': "la chambre de congélation (une pièce très froide)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sieraden': "les bijoux (une bague, une montre, des boucles d’oreilles)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pleister': "le pansement (pour une petite coupure)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vlees': "la viande", // nieuw, nalezen // nagelezen AI 28 nov
    's.food.1': "J’enlève mes bijoux.", // nieuw, nalezen // nagelezen AI 28 nov
    's.food.2': "Où sont les gants anti-coupure ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.food.3': "Dans la chambre de congélation, je porte une veste chaude.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.food.q': "Pourquoi on nettoie la ligne maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.food.a': "Ensuite, il y a un produit sans noix.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.food': "Mains propres, aliments sûrs", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.b': "Le travail avec des aliments a des règles d’hygiène strictes : un filet à cheveux, des vêtements de travail propres, des mains lavées et pas de bijoux. Ces règles sont les mêmes pour tout le monde. Elles ne disent rien sur toi : elles protègent les aliments pour les gens qui les mangent. Avec un couteau, porte toujours ton gant anti-coupure. Dans une pièce froide ou une chambre de congélation, mets les vêtements chauds qu’on te donne, et réchauffe-toi pendant ta pause. Tu es malade, ou tu as une blessure à la main ? Signale-le avant de commencer. Alors tu peux avoir un pansement spécial, ou un autre travail pendant un moment. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.p': "J’ai une petite coupure à la main. Je peux avoir un pansement ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.s': "À la maison, tu t’es un peu coupé le doigt. Aujourd’hui, tu travailles avec de la viande. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.o1': "Tu le dis à ton responsable, et tu demandes un pansement.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.o2': "Tu ne dis rien : c’est juste une petite coupure.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.o3': "Tu mets un gant par-dessus, pour que personne ne le voie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.w': "Une petite blessure peut apporter des microbes dans les aliments. Quand tu le signales, tu peux avoir un pansement spécial ou un autre travail pendant un moment. Le signaler est normal : personne ne te le reproche.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.delivery': "Transport et livraison", // nieuw, nalezen // nagelezen AI 28 nov
    'l.parcel': "Livrer des colis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pakket': "le colis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestelbus': "la camionnette de livraison", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezorgen': "livrer (apporter au client)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inladen': "charger (mettre des choses dans la camionnette)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanbellen': "sonner à la porte", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewijs': "la preuve (quelque chose qui montre ce qui s’est passé)", // nieuw, nalezen // nagelezen AI 28 nov
    's.parcel.1': "Je scanne chaque colis.", // nieuw, nalezen // nagelezen AI 28 nov
    's.parcel.2': "Le client n’est pas chez lui.", // nieuw, nalezen // nagelezen AI 28 nov
    's.parcel.3': "Vous pouvez prendre un colis pour les voisins ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.parcel.q': "Ce colis est pour moi ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.parcel.a': "Oui. Vous pouvez signer ici, s’il vous plaît ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.road': "Sécurité et travail juste sur la route", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rijden': "conduire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwaar': "lourd", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steekwagen': "le diable (un chariot pour les cartons lourds)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.route': "la tournée, le trajet (le chemin que tu fais en voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loondienst': "salarié (tu travailles pour un patron et tu reçois un salaire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bepalen': "décider (dire comment il faut faire)", // nieuw, nalezen // nagelezen AI 28 nov
    's.road.1': "Ce colis est trop lourd. Je vais chercher le diable.", // nieuw, nalezen // nagelezen AI 28 nov
    's.road.2': "Ça glisse. Je roule doucement.", // nieuw, nalezen // nagelezen AI 28 nov
    's.road.3': "Qui décide de ma tournée et de mes horaires ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.road.q': "Tu peux faire encore une tournée aujourd’hui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.road.a': "Non, sinon je n’ai pas le temps de faire ma pause.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.parcel': "Personne à la maison, ou un colis abîmé", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.b': "Le client n’est pas chez lui ? Suis les règles de ton entreprise : essaie chez les voisins, ou rapporte le colis. Ne le laisse pas simplement devant la porte, sauf si le client l’a demandé. Un colis est abîmé ou mouillé ? Ne le livre pas comme si de rien n’était. Prends une photo comme preuve, et signale-le dans le scanner ou l’appli. Dire la vérité sur un problème vaut toujours mieux que le cacher. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.p': "Ce colis est abîmé. Voici une photo.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.s': "Le client n’est pas chez lui, et les voisins non plus. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.o1': "Tu scannes “pas à la maison”, et tu rapportes le colis.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.o2': "Tu le scannes comme livré, et tu le laisses devant la porte.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.o3': "Tu le caches derrière la poubelle, pour que personne ne le voie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.w': "Un colis scanné comme livré doit vraiment être chez le client. Quand tu scannes ce qui s’est vraiment passé, le client peut recevoir son colis plus tard, et personne ne pense que tu l’as perdu.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road': "En sécurité sur la route, et un travail juste", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.b': "Ne tiens jamais ton téléphone en main quand tu conduis : c’est interdit. Utilise un support pour la navigation. Prends tes pauses, même les jours où il y a beaucoup de travail. Un colis lourd ? Utilise le diable, ou porte-le à deux. Du verglas ou de la neige ? Roule doucement : arriver en retard vaut mieux qu’un accident. Certaines entreprises disent que tu travailles à ton compte (zelfstandig). Mais qui décide de tes heures, de ta tournée et de tes vêtements ? Si c’est l’entreprise qui décide tout ça, il s’agit peut-être en fait d’un emploi salarié (in loondienst). Alors tu as souvent plus de droits, comme un salaire quand tu es malade. Plus d’informations dans la leçon “Les papiers, l’intégration et ton travail”. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.p': "Je prends ma pause maintenant. Ensuite, je repars.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.s': { m: "L’entreprise dit que tu es indépendant. Mais c’est elle qui décide de tes heures, de ta tournée et de tes vêtements. Que fais-tu ?", f: "L’entreprise dit que tu es indépendante. Mais c’est elle qui décide de tes heures, de ta tournée et de tes vêtements. Que fais-tu ?", x: "L’entreprise dit que tu travailles à ton compte. Mais c’est elle qui décide de tes heures, de ta tournée et de tes vêtements. Que fais-tu ?" }, // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.o1': { m: "Tu demandes conseil : tu es peut-être salarié.", f: "Tu demandes conseil : tu es peut-être salariée.", x: "Tu demandes conseil : c’est peut-être un emploi salarié." }, // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.o2': "Rien : le contrat dit “indépendant”, donc c’est comme ça.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.o3': "Tu travailles plus d’heures, pour gagner autant.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.w': "Ce qui compte, c’est comment tu travailles vraiment, pas seulement le mot dans le contrat. Si l’entreprise décide comment, quand et où tu travailles, c’est souvent un emploi salarié. Alors tu as plus de droits.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.feelwell': "Se sentir bien au travail", // nieuw, nalezen // nagelezen AI 22 nov
    'w.werkdruk': "la pression au travail (trop de travail en trop peu de temps)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.wakkerliggen': "rester éveillé au lit (tu n’arrives pas à dormir)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.ploegendienst': "le travail posté (équipes du matin, du soir et de nuit à tour de rôle)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.heimwee': "le mal du pays (ta maison te manque)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.familie': "la famille", // nieuw, nalezen // nagelezen AI 22 nov
    'w.alleen': "seul", // nieuw, nalezen // nagelezen AI 22 nov
    's.feelwell.1': "Je dors mal à cause du travail posté.", // nieuw, nalezen // nagelezen AI 22 nov
    's.feelwell.2': { m: "C’est trop. Je n’y arrive pas seul.", f: "C’est trop. Je n’y arrive pas seule.", x: "C’est trop. Je n’y arrive pas sans aide." }, // nieuw, nalezen // nagelezen AI 22 nov
    's.feelwell.3': "J’ai le mal du pays. Ma famille est loin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.q': "Ça va, toi ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a': "Pas très bien. Souvent, je n’arrive pas à dormir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell': "C’est trop ? Tu n’as pas à porter ça sans aide", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.b': "Tout le monde se sent parfois fatigué, stressé ou triste. Trop de travail (werkdruk), un mauvais sommeil à cause du travail posté ou le manque de ta famille peuvent rendre les choses lourdes. Tu n’as pas à porter ça sans aide, et dire “c’est trop” n’est pas une faiblesse. Parle à quelqu’un de confiance. Par exemple ton responsable, le médecin du travail (bedrijfsarts) ou ton médecin généraliste (huisarts). Ou la personne de confiance (vertrouwenspersoon), si ton entreprise en a une. Tu peux aussi demander toi-même un entretien avec le médecin du travail. Les médecins ne répètent pas à ton patron ce que tu as dit. Tu penses au suicide, ou tu t’inquiètes pour quelqu’un ? Appelle le 113 (gratuit, jour et nuit), ou chatte sur 113.nl.", // nagelezen AI 22 nov
    'c.feelwell.p': "Ça ne va pas très bien. Je peux te parler un moment ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.s': { m: "Depuis des semaines, tu dors mal et le travail est trop lourd. Tu te sens très fatigué. Que fais-tu ?", f: "Depuis des semaines, tu dors mal et le travail est trop lourd. Tu te sens très fatiguée. Que fais-tu ?", x: "Depuis des semaines, tu dors mal et le travail est trop lourd. Tu ressens une grande fatigue. Que fais-tu ?" }, // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.o1': "Tu en parles à ton responsable ou au médecin du travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.o2': "Tu ne dis rien, et tu travailles plus dur et plus vite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.o3': "Tu restes à la maison, et tu ne dis à personne pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.w': "Le dire tôt n’est pas une faiblesse. Alors vous pouvez chercher ensemble une solution, par exemple d’autres horaires d’équipe. Tu n’as pas à faire ça sans aide.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.backtowork': "Reprendre le travail après une maladie", // nieuw, nalezen // nagelezen AI 22 nov
    'w.opbouwen': "augmenter petit à petit (doucement, étape par étape)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.halvedagen': "les demi-journées (tu travailles une partie de la journée)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.lichtwerk': "le travail léger (pas lourd)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.zwaarwerk': "le travail lourd", // nieuw, nalezen // nagelezen AI 22 nov
    'w.herstellen': "guérir, se rétablir", // nieuw, nalezen // nagelezen AI 22 nov
    'w.welkomterug': "bon retour (bienvenue à nouveau)", // nieuw, nalezen // nagelezen AI 22 nov
    's.backtowork.1': "Je commence par des demi-journées.", // nieuw, nalezen // nagelezen AI 22 nov
    's.backtowork.2': "Je peux déjà faire du travail léger. Le travail lourd, pas encore.", // nieuw, nalezen // nagelezen AI 22 nov
    's.backtowork.3': "Le médecin du travail dit : reprendre petit à petit.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.q': "Bon retour ! Tu vas mieux ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a': "Oui, ça va mieux. J’y vais doucement.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork': "Revenir étape par étape", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.b': "Tu vas mieux ? Dis à ton employeur que tu peux de nouveau travailler (betermelden). Après une longue maladie, tu reprends souvent étape par étape : d’abord moins d’heures, ou un travail plus léger. Le médecin du travail (bedrijfsarts) te conseille sur ce que tu peux faire. Malade depuis longtemps ? Alors ton employeur et toi faites ensemble un plan pour ton retour. C’est la loi (Wet verbetering poortwachter). Dis clairement ce que tu peux faire, et ce que tu ne peux pas encore faire. Tu n’as pas à dire à tes collègues quelle maladie tu as eue. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.p': "Ça, je peux déjà le faire. Ça, pas encore.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.s': "Tu as été malade pendant trois semaines. Le premier jour de ton retour, ton responsable te demande de porter des cartons lourds. Le médecin du travail a dit : seulement du travail léger pour l’instant. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.o1': "Tu dis calmement que tu peux faire du travail léger maintenant, et ce que tu ne peux pas encore faire.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.o2': "Tu portes quand même les cartons : tu ne veux pas faire d’histoires.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.o3': "Tu rentres chez toi sans rien dire.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.w': "Ton responsable veut te voir revenir, et en bonne santé. Quand tu dis clairement ce que tu peux faire, il peut organiser le travail. En faire trop, trop tôt, peut te rendre malade à nouveau.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.measure': "Mesurer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolmaat': "le mètre ruban", // nieuw, nalezen // nagelezen AI 28 nov
    'w.waterpas': "le niveau à bulle (il montre si quelque chose est droit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meten': "mesurer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rechtlijn': "droit (pas de travers)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plank': "la planche", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schroef': "la vis", // nieuw, nalezen // nagelezen AI 28 nov
    's.measure.1': "Quelle est la longueur de cette planche ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.measure.2': "Le mur n’est pas droit.", // nieuw, nalezen // nagelezen AI 28 nov
    's.measure.3': "Je le mesure deux fois.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.measure.q': "Quelle largeur il faut ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.measure.a': "Quatre-vingt-dix centimètres. Je le note.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.measure': "Mesure deux fois, scie une fois", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.b': "Sur un chantier, les mesures sont souvent en millimètres. Donc “neuf cents” peut vouloir dire 90 centimètres. Tu as un doute ? Demande : “C’est en millimètres ou en centimètres ?” Répète le chiffre, et note-le. Mesure deux fois avant de scier ou de percer : une planche trop courte reste trop courte. Tu as fait une erreur ? Dis-le tout de suite. Alors l’équipe peut encore la réparer, et ça coûte moins cher.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.p': "C’est en millimètres ou en centimètres ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.s': "Ton collègue crie une mesure. Tu n’as pas bien entendu. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.o1': "Tu répètes le chiffre, et tu demandes si c’est juste.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.o2': "Tu scies la planche avec ce que tu crois avoir entendu.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.o3': "Tu attends qu’il vienne voir lui-même.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.w': "Une mauvaise mesure coûte du matériel et du temps. Répéter le chiffre prend deux secondes, et tout le monde le fait sur un chantier.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.siteday': "Un chantier bien rangé", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bouwplaats': "le chantier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitvoerder': "le chef de chantier (le chef sur le chantier)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.keet': "la baraque de chantier (pour les pauses et les réunions)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afval': "les déchets", // nieuw, nalezen // nagelezen AI 28 nov
    'w.container': "la benne (une très grande poubelle pour les déchets)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.struikelen': "trébucher (tomber à cause de quelque chose par terre)", // nieuw, nalezen // nagelezen AI 28 nov
    's.siteday.1': "Les déchets vont dans la benne.", // nieuw, nalezen // nagelezen AI 28 nov
    's.siteday.2': "Le chef de chantier est dans la baraque.", // nieuw, nalezen // nagelezen AI 28 nov
    's.siteday.3': "Attention, on peut trébucher ici.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.siteday.q': "Où est-ce que ce bois doit aller ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.siteday.a': "Ce bois doit aller dans la benne, à l’entrée.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.siteday': "Un chantier rangé est un chantier sûr", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.b': "Sur un chantier, ranger fait partie du travail, pour tout le monde. Des planches, des câbles et des déchets qui traînent font trébucher et tomber les gens. Alors range ta place pendant la journée, pas seulement à la fin. On trie les déchets : le bois, la pierre et le métal vont souvent dans des bennes différentes. Tu ne sais pas laquelle ? Demande. Tu vois un clou qui dépasse, ou un trou sans couvercle ? Répare-le si tu peux le faire sans danger, ou dis-le au chef de chantier (de uitvoerder). Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.p': "Je range ça. Comme ça, personne ne trébuche.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.s': "Des planches avec des clous sont sur le passage. Elles ne sont pas à toi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.o1': "Tu les mets sur le côté, ou tu le dis au chef de chantier.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.o2': "Tu passes par-dessus : ce ne sont pas tes planches.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.o3': "Tu attends : quelqu’un d’autre va les ranger.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.w': "Tout le monde utilise les mêmes passages. Celui qui voit un danger fait quelque chose : c’est normal sur un chantier.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.shifts': "Passer le relais après ton service", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vroegedienst': "le service du matin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.latedienst': "le service du soir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nachtdienst': "le service de nuit", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overdracht': "la transmission (tu dis à l’équipe suivante ce qui s’est passé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aflossen': "relever, remplacer (la personne suivante arrive, et tu peux partir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teamleider': "le chef d’équipe", // nieuw, nalezen // nagelezen AI 28 nov
    's.shifts.1': "J’ai le service du soir cette semaine.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shifts.2': "Qui me remplace ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.shifts.3': "La machine deux a eu une panne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shifts.q': "Il s’est passé quelque chose pendant ton service ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shifts.a': "Oui. La ligne est restée arrêtée une demi-heure.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shifts': "Dis-le à l’équipe suivante", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.b': "Une usine tourne souvent jour et nuit, avec des équipes qui se suivent. À la fin de ton service, un collègue prend ta place. Ne pars pas comme ça : attends que ton collègue soit là. Dis en quelques mots ce qui s’est passé : une panne, un produit qui n’était pas bon, quelque chose qui n’est pas fini. Beaucoup d’entreprises ont aussi une liste ou un écran pour ça. Un problème que tu ne transmets pas revient dans le service suivant, et alors personne ne sait pourquoi. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.p': "La machine a eu une panne. Maintenant, elle marche de nouveau.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.s': "Ton service est fini. Ton collègue a cinq minutes de retard. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.o1': "Tu attends, et tu le dis au chef d’équipe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.o2': "Tu rentres à la maison : ton service est fini.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.o3': "Tu arrêtes la machine et tu pars.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.w': "Une machine en marche ne doit pas rester sans surveillance. Quand tu attends et que tu le signales, le travail continue en sécurité, et le chef d’équipe peut trouver une solution.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.signals': "Dis ce que tu vois", // nieuw, nalezen // nagelezen AI 28 nov
    'w.duizelig': "étourdi (la tête qui tourne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.misselijk': "nauséeux (tu as envie de vomir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.benauwd': "essoufflé (qui a du mal à respirer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koorts': "la fièvre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verward': "confus (la personne ne sait plus où elle est)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.anders': "différent (pas comme d’habitude)", // nieuw, nalezen // nagelezen AI 28 nov
    's.signals.1': "Madame a la tête qui tourne.", // nieuw, nalezen // nagelezen AI 28 nov
    's.signals.2': "Monsieur ne mange pas aujourd’hui.", // nieuw, nalezen // nagelezen AI 28 nov
    's.signals.3': "Tu peux venir voir ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.signals.q': "Comment va monsieur Jansen ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.signals.a': "Il est confus. C’est différent d’hier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.signals': "Tu vois le résident tous les jours", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.b': "C’est souvent toi qui vois le plus un résident. Donc tu remarques en premier quand quelque chose est différent : il mange moins, il a plus mal, il est confus, il respire mal. Tu n’as pas besoin de savoir ce que c’est. Dis ce que tu vois, et dis quand tu l’as vu. Dis-le à l’infirmière le jour même, et note-le si c’est ta tâche. Ça a l’air grave ? N’attends pas : appelle l’infirmière tout de suite. Mieux vaut une fois de trop qu’une fois pas assez.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.p': "Madame ne mange pas et elle a la tête qui tourne. Ce n’est pas comme d’habitude.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.s': "Une résidente est silencieuse aujourd’hui et elle ne veut pas manger. D’habitude, elle parle beaucoup. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.o1': "Tu dis à l’infirmière ce que tu vois, aujourd’hui.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.o2': "Tu attends quelques jours : ça va peut-être passer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.o3': "Tu lui donnes un cachet de l’armoire.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.w': "Un petit changement peut être le premier signe d’une maladie. Ce n’est pas toi qui décides ce que c’est : c’est l’infirmière. Mais elle peut agir seulement si tu le lui dis.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.transfer': "Aider quelqu’un à se lever", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tillift': "le lève-personne (une machine qui soulève une personne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rollator': "le déambulateur à roulettes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bed': "le lit", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opstaan': "se lever, se mettre debout", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gaanzitten': "s’asseoir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorzichtig': "prudent, doucement", // nieuw, nalezen // nagelezen AI 28 nov
    's.transfer.1': "Je vous aide à vous lever.", // nieuw, nalezen // nagelezen AI 28 nov
    's.transfer.2': "Vous voulez vous asseoir un moment ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.transfer.3': "Je prends d’abord le lève-personne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.transfer.q': "Tu peux sortir Madame du lit ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.transfer.a': { m: "Pas seul. Je prends le lève-personne.", f: "Pas seule. Je prends le lève-personne.", x: "Pas sans aide. Je prends le lève-personne." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.transfer': "D’abord dire, ensuite aider", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.b': "Avant de toucher un résident, dis ce que tu vas faire : “Ik help u nu met opstaan.” Alors le résident n’a pas peur, et il peut aider. Laisse le résident faire ce qu’il peut encore faire : comme ça, il reste fort. Ne soulève jamais une personne sans aide. Utilise les aides qui sont là, comme le lève-personne, et travaille comme on te l’a montré. On ne te l’a pas encore montré ? Demande d’abord. Ton dos doit tenir toute une vie de travail. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.p': "Je vous aide à vous lever maintenant. C’est bon pour vous ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.s': "Une résidente veut sortir du lit. Tu n’as pas encore appris à utiliser le lève-personne. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.o1': "Tu demandes à un collègue qui connaît le lève-personne.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.o2': "Tu la soulèves toi-même : elle n’est pas lourde.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.o3': "Tu essaies le lève-personne : ça ne doit pas être difficile.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.w': "Mal soulever une personne peut faire mal au résident et à ton dos. Demander à un collègue prend quelques minutes. Une chute peut prendre des mois.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.dishes': "Faire la vaisselle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwas': "la vaisselle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vaatwasser': "le lave-vaisselle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bord': "l’assiette", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glas': "le verre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestek': "les couverts (couteau, fourchette et cuillère)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afdrogen': "essuyer (avec un torchon)", // nieuw, nalezen // nagelezen AI 28 nov
    's.dishes.1': "Le lave-vaisselle a fini.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dishes.2': "Attention, un verre est cassé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dishes.3': "Il n’y a plus de couverts propres.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dishes.q': "Il reste des verres propres ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dishes.a': "Oui, je les apporte tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dishes': "Du verre cassé : dis-le tout de suite", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.b': "Dans une cuisine, le verre casse. C’est normal, et personne n’est fâché pour ça. Mais dis-le tout de suite, fort et clair : “Glas!” Ne ramasse pas les morceaux à mains nues : utilise une balayette. Du verre est tombé près des aliments, ou dans les glaçons ? Alors il faut jeter ces aliments ou ces glaçons, en entier. Un petit morceau de verre dans un plat est très dangereux pour un client. Le verre va dans sa propre poubelle, pas dans un sac que quelqu’un soulève. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.p': "Attention, du verre ! Je le ramasse tout de suite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.s': "Un verre casse au-dessus des glaçons pour les boissons. Il y a beaucoup de monde. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.o1': "Tu le dis, et tu jettes tous les glaçons.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.o2': "Tu enlèves les morceaux que tu vois.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.o3': "Tu ne dis rien : il y a trop de travail maintenant.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.w': "On ne voit pas les petits morceaux de verre dans les glaçons. De nouveaux glaçons ne coûtent presque rien. Un client avec du verre dans sa boisson peut être gravement blessé.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.rush': "Quand il y a beaucoup de monde", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heet': "très chaud, brûlant", // nieuw, nalezen // nagelezen AI 28 nov
    'w.chef': "le chef (le patron de la cuisine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terras': "la terrasse (les tables dehors)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tafel': "la table", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dienblad': "le plateau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wachten': "attendre", // nieuw, nalezen // nagelezen AI 28 nov
    's.rush.1': "Chaud ! Je passe derrière toi.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rush.2': "La table six attend les plats.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rush.3': "J’apporte ça à la terrasse.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rush.q': "Tu peux faire la table quatre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rush.a': "Oui, chef. J’arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rush': "Des mots courts quand il y a beaucoup de monde", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.b': "Quand il y a beaucoup de monde, les gens en cuisine parlent avec des mots courts : “Heet!”, “Achter!”, “Tafel zes!” Ce n’est pas impoli. C’est rapide et sûr : tout le monde sait où sont les casseroles chaudes et les couteaux. Crie toi-même “Heet!” ou “Achter!” quand tu passes derrière quelqu’un. Tu as entendu une commande ? Répète : “Ja, chef.” Alors le chef sait que tu as entendu. Quelqu’un t’a parlé sèchement pendant le coup de feu ? Souvent, c’est fini après le service. Ça reste désagréable ? Alors parles-en à un moment calme.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.p': "Derrière ! J’ai une casserole chaude.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.s': "Il y a beaucoup de monde. Le chef crie : “Tafel zes, nu!” Il ne dit pas s’il te plaît. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.o1': "Tu dis “Ja, chef”, et tu le fais.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.o2': "Tu t’arrêtes, et tu dis qu’il est impoli.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.o3': "Tu le fais, mais tu ne réponds rien.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.w': "Pendant le coup de feu, parler court est normal, et ce n’est pas contre toi. Répéter montre que tu as entendu. Comme ça, la cuisine reste rapide et sûre.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.rounds': "Ta tournée", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kantoor': "le bureau (la pièce où on travaille)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verdieping': "l’étage (le 1er ou le 2e étage d’un bâtiment)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gang': "le couloir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toiletpapier': "le papier toilette", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeep': "le savon", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijvullen': "remplir, remettre", // nieuw, nalezen // nagelezen AI 28 nov
    's.rounds.1': "Je commence au deuxième étage.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rounds.2': "Il n’y a plus de papier toilette.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rounds.3': "Je remets du savon.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rounds.q': "Tu as déjà fait le bureau trois ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rounds.a': "Non, quelqu’un y travaille encore.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rounds': "Nettoyer là où des gens travaillent", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.b': "Souvent, tu nettoies pendant que d’autres personnes travaillent encore. Dis bonjour, et demande : “Mag ik hier even schoonmaken?” La plupart des gens disent oui. Quelqu’un est en réunion ou au téléphone ? Alors reviens plus tard. Ne déplace pas les papiers sur un bureau, et ne les lis pas : nettoie autour. Tu as un temps fixe pour ta tournée. Le temps est trop court pour bien faire le travail ? Ne saute pas des pièces sans rien dire. Dis à ton responsable ce que tu n’as pas pu faire, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.p': "Bonjour. Je peux nettoyer ici un moment ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.s': "Ta tournée prend plus de temps aujourd’hui : une pièce était très sale. Deux bureaux ne sont pas faits. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.o1': "Tu dis à ton responsable lesquels, et pourquoi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.o2': "Tu rentres à la maison, et tu espères que personne ne le voit.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.o3': "Tu les fais très vite, sans les sols.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.w': "Un client qui trouve un bureau sale se plaint. Un responsable qui le sait peut l’expliquer, ou te donner plus de temps. Le dire, ce n’est pas un échec.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.colours': "Les couleurs et les chiffons", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doek': "le chiffon (pour nettoyer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spons': "l’éponge", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rood': "rouge", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blauw': "bleu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geel': "jaune", // nieuw, nalezen // nagelezen AI 28 nov
    'w.groen': "vert", // nieuw, nalezen // nagelezen AI 28 nov
    's.colours.1': "Le chiffon rouge est pour les toilettes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.colours.2': "Prends un chiffon propre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.colours.3': "Quelle couleur j’utilise ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.colours.q': "Je peux utiliser ce chiffon pour le bureau ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.colours.a': "Non, le rouge est seulement pour les toilettes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.colours': "Chaque couleur a sa place", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.b': "Beaucoup d’entreprises de nettoyage travaillent avec des couleurs. Chaque couleur de chiffon, d’éponge et de seau est pour un seul endroit. Souvent, le rouge est pour les toilettes, et le bleu est pour les bureaux et les tables. Comme ça, la saleté des toilettes ne va pas sur un bureau ou dans une cuisine. Les couleurs peuvent être différentes dans chaque entreprise, alors demande le premier jour. Un chiffon est sale, ou il est tombé par terre ? Prends-en un propre. Les chiffons utilisés vont dans le sac à linge, pas de nouveau sur le chariot. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.p': "Ici, quelle couleur est pour les toilettes ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.s': "Tu n’as plus de chiffons bleus. Tu dois encore nettoyer trois bureaux. Tu as seulement des chiffons rouges. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.o1': "Tu vas d’abord chercher de nouveaux chiffons bleus.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.o2': "Tu utilises un chiffon rouge : propre, c’est propre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.o3': "Tu réutilises un seul chiffon bleu pour les trois.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.w': "Un système de couleurs marche seulement quand tout le monde le suit toujours. Alors personne ne doit se demander où un chiffon est passé.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.shophelp': "Aider un client", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanbieding': "la promotion (moins cher pendant peu de temps)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.korting': "la réduction (tu paies moins)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitverkocht': "épuisé (il n’y en a plus)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.magazijn': "la réserve, l’entrepôt", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tas': "le sac", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestellen': "commander", // nieuw, nalezen // nagelezen AI 28 nov
    's.shophelp.1': "Malheureusement, il n’y en a plus.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shophelp.2': "Vous voulez un sac avec ça ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.shophelp.3': "Ce café est en promotion.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shophelp.q': "Vous avez encore du lait ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shophelp.a': "Je vais regarder dans la réserve pour vous.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shophelp': "“Je ne sais pas”, ce n’est pas la fin", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.b': "Un client demande quelque chose et tu ne connais pas la réponse. Ce n’est pas grave : personne ne sait tout. Mais ne dis pas seulement “nee” ou “weet ik niet”, et ne t’en va pas. Dis : “Ik vraag het even voor u”, et va chercher un collègue. Un produit est épuisé ? Dis quand il revient, ou montre un produit qui lui ressemble. Regarde le client et dis bonjour, même quand tu es en train de remplir les rayons. Tu n’as pas compris la question ? Demande au client de la répéter, lentement.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.p': "Je ne sais pas. Je vais demander pour vous.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.s': "Une cliente demande un produit. Tu ne connais pas le mot. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.o1': "Tu dis : “Ik vraag het even voor u.”", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.o2': "Tu dis “nee”, et tu continues ton travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.o3': "Tu montres un endroit au hasard, pour qu’elle s’en aille.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.w': "Ça ne dérange pas un client que tu débutes ou que tu apprennes encore le néerlandais. Ce qui dérange un client, c’est de ne pas recevoir d’aide. Aller chercher un collègue, c’est du bon service.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.shoptrouble': "Les moments difficiles", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrijfsleider': "le gérant du magasin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beveiliger': "l’agent de sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dief': "le voleur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stelen': "voler (prendre sans payer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schreeuwen': "crier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geldterug': "le remboursement (on te rend ton argent)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoptrouble.1': "Je vais chercher le gérant.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoptrouble.2': "Ne criez pas, s’il vous plaît.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoptrouble.3': "Je crois que quelqu’un vole quelque chose.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoptrouble.q': "Je veux qu’on me rende mon argent maintenant !", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoptrouble.a': "Je comprends. Je vais chercher mon collègue.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoptrouble': "Un client en colère ou un voleur : toi d’abord", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.b': "Parfois, un client se met en colère, ou tu vois quelqu’un voler. Ta sécurité passe d’abord, toujours. Avec un client en colère : reste calme, ne crie pas toi aussi, et va chercher le gérant. Tu n’as pas besoin de régler ça sans aide. Tu vois un voleur ? Ne cours pas derrière lui, ne le retiens pas, et ne bloque pas la porte. Regarde bien ce que tu vois, et dis-le tout de suite au gérant ou à l’agent de sécurité. Les choses, on peut les remplacer. Toi, non. Tu as eu peur après ? Parles-en avec ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.p': "Je vois quelqu’un qui met quelque chose dans son sac.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.s': "Un homme met une bouteille sous son manteau et marche vers la sortie. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.o1': "Tu le dis au gérant ou à l’agent de sécurité.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.o2': "Tu cours derrière lui et tu lui tiens le bras.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.o3': "Tu te mets devant la porte.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.w': "Un voleur qu’on arrête peut devenir violent. Le gérant et l’agent de sécurité savent quoi faire. Aucun produit ne vaut une blessure.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.plantcare': "S’occuper de la plante", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plantblad': "la feuille (d’une plante)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stengel': "la tige", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bloem': "la fleur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.knippen': "couper (avec des ciseaux)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tomaat': "la tomate", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rijp': "mûr (prêt à être cueilli)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantcare.1': "Cette tomate n’est pas encore mûre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantcare.2': "Je coupe la feuille.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantcare.3': "La tige est cassée.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantcare.q': "Je cueille quelles tomates ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantcare.a': "Seulement les rouges. Les vertes ne sont pas encore mûres.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantcare': "Mains propres, plantes en bonne santé", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.b': "Les plantes aussi peuvent tomber malades. Un virus passe d’une plante à l’autre par les mains, les gants, les couteaux et les vêtements. Dans une serre, une seule plante malade peut vouloir dire que des milliers de plantes doivent partir. C’est pour ça qu’il y a des règles strictes à l’entrée : lave-toi les mains, porte les vêtements de travail de l’entreprise, et passe par le bac qui désinfecte les chaussures. Beaucoup de serres interdisent tes propres tomates, poivrons ou concombres dans ton repas. Tu vois une plante qui a l’air bizarre ? Ne la touche pas. Dis à ton responsable dans quelle rangée elle est. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.p': "Il y a une plante malade dans la rangée douze.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.s': "Tu vois une plante avec des taches jaunes bizarres. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.o1': "Tu la laisses, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.o2': "Tu l’arraches et tu l’emportes.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.o3': "Tu coupes les feuilles qui ont des taches.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.w': "Quand tu touches une plante malade, le virus part avec toi vers les plantes suivantes. Ton responsable sait comment l’enlever sans danger.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.outdoors': "Travailler dehors", // nieuw, nalezen // nagelezen AI 28 nov
    'w.land': "le champ (où les plantes poussent dehors)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.regen': "la pluie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zon': "le soleil", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laarzen': "les bottes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.regenpak': "la tenue de pluie (une veste et un pantalon contre la pluie)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onweer': "l’orage", // nieuw, nalezen // nagelezen AI 28 nov
    's.outdoors.1': "Il pleut. Je mets ma tenue de pluie.", // nieuw, nalezen // nagelezen AI 28 nov
    's.outdoors.2': "Mes bottes sont mouillées.", // nieuw, nalezen // nagelezen AI 28 nov
    's.outdoors.3': "Le soleil tape fort aujourd’hui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.outdoors.q': "Un orage arrive. Qu’est-ce qu’on fait ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.outdoors.a': "On arrête et on rentre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.outdoors': "Soleil, pluie et orage", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.b': "Dehors, tu travailles par tous les temps. Au soleil : couvre ta tête et ta peau, mets de la crème solaire, et bois souvent de l’eau. Sous la pluie : porte ta tenue de pluie et tes bottes, et mets des vêtements secs pendant ta pause. L’humidité et le froid te rendent malade et te ralentissent. Il y a de l’orage ? Alors arrête et va à l’intérieur, ou dans une voiture ou une camionnette. Pas sous un arbre, et pas au milieu d’un champ. Tu as besoin de vêtements de pluie ou de bottes pour le travail ? Demande-les à ton employeur avant de les acheter toi-même.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.p': "Il va y avoir de l’orage. On rentre ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.s': "Tu es dans le champ. Tu entends le tonnerre tout près. Ta rangée est presque finie. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.o1': "Tu arrêtes, et tu vas à l’intérieur ou dans la camionnette.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.o2': "Tu finis d’abord vite la rangée.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.o3': "Tu attends sous le grand arbre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.w': "La foudre tombe sur le point le plus haut, et dans un champ plat, c’est toi. La rangée peut attendre un quart d’heure.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.drawing': "Le plan et la mesure", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tekening': "le plan, le dessin (il montre comment la pièce doit être)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.maat': "la mesure, la dimension", // nieuw, nalezen // nagelezen AI 28 nov
    'w.millimeter': "le millimètre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuifmaat': "le pied à coulisse (il mesure très précisément)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.passen': "rentrer, aller (la pièce a la bonne taille)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bout': "le boulon", // nieuw, nalezen // nagelezen AI 28 nov
    's.drawing.1': "Quelle est la mesure sur le plan ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.drawing.2': "Cette pièce ne rentre pas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.drawing.3': "Elle est trop grande de deux millimètres.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.drawing.q': "Le boulon rentre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.drawing.a': "Non. Je le mesure encore une fois.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.drawing': "C’est le plan qui décide", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.b': "Dans un atelier, tu fabriques ce que dit le plan, pas ce qui a l’air à peu près bon. Les mesures sont en millimètres, et un millimètre peut être de trop. Une pièce ne rentre pas ? Ne force pas, et n’agrandis pas le trou “juste un peu”. Mesure encore, et regarde le plan. Tu n’arrives pas à lire le plan, ou il manque une mesure ? Demande avant de commencer. Une question coûte une minute. Une mauvaise pièce coûte du matériel et des heures.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.p': "Je n’arrive pas à lire cette mesure. Tu peux regarder ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.s': "Une pièce ne rentre pas : elle est trop grande d’un millimètre. Avec un marteau, elle rentrerait. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.o1': "Tu mesures encore, et tu demandes quoi faire.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.o2': "Tu la fais rentrer avec le marteau.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.o3': "Tu meules un petit bout, et tu ne dis rien.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.w': "Une pièce qui rentre en forçant peut casser plus tard, chez le client. Quand tu le signales, on peut trouver la cause.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.weld': "La soudure et le travail à chaud", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lassen': "souder (assembler du métal avec une très forte chaleur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laskap': "le masque de soudure", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rook': "la fumée", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afzuiging': "l’aspiration (elle enlève la fumée)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkoelen': "refroidir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandwond': "la brûlure (une blessure causée par la chaleur)", // nieuw, nalezen // nagelezen AI 28 nov
    's.weld.1': "Je mets mon masque de soudure.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weld.2': "Allume l’aspiration.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weld.3': "Attention, le métal est encore chaud.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weld.q': "Je peux déjà prendre ça ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weld.a': "Non, attends. Ça doit d’abord refroidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weld': "Le métal chaud a l’air froid", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.b': "La soudure fait une lumière très forte. Ne la regarde pas sans masque de soudure, même de loin : tes yeux peuvent brûler, et tu le sens seulement des heures plus tard. Un collègue soude près de toi ? Regarde ailleurs, ou mets-toi derrière l’écran de protection. Du métal qu’on vient de souder ou de meuler a l’air normal, mais il est très chaud. Ne le prends pas à mains nues. La fumée de soudure est mauvaise pour tes poumons : allume l’aspiration. Une brûlure ? Refroidis-la tout de suite avec de l’eau, pendant au moins dix minutes, et signale-la. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.p': "C’est déjà refroidi ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.s': "Un collègue soude à côté de toi. Tu n’as pas de masque de soudure. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.o1': "Tu regardes ailleurs, et tu te mets derrière l’écran de protection.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.o2': "Tu regardes un moment : tu peux apprendre quelque chose.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.o3': "Tu fermes les yeux à moitié.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.w': "La lumière de la soudure brûle tes yeux, même de côté et de loin. Tu sens la douleur seulement plus tard, souvent la nuit.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.carparts': "Les pièces de la voiture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.motor': "le moteur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.motorkap': "le capot (le couvercle au-dessus du moteur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rem': "le frein", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lamp': "le phare, le feu (la lumière de la voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ruitenwisser': "l’essuie-glace", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoel': "le siège, la chaise", // nieuw, nalezen // nagelezen AI 28 nov
    's.carparts.1': "Ouvre le capot.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carparts.2': "Le phare avant gauche est cassé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carparts.3': "Les freins font du bruit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carparts.q': "Qu’est-ce que tu entends ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carparts.a': "Le moteur fait un bruit bizarre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carparts': "La voiture est au client", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.b': "Une voiture dans le garage n’est pas à toi : elle est au client. Mets une housse sur le siège et sur le volant avant de monter, et travaille avec des mains propres à l’intérieur. Laisse le siège, les rétroviseurs et la radio comme ils étaient. Tu as dû déplacer le siège ? Remets-le en place. Ne touche pas aux affaires personnelles dans la voiture. Tu as fait une rayure ou une tache ? Dis-le tout de suite à ton responsable. Un client qui la trouve à la maison ne revient pas.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.p': { m: "J’ai fait une rayure. Je suis désolé.", f: "J’ai fait une rayure. Je suis désolée.", x: "J’ai fait une rayure. Toutes mes excuses." }, // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.s': "Tu fais une petite rayure sur la portière de la voiture d’un client. Personne ne l’a vu. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.o1': "Tu le dis tout de suite à ton responsable.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.o2': "Tu ne dis rien : elle est très petite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.o3': "Tu frottes avec un chiffon, et tu espères.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.w': "Tout le monde fait une erreur un jour. Un garage peut réparer une rayure, ou le dire honnêtement au client. Une rayure cachée fait perdre au garage sa bonne réputation.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.carsafe': "Essence, gaz et courant", // nieuw, nalezen // nagelezen AI 28 nov
    'w.krik': "le cric (il soulève un côté de la voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.benzine': "l’essence", // nieuw, nalezen // nagelezen AI 28 nov
    'w.elektrischeauto': "la voiture électrique", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oranje': "orange", // nieuw, nalezen // nagelezen AI 28 nov
    'w.morsen': "renverser (faire tomber un liquide)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lap': "le chiffon (un tissu pour le travail sale)", // nieuw, nalezen // nagelezen AI 28 nov
    's.carsafe.1': "Je sens une odeur d’essence.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carsafe.2': "De l’huile a été renversée. Je prends un chiffon.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carsafe.3': "Je ne touche pas aux câbles orange.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carsafe.q': "Je peux travailler sur cette voiture ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carsafe.a': "Pas encore. C’est une voiture électrique.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carsafe': "Câbles orange et moteurs en marche", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.b': "Une voiture électrique ou hybride a une batterie avec un courant très fort. Les câbles de cette batterie sont orange. Ne les touche pas et ne les débranche pas : un mécanicien avec une formation spéciale doit d’abord mettre la voiture en sécurité. Il y a un panneau ou un cône près de la voiture ? Alors reste loin. Un moteur qui tourne à l’intérieur fait un gaz qu’on ne peut ni sentir ni voir, et il peut tuer. Donc : mets le tuyau sur le pot d’échappement, ou ouvre les portes. Tu sens une odeur d’essence ? Pas d’étincelles et pas de cigarette. Dis-le tout de suite à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.p': "Cette voiture est déjà mise en sécurité ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.s': "Tu dois changer une roue sur une voiture électrique. Sous la voiture, tu vois un câble orange détaché. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.o1': "Tu ne touches à rien, et tu vas chercher le mécanicien formé.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.o2': "Tu repousses le câble avec la main.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.o3': "Tu le repousses avec un chiffon sec.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.w': "La batterie d’une voiture électrique a assez de courant pour tuer, même quand la voiture est éteinte. Seule une personne qui a la formation a le droit de toucher ces pièces.", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'l.vancheck': "Vérifier la camionnette", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schade': "le dégât", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deuk': "la bosse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spiegel': "le rétroviseur, le miroir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tanken': "faire le plein (mettre du carburant dans la camionnette)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opladen': "recharger (une camionnette électrique, un téléphone)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parkeren': "se garer", // nieuw, nalezen // nagelezen AI 28 nov
    's.vancheck.1': "Il y a une bosse sur la portière.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vancheck.2': "Ce dégât était déjà là.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vancheck.3': "Je dois encore faire le plein d’abord.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vancheck.q': "Tout va bien avec la camionnette de livraison ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vancheck.a': "Non, le rétroviseur est cassé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vancheck': "Regarde avant de rouler", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.b': "Fais le tour de la camionnette avant ta première tournée. Tu vois une bosse, une rayure ou un rétroviseur cassé ? Prends une photo, et signale-le avant de partir. Comme ça, tout le monde sait que le dégât était déjà là. Il s’est passé quelque chose pendant ta tournée ? Signale-le le jour même, même si c’est petit. Cacher un dégât donne de plus gros problèmes plus tard. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.p': "Il y a un dégât sur la camionnette de livraison. Voici une photo.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.s': "Le matin, tu vois une nouvelle bosse sur la camionnette. Ce n’est pas toi qui l’as faite. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.o1': "Tu prends une photo, et tu le signales avant de rouler.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.o2': "Tu ne dis rien : ce n’est pas ta bosse.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.o3': "Tu attends de voir si quelqu’un pose la question.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.w': "Quand tu le signales avant de rouler, personne ne peut penser que c’est toi. Une photo avec l’heure est claire pour tout le monde.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.delay': "Les retards sur la route", // nieuw, nalezen // nagelezen AI 28 nov
    'w.file': "le bouchon, l’embouteillage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vertraging': "le retard (tu arrives plus tard que prévu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.omleiding': "la déviation (une autre route, parce que la route est fermée)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.navigatie': "la navigation, le GPS (l’appli qui montre le chemin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.planner': "le planificateur (la personne qui fait les tournées)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.retour': "le retour (un colis qui repart)", // nieuw, nalezen // nagelezen AI 28 nov
    's.delay.1': "Je suis dans un bouchon.", // nieuw, nalezen // nagelezen AI 28 nov
    's.delay.2': "J’ai une demi-heure de retard.", // nieuw, nalezen // nagelezen AI 28 nov
    's.delay.3': "Ce colis repart en retour.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.delay.q': "Tu es où maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.delay.a': "À la déviation. J’aurai dix minutes de retard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.delay': "En retard ? Dis-le à temps", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.b': "Un bouchon ou une route fermée, ce n’est pas ta faute. Mais préviens le planificateur dès que tu sais que tu seras en retard. Alors le planificateur peut prévenir les clients, ou changer la tournée. Arrête-toi d’abord à un endroit sûr : n’appelle pas avec le téléphone en main quand tu conduis. Et ne roule pas plus vite pour rattraper le temps. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.p': "Je suis dans un bouchon. J’aurai une demi-heure de retard.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.s': "Une route est fermée. La déviation te coûte trente minutes. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.o1': "Tu préviens le planificateur dès que tu peux t’arrêter en sécurité.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.o2': "Tu roules plus vite pour rattraper le temps.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.o3': "Tu ne dis rien : peut-être que personne ne le remarque.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.w': "Quand le planificateur le sait tôt, les clients sont prévenus et personne n’attend pour rien. Rouler plus vite est dangereux, et ça ne fait presque pas gagner de temps.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'u.do': "Les consignes", // nieuw, nalezen // nagelezen AI 28 nov
    'l.putdown': "Pose-le là", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zetten': "mettre, poser (quelque chose qui tient debout : un carton, un seau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leggen': "poser, mettre à plat (quelque chose qui reste couché)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brengen': "apporter, porter (à un endroit ou à une personne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geven': "donner", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vasthouden': "tenir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loslaten': "lâcher", // nieuw, nalezen // nagelezen AI 28 nov
    's.putdown.1': "Pose-le là.", // nieuw, nalezen // nagelezen AI 28 nov
    's.putdown.2': "Apporte ça à la cantine.", // nieuw, nalezen // nagelezen AI 28 nov
    's.putdown.3': "Tiens ça un moment.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.putdown.q': "Tu peux tenir ça un moment ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.putdown.a': "Oui. Je dois le poser où ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.putdown': "Dis que tu le tiens", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.b': "Tu portes quelque chose avec un collègue, ou un collègue te passe quelque chose de lourd ? Dis “Ik heb hem” quand tu le tiens bien. Comme ça, ton collègue sait qu’il peut lâcher sans danger. Tu veux lâcher toi-même ? Demande d’abord : “Heb je hem?” Et attends la réponse. C’est normal dans tous les lieux de travail. Ça évite que des choses tombent sur les pieds et les mains.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.p': "Je le tiens. Tu peux lâcher.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.s': "Un collègue te passe un carton lourd. Tu ne le tiens pas encore bien. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.o1': "Tu dis “wacht”, et tu le tiens mieux d’abord.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.o2': "Tu ne dis rien : il le verra bien.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.o3': "Tu le prends vite, pour qu’il n’attende pas.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.w': "Ton collègue lâche quand il pense que tu le tiens. Un seul mot te donne le temps de bien le tenir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.onoff': "Allumé et éteint, ouvert et fermé", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanzetten': "allumer, mettre en marche", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opendoen': "ouvrir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dichtdoen': "fermer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukken': "appuyer (sur un bouton)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draaien': "tourner", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoppen': "arrêter, s’arrêter", // nieuw, nalezen // nagelezen AI 28 nov
    's.onoff.1': "Ferme la porte.", // nieuw, nalezen // nagelezen AI 28 nov
    's.onoff.2': "Appuie sur le bouton.", // nieuw, nalezen // nagelezen AI 28 nov
    's.onoff.3': "Stop ! Éteins-le.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.onoff.q': "La porte est fermée ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.onoff.a': "Non. Je la ferme maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.onoff': "Stop, c’est stop", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.b': "Quelqu’un crie “Stop!” ? Arrête-toi tout de suite, même si tu ne sais pas pourquoi. Demande après. Ici, un mot court et fort, ce n’est pas de la colère : c’est comme ça que les collègues se protègent entre eux. Tu vois toi-même quelque chose de dangereux ? Crie “Stop!” toi aussi, même à quelqu’un qui travaille ici depuis des années. Personne ne trouve ça bizarre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.p': "Stop ! Attends un moment.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.s': "Tu allumes une machine. Un collègue crie “Stop!”. Tu ne vois pas de problème. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.o1': "Tu t’arrêtes tout de suite, et tu demandes pourquoi après.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.o2': "Tu continues : tu ne vois pas de problème.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.o3': "Tu demandes d’abord pourquoi tu dois t’arrêter.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.w': "Ton collègue voit peut-être quelque chose que tu ne vois pas. D’abord s’arrêter, ensuite parler : comme ça, tout le monde reste en sécurité.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.fillempty': "Pousser, tirer, remplir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.duwen': "pousser", // nieuw, nalezen // nagelezen AI 28 nov
    'w.trekken': "tirer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vullen': "remplir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leegmaken': "vider", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schoonmaken': "nettoyer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vol': "plein", // nieuw, nalezen // nagelezen AI 28 nov
    's.fillempty.1': "Ne pousse pas, tire.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fillempty.2': "Celui-ci est plein. Vide-le.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fillempty.3': "Nettoie ça, s’il te plaît.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fillempty.q': "Il est déjà plein ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fillempty.a': "Oui. Je le vide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fillempty': "Fini ? Dis-le", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.b': "Tu as fini une tâche ? Dis-le : “Ik ben klaar.” Et demande ce que tu peux faire ensuite. Attendre sans rien dire que quelqu’un te voie, ça peut donner l’impression que tu ne veux pas travailler, même si ce n’est pas vrai. Les collègues qui demandent la tâche suivante reçoivent souvent un travail plus intéressant après un certain temps. Tu veux apprendre quelque chose de nouveau ? Demande-le aussi : “Mag ik dat ook leren?”", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.p': "J’ai fini. Qu’est-ce que je peux faire d’autre ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.s': "Tu as fini ta tâche. Ton responsable est occupé avec autre chose. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.o1': "Tu dis que tu as fini, et tu demandes la suite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.o2': "Tu attends que ton responsable te voie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.o3': "Tu prends une pause : ton travail est fini.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.w': "Un responsable ne peut pas tout voir. Quand tu dis que tu as fini, le travail continue, et tu montres que tu veux en faire plus.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.order': "D’abord ceci, ensuite cela", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nu': "maintenant", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dan': "ensuite, puis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.altijd': "toujours", // nieuw, nalezen // nagelezen AI 28 nov
    'w.genoeg': "assez", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meer': "plus", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alles': "tout", // nieuw, nalezen // nagelezen AI 28 nov
    's.order.1': "D’abord ceci, ensuite cela.", // nieuw, nalezen // nagelezen AI 28 nov
    's.order.2': "C’est assez.", // nieuw, nalezen // nagelezen AI 28 nov
    's.order.3': "Fais toujours ça comme ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.order.q': "Tu peux faire ça maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.order.a': "Oui. D’abord ceci, et ensuite ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.order': "Beaucoup de tâches d’un coup ? Demande par quoi commencer", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.b': "Parfois, on te donne trois tâches dans une seule phrase. C’est difficile à retenir, même pour les gens qui parlent bien néerlandais. Demande laquelle vient en premier : “Wat moet ik eerst doen?” Tu peux aussi noter les tâches, ou les compter sur tes doigts et les redire. Tu en as oublié une ? Retourne demander. C’est mieux que de deviner.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.p': "Ça fait beaucoup. Je dois faire quoi d’abord ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.s': "Ton responsable te donne trois tâches, très vite. Tu te souviens seulement de la première. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.o1': "Tu demandes tout de suite à réentendre les tâches.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.o2': "Tu fais la première, et tu espères te souvenir du reste.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.o3': "Tu ne fais rien : tu ne connais pas les trois.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.w': "Demander tout de suite prend dix secondes. Plus tard, ton responsable sera peut-être parti, et alors tu attends ou tu devines.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.afbouw': "Carrelage, plâtre et peinture", // nieuw, nalezen // nagelezen AI 28 nov
    'l.tiletools': "Les outils pour le carrelage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lijmkam': "la spatule crantée (elle étale la colle à carrelage en sillons)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.troffel': "la truelle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegelsnijder': "le coupe-carreau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nijptang': "la pince à rogner (pour enlever des petits morceaux d’un carreau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mixer': "le malaxeur (il mélange la colle ou le plâtre dans un seau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.duimstok': "le mètre pliant", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiletools.1': "Passe-moi la spatule crantée une seconde.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiletools.2': "Je coupe le carreau avec le coupe-carreau.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiletools.3': "Mesure d’abord avec le mètre pliant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiletools.q': "Où est le malaxeur ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiletools.a': "Le malaxeur est près du seau, à côté de la porte.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.tiletools': "Nettoie tes outils avant que la colle durcisse", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.b': "La colle à carrelage et le plâtre durcissent vite, aussi sur tes outils. Alors nettoie tout de suite la spatule crantée, la truelle et le malaxeur dans un seau d’eau, aussi avant ta pause. La colle dure ne part plus, et une spatule crantée avec de la colle dure fait de mauvais sillons. Ne vide pas l’eau sale dans un évier ou dans une évacuation : ça se bouche. Demande où l’eau peut aller. Le malaxeur : tiens-le à deux mains, et démarre-le doucement. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.p': "Je nettoie vite la spatule crantée.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.s': "C’est l’heure de ta pause. Ta spatule crantée est pleine de colle fraîche. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.o1': "Tu la nettoies dans l’eau, puis tu prends ta pause.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.o2': "Tu la laisses : tu la nettoies après le travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.o3': "Tu la mets dans le seau de colle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.w': "La colle à carrelage durcit aussi pendant ta pause. Une spatule crantée propre fait de bons sillons, et les carreaux collent bien. De la colle dure dessus, c’est beaucoup de travail, ou un nouvel outil.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.tiling': "Carreaux, colle et ligne d’axe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegel': "le carreau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegellijm': "la colle à carrelage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegelkruisje': "le croisillon (une petite croix entre les carreaux)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hartlijn': "la ligne d’axe (on commence le carrelage à partir de cette ligne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegelplaat': "la plaque d’exercice (une plaque pour s’entraîner à poser des carreaux)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.potlood': "le crayon", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiling.1': "La colle à carrelage est encore humide.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiling.2': "Mets un croisillon entre les carreaux.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiling.3': "Trace d’abord la ligne d’axe avec le crayon.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiling.q': "Je commence où, avec les carreaux ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiling.a': "Tu commences au milieu, sur la ligne d’axe.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.tiling': "Commence à la ligne d’axe, avec peu de colle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.b': "On ne commence pas le carrelage dans un coin. Tu traces d’abord la ligne d’axe, avec un crayon et le niveau à bulle, et tu commences là. Comme ça, les carreaux coupés aux deux bouts ont la même taille. N’étale que la colle que tu peux couvrir de carreaux en peu de temps. La colle qui attend trop longtemps fait une peau sèche, et alors les carreaux ne collent pas bien. Mets un croisillon à chaque croisement, pour que tous les joints soient pareils. Vérifie souvent avec le niveau à bulle : un carreau de travers est facile à corriger maintenant, et difficile demain.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.p': "Je n’étale pas trop de colle à la fois.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.s': "Après un long coup de téléphone, la colle sur le mur a une peau sèche. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.o1': "Tu l’enlèves, et tu étales de la colle fraîche.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.o2': "Tu poses quand même les carreaux dessus.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.o3': "Tu la mouilles avec une éponge, et tu continues.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.w': "La colle avec une peau sèche ne tient pas bien un carreau. Plus tard, le carreau peut se décoller, et alors il faut refaire le travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.plaster': "Le plâtrage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stucspaan': "la lisseuse (une plaque plate en acier pour lisser le plâtre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oplegspaan': "la planche à enduit (une planche plate où tu tiens le plâtre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spackmes': "le couteau à enduire (un couteau large et plat)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rei': "la règle de plâtrier (une longue barre droite pour niveler le plâtre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sponsspaan': "la taloche éponge", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoekprofiel': "la cornière d’angle (une bande de métal pour faire un coin bien droit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plaster.1': "Mets d’abord la cornière sur le coin.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plaster.2': "Lisse le mur avec la lisseuse.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plaster.3': "Tire la règle sur le mur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plaster.q': "Le mur est déjà sec ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plaster.a': "Non, attends encore un jour.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plaster': "Le plâtre a besoin de temps pour sécher", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.b': "Le plâtre frais reste mouillé longtemps. Un mur mouillé est plus foncé qu’un mur sec. Le peintre peut commencer seulement quand le mur est sec partout, et ça peut prendre des jours ou des semaines. Ne le sèche pas plus vite avec un chauffage : le plâtre peut alors se fissurer. Quelqu’un veut peindre trop tôt ? Dis que le mur n’est pas encore sec. Et avant de commencer, couvre le sol, les fenêtres et les prises : le plâtre est difficile à enlever.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.p': "Le mur est encore mouillé. Tu ne peux pas encore peindre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.s': "Le peintre veut commencer demain. Le nouveau plâtre a encore des taches foncées. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.o1': "Tu dis au peintre : le mur n’est pas encore sec.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.o2': "Tu mets un chauffage devant ce soir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.o3': "Tu ne dis rien : le peintre va le voir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.w': "Des taches foncées veulent dire que le plâtre est encore mouillé. La peinture sur un mur mouillé peut se décoller, et un chauffage peut faire des fissures. Attendre coûte moins cher que tout refaire.", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint and l.prep (u.afbouw), "Metselen, hout en vastmaken" (u.ruwbouw), three lessons of Rekenen (u.numbers) and "Machines en gereedschap" (u.machines), 20-21 November 2026.
    'u.ruwbouw': "Briques, bois et fixation", // nieuw, nalezen // nagelezen AI 28 nov
    'u.machines': "Machines et outils", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shapes': "Les formes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vierkant': "le carré", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rechthoek': "le rectangle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.driehoek': "le triangle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cirkel': "le cercle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kubus': "le cube", // nieuw, nalezen // nagelezen AI 28 nov
    'w.balk': "le pavé (une forme de boîte allongée)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shapes.1': "Le carreau est un carré.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shapes.2': "Cette pièce est un rectangle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shapes.3': "Une brique a la forme d’un pavé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shapes.q': "C’est un carré ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shapes.a': "Non, un rectangle. Il est plus long que large.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shapes': "Vérifie un rectangle avec deux lignes en diagonale", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.b': "Une pièce, un sol ou un cadre est souvent un rectangle. Mais est-ce que les coins sont vraiment droits ? Il y a un contrôle facile. Mesure d’un coin jusqu’au coin d’en face. Puis mesure entre les deux autres coins. Les deux longueurs sont pareilles ? Alors les coins sont droits. Pas pareilles ? Alors la forme penche un peu, et les carreaux ou le sol ne vont pas bien aller. Dis-le à ton responsable avant de commencer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.p': "Ces deux mesures ne sont pas pareilles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.s': "Tu mesures un sol d’un coin à l’autre, dans les deux sens. Une mesure est plus longue. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.o1': "Tu le dis à ton responsable avant de commencer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.o2': "Tu commences dans un coin, ça ira.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.o3': "Tu mesures encore un seul côté.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.w': "Deux longueurs différentes veulent dire que les coins ne sont pas droits. Alors les carreaux ou les planches ne vont pas bien aller. C’est mieux de le savoir avant de commencer.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.angles': "Les angles et les formes rondes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoek': "l’angle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.graad': "le degré (°)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geodriehoek': "l’équerre avec rapporteur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boog': "l’arc, la courbe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cilinder': "le cylindre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parallellogram': "le parallélogramme", // nieuw, nalezen // nagelezen AI 28 nov
    's.angles.1': "Cet angle fait quatre-vingt-dix degrés.", // nieuw, nalezen // nagelezen AI 28 nov
    's.angles.2': "Mesure l’angle avec l’équerre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.angles.3': "Le tuyau a la forme d’un cylindre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.angles.q': "Cet angle fait combien de degrés ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.angles.a': "L’angle fait quarante-cinq degrés. C’est la moitié d’un angle droit.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.angles': "Vérifie un grand coin avec 3, 4 et 5", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.b': "Sur un chantier, tu vérifies souvent un angle droit : un mur sur un sol, un coin d’une pièce. Un petit coin, tu le vérifies avec une équerre. Pour un grand coin, il y a une vieille astuce. Mesure 3 mètres le long d’un côté et 4 mètres le long de l’autre côté, et fais une marque aux deux. Il y a exactement 5 mètres d’une marque à l’autre ? Alors l’angle fait 90 degrés. Plus petit, ça marche aussi : 30, 40 et 50 centimètres.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.p': "Cet angle n’est pas droit.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.s': "Tu dois vérifier un grand coin d’un nouveau mur. Ton équerre est beaucoup trop petite. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.o1': "Tu mesures 3, 4 et 5 mètres.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.o2': "Tu regardes de loin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.o3': "Tu prends quand même la petite équerre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.w': "Avec 3, 4 et 5, tu vérifies exactement un grand coin, avec seulement un mètre ruban. À l’œil, un coin peut avoir l’air droit et être quand même faux.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.size': "Longueur, surface et volume", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lengte': "la longueur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.breedte': "la largeur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoogte': "la hauteur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oppervlakte': "la surface (la longueur fois la largeur, en mètres carrés)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inhoud': "le volume (la longueur fois la largeur fois la hauteur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.centimeter': "le centimètre", // nieuw, nalezen // nagelezen AI 28 nov
    's.size.1': "La surface, c’est la longueur fois la largeur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.size.2': "Le volume, c’est la longueur fois la largeur fois la hauteur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.size.3': "Dix millimètres, c’est un centimètre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.size.q': "Le sol fait combien de mètres carrés ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.size.a': "Le sol fait quatre mètres sur cinq. Ça fait vingt mètres carrés.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.size': "Calcule ce qu’il te faut, puis ajoute un peu", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.b': "Combien de carreaux, combien de peinture, combien de sable ? Tu le calcules avec la surface ou le volume. La surface : la longueur fois la largeur, en mètres carrés. Le volume : la longueur fois la largeur fois la hauteur, en mètres cubes. Mesure tout dans la même unité : tout en mètres, ou tout en centimètres. Note les mesures, ne les garde pas dans ta tête. Puis ajoute un peu en plus, pour les morceaux coupés et pour les erreurs. Tu as un doute ? Demande à un collègue de vérifier ton calcul.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.p': "Je note les mesures.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.s': "Tu as mesuré le sol. Tu dois commander les carreaux aujourd’hui. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.o1': "Tu calcules la surface, et tu ajoutes un peu.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.o2': "Tu commandes juste la surface, pas un carreau de plus.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.o3': "Tu devines : tu as vu le sol.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.w': "Tu coupes toujours des carreaux, et certains cassent. Avec un peu en plus, tu n’as pas besoin d’arrêter au milieu pour recommander.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.paint': "La peinture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verf': "la peinture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwast': "la brosse (un pinceau large)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.penseel': "le petit pinceau (pour les coins et les bords)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.roerstok': "le bâton mélangeur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tape': "le ruban de masquage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.strijkvaatje': "le pot à peinture (un petit pot que tu tiens en peignant)", // nieuw, nalezen // nagelezen AI 28 nov
    's.paint.1': "Mélange d’abord bien la peinture.", // nieuw, nalezen // nagelezen AI 28 nov
    's.paint.2': "Masque le bord avec du ruban.", // nieuw, nalezen // nagelezen AI 28 nov
    's.paint.3': "Mets un peu de peinture dans le pot à peinture.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.paint.q': "Je prends quel pinceau ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.paint.a': "Prends le pinceau large pour le mur et le petit pinceau pour les coins.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.paint': "Mélange bien, et peins de haut en bas", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.b': "La peinture qui n’a pas bougé pendant un moment est épaisse au fond du pot. Alors mélange-la d’abord bien, avec un bâton mélangeur, jusqu’à ce que la couleur soit pareille partout. Ne peins pas dans le grand pot : mets un peu de peinture dans le pot à peinture, et referme le grand pot. Comme ça, la peinture reste bonne. Peins de haut en bas : les coulures tombent sur de la peinture fraîche, et tu peux encore les enlever avec le pinceau. Prends la brosse large pour le mur et le petit pinceau pour les coins. À la fin, nettoie tout de suite les pinceaux.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.p': "Je mélange d’abord bien la peinture.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.s': "Tu ouvres un vieux pot de peinture. En haut, elle est liquide, en bas, épaisse. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.o1': "Tu la mélanges d’abord bien, avec le bâton.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.o2': "Tu peins avec la peinture liquide du haut.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.o3': "Tu ajoutes de l’eau jusqu’à ce qu’elle soit liquide partout.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.w': "Une partie de la couleur est au fond du pot. Sans mélanger, le mur a des taches et des traînées.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.prep': "Se préparer à peindre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plamuurmes': "le couteau à reboucher (pour boucher les trous)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuurpapier': "le papier de verre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verfkrabber': "le grattoir à peinture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoffertje': "la balayette (pour balayer la poussière)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuren': "poncer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afplakken': "masquer (couvrir un bord avec du ruban)", // nieuw, nalezen // nagelezen AI 28 nov
    's.prep.1': "Gratte d’abord la vieille peinture.", // nieuw, nalezen // nagelezen AI 28 nov
    's.prep.2': "Ponce le bois pour qu’il soit lisse.", // nieuw, nalezen // nagelezen AI 28 nov
    's.prep.3': "Enlève la poussière avec la balayette.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.prep.q': "Je peux déjà peindre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.prep.a': "Non, tu dois d’abord poncer et boucher le trou.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.prep': "Une bonne peinture commence avant la peinture", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.b': "La peinture ne tient pas bien sur la saleté, la poussière ou la vieille peinture qui se décolle. Alors gratte d’abord la peinture qui se décolle avec le grattoir. Bouche les trous avec de l’enduit et le couteau à reboucher, et laisse sécher l’enduit. Puis ponce pour que ce soit lisse. Après le ponçage, enlève la poussière avec la balayette, aussi sur les bords. Pour finir, masque ce qui doit rester propre, comme les fenêtres et les prises. Le ponçage fait de la poussière fine : porte un masque anti-poussière, et demande lequel. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.p': "D’abord poncer, ensuite peindre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.s': "Tu as poncé la porte. Il y a encore de la poussière dessus. Ton collègue veut peindre maintenant. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.o1': "Tu enlèves d’abord la poussière, avec la balayette.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.o2': "Tu le laisses peindre : la peinture couvre la poussière.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.o3': "Tu enlèves la poussière avec ta main.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.w': "La peinture sur de la poussière ne tient pas bien. Plus tard, elle part en morceaux, et alors il faut refaire tout le travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.brick': "La maçonnerie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.speciekuip': "l’auge à mortier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.metseltroffel': "la truelle de maçon", // nieuw, nalezen // nagelezen AI 28 nov
    'w.baksteen': "la brique", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cement': "le ciment", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voegijzer': "le fer à joint (pour lisser les joints entre les briques)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handveger': "la brosse à main", // nieuw, nalezen // nagelezen AI 28 nov
    's.brick.1': "Il reste du ciment dans l’auge à mortier.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brick.2': "Lisse le joint avec le fer à joint.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brick.3': "Nettoie le mur avec la brosse à main.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brick.q': "Il te reste combien de briques ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brick.a': "J’ai encore une palette. C’est assez pour aujourd’hui.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.brick': "Garde le mur propre pendant le travail", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.b': "Le mortier est mouillé quand tu poses les briques, et il durcit en quelques heures. Alors travaille proprement. Enlève tout de suite avec la truelle le mortier qui sort du joint. Lisse les joints avec le fer à joint quand le mortier est un peu ferme, pas quand il est encore mouillé. Puis brosse le mur avec la brosse à main. Le mortier dur sur le devant d’une brique est très difficile à enlever. À la fin de la journée, couvre le haut du mur, pour que la pluie n’enlève pas le mortier.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.p': "Je lisse les joints.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.s': "À la fin de la journée, il y a du mortier sur le devant des briques. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.o1': "Tu l’enlèves à la brosse maintenant, avant qu’il durcisse.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.o2': "Tu le laisses : tu nettoies la semaine prochaine.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.o3': "Tu laves le mur avec beaucoup d’eau.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.w': "Le mortier frais part facilement avec une brosse. Le mortier dur reste sur la brique, et alors le mur n’est pas beau.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.wall': "Un mur droit", // nieuw, nalezen // nagelezen AI 28 nov
    'w.metseltouw': "le cordeau de maçon (une ficelle pour faire un rang droit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klos': "le taquet (il tient le cordeau au coin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lagenmaatlat': "la règle de rangs (elle montre la hauteur de chaque rang)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.profiel': "le profil d’angle (un poteau droit au bout du mur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kop': "la boutisse (le petit bout d’une brique)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.strek': "la panneresse (le long côté d’une brique)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wall.1': "Tends bien le cordeau de maçon.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wall.2': "Le profil d’angle doit être bien droit.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wall.3': "Pose la brique avec le long côté vers l’extérieur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wall.q': "Ce rang doit être à quelle hauteur ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wall.a': "Regarde sur la règle de rangs.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wall': "Le cordeau garde le mur droit", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.b': "Un maçon ne construit pas à l’œil. D’abord, les profils d’angle sont bien droits aux deux bouts du mur. Entre eux, tu tends bien le cordeau, à la hauteur du rang suivant. Pose chaque brique le long du cordeau, mais ne pousse pas le cordeau. La règle de rangs montre la hauteur de chaque rang. Vérifie souvent avec le niveau à bulle. Une brique de travers est facile à corriger quand le mortier est mouillé, et très difficile demain.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.p': "Le cordeau est bien tendu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.s': "Le cordeau est lâche et pend un peu au milieu. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.o1': "Tu le tends d’abord bien, puis tu continues.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.o2': "Tu poses quand même les briques dessous.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.o3': "Tu poses les briques à l’œil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.w': "Un cordeau lâche pend au milieu, alors le rang pend aussi. Un cordeau bien tendu donne un rang droit.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.wood': "Travailler le bois", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handzaag': "la scie égoïne", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kapzaag': "la scie à dos (une petite scie avec un dos rigide)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.houtbeitel': "le ciseau à bois", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handschaaf': "le rabot", // nieuw, nalezen // nagelezen AI 28 nov
    'w.timmermanshamer': "le marteau de charpentier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.houtenhamer': "le maillet (un marteau en bois)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wood.1': "Scie la planche à la bonne mesure.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wood.2': "Rabote le bord pour qu’il soit lisse.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wood.3': "Tape sur le ciseau avec le maillet.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wood.q': "J’ai besoin de quelle scie ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wood.a': "Tu as besoin de la scie à dos pour ce petit morceau.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.wood': "Trop court, on ne peut plus réparer", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.b': "Un bois scié trop court ne redevient pas long. Alors mesure deux fois, et trace le trait avant de scier. Scie à côté du trait, du côté du morceau dont tu n’as pas besoin. Tiens le bois immobile : sur un établi ou avec un serre-joint, pas sur ton genou. Laisse la scie faire le travail, avec des mouvements longs et calmes. Pousse un ciseau loin de ton corps et de ton autre main. Et garde le ciseau et le rabot bien affûtés : un outil émoussé glisse plus facilement.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.p': "Je le mesure encore une fois.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.s': "Tu dois scier une planche à la bonne mesure. Tu l’as mesurée une fois, vite. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.o1': "Tu mesures encore, puis tu traces le trait.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.o2': "Tu scies maintenant : c’est sûrement bon.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.o3': "Tu scies à l’œil, sans trait.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.w': "Trop long, tu peux encore scier ; trop court, tu ne peux pas réparer. Mesurer encore prend une minute ; une nouvelle planche, beaucoup plus.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.square': "Tracer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.winkelhaak': "l’équerre (elle montre un angle droit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verstekhaak': "l’équerre à onglet (45 degrés)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwaaihaak': "la fausse équerre (tu règles l’angle toi-même)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruishout': "le trusquin (il trace un trait le long du bord)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.passer': "le compas (pour tracer un cercle)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aftekenen': "tracer (dessiner où tu vas couper)", // nieuw, nalezen // nagelezen AI 28 nov
    's.square.1': "Trace le trait avec l’équerre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.square.2': "Règle la fausse équerre sur le bon angle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.square.3': "Trace un cercle avec le compas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.square.q': "L’angle est droit ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.square.a': "Oui, l’équerre va exactement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.square': "Trace à partir d’un seul bord droit", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.b': "Avant de scier ou de percer, tu traces où. Prends un crayon bien taillé : un trait épais n’est pas précis. Choisis un bord droit du bois, et mesure tout à partir de ce bord. Tiens la partie épaisse de l’équerre bien contre ce bord, et trace le trait le long de l’acier. Fais une petite croix sur le morceau que tu ne vas pas utiliser. Ensuite, tu scies à côté du trait, du côté de la croix.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.p': "Je le trace d’abord.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.s': "Ton crayon n’est pas taillé et fait un trait épais. Tu veux tracer sur une planche. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.o1': "Tu tailles d’abord le crayon, puis tu traces.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.o2': "Tu traces quand même le trait, ça va.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.o3': "Tu fais une marque avec ton ongle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.w': "Un trait épais fait quelques millimètres de large. Alors tu ne sais pas où scier, et le morceau n’est pas précis.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.screw': "Perceuses et vis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.accuboor': "la perceuse sans fil", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boormachine': "la perceuse électrique (avec un câble)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bitje': "l’embout de vissage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plug': "la cheville", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schroevendraaier': "le tournevis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spijker': "le clou", // nieuw, nalezen // nagelezen AI 28 nov
    's.screw.1': "Perce un trou et mets une cheville dedans.", // nieuw, nalezen // nagelezen AI 28 nov
    's.screw.2': "Quel embout va avec cette vis ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.screw.3': "Enfonce le clou dans le bois.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.screw.q': "Où est la perceuse sans fil ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.screw.a': "Sur le chargeur, elle est presque pleine.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.screw': "Regarde avant de percer", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.b': "Avant de percer dans un mur, pense à ce qu’il y a derrière. Les tuyaux et les câbles partent souvent tout droit vers le haut, vers le bas ou sur le côté depuis une prise ou un interrupteur. Demande où ils sont, ou vérifie avec un détecteur. Choisis un foret de la même taille que la cheville, et perce le trou un peu plus profond que la cheville. Prends le bon embout pour la vis : un mauvais embout glisse et abîme la tête de la vis. Porte des lunettes de sécurité quand tu perces.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.p': "Je peux percer ici ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.s': "Tu dois percer un trou juste au-dessus d’une prise. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.o1': "Tu demandes d’abord où passe le câble.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.o2': "Tu perces : il n’y a jamais de câble.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.o3': "Tu perces doucement, comme ça c’est sans danger.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.w': "Un câble monte souvent tout droit depuis une prise. Percer dedans est dangereux, et la réparation demande beaucoup de travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.fix': "Fixer des choses", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bevestigen': "fixer (attacher solidement quelque chose à un mur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastzetten': "serrer (tourner jusqu’à ce que ce soit serré)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lijmen': "coller", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inbussleutel': "la clé Allen (clé hexagonale)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruisschroevendraaier': "le tournevis cruciforme (bout en croix)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.platteschroevendraaier': "le tournevis plat", // nieuw, nalezen // nagelezen AI 28 nov
    's.fix.1': "Fixe l’étagère au mur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fix.2': "Serre le boulon avec la clé Allen.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fix.3': "Prends le tournevis plat, pas le cruciforme.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fix.q': "Comment je fixe cette étagère ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fix.a': "Tu la fixes avec deux chevilles et deux vis.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fix': "Serré, mais pas trop", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.b': "Une vis ou un boulon doit être serré, mais pas trop. Tu tournes trop fort, et le filetage casse ou le bois se fend. Tourne jusqu’à ce que ça ne bouge plus, puis arrête. Sur une perceuse sans fil, tourne d’abord la bague avec les chiffres sur un petit chiffre. Une étagère au mur a besoin de chevilles qui vont avec le mur : la pierre a besoin d’autres chevilles qu’une cloison fine. La colle a besoin de temps : presse les pièces ensemble, tiens-les avec un serre-joint, et attends que la colle soit sèche.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.p': "L’étagère est bien fixée ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.s': "Tu as collé deux morceaux de bois. Ton collègue veut l’utiliser tout de suite. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.o1': "Tu dis : la colle doit d’abord sécher.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.o2': "Tu le laisses l’utiliser : la colle sèche vite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.o3': "Tu le tiens dans tes mains pendant une minute.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.w': "La colle mouillée ne tient pas encore. Si on l’utilise trop tôt, les pièces se détachent. Alors il faut tout recommencer.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.atmachine': "À la machine", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedieningspaneel': "le panneau de commande (les boutons et l’écran d’une machine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.startknop': "le bouton de démarrage (vert)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hendel': "le levier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afscherming': "le carter de protection (un couvercle sur les pièces qui bougent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sensor': "le capteur (il voit si quelque chose est là)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.signaallamp': "le voyant lumineux (des lumières de couleur en haut d’une machine)", // nieuw, nalezen // nagelezen AI 28 nov
    's.atmachine.1': "Appuie sur le bouton de démarrage vert.", // nieuw, nalezen // nagelezen AI 28 nov
    's.atmachine.2': "Le voyant est rouge. Il y a une panne.", // nieuw, nalezen // nagelezen AI 28 nov
    's.atmachine.3': "N’enlève jamais le carter de protection.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.atmachine.q': "Pourquoi la machine s’arrête tout le temps ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.atmachine.a': "Le capteur ne voit pas bien le carton.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.atmachine': "Le carter de protection reste en place", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.b': "Les pièces qui bougent dans une machine peuvent attraper une main, une manche ou des cheveux en moins d’une seconde. Le carter de protection est là pour ça. Ne l’enlève jamais, et ne passe jamais la main derrière quand la machine tourne. Un carter ou un capteur ne marche pas ? Alors la machine n’est pas sûre : arrête-la et dis-le à ton chef d’équipe. Quelque chose est coincé ? Arrête d’abord la machine, et fais en sorte que personne ne puisse la démarrer pendant que tu travailles. La façon de faire change d’une entreprise à l’autre : demande qu’on t’explique avant de commencer. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.p': "Le carter de protection est cassé.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.s': "Un carton est coincé dans la machine, juste derrière le carter de protection. La machine tourne. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.o1': "Tu arrêtes d’abord la machine, puis tu vas chercher de l’aide.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.o2': "Tu passes vite la main et tu tires le carton.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.o3': "Tu ouvres le carter pendant que la machine tourne.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.w': "Une machine qui tourne peut attraper ta main avant que tu puisses réagir. L’arrêter prend un instant ; une main blessée, des mois.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.inspect': "Mesurer et contrôler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weegschaal': "la balance", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meetklok': "le comparateur (il mesure de très petites différences)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loep': "la loupe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.monster': "l’échantillon (un produit que tu sors pour le contrôler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkeurbak': "le bac de rebut (pour les produits qui ne sont pas bons)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teller': "le compteur (il compte les produits)", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspect.1': "Mets le produit sur la balance.", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspect.2': "Ce produit est abîmé. Il va dans le bac de rebut.", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspect.3': "Je regarde l’étiquette avec la loupe.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspect.q': "Je prends un échantillon tous les combien ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspect.a': "Un par heure. Note-le sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspect': "Note ce que tu contrôles", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.b': "Dans une usine, tu contrôles les produits pendant le travail : tu les pèses, tu les mesures, ou tu les regardes de près. Note chaque contrôle tout de suite sur la liste, avec l’heure. Pas plus tard, de mémoire. Un produit n’est pas bon ? Mets-le dans le bac de rebut et regarde bien les suivants. D’autres produits ne sont pas bons ? Alors il y a un problème avec la machine. Dis-le tout de suite à ton chef d’équipe. Un problème trouvé tôt évite de perdre beaucoup de produits. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.p': "D’autres produits ne sont pas bons.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.s': "La balance montre que trois produits de suite sont trop légers. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.o1': "Tu le dis tout de suite à ton chef d’équipe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.o2': "Tu les remets sur la chaîne.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.o3': "Tu ne dis rien : ça arrive.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.w': "Trois mauvais produits de suite montrent un problème dans la machine. Plus vite tu le dis, moins on perd de produits.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.packing': "L’emballage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verpakking': "l’emballage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.krimpfolie': "le film rétractable (un film plastique qui se resserre avec la chaleur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sealmachine': "la soudeuse (elle ferme un emballage avec la chaleur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vulmateriaal': "le matériau de calage (des coussins d’air ou du papier dans un carton)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afbreekmes': "le cutter (à lame sécable)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tapepistool': "le dévidoir de ruban adhésif", // nieuw, nalezen // nagelezen AI 28 nov
    's.packing.1': "Mets du matériau de calage dans le carton.", // nieuw, nalezen // nagelezen AI 28 nov
    's.packing.2': "Ferme le carton avec le dévidoir de ruban adhésif.", // nieuw, nalezen // nagelezen AI 28 nov
    's.packing.3': "La soudeuse est chaude. Attention !", // nieuw, nalezen // nagelezen AI 28 nov
    'c.packing.q': "Combien de produits vont dans un carton ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.packing.a': "Douze. C’est écrit sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.packing': "Coupe loin de ton corps", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.b': "Emballer, c’est un travail rapide, et un cutter coupe très bien. Coupe toujours loin de ton corps et loin de ton autre main. Rentre la lame après chaque coupe, aussi quand tu poses le cutter un moment. Casse un bout de lame émoussé avec prudence, et jette-le dans la boîte pour les vieilles lames, pas dans la poubelle normale. La soudeuse et le pistolet à chaleur pour le film rétractable deviennent très chauds : ne touche pas les parties chaudes. Et vérifie chaque carton : le bon produit, le bon nombre, et l’étiquette bien droite. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.p': "Je rentre d’abord la lame.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.s': "Tu poses le cutter sur la table un moment. La lame est encore sortie. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.o1': "Tu rentres d’abord la lame.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.o2': "Tu le laisses : tu en as encore besoin bientôt.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.o3': "Tu le mets comme ça dans ta poche.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.w': "Une lame sortie sur une table ou dans une poche peut te couper, ou couper un collègue. La rentrer prend une seconde.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.upkeep': "L’entretien", // nieuw, nalezen // nagelezen AI 28 nov
    'w.persluchtpistool': "la soufflette (à air comprimé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steeksleutel': "la clé plate", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oliekannetje': "la burette d’huile", // nieuw, nalezen // nagelezen AI 28 nov
    'w.smeerpistool': "la pompe à graisse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lekbak': "le bac de rétention (il récupère l’huile qui fuit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.poetsdoek': "le chiffon", // nieuw, nalezen // nagelezen AI 28 nov
    's.upkeep.1': "Il y a une fuite d’huile. Mets le bac de rétention dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    's.upkeep.2': "Essuie l’huile avec un chiffon.", // nieuw, nalezen // nagelezen AI 28 nov
    's.upkeep.3': "Ne dirige jamais la soufflette vers quelqu’un.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.upkeep.q': "Quand est-ce qu’on graisse la machine ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.upkeep.a': "On graisse la machine tous les lundis, avant le premier service.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.upkeep': "Une machine propre montre ses problèmes", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.b': "Le petit entretien fait souvent partie du travail : essuyer, huiler et graisser. Fais-le seulement quand la machine est éteinte, et quand tu as appris comment faire. Une machine propre est facile à contrôler : tu vois tout de suite une fuite ou une pièce desserrée. L’huile par terre, ça glisse. Mets un bac de rétention sous une fuite, essuie le sol, et dis-le à ton chef d’équipe. Jette les chiffons pleins d’huile dans la poubelle spéciale. Ne dirige jamais une soufflette vers une personne, et ne nettoie jamais tes vêtements ou ta peau avec. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.p': "La machine perd de l’huile.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.s': "Tu vois une petite flaque d’huile sous la machine. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.o1': "Tu mets un bac de rétention dessous, et tu le signales.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.o2': "Tu laisses : c’est juste un peu.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.o3': "Tu mets du papier dessus, et tu continues.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.w': "Une fuite devient plus grande, et l’huile par terre fait glisser les gens. Trouvée tôt, c’est une petite réparation.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'u.install': "Électricité, tuyaux et métal", // nieuw, nalezen // nagelezen AI 28 nov
    'l.wiring': "Le câblage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draad': "le fil (un fil, à l’intérieur d’un câble)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stopcontact': "la prise de courant (dans le mur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schakelaar': "l’interrupteur (pour la lumière)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lasklem': "le connecteur à levier (il relie des fils)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.striptang': "la pince à dénuder", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kabelgoot': "la goulotte (un canal pour les câbles)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wiring.1': "Dénude le fil sur un centimètre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wiring.2': "Fixe les fils dans le connecteur à levier.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wiring.3': "Les câbles vont dans la goulotte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wiring.q': "Quel fil va où ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wiring.a': "Le marron va avec le marron et le bleu va avec le bleu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.wiring': "Les couleurs disent à quoi sert un fil", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.b': "Dans un bâtiment, les fils ont des couleurs fixes. Le marron (parfois noir ou gris) amène le courant. Le bleu sert au retour. Le vert et jaune, c’est la terre : elle protège les personnes, et on ne l’utilise jamais pour autre chose. Branche la même couleur avec la même couleur. Dénude seulement ce qui rentre dans le connecteur : aucun bout de cuivre nu ne doit dépasser. Pousse le fil dedans, puis tire doucement dessus pour vérifier qu’il est bien fixé. Tu ne sais pas quel fil est lequel ? Arrête-toi et demande.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.p': "C’est quelle couleur, le fil de terre ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.s': "Tu branches une lampe. Un bout de cuivre dépasse du connecteur. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.o1': "Tu le coupes plus court, et tu rebranches.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.o2': "Tu laisses : la lampe marche.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.o3': "Tu mets un bout de ruban adhésif autour.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.w': "Du cuivre nu hors du connecteur peut toucher quelque chose. Ça peut donner une décharge ou un court-circuit, même des mois plus tard.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.testing': "Mesurer et travailler en sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.multimeter': "le multimètre (il mesure la tension et le courant)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spanningzoeker': "le tournevis testeur (un tournevis avec une petite lampe)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meterkast': "le tableau électrique", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zekering': "le disjoncteur (il coupe le courant quand il y a un problème)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hangslot': "le cadenas", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aardedraad': "le fil de terre (vert et jaune)", // nieuw, nalezen // nagelezen AI 28 nov
    's.testing.1': "Le disjoncteur a sauté.", // nieuw, nalezen // nagelezen AI 28 nov
    's.testing.2': "Mets un cadenas sur l’interrupteur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.testing.3': "Mesure d’abord avec le multimètre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.testing.q': "Je peux ouvrir le tableau électrique ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.testing.a': "Non, c’est l’électricien qui le fait.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.testing': "Coupé, verrouillé, mesuré", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.b': "Avant de travailler sur l’électricité, fais trois étapes. Coupe : le bon disjoncteur dans le tableau électrique, pas seulement l’interrupteur au mur. Verrouille : mets ton propre cadenas dessus et garde la clé sur toi, pour que personne ne puisse remettre le courant. Mesure : vérifie avec un tournevis testeur ou un multimètre qu’il n’y a vraiment plus de courant. Seulement après, tu commences. Un disjoncteur saute encore et encore ? Ne le remets pas sans arrêt : dis-le à ton responsable. Fais un travail électrique seulement quand on t’a dit que tu en as le droit. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.p': "Il n’y a plus de courant dessus.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.s': "Tu as coupé le disjoncteur. Un collègue dit : “Commence maintenant, c’est coupé.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.o1': "Tu verrouilles, et tu mesures d’abord.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.o2': "Tu commences : ton collègue le sait.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.o3': "Tu touches vite le fil pour vérifier.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.w': "Parfois, ce n’est pas le bon disjoncteur qui est coupé, ou quelqu’un le remet. Un cadenas et une mesure montrent que c’est vraiment sûr.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.pipes': "Les tuyaux et l’eau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buis': "le tuyau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koppeling': "le raccord (il relie deux tuyaux)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pijpsnijder': "le coupe-tube", // nieuw, nalezen // nagelezen AI 28 nov
    'w.waterpomptang': "la pince multiprise", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afsluiter': "le robinet d’arrêt (il coupe l’eau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teflontape': "le ruban téflon (un ruban blanc pour le filetage d’un tuyau)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pipes.1': "Ferme le robinet d’arrêt.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pipes.2': "Coupe le tuyau avec le coupe-tube.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pipes.3': "Enroule du ruban téflon autour du filetage.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pipes.q': "Le raccord fuit encore ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pipes.a': "Un peu. Je vais le serrer encore un peu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pipes': "D’abord couper l’eau, et un seau prêt", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.b': "Avant d’ouvrir un tuyau d’eau, ferme le robinet d’arrêt. Ensuite, ouvre un robinet plus bas, pour que le tuyau se vide. Mets un seau et un chiffon sous l’endroit où tu travailles. Coupe un tuyau en cuivre avec un coupe-tube, pas avec une scie : le bout reste rond et propre. Serre bien un raccord, mais pas trop fort. Quand tu as fini, ouvre l’eau doucement et cherche des gouttes. Une petite fuite que tu laisses devient un dégât des eaux.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.p': "L’eau est coupée ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.s': "Tu as fait un nouveau raccord. Tu ouvres l’eau. Une petite goutte tombe chaque minute. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.o1': "Tu fermes l’eau, et tu resserres ou tu refais le raccord.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.o2': "Tu laisses : c’est juste une goutte.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.o3': "Tu mets un seau dessous et tu rentres chez toi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.w': "Une goutte par minute, c’est beaucoup de litres par semaine. L’eau peut abîmer le sol ou le plafond en dessous.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.metalwork': "Travailler le métal", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bankschroef': "l’étau (il tient une pièce serrée sur l’établi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vijl': "la lime (pour rendre le métal lisse à la main)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ijzerzaag': "la scie à métaux (une scie pour le métal)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kolomboormachine': "la perceuse à colonne (une grande perceuse sur un pied)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draadtap': "le taraud (il fait un filetage dans un trou)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.braam': "la bavure (un bord coupant après la coupe du métal)", // nieuw, nalezen // nagelezen AI 28 nov
    's.metalwork.1': "Serre le métal dans l’étau.", // nieuw, nalezen // nagelezen AI 28 nov
    's.metalwork.2': "Enlève la bavure avec la lime.", // nieuw, nalezen // nagelezen AI 28 nov
    's.metalwork.3': "Garde tes mains loin du foret.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.metalwork.q': "Pourquoi le bord est si coupant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.metalwork.a': "Il y a encore une bavure.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.metalwork': "Serre la pièce, ne la tiens jamais", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.b': "À la perceuse à colonne, ne tiens jamais une petite pièce dans ta main. Le foret peut l’attraper et la faire tourner très vite. Serre-la dans l’étau. Attache les cheveux longs, et ne porte pas de gants près d’un foret qui tourne : il peut attirer un gant. Porte des lunettes de sécurité. Après avoir scié ou percé, le métal a une bavure : un bord coupant. Lime-la avant de prendre la pièce dans ta main ou de la passer à quelqu’un. Enlève les copeaux de métal avec une brosse, pas avec ta main.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.p': "Je serre d’abord la pièce.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.s': "Tu dois percer un trou dans un petit morceau de métal. L’étau est sur un autre établi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.o1': "Tu vas chercher l’étau, et tu serres la pièce.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.o2': "Tu la tiens bien avec ta main.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.o3': "Tu mets des gants et tu la tiens.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.w': "Un foret peut attraper une petite pièce et la faire tourner. Alors elle frappe ta main. Dans l’étau, elle ne bouge pas.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'u.montage': "Assemblage et montage", // nieuw, nalezen // nagelezen AI 28 nov
    'l.assembly': "À la chaîne de montage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkinstructie': "l’instruction de travail (une feuille avec les étapes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderdelenbak': "le bac à pièces", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mal': "le gabarit (il tient la pièce au bon endroit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolbaan': "le convoyeur à rouleaux", // nieuw, nalezen // nagelezen AI 28 nov
    'w.montagetafel': "la table de montage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voetpedaal': "la pédale (un interrupteur sur lequel tu appuies avec le pied)", // nieuw, nalezen // nagelezen AI 28 nov
    's.assembly.1': "Lis d’abord l’instruction de travail.", // nieuw, nalezen // nagelezen AI 28 nov
    's.assembly.2': "Le bac à pièces est presque vide.", // nieuw, nalezen // nagelezen AI 28 nov
    's.assembly.3': "Mets la pièce dans le gabarit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.assembly.q': "C’est quelle étape maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.assembly.a': "L’étape quatre. Regarde l’instruction de travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.assembly': "Suis les étapes, toujours dans le même ordre", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.b': "Sur une chaîne de montage, chaque étape a sa place et son ordre. L’instruction de travail les montre, souvent avec des images. Fais les étapes chaque fois dans le même ordre, aussi quand tu penses connaître une façon plus rapide. Un autre ordre peut donner un produit qui a l’air bien mais qui ne marche pas. Un bac est presque vide ? Dis-le à temps, pour que la chaîne ne s’arrête pas. Tu vois une étape qui pourrait être mieux ? Dis-le à ton chef d’équipe : alors on peut la changer pour tout le monde.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.p': "J’ai besoin de nouvelles pièces.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.s': "Tu as trouvé une façon plus rapide de faire l’étape trois. L’instruction de travail dit autre chose. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.o1': "Tu demandes d’abord à ton chef d’équipe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.o2': "À partir de maintenant, tu fais à ta façon.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.o3': "Tu apprends ta façon à tes collègues.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.w': "L’ordre a souvent une raison que tu ne vois pas. Si ta façon est meilleure, on peut la changer pour tout le monde.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.fastening': "Visser et fixer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schroefmachine': "la visseuse (elle est suspendue au-dessus de la chaîne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.momentsleutel': "la clé dynamométrique (elle fait clic quand le boulon est assez serré)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tiewrap': "le collier de serrage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sluitring': "la rondelle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klinknagel': "le rivet", // nieuw, nalezen // nagelezen AI 28 nov
    'w.popnageltang': "la pince à riveter", // nieuw, nalezen // nagelezen AI 28 nov
    's.fastening.1': "Serre le boulon avec la clé dynamométrique.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fastening.2': "N’oublie pas la rondelle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fastening.3': "Attache les câbles ensemble avec un collier de serrage.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fastening.q': "Ce boulon doit être serré comment ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fastening.a': "Jusqu’à ce que la clé dynamométrique fasse clic.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fastening': "Le clic suffit", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.b': "Une clé dynamométrique fait clic quand un boulon est assez serré. Arrête-toi au clic : ne tourne pas plus. Trop serré peut casser le boulon ou la pièce, et pas assez serré peut se détacher. La visseuse marche de la même façon : elle s’arrête toute seule. Mets chaque rondelle à sa place : une rondelle qui manque est difficile à voir plus tard. Compte tes boulons. Il en reste un, ou il t’en manque un ? Alors il y a un problème : dis-le à ton chef d’équipe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.p': "Il reste un boulon.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.s': "Ta clé dynamométrique a fait clic. Le boulon te semble encore un peu desserré. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.o1': "Tu t’arrêtes, et tu demandes à ton chef d’équipe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.o2': "Tu tournes encore un peu à la main.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.o3': "Tu prends une clé plus longue.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.w': "Le clic est réglé sur la bonne force. Si ça ne semble pas bon, la clé doit peut-être être contrôlée. Tourner plus peut casser le boulon.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.handling': "Lever et déplacer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.takel': "le palan (il soulève les pièces lourdes avec une chaîne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hijshaak': "le crochet de levage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tilhulp': "le manipulateur (il tient une pièce par aspiration)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderdelenkar': "le chariot à pièces", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draaitafel': "le plateau tournant (tu tournes la pièce, pas toi-même)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolcontainer': "le roll (une grande cage sur roues)", // nieuw, nalezen // nagelezen AI 28 nov
    's.handling.1': "Ne soulève pas ça sans aide. Utilise le palan.", // nieuw, nalezen // nagelezen AI 28 nov
    's.handling.2': "Le crochet de levage est bien fermé ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.handling.3': "Pousse le chariot à pièces, ne le tire pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.handling.q': "Je peux me mettre sous le palan ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.handling.a': "Non, tu ne dois jamais te mettre sous une charge suspendue.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handling': "Laisse le palan faire le travail lourd", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.b': "Les pièces lourdes se lèvent avec un palan ou un manipulateur, pas avec ton dos. Contrôle le crochet avant de lever : le linguet doit se fermer. Lève doucement, et garde tes mains et tes pieds loin de la charge. Ne reste et ne passe jamais sous une charge suspendue. Utilise le plateau tournant pour tourner une pièce : comme ça, tu n’as pas besoin de tordre ton dos. Pousse un chariot ou un roll : tu vois où tu vas, et ton dos travaille moins. Utilise un palan seulement quand tu as appris comment faire. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.p': "J’utilise le palan.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.s': "Une pièce est très lourde. Le palan est occupé encore dix minutes. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.o1': "Tu attends le palan.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.o2': "Tu la soulèves sans aide, vite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.o3': "Tu la traînes sur le sol.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.w': "Une pièce lourde peut te faire mal au dos en une seconde. Dix minutes d’attente, c’est mieux que des mois de douleur.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.finalcheck': "Le contrôle final", // nieuw, nalezen // nagelezen AI 28 nov
    'w.typeplaatje': "la plaque signalétique (une petite plaque en métal avec le type et le numéro)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stempel': "le tampon", // nieuw, nalezen // nagelezen AI 28 nov
    'w.testbank': "le banc d’essai", // nieuw, nalezen // nagelezen AI 28 nov
    'w.goedkeursticker': "l’autocollant de conformité (un autocollant vert : le produit est bon)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kras': "la rayure", // nieuw, nalezen // nagelezen AI 28 nov
    'w.barst': "la fissure", // nieuw, nalezen // nagelezen AI 28 nov
    's.finalcheck.1': "La plaque signalétique est de travers.", // nieuw, nalezen // nagelezen AI 28 nov
    's.finalcheck.2': "Il y a une rayure sur ce produit.", // nieuw, nalezen // nagelezen AI 28 nov
    's.finalcheck.3': "Sans autocollant de conformité, il ne part pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.finalcheck.q': "Ce produit est bon ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.finalcheck.a': "Non, il y a une fissure dedans.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.finalcheck': "Seuls les bons produits ont l’autocollant", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.b': "Le contrôle final est la dernière chance de trouver une erreur avant que le client la trouve. Contrôle chaque point de la liste, aussi quand il y a beaucoup de travail. Une petite rayure ou une fissure se rate facilement : regarde sous une bonne lumière, et de plus d’un côté. Mets l’autocollant de conformité ou le tampon seulement quand chaque point est bon. Tu as un doute ? Mets le produit de côté et demande. Une erreur trouvée ici coûte peu, et une erreur chez le client coûte cher. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.p': "Ce produit va de côté.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.s': "Il y a beaucoup de travail sur la chaîne. Tu vois une petite rayure sur un produit, sous l’étiquette. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.o1': "Tu le mets de côté, et tu le dis à ton chef d’équipe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.o2': "Tu mets l’autocollant : c’est petit.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.o3': "Tu déplaces l’étiquette sur la rayure.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.w': "Une petite rayure peut être le signe d’un problème sur la chaîne. La cacher envoie juste le problème chez le client.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'u.kweek': "Cultiver, trier et la serre", // nieuw, nalezen // nagelezen AI 28 nov
    'l.sowing': "Semer et bouturer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaad': "les graines", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaaibak': "le plateau de semis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stek': "la bouture (un morceau de plante qui fait de nouvelles racines)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.potgrond': "le terreau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kweekpot': "le pot de culture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gieter': "l’arrosoir", // nieuw, nalezen // nagelezen AI 28 nov
    's.sowing.1': "Mets deux graines dans chaque case.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sowing.2': "Mets la bouture dans le terreau.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sowing.3': "Donne un peu d’eau aux jeunes plantes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sowing.q': "La graine doit aller à quelle profondeur ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sowing.a': "La graine doit aller à un demi-centimètre de profondeur, pas plus.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sowing': "Les petites plantes demandent une main douce", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.b': "Les jeunes plantes sont fragiles. Tiens une bouture ou un semis par une feuille, pas par la tige : une feuille repousse, une tige cassée non. Appuie doucement sur la terre, pas fort. Arrose lentement, avec un jet fin, pour que les graines ne partent pas avec l’eau. Travaille avec des mains propres et des plateaux propres : les jeunes plantes tombent vite malades. Écris la date et la sorte de plante sur chaque plateau, pour que tout le monde sache ce qu’il y a dedans.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.p': "Je la tiens par la feuille.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.s': "Tu dois mettre un petit semis dans un pot. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.o1': "Tu le tiens doucement par une feuille.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.o2': "Tu le tires par la tige.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.o3': "Tu le sors en serrant la terre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.w': "Une feuille peut repousser. Une tige cassée non, et alors la plante meurt.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.sorting': "Trier et emballer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tros': "la grappe (des tomates sur une même tige)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bakje': "la barquette (une petite boîte pour les fruits)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sorteermachine': "la trieuse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.etiketpistool': "la pince à étiqueter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kleurenkaart': "la carte des couleurs (elle montre à quel point le fruit doit être mûr)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tomatenschaar': "le sécateur de récolte", // nieuw, nalezen // nagelezen AI 28 nov
    's.sorting.1': "Mets les grappes avec soin dans la caisse.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sorting.2': "Cette tomate est trop mûre. Elle va de côté.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sorting.3': "Regarde la carte des couleurs.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sorting.q': "Cette tomate est assez mûre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sorting.a': "Non, encore trop verte. Laisse-la sur la plante.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sorting': "Chaque fruit compte", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.b': "Les fruits et les légumes s’abîment facilement. Pose-les, ne les laisse pas tomber et ne les jette pas. Aujourd’hui tu ne vois pas le coup, mais demain le fruit est mou et brun. Regarde la carte des couleurs pour savoir quelle couleur va où. Mets de côté un fruit abîmé ou pourri : un seul mauvais fruit dans une barquette peut gâter les autres. Garde les barquettes et les caisses propres, et ne les pose jamais par terre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.p': "Celle-ci est abîmée.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.s': "Tu remplis des barquettes. Une tomate a une tache brune et molle. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.o1': "Tu la mets de côté.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.o2': "Tu la caches au fond.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.o3': "Tu l’emballes quand même.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.w': "Une tomate pourrie fait pourrir les autres plus vite. Le client la trouve, et toute la barquette revient.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.greenhouse': "La serre et son climat", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buisrailkar': "le chariot sur rails (il roule sur les tuyaux de chauffage)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.druppelaar': "le goutteur (il donne l’eau goutte à goutte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.luchtraam': "l’ouvrant (une fenêtre dans le toit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kasscherm': "l’écran de serre (une toile sous le toit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ventilator': "le ventilateur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thermometer': "le thermomètre", // nieuw, nalezen // nagelezen AI 28 nov
    's.greenhouse.1': "Roule avec le chariot sur rails jusqu’au bout de la rangée.", // nieuw, nalezen // nagelezen AI 28 nov
    's.greenhouse.2': "Le goutteur est détaché.", // nieuw, nalezen // nagelezen AI 28 nov
    's.greenhouse.3': "Il fait chaud. Les ouvrants s’ouvrent.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.greenhouse.q': "Pourquoi il fait si chaud dans la serre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.greenhouse.a': "L’écran est fermé, et les ouvrants aussi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.greenhouse': "Laisse le climat à l’ordinateur", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.b': "Dans une serre, un ordinateur règle le climat : les ouvrants, l’écran, le chauffage et l’eau. N’ouvre pas un ouvrant et ne change pas un réglage toi-même. Tu vois quelque chose de bizarre, comme un goutteur qui fuit ou un ouvrant qui ne se ferme pas ? Dis-le à ton responsable. Le chariot sur rails roule sur les tuyaux de chauffage : utilise-le seulement quand tu as appris comment faire. Garde tes pieds sur la plateforme, et ne touche jamais les tuyaux : ils peuvent être chauds. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.p': "Ce goutteur fuit.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.s': "Un goutteur est détaché. L’eau coule par terre. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.o1': "Tu le remets en place, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.o2': "Tu laisses : c’est juste de l’eau.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.o3': "Tu coupes l’eau de toute la rangée.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.w': "Un goutteur détaché gaspille de l’eau, la plante en reçoit trop peu, et un sol mouillé est glissant.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.pests': "Les ravageurs et le travail propre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.luis': "le puceron (un petit insecte vert sur les plantes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vangplaat': "le piège collant (une carte jaune qui attrape les insectes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rups': "la chenille", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sluipwesp': "la guêpe parasite (une petite guêpe qui tue les ravageurs)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schimmel': "la moisissure", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontsmettingsmat': "le tapis désinfectant (tu marches dessus à la porte)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pests.1': "Il y a des pucerons sur cette feuille.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pests.2': "Accroche le piège collant au-dessus des plantes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pests.3': "Marche sur le tapis désinfectant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pests.q': "Je peux tuer cette guêpe ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pests.a': "Non, c’est une guêpe parasite. Elle nous aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pests': "Ne porte pas les maladies d’une rangée à l’autre", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.b': "Une maladie ou un ravageur se répand vite dans une serre. Tu peux le porter sur tes mains, tes vêtements et tes outils. Alors marche sur le tapis désinfectant à chaque porte, et lave-toi les mains quand tu vas dans une autre partie de la serre. Commence ton travail dans les rangées saines, et finis dans les rangées malades. Tu vois des insectes, des taches ou de la moisissure sur une plante ? Ne la touche pas, mais dis à ton responsable où elle est. Certains insectes dans la serre sont des aides : laisse-les tranquilles. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.p': "Il y a de la moisissure ici.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.s': "Tu vois de la moisissure grise sur quelques plantes de ta rangée. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.o1': "Tu dis à ton responsable où elle est.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.o2': "Tu enlèves les mauvaises feuilles et tu continues.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.o3': "Tu ne dis rien : c’est juste quelques plantes.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.w': "La moisissure se répand vite. Ton responsable sait quoi faire, et par où commencer.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.carservice': "Pneus, huile et freins", // nieuw, nalezen // nagelezen AI 28 nov
    'l.tyres': "Changer les pneus", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wielbout': "le boulon de roue", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slagmoersleutel': "la clé à chocs", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bandenspanningsmeter': "le manomètre de pneus", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bandenprofiel': "les sculptures du pneu (les rainures dans le pneu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.velg': "la jante", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bandenwisselaar': "le démonte-pneu (une machine pour enlever un pneu de la jante)", // nieuw, nalezen // nagelezen AI 28 nov
    's.tyres.1': "Serre les boulons de roue en croix.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tyres.2': "Les sculptures du pneu sont trop usées.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tyres.3': "Mesure la pression avec le manomètre de pneus.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tyres.q': "Ces pneus doivent être changés ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tyres.a': "Oui, les sculptures sont presque parties.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tyres': "Visse à la main, serre avec la clé dynamométrique", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.b': "Une clé à chocs est rapide et très forte. Utilise-la pour enlever les boulons de roue, mais pas pour les serrer fort. D’abord, visse les boulons à la main. Ensuite, serre-les en croix avec une clé dynamométrique, à la force prévue pour cette voiture. Une roue mal serrée peut se détacher pendant que la voiture roule. Contrôle les sculptures et la pression de chaque pneu que tu prends en main. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.p': "Je les visse d’abord à la main.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.s': "Tu remets une roue. Un collègue dit : “Prends la clé à chocs, c’est plus rapide.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.o1': "Tu les visses à la main, puis tu prends la clé dynamométrique.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.o2': "Tu les serres fort avec la clé à chocs.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.o3': "Tu les visses à la main, et tu laisses comme ça.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.w': "Une clé à chocs peut serrer un boulon trop fort ou pas assez. Seule la clé dynamométrique donne la bonne force.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.oilchange': "Faire la vidange", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oliefilter': "le filtre à huile", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oliepeilstok': "la jauge d’huile (elle montre combien d’huile il y a)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opvangbak': "le bac de vidange (il récupère la vieille huile)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.trechter': "l’entonnoir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aftapplug': "le bouchon de vidange", // nieuw, nalezen // nagelezen AI 28 nov
    'w.olievat': "le fût d’huile", // nieuw, nalezen // nagelezen AI 28 nov
    's.oilchange.1': "Mets le bac de vidange sous le moteur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.oilchange.2': "Dévisse le bouchon de vidange.", // nieuw, nalezen // nagelezen AI 28 nov
    's.oilchange.3': "Regarde la jauge d’huile.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.oilchange.q': "Il faut mettre combien d’huile ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.oilchange.a': "Quatre litres. Ensuite, regarde la jauge.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.oilchange': "La vieille huile va dans le fût, pas dans l’égout", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.b': "La vieille huile est mauvaise pour l’eau et pour le sol. Un peu d’huile peut salir beaucoup d’eau. Alors récupère toute la vieille huile dans le bac de vidange, et verse-la dans le fût pour la vieille huile. Ne la verse jamais dans un égout ou dans un évier. Les vieux filtres et les chiffons pleins d’huile vont dans leur propre poubelle. L’huile chaude peut brûler ta peau : laisse d’abord le moteur refroidir un peu, et porte des gants. Nettoie tout de suite l’huile renversée : de l’huile par terre, c’est glissant. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.p': "Où va la vieille huile ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.s': "Le bac de vidange est plein de vieille huile. Le fût est à l’autre bout de l’atelier. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.o1': "Tu le portes jusqu’au fût, avec précaution.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.o2': "Tu le vides dans l’égout dehors.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.o3': "Tu le laisses sous la voiture pour plus tard.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.w': "De la vieille huile dans un égout salit l’eau. Un bac plein sous une voiture, quelqu’un finit par le renverser d’un coup de pied.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.brakes': "Freins et feux", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remschijf': "le disque de frein", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remblok': "la plaquette de frein", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koplamp': "le phare", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remvloeistof': "le liquide de frein", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remklauw': "l’étrier de frein", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterlamp': "le feu arrière", // nieuw, nalezen // nagelezen AI 28 nov
    's.brakes.1': "Les plaquettes de frein sont usées.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brakes.2': "Contrôle le liquide de frein.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brakes.3': "Le feu arrière gauche ne marche pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brakes.q': "Le disque de frein doit être changé aussi ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brakes.a': "Oui, il est trop fin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brakes': "Les freins : contrôle deux fois", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.b': "Les freins gardent les gens en vie. Alors travaille calmement, et contrôle ton travail deux fois. Après des plaquettes ou des disques neufs, appuie quelques fois sur la pédale de frein avant que la voiture bouge : la première fois, la pédale descend souvent trop loin. Le liquide de frein est mauvais pour ta peau et pour la peinture : porte des gants, et essuie les gouttes tout de suite. Ne souffle pas la poussière de frein avec l’air comprimé : nettoie-la avec du nettoyant pour freins et un chiffon. Avant que la voiture parte, contrôle chaque feu, aussi les feux stop.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.p': "J’appuie quelques fois sur la pédale de frein.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.s': "Tu as monté des plaquettes de frein neuves. La voiture doit sortir. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.o1': "Tu appuies quelques fois sur la pédale de frein.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.o2': "Tu la sors tout de suite en roulant.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.o3': "Tu la pousses dehors sans contrôler.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.w': "Après des plaquettes neuves, la pédale peut descendre trop loin la première fois. Alors la voiture ne s’arrête pas.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.diagnosis': "Lire les pannes et le bon de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.diagnosecomputer': "l’appareil de diagnostic (il lit les pannes de la voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.waarschuwingslampje': "le voyant d’alerte (sur le tableau de bord)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkorder': "le bon de travail (ce qu’il faut faire sur la voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kentekenplaat': "la plaque d’immatriculation", // nieuw, nalezen // nagelezen AI 28 nov
    'w.autosleutel': "la clé de voiture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoelhoes': "la housse de siège (elle garde le siège propre)", // nieuw, nalezen // nagelezen AI 28 nov
    's.diagnosis.1': "Branche l’appareil de diagnostic.", // nieuw, nalezen // nagelezen AI 28 nov
    's.diagnosis.2': "Le voyant d’alerte est allumé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.diagnosis.3': "Mets une housse sur le siège.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.diagnosis.q': "Qu’est-ce qu’il faut faire sur cette voiture ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.diagnosis.a': "Regarde le bon de travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.diagnosis': "Traite la voiture comme si c’était la tienne", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.b': "Un client te donne sa voiture et sa clé. Prends soin des deux. Mets une housse sur le siège et un tapis par terre avant de monter. Fais seulement ce qui est sur le bon de travail. Tu trouves autre chose qui ne va pas ? Note-le et dis-le à ton responsable : c’est le client qui décide. Range la clé à sa place, avec son étiquette. N’utilise pas la radio, le téléphone ou les affaires dans la voiture. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.p': "Ce n’est pas sur le bon de travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.s': "Tu fais la vidange. Un pneu est presque lisse. Ce n’est pas sur le bon de travail. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.o1': "Tu le notes, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.o2': "Tu changes le pneu tout de suite.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.o3': "Tu ne dis rien : ce n’est pas ton travail.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.w': "C’est le client qui décide ce qui est fait et payé. Mais il doit savoir que le pneu est dangereux.", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang, two units each (23 November 2026).
    'u.mowing': "Tondre et tailler", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mowing': "Tondre la pelouse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gras': "l’herbe, la pelouse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.maaien': "tondre (couper l’herbe)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grasmaaier': "la tondeuse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zitmaaier': "la tondeuse autoportée (une tondeuse sur laquelle on s’assoit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bosmaaier': "la débroussailleuse (une machine à couper au bout d’un long manche)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gelaatsscherm': "la visière de protection", // nieuw, nalezen // nagelezen AI 28 nov
    's.mowing.1': "Tonds d’abord l’herbe le long du bord.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mowing.2': "L’herbe est trop mouillée. On tond demain.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mowing.3': "Mets ta visière de protection.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.q': "Je peux prendre la tondeuse autoportée ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.a': "Oui, mais enlève d’abord les pierres.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing': "Les pierres volent loin", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.b': "Une tondeuse ou une débroussailleuse peut projeter une pierre très loin et très fort. Alors marche d’abord sur l’herbe, et enlève les pierres, le verre et les branches. Porte ta visière de protection ou tes lunettes de sécurité, ta protection auditive et tes chaussures de sécurité. Garde les autres personnes loin de toi. Quelqu’un s’approche ? Arrête la machine. Ne mets jamais la main sous une tondeuse pendant que le moteur tourne : coupe le moteur, et attends que la lame ne bouge plus. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.p': "Vous pouvez rester à distance, s’il vous plaît ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.s': "Tu utilises la débroussailleuse. Un homme avec un chien marche vers toi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.o1': "Tu arrêtes la machine jusqu’à ce qu’il soit passé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.o2': "Tu continues : il te voit bien.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.o3': "Tu te tournes dans l’autre sens, et tu continues.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.w': "Une pierre lancée par une débroussailleuse peut blesser gravement quelqu’un, même de loin.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.pruning': "Tailler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeien': "tailler (couper des branches d’une plante)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeischaar': "le sécateur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tak': "la branche", // nieuw, nalezen // nagelezen AI 28 nov
    'w.struik': "le buisson, l’arbuste", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boom': "l’arbre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeizaag': "la scie d’élagage", // nieuw, nalezen // nagelezen AI 28 nov
    's.pruning.1': "Taille les buissons le long du chemin.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pruning.2': "Cette branche est morte. Coupe-la avec la scie.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pruning.3': "Mets les branches en tas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.q': "Quelles branches il faut couper ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a': "Il faut couper seulement les branches mortes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pruning': "Une coupe nette guérit le mieux", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.b': "Taille avec un sécateur bien aiguisé et propre. Une coupe nette guérit vite ; une branche arrachée tombe malade. Coupe juste au-dessus d’un bourgeon ou d’une petite branche, et ne laisse pas un long morceau. Enlève d’abord les branches mortes et cassées. Garde ton autre main loin des lames. Porte des gants : certaines plantes ont des épines, ou rendent ta peau rouge. Nettoie le sécateur après le travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.p': "Je dois couper où ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.s': "Ton sécateur ne coupe plus bien. Il arrache les branches. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.o1': "Tu demandes un sécateur bien aiguisé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.o2': "Tu tires plus fort sur la branche.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.o3': "Tu continues : c’est juste un buisson.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.w': "Un sécateur qui coupe mal arrache la branche. La plante tombe malade, et tu travailles plus dur.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hedge': "Tailler la haie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heg': "la haie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heggenschaar': "le taille-haie (une machine qui coupe une haie)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruiwagen': "la brouette", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hark': "le râteau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeiafval': "les déchets verts (les branches et les feuilles coupées)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeil': "la bâche (une grande toile en plastique)", // nieuw, nalezen // nagelezen AI 28 nov
    's.hedge.1': "Mets la bâche sous la haie.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hedge.2': "Coupe la haie bien droite.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hedge.3': "Emporte les déchets verts avec la brouette.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.q': "La haie doit rester à quelle hauteur ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a': "La haie doit rester à la hauteur de la corde, pas plus bas.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.hedge': "Cherche d’abord les nids", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.b': "Au printemps et en été, les oiseaux font des nids dans les haies et les buissons. Les nids que les oiseaux utilisent sont protégés. Alors regarde dans la haie avant de couper. Tu vois un nid avec des œufs ou des petits oiseaux ? Ne coupe pas à cet endroit, et dis-le à ton responsable. Tiens le taille-haie à deux mains. Tiens-toi bien sur le sol ou sur une bonne échelle, jamais sur une chaise ou un seau. Garde le câble derrière toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.p': "Il y a un nid ici.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.s': "Tu tailles une haie en mai. Tu vois un nid avec des petits oiseaux. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.o1': "Tu t’arrêtes à cet endroit, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.o2': "Tu coupes autour avec précaution.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.o3': "Tu enlèves le nid, et tu continues.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.w': "Les nids que les oiseaux utilisent sont protégés. C’est ton responsable qui décide ce qu’on fait avec cette partie de la haie.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.chainsaw': "La tronçonneuse et le souffleur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kettingzaag': "la tronçonneuse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stam': "le tronc (d’un arbre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaagbroek': "le pantalon anti-coupure (il arrête la chaîne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bladblazer': "le souffleur de feuilles", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bladeren': "les feuilles", // nieuw, nalezen // nagelezen AI 28 nov
    'w.jerrycan': "le jerrican (un bidon pour le carburant)", // nieuw, nalezen // nagelezen AI 28 nov
    's.chainsaw.1': "Mets ton pantalon anti-coupure.", // nieuw, nalezen // nagelezen AI 28 nov
    's.chainsaw.2': "Souffle les feuilles en tas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.chainsaw.3': "Fais le plein seulement quand le moteur est froid.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.q': "Je peux travailler avec la tronçonneuse ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a': "Pas encore. D’abord, tu suis une formation.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw': "La tronçonneuse, seulement avec une formation", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.b': "La tronçonneuse est un des outils les plus dangereux dans les espaces verts. Travaille avec seulement quand tu as suivi une formation, et que ton responsable dit que tu peux. Porte toujours un pantalon anti-coupure, un casque avec visière et protection auditive, des gants et des bottes de sécurité. Ne travaille jamais à la tronçonneuse sans personne avec toi. Tiens-la à deux mains, et ne scie jamais au-dessus de tes épaules. Avec un souffleur : ne souffle jamais vers des gens, des voitures ou des fenêtres ouvertes. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.p': "Je n’ai pas encore suivi de formation pour ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.s': "Un collègue dit : “Prends la tronçonneuse, c’est facile.” Tu n’as jamais suivi de formation. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.o1': "Tu dis que tu n’as pas encore suivi de formation.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.o2': "Tu essaies avec précaution, juste une fois.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.o3': "Tu la prends, et tu regardes d’abord une vidéo.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.w': "Une tronçonneuse peut te couper la jambe en une seconde. Sans formation, tu ne sais pas comment elle peut rebondir vers toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.planting': "Planter, désherber et la rue", // nieuw, nalezen // nagelezen AI 28 nov
    'l.weeding': "Désherber", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onkruid': "les mauvaises herbes (des plantes qui doivent partir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wieden': "désherber (arracher les mauvaises herbes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schoffel': "la binette", // nieuw, nalezen // nagelezen AI 28 nov
    'w.perk': "le massif de fleurs, le parterre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onkruidbrander': "le désherbeur thermique (il tue les mauvaises herbes avec la chaleur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wortel': "la racine (d’une plante)", // nieuw, nalezen // nagelezen AI 28 nov
    's.weeding.1': "Arrache les mauvaises herbes, avec la racine.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weeding.2': "Bine le parterre près de l’entrée.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weeding.3': "Attention : le désherbeur thermique est chaud.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.q': "C’est une mauvaise herbe ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a': "Non, c’est une plante. Laisse-la.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding': "Les mauvaises herbes : la racine doit partir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.b': "Une mauvaise herbe repousse quand la racine reste dans le sol. Alors arrache-la avec la racine, ou bine juste sous la surface de la terre. Travaille quand la terre est un peu mouillée : la racine sort alors facilement. N’utilise pas de produits à pulvériser contre les mauvaises herbes, sauf si tu as appris comment faire et que ton responsable le dit. Un désherbeur thermique est très chaud : garde-le loin de l’herbe sèche, des feuilles, des haies, des voitures et des poubelles. Ne le pose jamais pendant qu’il brûle. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.p': "C’est une mauvaise herbe ou une plante ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.s': "Tu utilises le désherbeur thermique. À côté du chemin, il y a une haie sèche. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.o1': "Tu arraches les mauvaises herbes à la main à cet endroit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.o2': "Tu brûles vite, et tu continues à marcher.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.o3': "Tu brûles, et tu regardes une fois derrière toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.w': "Une haie sèche prend feu vite. Un feu près des maisons ou des voitures est très dangereux.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.planting': "Planter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.planten': "planter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schep': "la pelle, la bêche", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plantgat': "le trou de plantation", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kluit': "la motte (la terre autour des racines)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.compost': "le compost", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boompaal': "le tuteur (un poteau qui tient un jeune arbre)", // nieuw, nalezen // nagelezen AI 28 nov
    's.planting.1': "Creuse un trou de plantation pour l’arbre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.planting.2': "Mets l’arbre bien droit, à côté du tuteur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.planting.3': "Donne beaucoup d’eau aux nouvelles plantes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.q': "Où va cette plante ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a': "Cette plante va au fond du parterre, près du mur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.planting': "Sous la terre : des câbles et des tuyaux", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.b': "Sous l’herbe et sous le trottoir, il y a souvent des câbles et des tuyaux : pour l’électricité, le gaz, l’eau et internet. Alors creuse avec précaution. Tu vois un ruban de couleur ou une plaque en plastique dans la terre, ou tu touches quelque chose de dur ? Arrête de creuser, et dis-le à ton responsable. Ne continue jamais à creuser en forçant. Soulève à deux un arbre lourd ou une grosse motte, avec les genoux pliés. Donne de l’eau à une nouvelle plante le jour même. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.p': "Je touche quelque chose de dur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.s': "Tu creuses un trou de plantation. Ta pelle touche un ruban en plastique rouge. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.o1': "Tu arrêtes de creuser, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.o2': "Tu continues à creuser avec précaution, à côté du ruban.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.o3': "Tu arraches le ruban, et tu continues.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.w': "Un ruban dans la terre prévient qu’il y a un câble ou un tuyau dessous. Un tuyau de gaz ou un câble électrique est très dangereux.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.roadside': "Travailler au bord de la route", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pion': "le cône de signalisation", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verkeer': "la circulation", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoep': "le trottoir (le chemin à côté de la route)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fietser': "le cycliste", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pijlwagen': "la remorque à flèche (une remorque avec une grande flèche qui prévient les conducteurs)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.berm': "l’accotement (l’herbe à côté de la route)", // nieuw, nalezen // nagelezen AI 28 nov
    's.roadside.1': "Mets ton gilet fluo. On travaille au bord de la route.", // nieuw, nalezen // nagelezen AI 28 nov
    's.roadside.2': "Mets les cônes derrière la camionnette.", // nieuw, nalezen // nagelezen AI 28 nov
    's.roadside.3': "Fais attention aux cyclistes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.q': "Je peux traverser maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a': "Non, attends. Un camion arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside': "Au bord de la route : sois visible, reste derrière les cônes", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.b': "Le travail au bord de la route est dangereux : des conducteurs regardent leur téléphone, ou roulent trop vite. Alors porte toujours ton gilet fluo, même pour un petit travail. Installe les cônes et les panneaux avant de commencer, et range-les en dernier. Gare la camionnette pour qu’elle te protège de la circulation. Reste derrière les cônes. Ne recule jamais sans regarder, et travaille face à la circulation quand tu peux. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.p': "D’abord, j’installe les cônes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.s': "Tu dois couper un petit buisson au bord de la route. Ça prend cinq minutes. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.o1': "Tu mets le gilet fluo, et tu installes les cônes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.o2': "Tu le fais vite, sans les cônes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.o3': "Tu demandes à un collègue de surveiller les voitures.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.w': "Un accident ne prend qu’une seconde. Cinq minutes sans cônes, c’est cinq minutes sans protection.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.litter': "Les déchets et le quartier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwerfafval': "les déchets sauvages (les déchets dans la rue)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grijper': "la pince à déchets (un bâton qui attrape les déchets)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vuilniszak': "le sac poubelle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherven': "les morceaux de verre (des morceaux coupants)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanhanger': "la remorque", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewoner': "l’habitant (quelqu’un qui vit ici)", // nieuw, nalezen // nagelezen AI 28 nov
    's.litter.1': "Ramasse les déchets avec la pince à déchets.", // nieuw, nalezen // nagelezen AI 28 nov
    's.litter.2': "Attention, il y a des morceaux de verre ici.", // nieuw, nalezen // nagelezen AI 28 nov
    's.litter.3': "Mets les sacs poubelle près de la remorque.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.q': "Quand est-ce que cet arbre sera taillé ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a': "Je ne sais pas. Demandez à la commune.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter': "Ne touche jamais une aiguille", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.b': "Dans les parcs et les buissons, tu trouves parfois une aiguille de seringue. Ne la ramasse jamais avec la main, même avec des gants. Utilise la pince à déchets, et mets l’aiguille dans une boîte ou une bouteille dure avec un couvercle, jamais dans un sac poubelle. Dis-le à ton responsable. Une aiguille t’a piqué la peau ? Lave la plaie avec beaucoup d’eau, et appelle tout de suite un médecin. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.p': "Il y a une aiguille ici.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.s': "Tu vois une aiguille dans l’herbe, à côté d’un banc. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.o1': "Tu la ramasses avec la pince à déchets.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.o2': "Tu la ramasses avec tes gants.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.o3': "Tu la mets dans le sac poubelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.w': "Une aiguille peut transmettre une maladie. Les gants n’arrêtent pas une aiguille, et une boîte dure protège les autres.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.frontdesk': "Accueil, courrier et réunions", // nieuw, nalezen // nagelezen AI 28 nov
    'l.reception': "À l’accueil", // nieuw, nalezen // nagelezen AI 28 nov
    'w.balie': "l’accueil, le comptoir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezoeker': "le visiteur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.intercom': "l’interphone (tu parles avec quelqu’un à la porte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorverbinden': "transférer (un appel)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toestel': "le poste (un numéro de téléphone à l’intérieur du bâtiment)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wachtruimte': "la salle d’attente", // nieuw, nalezen // nagelezen AI 28 nov
    's.reception.1': "Bonjour, je peux vous aider ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.reception.2': "Je vous transfère.", // nieuw, nalezen // nagelezen AI 28 nov
    's.reception.3': "Asseyez-vous dans la salle d’attente, s’il vous plaît.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.q': "J’ai rendez-vous avec Mme Jansen.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.a': "Un moment. Je l’appelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception': "Tu es le premier visage", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.b': "À l’accueil, tu es la première personne qu’un visiteur rencontre. Lève les yeux, souris et dis bonjour, même quand tu as beaucoup à faire au téléphone. Dis “u” aux visiteurs (c’est le “vous” poli). Réponds au téléphone avec le nom de l’entreprise et ton propre nom. Tu ne connais pas la réponse ? Dis-le, et trouve quelqu’un qui sait. Ne donne jamais les noms, les numéros de téléphone ou les bureaux du personnel à des gens que tu ne connais pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.p': "Bonjour, comment je peux vous aider ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.s': "Tu es au téléphone. Un visiteur arrive à l’accueil et attend. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.o1': "Tu lèves les yeux, et tu montres que tu arrives bientôt.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.o2': "Tu finis ton appel, sans lever les yeux.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.o3': "Tu raccroches tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.w': "Un visiteur qu’on a vu attend calmement. Un visiteur qu’on ne voit pas ne se sent pas le bienvenu.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.visitors': "Recevoir des visiteurs", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezoekerspasje': "le badge visiteur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lift': "l’ascenseur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.garderobe': "le vestiaire (là où tu accroches ton manteau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parkeerplaats': "la place de parking", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hal': "le hall (la grande pièce à l’entrée)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begeleiden': "accompagner (marcher avec quelqu’un jusqu’à un endroit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.visitors.1': "Vous pouvez écrire votre nom ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.visitors.2': "Voici votre badge visiteur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.visitors.3': "Je vous accompagne jusqu’à l’ascenseur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.q': "Où est-ce que je peux laisser mon manteau ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.a': "Vous pouvez laisser votre manteau au vestiaire, à côté de l’ascenseur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.visitors': "Chaque visiteur s’enregistre", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.b': "Chaque visiteur écrit son nom sur la liste, ou s’enregistre sur l’écran, et reçoit un badge visiteur. Comme ça, tu sais qui est dans le bâtiment. C’est important en cas d’incendie : tout le monde doit sortir, et quelqu’un vérifie la liste. À la fin de la visite, le visiteur rend le badge. Ne laisse pas entrer derrière toi des gens que tu ne connais pas : demande gentiment qui ils viennent voir. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.p': "Vous venez voir qui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.s': "Un homme entre derrière un collègue. Il n’a pas de badge. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.o1': "Tu lui demandes gentiment qui il vient voir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.o2': "Tu le laisses passer : il est entré avec quelqu’un du personnel.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.o3': "Tu appelles tout de suite la police.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.w': "En cas d’urgence, tu dois savoir qui est à l’intérieur. Et tous ceux qui entrent n’ont pas une raison d’être là.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mailroom': "Le courrier et les colis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postkamer': "le service courrier (la salle du courrier)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koerier': "le coursier (quelqu’un qui apporte des colis)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postvak': "le casier à courrier (une case pour le courrier, une par personne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.envelop': "l’enveloppe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afdeling': "le service (une partie de l’entreprise)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postkar': "le chariot à courrier", // nieuw, nalezen // nagelezen AI 28 nov
    's.mailroom.1': "Le coursier apporte un colis.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mailroom.2': "Mets les lettres dans le bon casier.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mailroom.3': "Ce colis est abîmé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.q': "Ce colis est pour qui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a': "Ce colis est pour le service Finances, au deuxième étage.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mailroom': "Le courrier est privé", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.b': "Le courrier et les colis sont privés. N’ouvre jamais une lettre ou un colis pour quelqu’un d’autre. Vérifie le nom et le service sur chaque envoi, et mets-le dans le bon casier. Quand un coursier apporte un colis, regarde-le avant de signer : il est abîmé ? Note-le. Un colis est bizarre : il sent, il fuit, ou il n’a pas d’expéditeur ? Ne l’ouvre pas, et dis-le à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.p': "Le carton est mouillé et cassé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.s': "Un coursier apporte un colis. Un coin est mouillé et déchiré. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.o1': "Tu notes les dégâts avant de signer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.o2': "Tu signes, et tu ne le dis à personne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.o3': "Tu l’ouvres, pour voir si tout est là.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.w': "Après ta signature, on dirait que le colis était en bon état. Alors personne ne paie les dégâts.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.meetingroom': "Préparer une salle de réunion", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vergaderzaal': "la salle de réunion", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beamer': "le projecteur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.whiteboard': "le tableau blanc", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thermoskan': "la thermos (elle garde le café chaud)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kopje': "la tasse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koffieautomaat': "la machine à café", // nieuw, nalezen // nagelezen AI 28 nov
    's.meetingroom.1': "Mets dix chaises autour de la table.", // nieuw, nalezen // nagelezen AI 28 nov
    's.meetingroom.2': "Prépare le café et le thé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.meetingroom.3': "Le projecteur ne marche pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.q': "La réunion commence à quelle heure ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a': "À dix heures. Fais en sorte que tout soit prêt.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom': "Tout est prêt avant le premier invité", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.b': "Une salle de réunion doit être prête avant que la première personne entre. Vérifie les chaises, la table, le projecteur et les câbles. Mets le café, le thé et l’eau, avec des tasses et du lait. Porte les boissons chaudes avec précaution, et jamais au-dessus des gens. Après la réunion, nettoie la table et rapporte tout. Ce que tu entends dans une salle de réunion, tu le gardes pour toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.p': "La salle est prête.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.s': "La réunion commence dans cinq minutes. Le projecteur ne marche pas. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.o1': "Tu le dis tout de suite à l’organisateur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.o2': "Tu attends : peut-être que personne n’en a besoin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.o3': "Tu laisses un mot sur la table.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.w': "Cinq minutes, c’est encore assez pour le réparer ou trouver une autre salle. Plus tard, tout le monde attend.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.maintenance': "Pannes, réparations et déménagement", // nieuw, nalezen // nagelezen AI 28 nov
    'l.faults': "Signaler une panne", // nieuw, nalezen // nagelezen AI 28 nov
    'w.melding': "le signalement (tu dis que quelque chose ne va pas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lekkage': "la fuite (de l’eau sort)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verwarming': "le chauffage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.airco': "la climatisation", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afvoer': "l’évacuation (le tuyau où l’eau s’en va)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verstopt': "bouché (plus rien ne passe)", // nieuw, nalezen // nagelezen AI 28 nov
    's.faults.1': "Je signale la panne.", // nieuw, nalezen // nagelezen AI 28 nov
    's.faults.2': "Il y a une fuite dans la cuisine.", // nieuw, nalezen // nagelezen AI 28 nov
    's.faults.3': "L’évacuation des toilettes est bouchée.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.q': "Pourquoi il fait si froid ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a': "Le chauffage est en panne. Le technicien vient demain.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults': "Signale-le, ne répare pas sans aide", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.b': "Tu vois quelque chose de cassé, comme une fuite, une lampe éteinte ou une porte qui ne ferme pas ? Signale-le, même si c’est petit : dans le système ou à ton responsable. Dis où c’est, ce que tu vois et depuis quand. Ne répare pas toi-même l’électricité, le gaz ou le chauffage. Ça sent le gaz ? N’utilise pas d’interrupteur ni de téléphone tout près, ouvre les fenêtres, fais sortir les gens, et appelle les secours dehors. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.p': "Je veux signaler une panne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.s': "De l’eau goutte du plafond dans le couloir. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.o1': "Tu le signales, et tu mets un seau dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.o2': "Tu attends : ça va peut-être s’arrêter tout seul.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.o3': "Tu ouvres le plafond pour regarder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.w': "Une petite fuite peut faire de gros dégâts. Un seau garde le sol sec, pour que personne ne glisse.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.repairs': "Les petites réparations", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vervangen': "remplacer (mettre un neuf à la place)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deurklink': "la poignée de porte", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scharnier': "la charnière", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gereedschapskist': "la boîte à outils", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rookmelder': "le détecteur de fumée", // nieuw, nalezen // nagelezen AI 28 nov
    'w.batterij': "la pile", // nieuw, nalezen // nagelezen AI 28 nov
    's.repairs.1': "Remplace la lampe dans le couloir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.repairs.2': "La poignée de porte bouge.", // nieuw, nalezen // nagelezen AI 28 nov
    's.repairs.3': "Prends l’escabeau, pas une chaise.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.q': "C’est le détecteur de fumée qui bipe ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.a': "Oui, la pile est presque vide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs': "Un escabeau, jamais une chaise", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.b': "Pour une lampe ou une étagère haute, utilise un escabeau, jamais une chaise, une table ou une caisse. Pose-le sur un sol plat, ouvre-le complètement, et ne monte pas sur la marche du haut. Éteins la lumière avant de changer une lampe, et laisse refroidir une vieille lampe. Fais seulement les réparations que tu as apprises. Range tes outils dans la boîte à outils quand tu as fini, pour que personne ne trébuche dessus. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.p': "Je vais chercher l’escabeau.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.s': "Une lampe est cassée dans le bureau. L’escabeau est à un autre étage. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.o1': "Tu vas chercher l’escabeau.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.o2': "Tu montes sur une chaise de bureau.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.o3': "Tu montes sur le bureau.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.w': "Une chaise peut rouler ou basculer. Une chute d’une chaise peut te blesser gravement.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.moving': "Déménager un poste de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verhuisdoos': "le carton de déménagement", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bureau': "le bureau (la table de travail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bureaustoel': "la chaise de bureau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkplek': "le poste de travail (le bureau où quelqu’un travaille)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kamernummer': "le numéro de bureau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plattegrond': "le plan (une carte du bâtiment)", // nieuw, nalezen // nagelezen AI 28 nov
    's.moving.1': "Écris le numéro de bureau sur chaque carton.", // nieuw, nalezen // nagelezen AI 28 nov
    's.moving.2': "Mets les cartons sur le diable.", // nieuw, nalezen // nagelezen AI 28 nov
    's.moving.3': "Vide le poste de travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.q': "Ce bureau doit aller où ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a': "Au bureau douze. Regarde le plan.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving': "Déménager : soulève bien, étiquette tout", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.b': "Déménager, c’est un travail lourd. Ne remplis pas trop un carton : les livres et les dossiers sont lourds. Soulève avec les genoux pliés et le dos droit, près de ton corps. Utilise le diable pour plusieurs cartons, et soulève un bureau à deux. Écris le nouveau numéro de bureau sur chaque carton, chaque chaise et chaque ordinateur. Débranche d’abord les câbles. Ne mets jamais de cartons dans un couloir ou devant une sortie de secours.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.p': "Tu peux m’aider à soulever ça ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.s': "Tu dois déplacer un bureau lourd. Ton collègue est en pause. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.o1': "Tu attends de l’aide, et vous le soulevez à deux.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.o2': "Tu le traînes sans aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.o3': "Tu le soulèves sans aide, très prudemment.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.w': "Un bureau lourd peut te faire mal au dos quand tu le soulèves sans aide. À deux, c’est facile et sans danger.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.closing': "Ouvrir et fermer le bâtiment", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sleutelbos': "le trousseau de clés", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afsluiten': "fermer à clé", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ronde': "la ronde (un tour devant chaque pièce)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.raam': "la fenêtre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmcode': "le code de l’alarme", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nachtslot': "le verrou de nuit (la serrure en plus pour la nuit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.closing.1': "Je fais la dernière ronde du bâtiment.", // nieuw, nalezen // nagelezen AI 28 nov
    's.closing.2': "Toutes les fenêtres sont fermées ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.closing.3': "Ferme la porte avec le verrou de nuit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.q': "Il y a encore quelqu’un à l’intérieur ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a': "Non, tout le monde est parti. Je ferme à clé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing': "Le code de l’alarme est secret", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.b': "À la fin de la journée, tu fais la dernière ronde. Vérifie qu’il ne reste personne à l’intérieur, que les fenêtres sont fermées et les lumières éteintes. Les sorties de secours restent libres. Garde les clés sur toi, jamais dans un tiroir. Le code de l’alarme est secret : ne le donne jamais à personne, même pas au téléphone. L’alarme se déclenche ? Suis les étapes de ton entreprise. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.p': "Je ne donne pas le code de l’alarme.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.s': "Quelqu’un appelle : “Je suis de la société d’alarme. Quel est ton code ?” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.o1': "Tu dis non, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.o2': "Tu donnes le code : il a l’air gentil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.o3': "Tu donnes seulement la moitié du code.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.w': "Une vraie société d’alarme ne demande pas ton code au téléphone. Un voleur, peut-être.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.guarding': "Rondes et contrôle d’accès", // nieuw, nalezen // nagelezen AI 28 nov
    'l.patrol': "La ronde", // nieuw, nalezen // nagelezen AI 28 nov
    'w.surveilleren': "surveiller (faire le tour et regarder)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaklamp': "la lampe de poche", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terrein': "le terrain (le terrain autour d’un bâtiment)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hek': "la clôture, le portail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inbraak': "le cambriolage (quelqu’un entre pour voler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.openstaan': "être ouvert (une porte ou une fenêtre qui devrait être fermée)", // nieuw, nalezen // nagelezen AI 28 nov
    's.patrol.1': "Je fais une ronde toutes les deux heures.", // nieuw, nalezen // nagelezen AI 28 nov
    's.patrol.2': "Le portail derrière le hangar est ouvert.", // nieuw, nalezen // nagelezen AI 28 nov
    's.patrol.3': "Prends ta lampe de poche.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.q': "Tu as vu quelque chose pendant ta ronde ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.a': "Oui. Une fenêtre était ouverte près de la porte de derrière.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol': "Regarde et signale, ne joue pas au héros", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.b': "Pendant ta ronde, tu regardes : les portes et les fenêtres sont fermées, la clôture est intacte, il y a quelqu’un qui ne devrait pas être là ? Note ce que tu vois, avec l’heure. Tu vois quelque chose de bizarre, comme une vitre cassée ou une personne la nuit ? N’entre pas sans quelqu’un avec toi. Appelle le poste de contrôle ou la police avec la radio ou le téléphone, et attends dans un endroit sûr. Ta propre sécurité passe en premier. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.p': "Je vois quelqu’un près de la clôture.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.s': "La nuit, tu vois une porte qui a été forcée. Tu entends du bruit à l’intérieur. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.o1': "Tu restes dehors, et tu appelles à l’aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.o2': "Tu entres vite, et tu regardes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.o3': "Tu cries à l’intérieur que tu arrives.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.w': "Un voleur à l’intérieur peut être dangereux. La police sait quoi faire ; ton travail, c’est de voir et de signaler.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.access': "Le contrôle d’accès", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slagboom': "la barrière (une barre en travers de la route qui se lève)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toegangspas': "la carte d’accès (une carte qui ouvre la porte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.legitimatie': "la pièce d’identité (un passeport ou une carte d’identité)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draaihek': "le tourniquet (une porte qui tourne, pour une personne à la fois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kenteken': "la plaque d’immatriculation (les lettres et les chiffres d’une voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toegang': "l’accès (tu as le droit d’entrer)", // nieuw, nalezen // nagelezen AI 28 nov
    's.access.1': "Je peux voir votre pièce d’identité ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.access.2': "Votre carte ne marche pas. Je passe un coup de fil.", // nieuw, nalezen // nagelezen AI 28 nov
    's.access.3': "J’ouvre la barrière.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.q': "Je peux entrer ? J’ai oublié ma carte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.a': { m: "Désolé, sans carte, vous ne pouvez pas entrer.", f: "Désolée, sans carte, vous ne pouvez pas entrer.", x: "Je regrette, sans carte, vous ne pouvez pas entrer." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.access': "Pas de carte, pas d’entrée", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.b': "À la barrière ou à l’accueil, tu contrôles qui entre. Tout le monde a besoin d’une carte, ou doit être sur la liste. Sois aimable, même quand quelqu’un est en colère ou pressé. Ne fais pas d’exception parce que quelqu’un dit qu’il est le chef : vérifie. Ne prête jamais ta propre carte à personne, et ne laisse jamais quelqu’un entrer derrière toi. Une carte perdue doit être signalée tout de suite. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.p': "Je peux voir votre carte ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.s': "Un homme en costume dit : “Je suis le nouveau directeur. Je n’ai pas encore de carte.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.o1': "Tu vérifies, avant de le laisser entrer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.o2': "Tu le laisses entrer : il a l’air important.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.o3': "Tu lui donnes ta propre carte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.w': "Tout le monde peut dire qu’il est le directeur. Une vérification rapide protège le bâtiment, et un vrai directeur va comprendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.cameras': "Les caméras et le poste de contrôle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meldkamer': "le poste de contrôle (là où des gens regardent les caméras et répondent aux appels)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beeldscherm': "l’écran", // nieuw, nalezen // nagelezen AI 28 nov
    'w.camerabeelden': "les images des caméras (ce que la caméra a filmé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inzoomen': "zoomer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewegingsmelder': "le détecteur de mouvement (il voit quand quelque chose bouge)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verdachte': "le suspect", // nieuw, nalezen // nagelezen AI 28 nov
    's.cameras.1': "Sur la caméra trois, je vois quelqu’un près de la clôture.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cameras.2': "Je zoome.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cameras.3': "Le poste de contrôle appelle la police.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.q': "Qu’est-ce que tu vois sur l’écran ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a': "Un homme près de la clôture. J’envoie un collègue.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras': "Les images des caméras sont privées", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.b': "Les caméras filment des gens : le personnel, les visiteurs et les passants. Ce que tu vois sur les écrans est privé. Regarde seulement pour ton travail, et ne filme jamais l’écran avec ton téléphone. N’envoie jamais d’images à des amis et ne les mets jamais sur internet. Il y a un incident ? Note la caméra et l’heure, et dis-le à ton responsable. C’est seulement ton entreprise qui décide qui reçoit les images, par exemple la police. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.p': "Je n’ai pas le droit de montrer ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.s': "Un collègue te demande de lui envoyer une vidéo drôle des caméras. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.o1': "Tu dis non : les images sont privées.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.o2': "Tu l’envoies, seulement à lui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.o3': "Tu filmes l’écran avec ton téléphone.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.w': "Les gens sur les images n’ont pas accepté d’être partagés. Envoyer les images peut te faire perdre ton travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.report': "La radio et le rapport", // nieuw, nalezen // nagelezen AI 28 nov
    'w.portofoon': "la radio, le talkie-walkie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rapport': "le rapport (ce qui s’est passé, par écrit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.incident': "l’incident (quelque chose qui s’est mal passé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tijdstip': "l’heure (quand quelque chose s’est passé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.logboek': "le registre (un cahier ou une appli où tu notes tout)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oproepen': "appeler (à la radio)", // nieuw, nalezen // nagelezen AI 28 nov
    's.report.1': "J’écris un rapport sur l’incident.", // nieuw, nalezen // nagelezen AI 28 nov
    's.report.2': "Il était quelle heure exactement ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.report.3': "Je ne t’entends pas bien. Répète.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.q': "Qu’est-ce qu’il faut mettre dans le rapport ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.a': "Ce qui s’est passé, où et à quelle heure.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report': "Écris-le tout de suite", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.b': "Écris un rapport juste après un incident, pendant que tu t’en souviens encore bien. Écris ce que tu as vu et entendu toi-même : ce qui s’est passé, où, à quelle heure, et qui était là. Écris des faits, pas ce que tu penses. À la radio, parle court et clair, et attends que l’autre personne ait fini. Dis qui tu es et où tu es. Un bon rapport aide la police, ton entreprise et toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.p': "Je le note tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.s': { m: "Après une nuit chargée, tu es très fatigué. Il y a eu un petit incident. Que fais-tu ?", f: "Après une nuit chargée, tu es très fatiguée. Il y a eu un petit incident. Que fais-tu ?", x: "Après une nuit chargée, tu as très sommeil. Il y a eu un petit incident. Que fais-tu ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.o1': "Tu écris le rapport avant de rentrer chez toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.o2': "Tu l’écris demain, après une bonne nuit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.o3': "Tu ne l’écris pas : c’était juste un petit incident.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.w': "Demain, tu oublies des détails. Un rapport sans heure ou sans lieu n’aide personne.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.incidents': "Les urgences et le magasin", // nieuw, nalezen // nagelezen AI 28 nov
    'l.evacuation': "L’incendie et l’évacuation", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandmelder': "le déclencheur d’alarme incendie (un boîtier rouge sur lequel tu appuies en cas de feu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandweer': "les pompiers", // nieuw, nalezen // nagelezen AI 28 nov
    'w.branddeur': "la porte coupe-feu (elle arrête le feu et la fumée)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandmeldcentrale': "la centrale d’alarme incendie (elle montre où est l’alarme)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontruimingsplan': "le plan d’évacuation (qui fait quoi quand tout le monde doit sortir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sirene': "la sirène", // nieuw, nalezen // nagelezen AI 28 nov
    's.evacuation.1': "Il y a une alarme incendie dans le hall deux.", // nieuw, nalezen // nagelezen AI 28 nov
    's.evacuation.2': "Garde les portes coupe-feu fermées.", // nieuw, nalezen // nagelezen AI 28 nov
    's.evacuation.3': "J’attends les pompiers à l’entrée.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.q': "Tout le monde est dehors ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a': "Non, il manque encore deux personnes de la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation': "Le feu : d’abord l’alarme, ensuite dehors", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.b': "Tu vois du feu ou de la fumée ? Appuie sur le déclencheur d’alarme incendie, ou appelle le 112. Ensuite, aide les gens à sortir par les sorties de secours, jamais par l’ascenseur. Ferme les portes derrière toi, mais ne les ferme pas à clé. Éteins un feu seulement quand il est petit et que tu as appris comment faire. Va au point de rassemblement, et compte qui est là. Accueille les pompiers à l’entrée, et dis-leur ce que tu sais. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.p': "Tout le monde dehors, au point de rassemblement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.s': "L’alarme incendie sonne. Un homme veut prendre l’ascenseur. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.o1': "Tu l’envoies vers l’escalier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.o2': "Tu le laisses faire : l’ascenseur est plus rapide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.o3': "Tu prends l’ascenseur avec lui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.w': "Pendant un incendie, l’ascenseur peut s’arrêter ou se remplir de fumée. L’escalier est le chemin sûr pour sortir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.firstaid': "Les premiers secours et le 112", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ehbo': "les premiers secours", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aed': "le défibrillateur, le DAE (un appareil qui aide un cœur qui s’est arrêté)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reanimeren': "réanimer (appuyer sur la poitrine pour sauver une vie)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewusteloos': "inconscient (la personne ne se réveille pas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ademen': "respirer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmnummer': "le numéro d’urgence (112)", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstaid.1': "Appelle le 112. Demande une ambulance.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstaid.2': "Va chercher le défibrillateur à l’accueil.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstaid.3': "Il ne respire pas. Je commence la réanimation.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.q': "Où est le défibrillateur ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a': "Le défibrillateur est à l’entrée, à côté de l’ascenseur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.firstaid': "Appelle le 112, réanime, va chercher le défibrillateur", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.b': "Quelqu’un tombe et ne réagit pas ? Appelle tout de suite le 112, ou demande à quelqu’un d’autre d’appeler. Regarde si la personne respire normalement. Sinon : commence la réanimation, et demande à quelqu’un d’aller chercher le défibrillateur. Le défibrillateur parle et te dit quoi faire ; tu ne peux pas te tromper. Continue jusqu’à ce que l’ambulance prenne le relais. Tu as suivi une formation aux premiers secours ? Dis-le à tes collègues, pour qu’ils sachent qui appeler.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.p': "Appelle le 112 et va chercher le défibrillateur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.s': "Un homme tombe dans le hall. Il ne bouge pas et il ne respire pas. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.o1': "Tu appelles le 112, et tu commences la réanimation.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.o2': "Tu attends pour voir s’il se réveille.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.o3': "Tu le soulèves, et tu le mets sur une chaise.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.w': "Quand le cœur s’arrête, chaque minute compte. La réanimation et un défibrillateur peuvent sauver une vie avant que l’ambulance arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shoplifting': "Le vol à l’étalage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.winkeldiefstal': "le vol à l’étalage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heterdaad': "en flagrant délit (tu le vois se passer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanhouden': "retenir quelqu’un (jusqu’à ce que la police arrive)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.detectiepoortje': "le portique antivol (il bipe à la porte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmlabel': "l’étiquette antivol (elle fait biper le portique)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verstoppen': "cacher", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoplifting.1': "Le portique bipe à la sortie.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoplifting.2': "Je l’ai pris sur le fait.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoplifting.3': "Je le retiens jusqu’à ce que la police arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.q': "Je peux fouiller son sac ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a': "Non. C’est la police qui fait ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting': "Le vol à l’étalage : regarde, signale, pas de violence", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.b': "Tu as vu quelqu’un voler ? Reste calme, et appelle tout de suite la police. Certains magasins laissent un agent retenir un voleur jusqu’à ce que la police arrive ; d’autres disent : seulement regarder, signaler et retenir à quoi la personne ressemble. Ne frappe jamais et ne donne jamais de coups de pied, et ne tiens jamais quelqu’un par le cou. Ne fouille jamais une personne, ses poches ou son sac : c’est le travail de la police. Note ce que tu as vu, et garde les images des caméras. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.p': "Vous pouvez venir avec moi, s’il vous plaît ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.s': "Tu as vu une femme mettre une bouteille dans son sac. Elle sort. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.o1': "Tu l’arrêtes calmement, et tu appelles la police.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.o2': "Tu fouilles vite son sac à la porte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.o3': "Tu la pousses fort par terre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.w': "Fouiller une personne, c’est le travail de la police, et la violence peut blesser quelqu’un et te mettre en difficulté.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.aggression': "Les personnes difficiles", // nieuw, nalezen // nagelezen AI 28 nov
    'w.agressie': "l’agressivité (un comportement en colère, violent)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schelden': "insulter quelqu’un", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kalmeren': "se calmer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afstand': "la distance", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisverbod': "l’interdiction d’entrer (tu ne peux plus entrer ici)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bodycam': "la caméra-piéton (une petite caméra sur ton uniforme)", // nieuw, nalezen // nagelezen AI 28 nov
    's.aggression.1': "Calmez-vous, monsieur. Je veux vous aider.", // nieuw, nalezen // nagelezen AI 28 nov
    's.aggression.2': "Garde tes distances et reste calme.", // nieuw, nalezen // nagelezen AI 28 nov
    's.aggression.3': "Vous avez une interdiction d’entrer. Vous devez partir maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.q': "Pourquoi je ne peux pas entrer ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a': "Vous avez une interdiction d’entrer ici.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression': "Reste calme, garde tes distances", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.b': "Une personne en colère se calme plus vite quand tu restes calme. Parle lentement et doucement, et dis “u” à la personne. Garde la longueur d’un bras ou plus entre vous, et garde une sortie derrière toi. Ne touche pas la personne et ne crie pas à ton tour. Ça devient dangereux ? Recule, et appelle un collègue ou la police. Ensuite, note ce qui s’est passé. Après un incident grave, parles-en avec quelqu’un. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.p': "Calmez-vous. Je veux vous aider.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.s': "Un homme crie sur toi et vient très près. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.o1': "Tu recules, et tu parles calmement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.o2': "Tu cries plus fort que lui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.o3': "Tu le pousses loin de toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.w': "Des mots calmes et de l’espace font baisser la tension. Crier ou pousser rend tout pire.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.foodhygiene': "L’hygiène et le froid", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hygienelock': "Le sas d’hygiène", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hygienesluis': "le sas d’hygiène (la pièce où tu te laves avant d’entrer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.baardnetje': "le cache-barbe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laarzenwasser': "le lave-bottes (des brosses qui nettoient tes bottes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.desinfecteren': "désinfecter (tuer les microbes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkjas': "la blouse de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bacterie': "le microbe, la bactérie", // nieuw, nalezen // nagelezen AI 28 nov
    's.hygienelock.1': "Lave-toi les mains et désinfecte-les.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hygienelock.2': "Mets ta charlotte et ton cache-barbe.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hygienelock.3': "Passe dans le lave-bottes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.q': "Je peux garder ma montre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a': "Non, tous les bijoux s’enlèvent.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock': "Propre pour entrer, à chaque fois", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.b': "Dans une usine alimentaire, c’est toi le plus grand danger pour la nourriture : les microbes viennent de tes mains, de tes cheveux et de tes vêtements. Alors passe par le sas d’hygiène chaque fois que tu entres, aussi après une pause ou les toilettes. Charlotte sur la tête, cache-barbe si tu as une barbe, vêtements de travail propres, tous les bijoux enlevés. Lave-toi les mains avec du savon, sèche-les et désinfecte-les. Tu es malade, avec de la diarrhée ou des vomissements ? Dis-le à ton responsable avant de commencer. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.p': "J’ai la diarrhée. Je peux travailler aujourd’hui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.s': "Tu reviens des toilettes. Ton collègue dit : “Saute le sas, on a beaucoup de travail.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.o1': "Tu passes quand même par le sas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.o2': "Tu le sautes, juste cette fois.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.o3': "Tu mets seulement des gants neufs.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.w': "Les microbes des toilettes peuvent rendre beaucoup de clients malades. Quelques minutes dans le sas l’empêchent.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.allergens': "Les allergènes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.allergeen': "l’allergène (un aliment qui rend certaines personnes très malades)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.noten': "les noix (les fruits à coque)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pinda': "la cacahuète", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gluten': "le gluten (dans le blé, donc dans le pain et les gâteaux)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sesam': "le sésame (des petites graines, par exemple sur le pain)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruisbesmetting': "la contamination croisée (quelque chose entre dans un aliment où il ne doit pas être)", // nieuw, nalezen // nagelezen AI 28 nov
    's.allergens.1': "Ce produit contient des fruits à coque.", // nieuw, nalezen // nagelezen AI 28 nov
    's.allergens.2': "Regarde sur l’étiquette quels allergènes il y a dedans.", // nieuw, nalezen // nagelezen AI 28 nov
    's.allergens.3': "Nettoie bien tout après les cacahuètes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.q': "Ce bac peut aller avec les autres ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a': "Non, il y a des fruits à coque dedans.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens': "Une trace suffit", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.b': "Pour certaines personnes, une toute petite quantité de fruits à coque, de cacahuète, de lait, d’œuf, de gluten ou de sésame peut mettre la vie en danger. C’est pour ça que l’étiquette doit dire exactement ce qu’il y a dans un produit. Garde les allergènes à part : leurs propres bacs, leurs propres outils et leurs propres couleurs. Après un produit avec un allergène, la ligne est nettoyée avant le produit suivant. Ne remplace jamais un ingrédient par un autre, même quand il a l’air pareil. Tu as un doute ? Demande. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.p': "Il y a des fruits à coque là-dedans ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.s': "Il n’y a plus d’amandes. Un collègue dit : “Prends des noisettes, personne ne va le remarquer.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.o1': "Tu dis non, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.o2': "Tu les prends : des noix, c’est des noix.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.o3': "Tu les prends, et tu ne changes rien sur l’étiquette.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.w': "L’étiquette doit dire ce qu’il y a dedans. Un mauvais fruit à coque peut rendre très malade une personne allergique.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.coldroom': "La chambre froide et le congélateur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.temperatuur': "la température", // nieuw, nalezen // nagelezen AI 28 nov
    'w.graden': "les degrés (°C)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bevroren': "congelé", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontdooien': "décongeler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koelketen': "la chaîne du froid (la nourriture reste froide tout le long du chemin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thermokleding': "les vêtements thermiques (des vêtements chauds pour le froid)", // nieuw, nalezen // nagelezen AI 28 nov
    's.coldroom.1': "Il fait moins dix-huit degrés dans la chambre de congélation.", // nieuw, nalezen // nagelezen AI 28 nov
    's.coldroom.2': "Mets tout de suite la viande dans la chambre froide.", // nieuw, nalezen // nagelezen AI 28 nov
    's.coldroom.3': "Écris la température sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.q': "Pourquoi la chambre froide bipe ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a': "La porte est ouverte. Ferme-la vite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom': "Travail au froid : habille-toi chaudement, garde le froid", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.b': "La nourriture doit rester froide tout le long du chemin : du camion à la chambre froide, jusqu’au magasin. Alors range tout de suite les produits froids, et garde fermées les portes de la chambre froide et du congélateur. Contrôle la température et note-la. Dans le congélateur, porte tes vêtements thermiques, des gants et un bonnet, et prends une pause au chaud à temps. Assure-toi que tu peux toujours ouvrir la porte de l’intérieur. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.p': "Il fait trop chaud ici. Le froid ne marche pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.s': "Le thermomètre de la chambre froide montre un chiffre beaucoup plus haut que d’habitude. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.o1': "Tu le dis tout de suite à ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.o2': "Tu attends : ça va refroidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.o3': "Tu écris le chiffre normal sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.w': "Trop chaud, ça veut dire que les microbes se multiplient. C’est ton responsable qui décide si la nourriture est encore sûre.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.foreignbody': "Le verre, le métal et le plastique dans la nourriture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.metaaldetector': "le détecteur de métaux", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glasbreuk': "le bris de verre (du verre qui s’est cassé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.splinter': "l’éclat (un petit morceau coupant)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vreemdvoorwerp': "le corps étranger (quelque chose dans la nourriture qui ne doit pas y être)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vervuild': "contaminé (quelque chose de sale est entré dedans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ploegleider': "le chef de poste", // nieuw, nalezen // nagelezen AI 28 nov
    's.foreignbody.1': "Le détecteur de métaux bipe. Arrête la ligne.", // nieuw, nalezen // nagelezen AI 28 nov
    's.foreignbody.2': "Du verre s’est cassé à la ligne deux.", // nieuw, nalezen // nagelezen AI 28 nov
    's.foreignbody.3': "Mets le produit dans le bac des rebuts.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.q': "Qu’est-ce que je fais avec ce bout de plastique ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a': "Montre-le au chef de poste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody': "Quelque chose dans la nourriture ? Arrête et signale", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.b': "Du verre, du métal, du plastique, un pansement ou un cheveu ne doivent jamais finir dans la nourriture. Le détecteur de métaux bipe, ou tu trouves quelque chose de bizarre ? Mets le produit de côté, et dis-le au chef de poste. Du verre s’est cassé ? Arrête la ligne à côté : c’est le chef de poste qui décide ce qui doit être jeté. Utilise seulement des pansements bleus, pour qu’on les voie facilement. N’emporte jamais de verre, de stylos ou d’objets non fixés dans l’atelier. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.p': "J’ai trouvé quelque chose dans le produit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.s': "Une lampe en verre se casse au-dessus de la ligne. Les produits continuent d’avancer. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.o1': "Tu arrêtes la ligne, et tu appelles le chef de poste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.o2': "Tu enlèves le verre que tu vois.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.o3': "Tu continues : le détecteur trouve le verre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.w': "Un détecteur de métaux ne trouve pas le verre. De petits morceaux que tu ne vois pas peuvent blesser gravement un client.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.foodline': "La ligne de production", // nieuw, nalezen // nagelezen AI 28 nov
    'l.cutting': "Découper et peser", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitbenen': "désosser (enlever les os de la viande)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fileren': "fileter (couper du poisson ou de la viande en morceaux plats)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.portie': "la portion", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wegen': "peser", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gewicht': "le poids", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snijplank': "la planche à découper", // nieuw, nalezen // nagelezen AI 28 nov
    's.cutting.1': "Pèse chaque portion.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cutting.2': "Le poids est trop bas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cutting.3': "Aiguise ton couteau avant de commencer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.q': "Il faut mettre combien dans un bac ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a': "Cinq cents grammes. Regarde la balance.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting': "Couteau aiguisé, main en sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.b': "Un couteau aiguisé est plus sûr qu’un couteau qui coupe mal : tu as besoin de moins de force, alors il glisse moins. Porte toujours ton gant anti-coupure sur l’autre main. Coupe en t’éloignant de ton corps. Pose un couteau à plat sur la planche, jamais dans un évier ou sous de la viande. N’essaie pas d’attraper un couteau qui tombe : recule. Porte un couteau la pointe vers le bas, près de ta jambe. Même une petite coupure doit être couverte et signalée.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.p': "Mon couteau ne coupe plus.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.s': "Ton couteau glisse de ta main et tombe. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.o1': "Tu recules, et tu le laisses tomber.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.o2': "Tu l’attrapes vite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.o3': "Tu l’arrêtes avec ton pied.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.w': "Un couteau qui tombe coupe profondément quand tu l’attrapes. Par terre, il ne peut faire de mal à personne.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.labels': "Emballer et étiqueter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.etiketteren': "étiqueter (mettre des étiquettes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lotnummer': "le numéro de lot (un numéro pour un groupe de produits)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vacuum': "emballé sous vide (tout l’air est sorti)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schaal': "la barquette (un plat pour la nourriture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.printer': "l’imprimante", // nieuw, nalezen // nagelezen AI 28 nov
    'w.omdoos': "le carton extérieur (le grand carton autour des petits paquets)", // nieuw, nalezen // nagelezen AI 28 nov
    's.labels.1': "Vérifie que la date sur l’étiquette est juste.", // nieuw, nalezen // nagelezen AI 28 nov
    's.labels.2': "Ce paquet n’est pas sous vide. Emballe-le à nouveau.", // nieuw, nalezen // nagelezen AI 28 nov
    's.labels.3': "Écris le numéro de lot sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.q': "Quelle date il faut mettre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a': "Dans dix jours. Regarde la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels': "Une mauvaise étiquette est dangereuse", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.b': "L’étiquette dit au client ce qu’il y a dedans, combien ça pèse et jusqu’à quand c’est bon. Une mauvaise date ou une mauvaise étiquette peut rendre des gens malades, par exemple quand il manque un allergène. Alors contrôle les premières étiquettes de chaque nouvelle série : le produit, la date et le numéro de lot. Quelque chose ne va pas ? Arrête, et dis-le à ton responsable. Les produits avec une mauvaise étiquette sont mis de côté, jamais vendus. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.p': "L’étiquette n’est pas bonne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.s': "Tu vois que la date sur les étiquettes est une semaine trop tard. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.o1': "Tu arrêtes d’emballer, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.o2': "Tu continues : une semaine, ce n’est pas grave.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.o3': "Tu changes la date avec un stylo.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.w': "Avec une mauvaise date, des gens peuvent manger de la nourriture qui n’est plus sûre. Mieux vaut arrêter maintenant que la rappeler plus tard.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.linecleaning': "Nettoyer la ligne", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuim': "la mousse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hogedrukspuit': "le nettoyeur haute pression", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naspoelen': "rincer (laver avec de l’eau propre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.demonteren': "démonter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.borstel': "la brosse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.restjes': "les restes (des petits morceaux de nourriture)", // nieuw, nalezen // nagelezen AI 28 nov
    's.linecleaning.1': "Éteins d’abord la machine.", // nieuw, nalezen // nagelezen AI 28 nov
    's.linecleaning.2': "Mets la mousse sur le tapis.", // nieuw, nalezen // nagelezen AI 28 nov
    's.linecleaning.3': "Ensuite, rince tout à l’eau propre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.q': "Le tapis est déjà propre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a': "Pas encore. Je dois encore le rincer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning': "Coupe le courant avant de nettoyer", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.b': "Ne nettoie jamais une machine qui tourne. Éteins-la, et assure-toi que personne ne peut la remettre en marche : suis les étapes de ton entreprise. Porte les bons gants, les bonnes lunettes et les bonnes bottes : les produits de nettoyage peuvent brûler ta peau et tes yeux. Ne mélange jamais des produits. Enlève d’abord les restes, puis mets la mousse, frotte et rince. Ne mets pas d’eau sur les boîtiers électriques ou les prises. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.p': "La machine est éteinte ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.s': "De la viande est coincée dans le tapis. La machine tourne encore. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.o1': "Tu l’éteins d’abord, puis tu l’enlèves.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.o2': "Tu la tires vite avec ta main.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.o3': "Tu la fais sortir avec un couteau.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.w': "Un tapis qui tourne peut attraper ta main en une seconde. L’éteindre ne prend qu’un instant.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.haccp': "Contrôler et noter (HACCP)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.controlepunt': "le point de contrôle (une étape où tu dois contrôler quelque chose)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kerntemperatuur': "la température à cœur (la température à l’intérieur de l’aliment)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.prikthermometer': "le thermomètre à sonde (tu le piques dans l’aliment)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwijking': "l’écart (quelque chose n’est pas comme il faut)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steekproef': "le contrôle par échantillon (tu testes quelques produits)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwaliteitsdienst': "le service qualité (QA)", // nieuw, nalezen // nagelezen AI 28 nov
    's.haccp.1': "Mesure la température à cœur avec le thermomètre à sonde.", // nieuw, nalezen // nagelezen AI 28 nov
    's.haccp.2': "Écris tout sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    's.haccp.3': "Quelque chose ne va pas ? Signale-le tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.q': "Pourquoi je dois tout noter ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a': "Comme ça, on sait que la nourriture est sûre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp': "HACCP : contrôle, note, signale", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.b': "Chaque entreprise alimentaire travaille avec un plan de sécurité alimentaire (HACCP). Il dit à quelles étapes tu dois contrôler quelque chose, comme la température de la chambre froide ou la température à cœur de la viande cuite. Tu contrôles, tu notes, et tu signes. Écris ce que tu as vraiment mesuré, même quand ce n’est pas bon. Un mauvais chiffre n’est pas ta faute, mais le cacher est dangereux. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.p': "La température est trop haute.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.s': "Tu as oublié de mesurer à dix heures. Ton collègue dit : “Écris juste un bon chiffre.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.o1': "Tu mesures maintenant, et tu écris l’heure réelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.o2': "Tu écris un bon chiffre pour dix heures.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.o3': "Tu laisses la ligne vide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.w': "La liste doit montrer ce qui s’est vraiment passé. Un chiffre inventé cache un problème qui peut rendre des gens malades.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.collection': "La collecte des déchets", // nieuw, nalezen // nagelezen AI 28 nov
    'l.binlorry': "Le camion-poubelle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vuilniswagen': "le camion-poubelle, la benne à ordures", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kliko': "la poubelle à roulettes (une poubelle sur roues)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kieplift': "le lève-conteneur (il soulève la poubelle et la vide)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.treeplank': "le marchepied (une marche à l’arrière du camion)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijplaatsing': "les déchets en plus (des sacs posés à côté de la poubelle)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ophaaldag': "le jour de collecte", // nieuw, nalezen // nagelezen AI 28 nov
    's.binlorry.1': "Mets la poubelle à roulettes sur le lève-conteneur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.binlorry.2': "Il y a des sacs à côté du conteneur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.binlorry.3': "La poubelle à roulettes est trop lourde. Laisse-la.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.q': "Je peux monter à l’arrière ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a': "Non, tu montes dans la cabine.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry': "Sois visible, et roule à l’intérieur", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.b': "Porte tes vêtements haute visibilité à chaque tournée. Monte et descends du côté du trottoir, jamais du côté de la circulation. Roule dans la cabine, pas à l’arrière du camion : seulement quand ton entreprise le permet clairement, et jamais quand il recule ou roule vite. Reste loin du lève-conteneur pendant qu’il bouge. Une poubelle est trop lourde, ou quelque chose dépasse ? Laisse-la, et signale-le. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.p': "Cette poubelle à roulettes est trop lourde.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.s': "La rue suivante est très proche. Le chauffeur dit : “Monte sur le marchepied.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.o1': "Tu montes quand même dans la cabine.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.o2': "Tu montes sur le marchepied : c’est tout près.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.o3': "Tu marches derrière le camion.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.w': "Tomber d’un camion qui roule est un des plus grands dangers de ce travail. Dans la cabine, tu es en sécurité.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.reversing': "Reculer en sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achteruitrijden': "reculer (rouler en marche arrière)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dodehoek': "l’angle mort (là où le conducteur ne peut pas te voir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanwijzer': "le guide (la personne qui guide le conducteur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oogcontact': "le contact visuel", // nieuw, nalezen // nagelezen AI 28 nov
    'w.piepen': "biper", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cabine': "la cabine (là où le conducteur est assis)", // nieuw, nalezen // nagelezen AI 28 nov
    's.reversing.1': "Ne te mets jamais derrière le camion.", // nieuw, nalezen // nagelezen AI 28 nov
    's.reversing.2': "Je ne te vois pas dans le rétroviseur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.reversing.3': "Garde le contact visuel avec le chauffeur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.q': "Tu peux m’aider à reculer ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a': "Oui, je suis à gauche. Regarde dans ton rétroviseur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing': "Jamais derrière un camion qui recule", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.b': "Beaucoup d’accidents avec les camions-poubelles arrivent quand ils roulent en marche arrière. Le chauffeur ne peut pas voir juste derrière le camion : c’est l’angle mort. Alors ne reste jamais et ne marche jamais derrière un camion qui peut reculer. Guide le chauffeur depuis le côté, là où vous pouvez vous voir dans le rétroviseur. Plus de contact visuel ? Le chauffeur s’arrête. Mettez-vous d’accord sur des signes clairs avant de commencer. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.p': "Stop ! Je ne te vois plus.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.s': "Le camion recule. Tu passes derrière pour prendre un sac. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.o1': "Tu attends que le camion soit arrêté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.o2': "Tu marches vite : c’est juste une seconde.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.o3': "Tu fais signe au chauffeur, et tu y vas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.w': "Un chauffeur ne peut pas te voir derrière le camion. Une seconde suffit pour un accident.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.wastesorting': "Trier les déchets", // nieuw, nalezen // nagelezen AI 28 nov
    'w.papier': "le papier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plastic': "le plastique", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gft': "les déchets organiques (les fruits, les légumes et les plantes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.restafval': "les ordures ménagères (ce qui ne peut pas être trié)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.karton': "le carton", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blik': "la canette, la boîte de conserve", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesorting.1': "Le verre va dans le conteneur à verre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesorting.2': "Ça, c’est pour les ordures ménagères.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesorting.3': "Plie le carton à plat.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.q': "Une boîte à pizza, ça va où ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.a': "Avec le papier. Retire d’abord la nourriture.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting': "Bien trier évite du travail", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.b': "Les déchets triés peuvent être réutilisés : le papier redevient du papier, le verre redevient du verre. Mais une seule mauvaise chose peut gâcher tout un chargement. Alors regarde dans la poubelle avant de la vider. Quelque chose n’a rien à faire là, comme un sac d’ordures ménagères dans le papier ? Laisse la poubelle, ou suis les règles de ton entreprise. Ce qui va où change d’une commune à l’autre : apprends les règles de ta région. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.p': "Ça n’a rien à faire ici.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.s': "Une poubelle à papier est pleine de sacs poubelle noirs. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.o1': "Tu la laisses, et tu le signales.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.o2': "Tu la vides avec le papier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.o3': "Tu sors les sacs à la main.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.w': "Des ordures dans le papier gâchent tout le chargement. Les sacs peuvent aussi contenir des choses coupantes ou sales.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.wastesafety': "Les objets coupants et soulever", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snijwond': "la coupure (une blessure faite par quelque chose de coupant)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.prikken': "piquer (une pointe entre dans ta peau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naald': "l’aiguille", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherp': "coupant, pointu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rugpijn': "le mal de dos", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tetanusprik': "le vaccin contre le tétanos (une piqûre contre une maladie qui vient de la saleté dans une plaie)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesafety.1': "Ne tiens jamais un sac par le dessous.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesafety.2': "Attention, il y a du verre dans ce sac.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesafety.3': { m: "Je me suis piqué avec une aiguille.", f: "Je me suis piquée avec une aiguille.", x: "Je me suis fait piquer par une aiguille." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.q': { m: "Je me suis coupé. Qu’est-ce que je dois faire ?", f: "Je me suis coupée. Qu’est-ce que je dois faire ?", x: "Je me suis fait une coupure. Qu’est-ce que je dois faire ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a': "Lave bien la plaie. Et dis-le-moi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety': "Ne serre jamais un sac", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.b': { m: "Un sac poubelle peut contenir du verre, des couteaux ou des aiguilles. Alors ne presse jamais un sac contre ton corps, ne le serre jamais, et ne le porte jamais contre ta jambe : tiens-le par le haut, loin de toi. Porte tes gants. Soulève avec les genoux pliés et le dos droit, et pousse une poubelle, ne la porte pas. Quelque chose t’a piqué ou coupé ? Lave bien la plaie à l’eau, et dis-le à ton responsable le jour même.", f: "Un sac poubelle peut contenir du verre, des couteaux ou des aiguilles. Alors ne presse jamais un sac contre ton corps, ne le serre jamais, et ne le porte jamais contre ta jambe : tiens-le par le haut, loin de toi. Porte tes gants. Soulève avec les genoux pliés et le dos droit, et pousse une poubelle, ne la porte pas. Quelque chose t’a piquée ou coupée ? Lave bien la plaie à l’eau, et dis-le à ton responsable le jour même.", x: "Un sac poubelle peut contenir du verre, des couteaux ou des aiguilles. Alors ne presse jamais un sac contre ton corps, ne le serre jamais, et ne le porte jamais contre ta jambe : tiens-le par le haut, loin de toi. Porte tes gants. Soulève avec les genoux pliés et le dos droit, et pousse une poubelle, ne la porte pas. Tu as une piqûre ou une coupure ? Lave bien la plaie à l’eau, et dis-le à ton responsable le jour même." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.p': { m: "Je me suis piqué.", f: "Je me suis piquée.", x: "Je me suis fait une piqûre." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.s': "Un sac se déchire. Tu vois une aiguille dedans. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.o1': "Tu ne la touches pas, et tu le signales.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.o2': "Tu la ramasses avec tes gants.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.o3': "Tu la remets dans le sac.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.w': "Les gants n’arrêtent pas une aiguille. Une aiguille peut transmettre une maladie.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.recycling': "La déchetterie", // nieuw, nalezen // nagelezen AI 28 nov
    'l.yard': "À la déchetterie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.milieustraat': "la déchetterie (là où les gens apportent les gros déchets ou les déchets spéciaux)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grofvuil': "les encombrants (les grosses choses, comme un canapé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.puin': "les gravats (des pierres et des briques cassées)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.matras': "le matelas", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weegbrug': "le pont-bascule (une balance pour les voitures et les camions)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afvalpas': "la carte de déchetterie (les habitants la montrent à l’entrée)", // nieuw, nalezen // nagelezen AI 28 nov
    's.yard.1': "Les gravats vont dans le conteneur quatre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.yard.2': "Je peux voir votre carte de déchetterie ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.yard.3': "Passez d’abord sur le pont-bascule.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.q': "Ce matelas va où ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a': "Ce matelas va dans le conteneur pour les encombrants, au fond.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yard': "Aide, mais garde la déchetterie sûre", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.b': "À la déchetterie, tu dis aux visiteurs où vont leurs déchets, et tu vérifies qu’ils sont bien triés. Sois aimable : beaucoup de gens ne viennent que quelques fois par an et ne connaissent pas les règles. Garde les enfants et les visiteurs loin des machines et du bord des conteneurs hauts. Soulève les choses lourdes à deux, ou laisse le visiteur porter ses propres affaires. Quelqu’un apporte quelque chose que tu ne connais pas ? Demande avant que ça entre dans le conteneur. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.p': "Ça va dans le conteneur quatre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.s': "Un homme veut jeter un sac plein dans le conteneur à bois. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.o1': "Tu demandes ce qu’il y a dans le sac.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.o2': "Tu le laisses faire : ce sont ses déchets.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.o3': "Tu le jettes pour lui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.w': "Une seule mauvaise chose peut gâcher un conteneur plein. Une question aimable garde les déchets propres.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hazardous': "Les déchets chimiques", // nieuw, nalezen // nagelezen AI 28 nov
    'w.chemischafval': "les déchets chimiques (des déchets dangereux, comme la peinture et l’huile)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spuitbus': "la bombe aérosol", // nieuw, nalezen // nagelezen AI 28 nov
    'w.asbest': "l’amiante (un matériau dangereux dans les vieux bâtiments)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lekken': "fuir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gevarensymbool': "le pictogramme de danger (un dessin qui avertit d’un danger)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vat': "le fût, le tonneau", // nieuw, nalezen // nagelezen AI 28 nov
    's.hazardous.1': "Mets la peinture avec les déchets chimiques.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hazardous.2': "Cette bouteille fuit. Prends-la avec des gants.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hazardous.3': "L’amiante doit être bien emballé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.q': "Qu’est-ce qu’il y a dans cette bouteille ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a': "Je ne sais pas. Mets-la de côté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous': "Inconnu ? N’ouvre pas, ne sens pas", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.b': "Les déchets chimiques, comme la peinture, l’huile, les produits de nettoyage, les piles et les bombes aérosol, peuvent brûler, empoisonner ou exploser. Cherche les pictogrammes de danger. Porte des gants et des lunettes de sécurité. N’ouvre jamais une bouteille pour sentir ce qu’il y a dedans, et ne mélange jamais des produits. Garde une bouteille qui fuit debout, et mets-la dans un bac. L’amiante peut seulement entrer quand il est bien emballé : ne le casse jamais, et ne le sors pas de son emballage. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.p': "Qu’est-ce qu’il y a là-dedans ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.s': "Une femme apporte une bouteille sans étiquette. Elle sent fort. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.o1': "Tu la mets à part, et tu le dis à ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.o2': "Tu l’ouvres, et tu sens ce que c’est.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.o3': "Tu la vides dans le fût de peinture.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.w': "Des produits inconnus peuvent réagir avec d’autres. Ton responsable sait où ça peut aller sans danger.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.baler': "La presse à balles", // nieuw, nalezen // nagelezen AI 28 nov
    'w.balenpers': "la presse à balles (une machine qui presse les déchets en blocs)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.baal': "la balle (un bloc pressé de papier ou de plastique)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.persen': "presser", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastlopen': "se bloquer, se coincer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.binddraad': "le fil de liage (le fil pour attacher les balles)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vulopening': "l’ouverture de chargement (là où les déchets entrent)", // nieuw, nalezen // nagelezen AI 28 nov
    's.baler.1': "La presse est bloquée. Appuie sur l’arrêt d’urgence.", // nieuw, nalezen // nagelezen AI 28 nov
    's.baler.2': "Ne mets jamais ta main dans la presse.", // nieuw, nalezen // nagelezen AI 28 nov
    's.baler.3': "Attache bien la balle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.q': "La presse se bloque. Je peux regarder ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.a': "Non. D’abord, on coupe le courant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler': "Ne mets jamais la main dans la presse", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.b': "Une presse à balles presse avec une force énorme. Utilise-la seulement quand tu as appris comment faire. Ne mets jamais une main, un bras ou un pied dans l’ouverture de chargement, même quand la machine a l’air arrêtée. Elle se bloque ? Appuie sur l’arrêt d’urgence, éteins-la et assure-toi que personne ne peut la rallumer : suis les étapes de ton entreprise. Seulement après, tu regardes. Ne monte jamais dans une presse à balles ou dans un conteneur. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.p': "La presse est bloquée.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.s': "Un morceau de carton est coincé dans l’ouverture. La machine est arrêtée. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.o1': "Tu l’éteins complètement, puis tu l’enlèves.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.o2': "Tu le tires vite avec ta main.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.o3': "Tu le pousses dedans avec ton pied.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.w': "Une machine arrêtée peut redémarrer. Sans couper le courant, ta main est en danger.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shovel': "La chargeuse sur le site", // nieuw, nalezen // nagelezen AI 28 nov
    'w.shovel': "la chargeuse (une grosse machine avec un godet devant)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwaailamp': "le gyrophare (une lumière orange sur le toit d’une machine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bunker': "le box (un grand espace en béton pour un seul type de déchets)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.looppad': "le passage piéton (un chemin seulement pour les gens à pied)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toeteren': "klaxonner", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opscheppen': "ramasser (avec un godet ou une pelle)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shovel.1': "Reste sur le passage piéton.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shovel.2': "La chargeuse recule. Attention !", // nieuw, nalezen // nagelezen AI 28 nov
    's.shovel.3': "Le gyrophare est allumé. La machine bouge.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.q': "Je peux passer à côté de la chargeuse ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a': "Seulement si le conducteur te voit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel': "Ne reste pas sur le chemin de la chargeuse", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.b': "Une chargeuse est grande, et son conducteur voit peu de choses autour, surtout derrière. Alors reste sur les passages piétons, et porte tes vêtements haute visibilité. Ne marche jamais derrière une machine qui roule. Tu veux passer ? Attends que le conducteur te voie et te fasse un signe. Le gyrophare veut dire : cette machine travaille. Garde les visiteurs loin d’elle. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.p': { m: "Tu m’as vu ?", f: "Tu m’as vue ?", x: "Tu me vois ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.s': "Tu dois passer à côté d’une chargeuse qui travaille. Le conducteur regarde de l’autre côté. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.o1': "Tu attends qu’il te voie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.o2': "Tu passes vite à côté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.o3': "Tu passes derrière la machine.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.w': "Un conducteur qui ne te voit pas ne peut pas s’arrêter pour toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.toddlers': "Les enfants", // nieuw, nalezen // nagelezen AI 28 nov
    'l.nappies': "Changer les couches", // nieuw, nalezen // nagelezen AI 28 nov
    'w.luier': "la couche", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verschonen': "changer (une couche)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.commode': "la table à langer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.billendoekje': "la lingette pour bébé", // nieuw, nalezen // nagelezen AI 28 nov
    'w.potje': "le pot", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zindelijk': "propre (l’enfant sait aller aux toilettes)", // nieuw, nalezen // nagelezen AI 28 nov
    's.nappies.1': "Je vais changer Sem.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nappies.2': "Lave-toi les mains après avoir changé une couche.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nappies.3': "Ne laisse jamais un enfant seul sur la table à langer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.q': "Quand est-ce que tu as changé Noor ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.a': "À dix heures. C’est dans l’appli.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies': "Une main sur l’enfant", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.b': "Prépare tout avant de mettre un enfant sur la table à langer : une couche propre, des lingettes et des vêtements. Ensuite, garde tout le temps une main sur l’enfant. Ne t’éloigne jamais, même pas une seconde. Lave-toi les mains après chaque change, et nettoie la table. Note quand tu as changé la couche, pour que les parents le sachent. Tu vois des rougeurs ou une plaie ? Note-le, et dis-le à un collègue. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.p': "Je suis en train de le changer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.s': "Tu changes un bébé. Tu as oublié les lingettes ; elles sont de l’autre côté de la pièce. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.o1': "Tu prends le bébé avec toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.o2': "Tu vas les chercher vite : c’est tout près.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.o3': "Tu laisses le bébé, et tu appelles quelqu’un.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.w': "Un bébé peut tomber d’une table à langer en une seconde. Ne laisse jamais un enfant seul là-haut.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mealtime': "Manger et boire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fles': "le biberon", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slabbetje': "le bavoir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beker': "le gobelet (avec une anse)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kinderstoel': "la chaise haute", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fruithap': "la compote de fruits", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boertje': "le rot", // nieuw, nalezen // nagelezen AI 28 nov
    's.mealtime.1': "Lave-toi les mains avant le repas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mealtime.2': "Donne son biberon à Lisa à midi.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mealtime.3': "Tout le monde s’assoit à table.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.q': "Daan peut avoir un biscuit ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a': "Non, il a une allergie. Regarde la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime': "Regarde la liste avant de donner à manger", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.b': "Avant de donner à manger ou à boire à un enfant, regarde la liste : certains enfants ont une allergie, d’autres ne doivent pas manger certains aliments pour leur santé ou leur religion. Lave-toi les mains et lave les mains des enfants avant de manger. Fais asseoir les enfants quand ils mangent et boivent, ne les laisse jamais marcher ou courir. Coupe la nourriture en petits morceaux pour les petits enfants, par exemple les raisins. Ne donne jamais à un enfant quelque chose de la maison d’un autre enfant. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.p': "Il peut manger ça ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.s': "Un enfant pleure pour avoir un biscuit. Tu ne connais pas bien cet enfant. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.o1': "Tu regardes d’abord la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.o2': "Tu le donnes : c’est juste un biscuit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.o3': "Tu donnes un demi-biscuit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.w': "Un biscuit peut contenir des fruits à coque, du lait ou de l’œuf. Pour un enfant allergique, ça peut être très dangereux.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.naptime': "Dormir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedje': "le lit à barreaux (un petit lit pour un bébé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slaapkamer': "la chambre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.knuffel': "le doudou", // nieuw, nalezen // nagelezen AI 28 nov
    'w.speen': "la tétine", // nieuw, nalezen // nagelezen AI 28 nov
    'w.babyfoon': "le babyphone", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slaapzak': "la gigoteuse (un sac de couchage pour bébé)", // nieuw, nalezen // nagelezen AI 28 nov
    's.naptime.1': "Couche le bébé sur le dos.", // nieuw, nalezen // nagelezen AI 28 nov
    's.naptime.2': "Je vais souvent voir dans la chambre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.naptime.3': "Voilà ton doudou. Dors bien.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.q': "Mila dort déjà ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a': "Oui, depuis treize heures. Je vais bientôt regarder encore.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime': "Les bébés dorment sur le dos", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.b': "Un bébé dort le plus en sécurité sur le dos, dans une gigoteuse, dans son propre lit. Pas d’oreiller, pas de couverture libre et pas de gros jouets dans le lit. Garde la chambre fraîche et aérée. Va souvent voir les enfants qui dorment : regarde et écoute, même quand le babyphone est allumé. Un parent te demande de faire dormir son bébé d’une autre façon ? Dis-le d’abord à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.p': "Je vais voir dans la chambre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.s': "Un bébé s’est endormi sur le ventre dans son lit. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.o1': "Tu le tournes doucement sur le dos.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.o2': "Tu le laisses dormir : il dort maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.o3': "Tu mets un oreiller à côté de lui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.w': "Sur le dos, un bébé peut respirer librement. Un oreiller peut couvrir son visage.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.playtime': "Jouer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spelen': "jouer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.speelgoed': "les jouets", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zandbak': "le bac à sable", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glijbaan': "le toboggan", // nieuw, nalezen // nagelezen AI 28 nov
    'w.puzzel': "le puzzle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buitenspelen': "jouer dehors", // nieuw, nalezen // nagelezen AI 28 nov
    's.playtime.1': "On va jouer dehors. Mettez vos manteaux !", // nieuw, nalezen // nagelezen AI 28 nov
    's.playtime.2': "Range les jouets.", // nieuw, nalezen // nagelezen AI 28 nov
    's.playtime.3': "Un seul enfant à la fois peut aller sur le toboggan.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.playtime.q': "Je peux jouer avec le puzzle ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.a': "Oui, à la table. Après, tu le ranges.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime': "Jouer en sécurité : regarde, compte, vérifie", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.b': "Les enfants apprennent en jouant, alors laisse-les essayer des choses. Mais garde-les toujours sous les yeux, aussi dehors. Compte les enfants quand tu sors et quand tu rentres. Vérifie d’abord l’aire de jeux : le portail est fermé, il y a du verre ou des déchets ? Les jouets avec des petites pièces ne sont pas pour les enfants de moins de trois ans : ils peuvent s’étouffer avec. Nettoie souvent les jouets qui vont dans la bouche. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.p': "Tout le monde est là ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.s': "Tu rentres de l’aire de jeux. Tu comptes un enfant de moins. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.o1': "Tu le dis à un collègue, et tu cherches tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.o2': "Tu attends : l’enfant va rentrer tout seul.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.o3': "Tu recomptes demain.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.w': "Un enfant seul dehors peut se blesser ou partir. Chaque minute compte.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.daycare': "Parents, sécurité et le groupe", // nieuw, nalezen // nagelezen AI 28 nov
    'l.pickup': "Amener et venir chercher", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ouder': "le parent", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afscheid': "les au revoir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oppas': "la baby-sitter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schriftje': "le cahier de liaison (pour les messages entre les parents et le personnel)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ouderapp': "l’appli des parents (pour les photos et les messages aux parents)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wennen': "s’habituer (s’habituer à un nouvel endroit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pickup.1': "Je vais l’écrire dans le cahier de liaison.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pickup.2': "Dis au revoir à papa.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pickup.3': "Je mets une photo dans l’appli des parents.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.q': "Qui vient chercher Sem aujourd’hui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a': "Sa grand-mère. Elle est sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup': "Seulement aux personnes sur la liste", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.b': "Donne un enfant seulement à un parent, ou à quelqu’un dont les parents t’ont parlé. Tu ne connais pas la personne ? Demande qui elle est, regarde sa pièce d’identité, et vérifie avec les parents ou ton responsable. Quand on vient chercher l’enfant, dis au parent comment s’est passée la journée : le repas, la sieste, le jeu, et tout ce qui était spécial. Écris les choses importantes dans le cahier de liaison ou l’appli. Parle des autres enfants seulement avec leurs propres parents. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.p': "Qui êtes-vous ? Je vais appeler les parents.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.s': "Un homme que tu ne connais pas vient chercher Sem. Il n’est pas sur la liste. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.o1': "Tu appelles les parents avant que Sem parte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.o2': "Tu laisses partir Sem : il connaît le nom.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.o3': "Tu demandes à Sem s’il le connaît.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.w': "Tu es responsable de l’enfant jusqu’à ce qu’une personne choisie par les parents prenne le relais.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.childsafety': "La sécurité dans le groupe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.traphekje': "la barrière d’escalier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vingerstrip': "le protège-doigts (sur une porte, pour que les doigts ne se coincent pas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verslikken': "s’étouffer (la nourriture passe par le mauvais chemin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bult': "la bosse (sur la tête)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schaafwond': "l’écorchure (la peau est éraflée)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toezicht': "la surveillance (tu surveilles les enfants)", // nieuw, nalezen // nagelezen AI 28 nov
    's.childsafety.1': "Ferme toujours la barrière d’escalier.", // nieuw, nalezen // nagelezen AI 28 nov
    's.childsafety.2': "Je mets un peu de glace sur la bosse.", // nieuw, nalezen // nagelezen AI 28 nov
    's.childsafety.3': "Sem s’étouffe. Je l’aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.q': "Bo est tombée ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a': "Oui, elle a une bosse. J’appelle sa mère.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety': "Regarde autour de toi avec les yeux d’un enfant", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.b': "Les petits enfants mettent tout dans leur bouche et grimpent partout. Alors garde la barrière d’escalier fermée, mets les produits de nettoyage et les médicaments hors de portée, et garde les boissons chaudes loin des enfants. Vérifie la pièce chaque jour. Un enfant se blesse ? Donne les premiers secours, console l’enfant, préviens les parents, et note-le. C’est grave ? Appelle le 112. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.p': "La barrière d’escalier est ouverte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.s': "Tu poses ton café chaud sur une table basse. Un petit enfant marche vers la table. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.o1': "Tu mets tout de suite le café en hauteur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.o2': "Tu dis à l’enfant de ne pas y toucher.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.o3': "Tu le bois vite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.w': "Du café chaud peut brûler gravement un petit enfant. Hors de portée, c’est le seul endroit sûr.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.sickchild': "Un enfant malade et les allergies", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huiduitslag': "les rougeurs (des taches rouges sur la peau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.diarree': "la diarrhée", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overgeven': "vomir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.allergielijst': "la liste des allergies", // nieuw, nalezen // nagelezen AI 28 nov
    'w.adrenalinepen': "le stylo d’adrénaline (un stylo de médicament pour une allergie forte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.temperaturen': "prendre la température", // nieuw, nalezen // nagelezen AI 28 nov
    's.sickchild.1': "Sem a de la fièvre. J’appelle son père.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sickchild.2': "Regarde la liste des allergies avant le repas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sickchild.3': "Ne donne jamais un médicament sans autorisation.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.q': "Comment va Jip ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.a': "Il est très chaud. Je vais prendre sa température.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild': "Un enfant malade : dis-le, ne devine pas", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.b': "Fais attention à l’état des enfants. Un enfant est chaud, très fatigué, il vomit, ou il a des rougeurs ? Prends sa température, dis-le à ton collègue, et appelle les parents. Donne un médicament seulement avec l’autorisation écrite des parents, et note ce que tu as donné et à quelle heure. Sache quels enfants ont une allergie, et où est leur médicament. Un enfant avec une forte réaction allergique : donne le stylo d’adrénaline si tu as appris à le faire, et appelle le 112. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.p': "Votre enfant est malade. Vous pouvez venir le chercher ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.s': "Une mère dit : “Donne-lui un sirop contre la fièvre à deux heures.” Il n’y a pas de formulaire. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.o1': "Tu lui demandes d’abord de signer le formulaire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.o2': "Tu le donnes : la mère l’a demandé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.o3': "Tu en donnes la moitié, par prudence.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.w': "Sans autorisation écrite, tu n’as pas le droit de donner un médicament. Le formulaire protège l’enfant et toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.grouprules': "Le groupe et les règles", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pedagogischmedewerker': "l’auxiliaire de crèche (la personne qui s’occupe des enfants)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mentor': "le référent (le collègue qui suit un enfant de près)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vierogenprincipe': "la règle des quatre yeux (un autre adulte peut toujours te voir ou t’entendre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.observeren': "observer (regarder avec attention, et le noter)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.peuter': "le tout-petit (un enfant de deux ou trois ans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.groep': "le groupe (les enfants qui sont ensemble chaque jour)", // nieuw, nalezen // nagelezen AI 28 nov
    's.grouprules.1': { m: "Je suis le référent de Lisa.", f: "Je suis la référente de Lisa.", x: "Je suis la personne référente de Lisa." }, // nieuw, nalezen // nagelezen AI 28 nov
    's.grouprules.2': "Un collègue peut toujours nous voir ou nous entendre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.grouprules.3': "Je m’inquiète pour Daan.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.q': "Je peux sortir avec le groupe sans collègue ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.a': "Oui, mais préviens d’abord un collègue.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules': "Jamais hors de la vue des autres", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.b': "À la crèche, un autre adulte doit toujours pouvoir te voir ou t’entendre quand tu es avec les enfants. Ça protège les enfants et toi. Chaque enfant a un référent : un employé qui suit cet enfant de près et qui parle avec les parents. Tu t’inquiètes pour un enfant à cause de ce qui se passe à la maison, par exemple des bleus ou de la peur ? Ne pose pas trop de questions à l’enfant : dis-le à ton responsable, qui connaît les étapes. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.p': "Je m’inquiète pour cet enfant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.s': "Tu vois encore des bleus sur un enfant. L’enfant est silencieux. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.o1': "Tu le dis à ton responsable le jour même.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.o2': "Tu poses beaucoup de questions à l’enfant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.o3': "Tu appelles les parents et tu demandes pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.w': "Ton responsable connaît les étapes quand on s’inquiète pour un enfant. Beaucoup de questions peuvent faire peur à l’enfant.", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and "Werken via een uitzendbureau" (23 November 2026).
    'u.housekeeping': "Toilettes, chambres d’hôtel et machines", // nieuw, nalezen // nagelezen AI 28 nov
    'l.sanitary': "Les toilettes et les lavabos", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wastafel': "le lavabo (l’évier dans une salle de bains ou des toilettes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toiletpot': "la cuvette des toilettes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toiletborstel': "la brosse à toilettes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.urinoir': "l’urinoir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kalk': "le calcaire (le dépôt blanc de l’eau sur les robinets et le carrelage)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontstopper': "la ventouse (un outil pour des toilettes ou un tuyau bouchés)", // nieuw, nalezen // nagelezen AI 28 nov
    's.sanitary.1': "Je fais d’abord les lavabos, puis les toilettes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sanitary.2': "Il y a du calcaire sur le robinet.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sanitary.3': "Les toilettes du premier étage sont bouchées.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.q': "Les toilettes sont finies ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.a': "Pas encore. Il y a des toilettes bouchées.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary': "Du propre vers le sale", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.b': "Dans des sanitaires, tu travailles du propre vers le sale : d’abord les miroirs et les lavabos, puis les toilettes, et le sol en dernier. Comme ça, tu n’apportes pas la saleté des toilettes au lavabo. Utilise les chiffons de la couleur pour les toilettes, et porte des gants. Nettoie aussi la brosse à toilettes, et laisse-la sécher. Des toilettes sont bouchées ou cassées ? Mets un panneau sur la porte, et signale-le. Lave-toi les mains quand tu as fini, même si tu as porté des gants. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.p': "Ces toilettes sont bouchées. Je mets un panneau.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.s': "Tu as nettoyé des toilettes. Le lavabo est le suivant. Tu tiens toujours le même chiffon. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.o1': "Tu prends un chiffon de la couleur pour le lavabo.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.o2': "Tu utilises le même chiffon : il a l’air encore propre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.o3': "Tu rinces d’abord le chiffon dans les toilettes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.w': "Les microbes des toilettes sont sur le chiffon, même quand tu ne les vois pas. Un nouveau chiffon les garde loin des mains et des visages.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hotelroom': "Les chambres d’hôtel", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laken': "le drap (sur un lit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kussensloop': "la taie d’oreiller", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dekbed': "la couette", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handdoek': "la serviette de toilette", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kamerlijst': "la liste des chambres (les chambres que tu dois faire aujourd’hui)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opmaken': "faire (un lit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.hotelroom.1': "Je fais le lit avec des draps propres.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hotelroom.2': "Mets deux serviettes propres dans la salle de bains.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hotelroom.3': "La chambre douze est finie. Je vais à la treize.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.q': "Il te reste combien de chambres ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a': "Encore quatre. Après, ma liste est finie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom': "Frappe, dis qui tu es, et attends", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.b': "Avant d’entrer dans une chambre d’hôtel, frappe et dis qui tu es, par exemple “Housekeeping !”. Attends un moment, et frappe encore. Il y a un panneau “Niet storen” (Ne pas déranger) sur la porte ? Alors n’entre pas, et note-le sur ta liste des chambres. Le client est dans la chambre ? Demande si tu peux faire la chambre maintenant, ou reviens plus tard. Les affaires du client restent où elles sont. Un client a oublié quelque chose ? Apporte-le à la réception. Ne garde jamais rien pour toi, même pas une petite chose. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.p': "Bonjour. Je peux faire la chambre maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.s': "Dans une chambre vide, tu trouves un téléphone sous le lit. Le client est parti. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.o1': "Tu l’apportes à la réception.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.o2': "Tu le gardes : le client est parti.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.o3': "Tu le laisses sous le lit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.w': "Les objets perdus appartiennent toujours au client. La réception peut les lui rendre. Les garder, c’est voler, et ça peut te coûter ton travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.dosing': "Les produits et les machines", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doseren': "doser (utiliser la bonne quantité d’un produit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.maatbeker': "le gobelet doseur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sprayflacon': "le vaporisateur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.concentraat': "le concentré (un produit fort que tu mélanges avec de l’eau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.veiligheidsblad': "la fiche de données de sécurité (elle dit les dangers d’un produit, et quoi faire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schrobzuigmachine': "l’autolaveuse (une machine qui frotte le sol et l’aspire pour le sécher)", // nieuw, nalezen // nagelezen AI 28 nov
    's.dosing.1': "Mets un bouchon dans un seau d’eau.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dosing.2': "Lis d’abord l’étiquette.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dosing.3': "L’autolaveuse doit aller sur le chargeur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.q': "Mets un peu plus de produit. Comme ça, ce sera plus propre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.a': "Non, plus, ce n’est pas mieux. J’utilise le gobelet doseur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing': "La bonne dose, pas plus", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.b': "Plus de produit ne nettoie pas mieux. Trop de produit laisse une couche collante, alors le sol se salit plus vite et peut devenir glissant. C’est aussi plus mauvais pour ta peau et tes poumons. Utilise le gobelet doseur ou la pompe doseuse, et suis l’étiquette. D’abord l’eau, puis le produit : comme ça, ça n’éclabousse pas. Avant d’utiliser l’autolaveuse, vérifie qu’elle est chargée, avec de l’eau propre dans le réservoir. À la fin, vide et rince le réservoir d’eau sale. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.p': "Je dois en mettre combien ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.s': "Le sol reste collant. Un collègue dit : “Mets deux fois plus de produit.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.o1': "Tu utilises la dose de l’étiquette, et tu demandes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.o2': "Tu mets le double : comme ça, ce sera propre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.o3': "Tu verses le produit directement sur le sol.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.w': "Un sol collant veut souvent dire trop de produit, pas trop peu. La bonne dose nettoie le mieux et c’est le plus sûr.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.officenight': "Les bureaux, tôt ou tard", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toetsenbord': "le clavier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.papierbak': "la poubelle à papier (pour le vieux papier)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lichtschakelaar': "l’interrupteur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pantry': "la kitchenette (la petite cuisine dans un bureau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deurmat': "le paillasson (le tapis à l’entrée)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alleenwerken': "travailler seul (personne d’autre n’est dans le bâtiment)", // nieuw, nalezen // nagelezen AI 28 nov
    's.officenight.1': "Je vide les poubelles et la poubelle à papier.", // nieuw, nalezen // nagelezen AI 28 nov
    's.officenight.2': "Je ne touche pas aux papiers sur le bureau.", // nieuw, nalezen // nagelezen AI 28 nov
    's.officenight.3': "J’éteins la lumière quand j’ai fini.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.q': { m: "Tu travailles seul dans le bâtiment ce soir ?", f: "Tu travailles seule dans le bâtiment ce soir ?", x: "Tu es la seule personne à travailler dans le bâtiment ce soir ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.a': "Oui. Je t’envoie un message quand j’ai fini.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight': "Personne d’autre dans le bâtiment", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.b': "Tôt le matin ou tard le soir, tu nettoies souvent un bureau sans personne d’autre. Sache quoi faire s’il se passe quelque chose : qui appeler, et où est la trousse de premiers secours ? Garde ton téléphone sur toi. Mets-toi d’accord avec ton responsable ou un collègue : tu envoies un message quand tu commences et quand tu as fini. Ne fais entrer personne que tu ne connais pas. Ne touche pas aux papiers, aux écrans ou aux claviers plus que nécessaire pour le nettoyage, et ne lis jamais ce qu’il y a dessus. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.p': "J’ai fini et je rentre chez moi maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.s': "La nuit, un homme frappe à la porte vitrée. Il dit qu’il travaille ici et qu’il a oublié sa clé. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.o1': "Tu n’ouvres pas. Tu appelles ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.o2': "Tu le fais entrer : il a l’air gentil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.o3': "Tu lui donnes ta propre clé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.w': "Tout le monde peut dire qu’il travaille là. Ton responsable peut le vérifier. Ta sécurité et le bâtiment passent en premier.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.cooking': "La cuisine et le service", // nieuw, nalezen // nagelezen AI 28 nov
    'l.knives': "Les couteaux et la découpe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koksmes': "le couteau de chef (un grand couteau de cuisine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dunschiller': "l’économe (pour éplucher les légumes)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schillen': "éplucher", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hakken': "hacher (couper très petit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.raspen': "râper", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blokjes': "les dés, les cubes (des petits morceaux carrés)", // nieuw, nalezen // nagelezen AI 28 nov
    's.knives.1': "Coupe les carottes en dés.", // nieuw, nalezen // nagelezen AI 28 nov
    's.knives.2': "Ne mets pas le couteau dans l’évier.", // nieuw, nalezen // nagelezen AI 28 nov
    's.knives.3': "Hache finement le persil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.q': "Tu peux couper les oignons ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.a': "Oui, chef. En rondelles ou en dés ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives': "Un couteau est un outil, pas un jouet", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.b': "Garde ton couteau bien aiguisé : un couteau qui ne coupe pas glisse plus facilement. Coupe sur une planche qui ne bouge pas : mets un chiffon mouillé dessous. Replie tes doigts, comme une griffe. Marche avec la pointe vers le bas, près de ta jambe, et dis “Mes !” quand tu passes près de quelqu’un. Ne mets jamais un couteau dans un évier plein d’eau : quelqu’un peut l’attraper sans le voir. Un couteau tombe ? Recule, ne le rattrape pas. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.p': "Couteau ! Je passe derrière toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.s': "Tu coupes. Ton couteau glisse de la planche et tombe. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.o1': "Tu recules, et tu le laisses tomber.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.o2': "Tu le rattrapes vite avec la main.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.o3': "Tu l’arrêtes avec ton pied.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.w': "Un couteau qui tombe peut couper profondément ta main ou ton pied. Un couteau par terre doit juste être lavé.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.rawcooked': "Cru, cuit et allergènes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rauw': "cru (pas cuit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gaar': "cuit (prêt à manger)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afdekken': "couvrir (avec un couvercle ou du film)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kleurcode': "le code couleur (une couleur de planche et de couteau pour chaque sorte d’aliment)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.allergenenlijst': "la liste des allergènes (elle dit ce qu’il y a dans chaque plat)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glutenvrij': "sans gluten", // nieuw, nalezen // nagelezen AI 28 nov
    's.rawcooked.1': "La viande crue va en bas du frigo.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rawcooked.2': "Le poulet est déjà cuit ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.rawcooked.3': "Couvre les bacs dans la chambre froide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.q': "Cette sauce est sans gluten ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.a': { m: "Je ne suis pas sûr. Je vais regarder la liste des allergènes.", f: "Je ne suis pas sûre. Je vais regarder la liste des allergènes.", x: "Je ne sais pas exactement. Je vais regarder la liste des allergènes." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked': "Le cru et le prêt à manger ne se touchent jamais", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.b': "La viande, le poisson et les œufs crus peuvent porter des microbes. Garde-les loin de la nourriture prête à manger. Utilise une planche et un couteau séparés, ou le code couleur de ta cuisine, et lave-toi les mains après avoir touché des aliments crus. La viande crue va en bas du frigo, pour que rien ne coule sur les autres aliments. Couvre la nourriture et mets une date dessus. Avec les allergies, une trace peut suffire : utilise des ustensiles propres. Un restaurant doit pouvoir dire aux clients quels allergènes il y a dans un plat : regarde la liste des allergènes. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.p': "Quelle planche est pour la viande crue ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.s': "Tu coupes du poulet cru. Ensuite, tu dois couper des tomates pour une salade. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.o1': "Tu prends une planche propre et un couteau propre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.o2': "Tu essuies la planche avec un chiffon, et tu continues.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.o3': "Tu coupes les tomates sur la même planche.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.w': "Les microbes du poulet cru vont sur les tomates, et une salade n’est pas cuite ensuite. Une planche propre empêche ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.pass': "La plonge et le passe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pass': "le passe (le comptoir où les assiettes attendent le serveur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bon': "le bon de commande (la commande du serveur pour la cuisine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spoelkeuken': "la plonge (là où on fait la vaisselle)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vaatwaskorf': "le casier à vaisselle (le panier qui va dans le lave-vaisselle)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorspoelen': "prérincer (rincer avant la machine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.warmhoudlamp': "la lampe chauffante (elle garde les assiettes chaudes)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pass.1': "La table huit est au passe.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pass.2': "Deux nouveaux bons arrivent.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pass.3': "Prérince d’abord les assiettes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.q': "Elle arrive, la table douze ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.a': "Elle est au passe. Je l’apporte maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass': "Au passe, les assiettes n’attendent pas", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.b': "Au passe, la cuisine pose les assiettes pour le serveur. La nourriture chaude doit aller vite au client, alors une assiette n’attend pas longtemps au passe. Vérifie le bon : la bonne table, les bons plats, un bord d’assiette propre ? Alors prends-la. À la plonge : prérince, mets tout dans les casiers, et laisse la machine faire le reste. N’ouvre pas la machine pendant qu’elle tourne : la vapeur est très chaude. Porte des gants quand tu remets les produits de la machine. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.p': "C’est pour quelle table ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.s': "Il y a deux assiettes au passe. Tu ne sais pas pour quelle table elles sont. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.o1': "Tu regardes le bon, ou tu demandes au chef.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.o2': "Tu les apportes à une table qui attend.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.o3': "Tu attends que quelqu’un d’autre les prenne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.w': "Une assiette à la mauvaise table, ça fait deux clients qui attendent et de la nourriture froide. Une petite question va plus vite.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.bill': "Les plats et l’addition", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorgerecht': "l’entrée (le premier plat)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoofdgerecht': "le plat principal", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nagerecht': "le dessert", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reservering': "la réservation (une table réservée à l’avance)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pinapparaat': "le terminal de paiement", // nieuw, nalezen // nagelezen AI 28 nov
    'w.apartbetalen': "payer séparément (chaque personne paie pour elle)", // nieuw, nalezen // nagelezen AI 28 nov
    's.bill.1': "Vous avez réservé ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.bill.2': "Vous voulez payer ensemble ou séparément ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.bill.3': "J’apporte le plat principal maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.q': "On peut payer séparément ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.a': "Oui, bien sûr. Je vais chercher le terminal de paiement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill': "L’argent à table : compte deux fois", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.b': "Quand un client paie, dis clairement le montant et laisse le client voir le terminal de paiement. En liquide, compte l’argent quand tu le reçois, et encore quand tu rends la monnaie. L’argent va dans la caisse ou dans ta sacoche de service, jamais dans ta propre poche. Les pourboires (fooi) vont là où ton entreprise le dit, par exemple dans la boîte à pourboires. Un client est parti sans payer ? Ne cours pas après lui : dis-le à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.p': "Ça fait quarante-cinq euros, s’il vous plaît.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.s': "Un client te donne de l’argent et dit : “C’est juste.” Tu ne l’as pas compté. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.o1': "Tu le comptes devant le client.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.o2': "Tu le ranges, et tu le comptes plus tard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.o3': "Tu fais confiance au client : tu dis merci.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.w': "Si tu comptes plus tard et qu’il manque de l’argent, personne ne peut vérifier ce qui s’est passé. Compter à table protège le client et toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.carework': "Les soins personnels et les soins à domicile", // nieuw, nalezen // nagelezen AI 28 nov
    'l.washing': "Laver et habiller", // nieuw, nalezen // nagelezen AI 28 nov
    'w.washandje': "le gant de toilette (un petit tissu comme un gant)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.douchestoel': "la chaise de douche", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tandenpoetsen': "se brosser les dents", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kammen': "peigner", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scheren': "raser", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steunkous': "le bas de contention (un bas serré pour les jambes)", // nieuw, nalezen // nagelezen AI 28 nov
    's.washing.1': "L’eau est assez chaude ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.washing.2': "Vous voulez vous laver le visage vous-même ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.washing.3': "Je vous mets vos bas de contention maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.q': "Je ne veux pas prendre de douche aujourd’hui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.a': "D’accord. Je vous aide au lavabo ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing': "Demande d’abord, couvre, et laisse choisir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.b': "Laver quelqu’un, c’est très intime. Dis ce que tu vas faire, et demande d’abord. Couvre avec une serviette les parties du corps que tu ne laves pas. Ferme la porte ou le rideau. Laisse le résident choisir : la douche ou une toilette au lavabo, et quels vêtements mettre. Laisse le résident faire ce qu’il peut encore faire, même si c’est plus lent. Un résident dit non ? Ne le force pas. Réessaie plus tard, propose autre chose, et dis-le à l’infirmière.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.p': "Qu’est-ce que vous voulez mettre aujourd’hui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.s': "Une résidente dit qu’elle ne veut pas être lavée aujourd’hui. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.o1': "Tu l’acceptes, et tu le dis à l’infirmière.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.o2': "Tu la laves quand même : c’est sur la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.o3': "Tu sautes la toilette, et tu ne dis rien.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.w': "Un résident a le droit de dire non. Forcer les soins abîme la confiance. L’infirmière peut regarder pourquoi, et ce qu’on peut faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.observing': "Observer et noter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rapporteren': "faire un rapport (écrire ce que tu as vu, dans le dossier de soins)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zorgdossier': "le dossier de soins (tout sur les soins d’un résident)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukplek': "l’escarre (une tache rouge quand on reste longtemps couché ou assis)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huid': "la peau", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plassen': "faire pipi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vochtlijst': "la fiche des boissons (combien un résident boit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.observing.1': "La dame a une tache rouge sur le talon.", // nieuw, nalezen // nagelezen AI 28 nov
    's.observing.2': "Le monsieur a peu bu aujourd’hui.", // nieuw, nalezen // nagelezen AI 28 nov
    's.observing.3': "Je l’écris dans le dossier de soins.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.q': "Il y a quelque chose de spécial avec madame Jansen ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.a': "Oui. Elle n’a presque pas fait pipi aujourd’hui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing': "Écris ce que tu vois, pas ce que tu penses", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.b': "Ce que tu écris dans le dossier de soins, le collègue suivant le lit. Écris des faits : ce que tu as vu, entendu ou mesuré, et quand. Pas “Mevrouw is lastig” (Madame est difficile), mais “Mevrouw wilde niet eten en duwde het bord weg” (Madame ne voulait pas manger et a repoussé l’assiette). Écris-le le jour même, avec des phrases courtes. Tu ne sais pas bien comment l’écrire en néerlandais ? Dis-le à l’infirmière, et écrivez-le ensemble. Regarde la peau quand tu laves quelqu’un : une tache rouge qui ne part pas peut être le début d’une escarre. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.p': "J’écris ce que j’ai vu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.s': "Une résidente était en colère pendant la toilette. Tu dois l’écrire dans le dossier. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.o1': "Tu écris ce qu’elle a dit et fait, et quand.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.o2': "Tu écris : “Dame difficile, comme toujours.”", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.o3': "Tu n’écris rien : c’est normal.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.w': "Les faits aident le collègue suivant et l’infirmière à agir. Une opinion ne dit pas ce qui s’est passé.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.homecare': "Les soins à domicile", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thuiszorg': "les soins à domicile (des soins dans la maison du client)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sleutelkluis': "la boîte à clé (une petite boîte avec un code, avec la clé de la maison dedans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zorgplan': "le plan de soins (quels soins un client reçoit, et comment)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wijkverpleegkundige': "l’infirmière à domicile (l’infirmière de l’équipe de soins à domicile)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mantelzorger': "l’aidant (un proche ou un ami qui s’occupe du client)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmknop': "le bouton d’alarme (le client le porte, pour appeler à l’aide)", // nieuw, nalezen // nagelezen AI 28 nov
    's.homecare.1': "D’abord, je sonne. Ensuite, je prends la clé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.homecare.2': "Qu’est-ce qu’il y a dans le plan de soins ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.homecare.3': "Aujourd’hui, j’ai un quart d’heure de retard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.q': "Qui est là ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a': "Bonjour, ce sont les soins à domicile. Je peux entrer ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare': "En visite chez quelqu’un", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.b': "Dans les soins à domicile, tu travailles dans la maison du client. Là-bas, tu es en visite : sonne et dis qui tu es, même quand tu as une clé. Le code de la boîte à clé est secret. Ne l’écris jamais là où d’autres peuvent le voir, et referme toujours la boîte à clé. Suis le plan de soins : ce que tu fais est écrit dedans. Quelque chose est différent, ou le client n’ouvre pas la porte ? Ne pars pas comme ça. Appelle ton équipe ou l’infirmière à domicile. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.p': "Bonjour, je viens des soins à domicile.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.s': "Tu sonnes. La cliente n’ouvre pas. Sa voiture est là. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.o1': "Tu appelles ton équipe, et tu attends.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.o2': "Tu vas chez le client suivant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.o3': "Tu sonnes encore une fois, puis tu pars.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.w': "La cliente est peut-être tombée, ou malade. Ton équipe sait quoi faire, et qui a une clé.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.liftaids': "Les aides au levage et la sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glijlaken': "le drap de glisse (un drap lisse pour déplacer un résident dans le lit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tilband': "la sangle (elle passe sous le résident, pour le lève-personne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stalift': "le verticalisateur (il aide un résident à se mettre debout)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkhoogte': "la hauteur de travail (le lit à la hauteur de tes hanches)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedhek': "la barrière de lit", // nieuw, nalezen // nagelezen AI 28 nov
    'w.transferplank': "la planche de transfert (une planche pour glisser du lit à une chaise)", // nieuw, nalezen // nagelezen AI 28 nov
    's.liftaids.1': "Mets le lit à la hauteur de travail.", // nieuw, nalezen // nagelezen AI 28 nov
    's.liftaids.2': "Le frein du fauteuil roulant est mis ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.liftaids.3': "On fait ça à deux.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.q': "Tu peux tourner la dame sans aide ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.a': "Avec le drap de glisse, oui. Je vais le chercher.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids': "Laisse l’aide soulever à ta place", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.b': "Avant d’utiliser un lève-personne, vérifie-le : la batterie est chargée, la sangle est à la bonne taille et pas déchirée ? Mets les freins du lit et du fauteuil roulant. Monte le lit à la hauteur de tes hanches, pour ne pas te pencher. Explique chaque étape au résident. Le plan de soins dit de quelle aide un résident a besoin. Une aide est cassée ou elle manque ? Ne fais pas sans : signale-le, et demande à un collègue de t’aider. On ne t’a pas montré comment marche une aide ? Demande avant de commencer. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.p': "La sangle est abîmée. Je vais en chercher une autre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.s': "Tu veux utiliser le lève-personne. La sangle a une petite déchirure. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.o1': "Tu prends une autre sangle, et tu signales la déchirure.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.o2': "Tu l’utilises : la déchirure est toute petite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.o3': "Tu fais un nœud dans la sangle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.w': "Une petite déchirure peut s’agrandir sous le poids d’une personne. Une chute d’un lève-personne peut gravement blesser le résident.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.shopfloor': "Caisse, stock et fermeture", // nieuw, nalezen // nagelezen AI 28 nov
    'l.returns': "Les retours et la caisse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terugbrengen': "rapporter (un produit au magasin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klantenkaart': "la carte de fidélité (une carte pour gagner des points)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.statiegeld': "la consigne (de l’argent rendu pour une bouteille ou une canette vide)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kassalade': "le tiroir-caisse (le tiroir avec l’argent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.streepjescode': "le code-barres", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegoedbon': "le bon d’achat (un papier à dépenser plus tard dans le magasin)", // nieuw, nalezen // nagelezen AI 28 nov
    's.returns.1': "Vous cumulez des points avec la carte de fidélité ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.returns.2': "Le code-barres ne marche pas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.returns.3': "Vous voulez récupérer l’argent ou un bon d’achat ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.q': "Je veux rapporter ce pull.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.a': "C’est possible. Vous avez encore le ticket de caisse ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns': "Les retours : suis les règles du magasin", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.b': "Chaque magasin a ses propres règles pour les retours : combien de jours, avec ou sans ticket de caisse, remboursement ou bon d’achat. Apprends-les, et suis-les pour chaque client. Tu as un doute ? Demande à un collègue ou au gérant, et ne décide pas sans eux. À la fin de ton service, compte ton tiroir-caisse, avec un collègue si ton magasin fait comme ça. Ne prends jamais d’argent dans la caisse pour toi, même pas pour l’emprunter un moment. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.p': "Je vais juste demander au gérant du magasin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.s': "Une cliente veut être remboursée pour des chaussures. Elle n’a pas de ticket de caisse. Tu ne connais pas la règle. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.o1': "Tu demandes au gérant quoi faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.o2': "Tu rends l’argent : elle est gentille.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.o3': "Tu dis non, et tu la renvoies.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.w': "Le gérant connaît les règles et peut décider. Comme ça, la cliente reçoit une réponse juste, et ce n’est pas ta faute.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.facing': "Le facing et les produits frais", // nieuw, nalezen // nagelezen AI 28 nov
    'w.facen': "faire le facing (tirer les produits vers l’avant, l’étiquette devant)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afprijzen': "baisser le prix (mettre un prix plus bas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koelvak': "le rayon frais (le rayon froid dans un magasin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.diepvries': "le congélateur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitpakken': "déballer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schapkaartje': "l’étiquette de rayon (la carte de prix sur le rayon)", // nieuw, nalezen // nagelezen AI 28 nov
    's.facing.1': "Fais d’abord le rayon frais, puis le reste.", // nieuw, nalezen // nagelezen AI 15 dec
    's.facing.2': "Mets tout bien vers l’avant.", // nieuw, nalezen // nagelezen AI 28 nov
    's.facing.3': "Baisse le prix des produits d’aujourd’hui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.q': "Tu as fini le rayon frais ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a': "Presque. Je dois encore faire le facing.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing': "Le froid d’abord, et le rayon a l’air plein", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.b': "Les produits frais et surgelés vont d’abord au frigo ou au congélateur, avant tout le reste. Ils ne doivent pas rester longtemps au chaud. Ensuite, le reste. Faire le facing veut dire : tirer les produits vers l’avant, avec l’étiquette vers le client. Comme ça, le rayon a l’air plein et bien rangé. Vérifie l’étiquette de rayon : le prix est-il juste pour ce produit ? Quand tu ouvres des cartons, coupe loin de ton corps, et pas trop profond : tu peux abîmer le produit. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.p': "Les produits frais d’abord, puis le reste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.s': "Une palette de lait et une palette de chips arrivent. Tu n’as pas de collègue avec toi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.o1': "Tu mets d’abord le lait au frigo.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.o2': "Tu commences par les chips : elles sont plus légères.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.o3': "Tu laisses les deux jusqu’à ce qu’un collègue arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.w': "Le lait qui reste trop longtemps au chaud peut rendre les clients malades, et il doit être jeté. Les chips peuvent attendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shrink': "La casse et le vol", // nieuw, nalezen // nagelezen AI 28 nov
    'w.derving': "la démarque (ce que le magasin perd : des produits cassés, vieux ou volés)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afschrijven': "sortir du stock (noter qu’un produit est perdu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.personeelsaankoop': "l’achat du personnel (ce que tu achètes dans ton propre magasin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tassencontrole': "le contrôle des sacs", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kassamedewerker': "le caissier, la caissière", // nieuw, nalezen // nagelezen AI 28 nov
    'w.winkelwagen': "le chariot (de courses)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shrink.1': "Ce pot est cassé. Je le sors du stock.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shrink.2': "Je paie mes courses à la caisse d’un collègue.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shrink.3': "Il y a un chariot plein près de la sortie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.q': "Je peux regarder dans ton sac ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.a': "Oui, bien sûr. Voici mon ticket de caisse.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink': "Tes propres courses : paie comme un client", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.b': "Un magasin perd beaucoup à cause des produits cassés, des vieux produits et des vols. Aide à garder ça bas. Un produit cassé ou abîmé ? Ne le remets pas en rayon : sors-le du stock comme ton magasin le fait. Tes propres courses : paie à la caisse comme chaque client, et garde le ticket de caisse. Dans beaucoup de magasins, tu n’as pas le droit de passer toi-même tes courses en caisse : c’est un collègue qui le fait. Ne mange jamais et ne prends jamais un produit sans payer, même pas un petit. Certains magasins contrôlent les sacs : c’est une règle du magasin, pas un signe de méfiance envers toi. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.p': "Je paie d’abord, et je garde le ticket de caisse.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.s': "À la fin de ton service, tu as faim. Un sandwich a dépassé sa date aujourd’hui. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.o1': "Tu demandes au gérant quelle est la règle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.o2': "Tu le manges : il sera jeté de toute façon.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.o3': "Tu l’emportes chez toi dans ton sac.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.w': "Dans beaucoup de magasins, prendre un produit sans payer, c’est voler, même quand il est vieux. Demander d’abord te protège.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shopclose': "Fermer le magasin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sluitingstijd': "l’heure de fermeture", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolluik': "le rideau métallique", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kasverschil': "l’écart de caisse (plus ou moins d’argent dans la caisse que prévu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kluis': "le coffre-fort (une boîte solide pour l’argent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overval': "le braquage (quelqu’un prend de l’argent avec des menaces)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterdeur': "la porte de derrière", // nieuw, nalezen // nagelezen AI 28 nov
    's.shopclose.1': "On ferme dans dix minutes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shopclose.2': "On compte la caisse à deux.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shopclose.3': "La porte de derrière est fermée à clé ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.q': "Je peux encore entrer vite fait ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.a': { m: "Désolé, nous sommes fermés. Demain, nous ouvrons à huit heures.", f: "Désolée, nous sommes fermés. Demain, nous ouvrons à huit heures.", x: "Pardon, nous sommes fermés. Demain, nous ouvrons à huit heures." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose': "Un braquage : donne, et reste en sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.b': "À l’heure de fermeture, il y a beaucoup d’argent dans la caisse, alors les magasins ont des règles : compter à deux, mettre l’argent dans le coffre-fort, et fermer d’abord à clé la porte de derrière. Un braquage (overval) ? Ta vie vaut plus que l’argent. Reste calme, fais ce qu’ils disent, ne te bats pas et ne cours pas après eux. Retiens ce que tu peux : les vêtements, la taille, la voix. Quand ils sont partis : ferme la porte à clé, appelle le 112, et ne touche à rien. Après, parles-en avec ton responsable ou avec une personne de confiance. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.p': "On ferme. Je ferme la porte à clé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.s': "Un homme avec un couteau veut l’argent de ta caisse. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.o1': "Tu restes calme, et tu lui donnes l’argent.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.o2': "Tu te bats : l’argent n’est pas à lui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.o3': "Tu cours vers l’arrière, et tu t’enfermes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.w': "Se battre ou s’enfuir rend un braqueur nerveux et plus dangereux. L’argent peut être remplacé. Toi, non.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.uitzend': "Le travail en intérim", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hirer': "L’agence et l’entreprise utilisatrice", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inlener': "l’entreprise utilisatrice (l’entreprise où l’agence t’envoie travailler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vestiging': "l’agence locale (le bureau de l’agence dans ta ville)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.intakegesprek': "l’entretien d’accueil (le premier entretien à l’agence)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opstapplaats': "le point de ramassage (là où le bus de l’agence vient te chercher)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrijfsregels': "le règlement de l’entreprise (les règles de l’entreprise utilisatrice)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanspreekpunt': "la personne de contact (la personne à qui tu poses tes questions)", // nieuw, nalezen // nagelezen AI 28 nov
    's.hirer.1': "Demain, tu travailles dans une nouvelle entreprise utilisatrice.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hirer.2': "Qui est ma personne de contact ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.hirer.3': "Le bus part du point de ramassage à six heures.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.q': "Tu peux commencer demain dans une nouvelle entreprise utilisatrice ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.a': "Oui. Je dois être là à quelle heure ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer': "Deux entreprises : qui fait quoi ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.b': "Tu travailles via une agence d’intérim (uitzendbureau), mais tu fais le travail dans une autre entreprise : l’entreprise utilisatrice (inlener). L’agence est ton employeur : ton contrat, ton salaire, ta fiche de paie et tes jours de congé viennent de l’agence. L’entreprise utilisatrice te dit quoi faire sur le lieu de travail, et elle doit garantir la sécurité de ton travail, comme pour ses propres travailleurs. Déclare-toi malade comme ton agence le dit : souvent à l’agence et à l’entreprise utilisatrice. Garde dans ton téléphone le nom et le numéro de ta personne de contact à l’agence. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.p': "Qui est ma personne de contact à l’agence ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.s': "Dans l’entreprise utilisatrice, tu dois travailler avec une machine. Personne ne t’a montré comment faire. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.o1': "Tu demandes à l’entreprise utilisatrice de te montrer d’abord.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.o2': "Tu essaies : c’est l’agence qui est responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.o3': "Tu rentres chez toi, et tu ne dis rien.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.w': "L’entreprise utilisatrice doit te montrer comment travailler en sécurité, comme à ses propres travailleurs. Le demander, c’est ton droit.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.phases': "Ton contrat et les phases", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fase': "la phase (une étape dans ton contrat d’intérim : A, B ou C)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitzendbeding': "la clause d’intérim (ton travail peut s’arrêter quand l’entreprise utilisatrice n’a plus besoin de toi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aflopen': "se terminer, arriver à la fin (un contrat)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorwerken': "continuer à travailler (au même endroit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastecontract': "le contrat à durée indéterminée (un contrat sans date de fin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderbreking': "l’interruption (une période sans travail entre deux contrats)", // nieuw, nalezen // nagelezen AI 28 nov
    's.phases.1': "Je suis dans quelle phase maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.phases.2': "Mon contrat se termine la semaine prochaine.", // nieuw, nalezen // nagelezen AI 28 nov
    's.phases.3': "Je peux continuer à travailler ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.q': "Ta mission s’arrête vendredi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.a': "D’accord. Vous avez un autre travail pour moi ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases': "Les phases A, B et C", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.b': "La plupart des intérimaires travaillent sous une cao pour les intérimaires (uitzend-cao). Elle a des phases. En phase A, ton travail peut en général s’arrêter quand l’entreprise utilisatrice n’a plus besoin de toi (uitzendbeding). En phase B, tu reçois des contrats à durée déterminée. En phase C, tu reçois un contrat à durée indéterminée avec l’agence. La durée de chaque phase est écrite dans ta cao. Demande à l’agence dans quelle phase tu es, et garde tous tes contrats. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.p': "La phase A dure combien de temps pour moi ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.s': "Tu as travaillé longtemps pour la même agence. Tu as toujours des contrats courts. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.o1': "Tu demandes à l’agence dans quelle phase tu es.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.o2': "Rien : le travail en intérim est toujours court.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.o3': "Tu arrêtes, et tu cherches une autre agence.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.w': "Après assez de temps, la cao te donne plus de sécurité. L’agence peut te dire où tu en es, et le syndicat peut le vérifier avec toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.deductions': "Le salaire et les retenues", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inhouding': "la retenue (de l’argent enlevé de ton salaire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastekracht': "le salarié permanent (un travailleur employé par l’entreprise utilisatrice elle-même)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vervoer': "le transport (le bus ou la camionnette pour aller au travail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schriftelijk': "par écrit (sur papier ou dans un e-mail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.navragen': "se renseigner, vérifier (savoir si quelque chose est juste)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brutoloon': "le salaire brut (ton salaire avant les impôts et les retenues)", // nieuw, nalezen // nagelezen AI 28 nov
    's.deductions.1': "C’est quoi, cette retenue sur ma fiche de paie ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.deductions.2': "Je gagne autant que les salariés permanents ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.deductions.3': "Je veux d’abord voir ça sur papier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.q': "On retient le prix du bus sur ton salaire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.a': "C’est permis ? Je vais d’abord vérifier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions': "Qu’est-ce qu’on peut retenir sur ton salaire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.b': "Tu as droit au moins au même salaire que les travailleurs de l’entreprise utilisatrice qui font le même travail. L’argent retenu sur ton salaire (inhouding) doit être sur ta fiche de paie. Les impôts et les cotisations sont retenus parce que la loi le dit. À part ça, l’agence peut retenir seulement deux frais sur le salaire minimum : le loyer de ton logement et la prime de l’assurance maladie, et seulement si tu es d’accord par écrit. Les autres frais, comme le transport, les vêtements de travail, les amendes ou des frais pour t’avoir trouvé un emploi, ne peuvent pas être retenus sur le salaire minimum. Tu ne comprends pas une retenue ? Demande à l’agence de te l’expliquer par écrit. L’assurance maladie ne vient pas toujours avec le travail. Demande à l’agence si tu as une assurance via elle, et demande la police d’assurance (polis). Tu n’as pas d’assurance ? Prends-en vite une toi-même. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen
    'c.deductions.p': "Est-ce que j’ai une assurance via l’agence ?", // nieuw, nalezen
    'c.deductions.s': "L’agence retient de l’argent sur ton salaire pour le bus qui t’emmène au travail. Tu gagnes le salaire minimum. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.o1': "Tu poses la question : ce n’est pas permis.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.o2': "Rien : tu prends le bus tous les jours.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.o3': "Tu ne prends plus le bus, et tu marches.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.w': "Sur le salaire minimum, on peut retenir seulement le loyer et l’assurance maladie, et seulement avec ton accord écrit. Le syndicat ou le Juridisch Loket peut t’aider.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.breaking': "Tu casses quelque chose", // nieuw, nalezen
    'w.latenvallen': "laisser tomber (une chose te tombe des mains)", // nieuw, nalezen
    'w.metopzet': "exprès (tu voulais le faire)", // nieuw, nalezen
    'w.kapotmaken': "casser, abîmer", // nieuw, nalezen
    'w.aansprakelijk': "responsable (doit payer le dégât)", // nieuw, nalezen
    'w.aansprakelijkheidsverzekering': "l’assurance responsabilité civile (elle paie si tu casses quelque chose à quelqu’un pendant ton temps libre)", // nieuw, nalezen
    'w.verstandig': "raisonnable (une bonne idée)", // nieuw, nalezen
    's.breaking.1': "J’ai cassé quelque chose sans faire exprès.", // nieuw, nalezen
    's.breaking.2': "Je veux signaler le dégât tout de suite.", // nieuw, nalezen
    's.breaking.3': "Qui paie le dégât ?", // nieuw, nalezen
    'c.breaking.q': "Qu’est-ce qui s’est passé ?", // nieuw, nalezen
    'c.breaking.a': "Le scanner est tombé. Il est cassé.", // nieuw, nalezen
    'c.breaking': "Quelque chose de cassé : qui paie ?", // nieuw, nalezen
    'c.breaking.b': "Tu as cassé quelque chose au travail sans faire exprès ? Signale-le tout de suite. En général, c’est ton employeur qui paie le dégât, pas toi. Cela peut être différent si tu l’as fait exprès, ou si tu savais que c’était très dangereux. Tu as cassé quelque chose à quelqu’un pendant ton temps libre ? Alors tu dois souvent payer toi-même. L’assurance responsabilité civile (aansprakelijkheidsverzekering) sert à cela. Elle n’est pas obligatoire, mais elle est utile. Ton employeur veut retirer de l’argent de ton salaire pour un dégât ? Ne signe pas tout de suite. Demande d’abord de l’aide, par exemple au Juridisch Loket. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen
    'c.breaking.p': "Est-ce que je dois payer ce dégât moi-même ?", // nieuw, nalezen
    'c.breaking.s': "Tu laisses tomber un scanner au travail. Il est cassé. Que fais-tu ?", // nieuw, nalezen
    'c.breaking.o1': "Tu le signales tout de suite à ton responsable.", // nieuw, nalezen
    'c.breaking.o2': "Tu remets le scanner à sa place, et tu ne dis rien.", // nieuw, nalezen
    'c.breaking.o3': "Tu dis que c’est ton collègue.", // nieuw, nalezen
    'c.breaking.w': "Cela peut arriver à tout le monde. Signale-le tout de suite : en général, c’est ton employeur qui paie le dégât, pas toi.", // nieuw, nalezen
    'l.agencyhome': "Le logement et l’aide", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisvesting': "le logement (un endroit pour vivre, organisé par l’agence)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisgenoot': "le colocataire (une personne qui vit dans la même maison)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisregels': "le règlement de la maison (les règles de la maison où tu vis)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huismeester': "le gestionnaire du logement (la personne qui s’occupe de la maison)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meldpunt': "le point de signalement (un endroit où tu peux signaler un problème)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.advies': "le conseil", // nieuw, nalezen // nagelezen AI 28 nov
    's.agencyhome.1': "Je veux mon propre contrat de location.", // nieuw, nalezen // nagelezen AI 28 nov
    's.agencyhome.2': "Il y a de la moisissure dans la salle de bains.", // nieuw, nalezen // nagelezen AI 28 nov
    's.agencyhome.3': "J’appelle le syndicat pour un conseil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.q': "Tu dois quitter le logement vendredi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.a': "C’est très court. Je vais d’abord demander conseil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome': "Ton logement, et où trouver de l’aide", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.b': "L’agence s’occupe de ton logement ? Alors tu reçois ton propre contrat de location, par écrit, séparé de ton contrat de travail. Garde une copie. Il dit ce que tu paies, et comment et quand la location se termine. Ton travail s’arrête ? Ton logement ne s’arrête pas toujours le même jour : demande conseil avant de partir. Un logement dangereux ou trop plein, des menaces, ou un salaire trop bas ? Demande de l’aide : le syndicat, le Juridisch Loket (conseil juridique gratuit), FairWork, ou la Nederlandse Arbeidsinspectie, où tu peux aussi faire un signalement sans donner ton nom. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.p': "Je peux avoir une copie de mon contrat de location ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.s': "Ton travail s’arrête. Le gestionnaire du logement dit que tu dois quitter la maison aujourd’hui. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.o1': "Tu demandes d’abord au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.o2': "Tu pars aujourd’hui, et tu dors chez un ami.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.o3': "Tu fais ton sac, et tu dors dehors.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.w': "Ton contrat de location a ses propres règles, séparées de ton travail. Un conseil t’aide à savoir quand tu dois vraiment partir.", // nieuw, nalezen // nagelezen AI 28 nov
    // The basis units at four lessons (23 November 2026): two new lessons each in Solliciteren, Wonen en papieren, Loon, Verlof, Ziekte, Uitbuiting herkennen, Naar je werk, Je werk afronden, Stage lopen, Meedoen in Nederland and Online op je werk.
    'l.vacancy': "Lire une offre d’emploi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.advertentie': "l’annonce (un texte qui propose un emploi ou une chose)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eis': "l’exigence (ce que tu dois avoir ou savoir faire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parttime': "à temps partiel (moins d’heures par semaine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fulltime': "à temps plein (une semaine de travail complète)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sollicitatiebrief': "la lettre de candidature", // nieuw, nalezen // nagelezen AI 28 nov
    'w.contactpersoon': "la personne de contact (la personne que tu peux appeler ou à qui tu peux écrire)", // nieuw, nalezen // nagelezen AI 28 nov
    's.vacancy.1': "J’ai vu votre annonce sur internet.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vacancy.2': "Le poste est à temps partiel ou à temps plein ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.vacancy.3': "Quelles sont les exigences ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.q': "Pourquoi est-ce que vous appelez ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.a': "J’appelle pour votre offre d’emploi. Elle est encore libre ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.result': "Après l’entretien", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aangenomen': "embauché (tu as eu le poste)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwijzing': "le refus (tu n’as pas eu le poste)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanbod': "l’offre (on te propose le poste)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.proefdag': "le jour d’essai (un jour de travail, pour essayer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nabellen': "rappeler (pour demander où ça en est)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teleurgesteld': "déçu", // nieuw, nalezen // nagelezen AI 28 nov
    's.result.1': { m: "Vous êtes embauché !", f: "Vous êtes embauchée !", x: "Le poste est pour vous !" }, // nieuw, nalezen // nagelezen AI 28 nov
    's.result.2': "J’ai reçu un refus.", // nieuw, nalezen // nagelezen AI 28 nov
    's.result.3': "Le jour d’essai est payé ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.q': "Malheureusement, nous choisissons quelqu’un d’autre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.a': "Dommage. Je peux vous demander pourquoi ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.residence': "Tes papiers de séjour", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verblijfsvergunning': "le titre de séjour", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pasfoto': "la photo d’identité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vingerafdruk': "l’empreinte digitale", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geldig': "valable (on peut encore l’utiliser)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verloopdatum': "la date d’expiration (le dernier jour où c’est valable)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.volgnummer': "le numéro d’attente (le ticket avec ton tour)", // nieuw, nalezen // nagelezen AI 28 nov
    's.residence.1': "Mon titre de séjour est encore valable un an.", // nieuw, nalezen // nagelezen AI 28 nov
    's.residence.2': "Quelle est la date d’expiration de ton passeport ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.residence.3': "J’ai un rendez-vous à la mairie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.q': "Votre titre de séjour va bientôt expirer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.a': "Alors j’en demande tout de suite un nouveau.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.newhome': "Déménager", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brievenbus': "la boîte aux lettres", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meterstand': "le relevé du compteur (les chiffres sur le compteur de gaz, d’électricité ou d’eau)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naambordje': "la plaque avec le nom (ton nom à la porte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.woning': "le logement (une maison ou un appartement)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorsturen': "faire suivre (envoyer à une nouvelle adresse)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verhuisdag': "le jour du déménagement", // nieuw, nalezen // nagelezen AI 28 nov
    's.newhome.1': "Je déménage la semaine prochaine.", // nieuw, nalezen // nagelezen AI 28 nov
    's.newhome.2': "Mon nom n’est pas sur la boîte aux lettres.", // nieuw, nalezen // nagelezen AI 28 nov
    's.newhome.3': "Je donne ma nouvelle adresse.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.q': "Tu habites où maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.a': "Dans un nouveau logement. Voici ma nouvelle adresse.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.payparts': "Ce qu’il y a sur ta fiche de paie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pensioen': "la retraite, la pension (de l’argent pour tes vieux jours)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.periode': "la période (les semaines ou le mois de ce salaire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrag': "le montant (d’argent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.totaal': "le total", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkorting': "l’abréviation (une forme courte d’un mot)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.personeelsnummer': "le matricule (ton numéro dans l’entreprise)", // nieuw, nalezen // nagelezen AI 28 nov
    's.payparts.1': "Que veut dire cette abréviation ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.payparts.2': "Ce montant va à ma retraite.", // nieuw, nalezen // nagelezen AI 28 nov
    's.payparts.3': "Ce salaire est pour quelle période ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.q': "Quel est ton matricule ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.a': "Il est en haut, à côté de mon nom.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.latepay': "Salaire en retard, manquant ou en liquide", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwartwerken': "travailler au noir (sans contrat, sans impôts, sans droits sur papier)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorschot': "l’avance (une partie de ton salaire avant le jour de paie)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nabetaling': "le rappel de salaire (de l’argent que tu reçois plus tard, pour corriger ton salaire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tekort': "le manque (l’argent qui manque)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.betaaldag': "le jour de paie", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bankafschrift': "le relevé bancaire (une liste de l’argent qui entre et qui sort)", // nieuw, nalezen // nagelezen AI 28 nov
    's.latepay.1': "Mon salaire est en retard.", // nieuw, nalezen // nagelezen AI 28 nov
    's.latepay.2': "Je ne travaille pas au noir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.latepay.3': "Je peux avoir une avance ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.q': "Tu recevras l’argent qui manque le mois prochain.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a': "Je peux avoir ça sur papier ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.holiday': "Prévoir tes vacances", // nieuw, nalezen // nagelezen AI 28 nov
    'w.saldo': "le solde (combien de jours il te reste)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.goedkeuren': "approuver (dire oui)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verlopen': "expirer (ce n’est plus valable)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zomervakantie': "les vacances d’été", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukte': "la période chargée (beaucoup de travail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanvraag': "la demande (tu demandes quelque chose, souvent avec un formulaire)", // nieuw, nalezen // nagelezen AI 28 nov
    's.holiday.1': "Il me reste combien de jours de congé ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.holiday.2': "Mon congé est approuvé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.holiday.3': "Je remplis le formulaire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.q': "En été, il y a beaucoup de travail. Tu peux partir en vacances en mai ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.a': "Je préfère en juillet. À ce moment-là, ma famille est à la maison.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.special': "Les congés spéciaux", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bruiloft': "le mariage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begrafenis': "l’enterrement", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geboorteverlof': "le congé de naissance (pour le partenaire, quand un bébé naît)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijzonderverlof': "le congé spécial (par exemple pour un mariage ou un enterrement)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kerstdagen': "Noël (les deux jours de Noël)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijvragen': "demander un jour de congé", // nieuw, nalezen // nagelezen AI 28 nov
    's.special.1': "Mon frère se marie. Je peux demander un jour de congé ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.special.2': "Mon oncle est décédé. L’enterrement est vendredi.", // nieuw, nalezen // nagelezen AI 28 nov
    's.special.3': "Je dois travailler à Noël ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.q': "Félicitations pour ton bébé ! Tu prends le congé de naissance ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.a': "Oui, la première semaine, je suis à la maison.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.unwell': "Ne pas se sentir bien", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoofdpijn': "le mal de tête", // nieuw, nalezen // nagelezen AI 28 nov
    'w.griep': "la grippe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verkouden': "avoir un rhume", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nietlekker': "pas bien (tu te sens un peu malade)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naarhuis': "rentrer à la maison", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitzieken': "rester à la maison jusqu’à la guérison", // nieuw, nalezen // nagelezen AI 28 nov
    's.unwell.1': "Je ne me sens pas bien.", // nieuw, nalezen // nagelezen AI 28 nov
    's.unwell.2': "J’ai mal à la tête et j’ai un rhume.", // nieuw, nalezen // nagelezen AI 28 nov
    's.unwell.3': "Je rentre à la maison. Je suis malade.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.q': "Tu es pâle. Ça va ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a': "Non, je ne me sens pas bien. Je peux rentrer à la maison ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.injury': "Une blessure à cause du travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrijfsongeval': "l’accident du travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verzekering': "l’assurance", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schadevergoeding': "l’indemnisation (de l’argent pour le dommage)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oorzaak': "la cause (pourquoi c’est arrivé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.letsel': "la blessure (un dommage à ton corps)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verklaring': "la déclaration (ce que tu écris ou dis sur ce qui s’est passé)", // nieuw, nalezen // nagelezen AI 28 nov
    's.injury.1': "J’ai eu un accident du travail.", // nieuw, nalezen // nagelezen AI 28 nov
    's.injury.2': "Quelle était la cause ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.injury.3': "Mon collègue l’a vu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.q': "Tu peux écrire ta déclaration ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.a': "Oui. Je peux avoir une copie ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.debt': "Une dette envers le patron ou l’agence", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lening': "le prêt", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lenen': "emprunter, prêter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastzitten': "être coincé (tu ne peux pas partir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tussenpersoon': "l’intermédiaire (quelqu’un qui organise du travail contre de l’argent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rente': "les intérêts (l’argent en plus que tu paies sur un prêt)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.belofte': "la promesse", // nieuw, nalezen // nagelezen AI 28 nov
    's.debt.1': "J’ai dû payer pour ce travail.", // nieuw, nalezen // nagelezen AI 28 nov
    's.debt.2': "Ma dette augmente chaque mois.", // nieuw, nalezen // nagelezen AI 28 nov
    's.debt.3': "L’intermédiaire a mon passeport.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.q': "Tu peux partir seulement quand ta dette est payée.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.a': "Ce n’est pas permis. Je demande de l’aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.inspection': "L’inspection et d’autres aides", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inspectie': "l’inspection (des gens qui vérifient si le travail est juste et sûr)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.controle': "le contrôle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slachtoffer': "la victime", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mensenhandel': "la traite des êtres humains (des personnes sont utilisées et vendues pour le travail ou le sexe)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vertrouwen': "faire confiance", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tolk': "l’interprète", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspection.1': "Demain, l’inspection vient.", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspection.2': "Je peux avoir un interprète ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspection.3': "Je ne fais pas confiance à cet homme.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.q': "Tu veux parler à l’inspection ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.a': "Oui, mais mon patron ne doit pas l’entendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.carpool': "Le covoiturage et la camionnette de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.carpoolen': "faire du covoiturage (aller au travail ensemble dans une voiture)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meerijden': "monter avec quelqu’un (dans la voiture de quelqu’un d’autre)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gordel': "la ceinture de sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.instappen': "monter (dans une voiture, un bus ou un train)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitstappen': "descendre (d’une voiture, d’un bus ou d’un train)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijrijder': "le passager (à côté du conducteur)", // nieuw, nalezen // nagelezen AI 28 nov
    's.carpool.1': "Je peux venir dans ta voiture ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.carpool.2': "Mets ta ceinture.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carpool.3': "Je descends à la gare.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.q': "Qui conduit demain ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.a': "C’est moi qui conduis. Je passe te prendre à six heures.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.train': "Le train, les retards et arriver en retard", // nieuw, nalezen // nagelezen AI 28 nov
    'w.station': "la gare", // nieuw, nalezen // nagelezen AI 28 nov
    'w.perron': "le quai (où tu montes dans le train)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overstappen': "changer (de train ou de bus)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitvallen': "être supprimé (le train ne roule pas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kaartje': "le billet", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reisplanner': "le planificateur de trajet (une appli qui montre les trains et les bus)", // nieuw, nalezen // nagelezen AI 28 nov
    's.train.1': "Mon train est supprimé.", // nieuw, nalezen // nagelezen AI 28 nov
    's.train.2': "Je dois changer une fois.", // nieuw, nalezen // nagelezen AI 28 nov
    's.train.3': "Le train part de quel quai ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.q': "Pourquoi tu arrives si tard ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.a': "Mon train a été supprimé. Je t’ai envoyé un message.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.checklist': "Vérifie avant de finir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.checklist': "la liste de contrôle (une liste de choses à vérifier)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afvinken': "cocher (mettre une coche à côté d’une tâche)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overdoen': "refaire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.compleet': "complet (rien ne manque)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vergeten': "oublier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.resultaat': "le résultat", // nieuw, nalezen // nagelezen AI 28 nov
    's.checklist.1': "Je coche tout sur la liste de contrôle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.checklist.2': "La commande est complète ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.checklist.3': "Je dois refaire ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.q': "Tu n’as rien oublié ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.a': "Je regarde encore une fois la liste de contrôle.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.leavesite': "Quitter ton lieu de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terugzetten': "remettre (à sa place)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vegen': "balayer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vloer': "le sol", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitdoen': "éteindre (la lumière, une machine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alslaatste': "en dernier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterlaten': "laisser (comment tu laisses ta place)", // nieuw, nalezen // nagelezen AI 28 nov
    's.leavesite.1': "Je laisse ma place propre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.leavesite.2': "Qui part en dernier ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.leavesite.3': "Éteins la lumière et ferme la porte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.q': "C’est toi qui pars en dernier aujourd’hui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.a': "Oui. J’éteins tout et je ferme la porte à clé.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.stagedays': "Chaque jour à ton stage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stageplek': "le lieu de stage (l’entreprise où tu fais ton stage)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwezig': "absent (pas là)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanwezig': "présent (là)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stagevergoeding': "la gratification de stage (de l’argent que tu peux recevoir pendant ton stage)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begeleiding': "l’accompagnement (l’aide de la personne qui te guide)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leerling': "l’élève (à l’école)", // nieuw, nalezen // nagelezen AI 28 nov
    's.stagedays.1': { m: "Je suis absent demain. Je suis malade.", f: "Je suis absente demain. Je suis malade.", x: "Je ne viens pas demain. Je suis malade." }, // nieuw, nalezen // nagelezen AI 28 nov
    's.stagedays.2': "Je reçois une gratification de stage ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.stagedays.3': "Sur mon lieu de stage, je travaille quatre jours.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.q': { m: "Pourquoi tu étais absent hier ?", f: "Pourquoi tu étais absente hier ?", x: "Pourquoi tu n’étais pas là hier ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.a': "J’étais malade. J’ai appelé l’école et l’entreprise.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.stageend': "La fin de ton stage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eindgesprek': "l’entretien final (à la fin de ton stage)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geslaagd': "réussi (tu l’as fait assez bien)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gezakt': "échoué (pas assez bien cette fois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.herkansing': "le rattrapage (une nouvelle chance)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedanken': "remercier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.trakteren': "offrir quelque chose (apporter quelque chose de bon à manger pour tout le monde)", // nieuw, nalezen // nagelezen AI 28 nov
    's.stageend.1': "Demain, j’ai mon entretien final.", // nieuw, nalezen // nagelezen AI 28 nov
    's.stageend.2': "J’ai réussi mon stage.", // nieuw, nalezen // nagelezen AI 28 nov
    's.stageend.3': "Je veux remercier tout le monde.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.q': "Ton dernier jour ! Qu’est-ce que tu vas faire maintenant ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.a': "D’abord avoir mon diplôme. Ensuite, je cherche du travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.neighbours': "Ton quartier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buurt': "le quartier", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buurthuis': "la maison de quartier (une maison pour des activités dans ton quartier)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.straat': "la rue", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kennismaken': "faire connaissance (rencontrer quelqu’un pour la première fois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overlast': "la nuisance (du bruit ou des problèmes pour les autres)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buurvrouw': "la voisine", // nieuw, nalezen // nagelezen AI 28 nov
    's.neighbours.1': "J’habite dans cette rue depuis peu.", // nieuw, nalezen // nagelezen AI 28 nov
    's.neighbours.2': "À la bibliothèque, je pratique le néerlandais.", // nieuw, nalezen // nagelezen AI 28 nov
    's.neighbours.3': "Pardon pour le dérangement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.q': "Bonjour, je suis ta nouvelle voisine.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.a': "C’est un plaisir de faire ta connaissance ! Je suis Ali.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.join': "L’école, le sport et le bénévolat", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijwilliger': "le bénévole (quelqu’un qui aide sans être payé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijwilligerswerk': "le bénévolat", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sportclub': "le club de sport", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ouderavond': "la réunion de parents (à l’école)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leraar': "l’enseignant", // nieuw, nalezen // nagelezen AI 28 nov
    'w.basisschool': "l’école primaire", // nieuw, nalezen // nagelezen AI 28 nov
    's.join.1': "Mon fils va à l’école primaire.", // nieuw, nalezen // nagelezen AI 28 nov
    's.join.2': "Je joue au foot dans un club de sport.", // nieuw, nalezen // nagelezen AI 28 nov
    's.join.3': "Le samedi, je fais du bénévolat.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.q': "Tu viens à la réunion de parents ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.a': "Oui. J’aimerais parler avec l’enseignant.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.workphotos': "Photos et données", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gezicht': "le visage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klantgegevens': "les données des clients (nom, adresse, téléphone d’un client)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onlinezetten': "mettre en ligne", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wissen': "effacer, supprimer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werktelefoon': "le téléphone de travail", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestand': "le fichier (sur un ordinateur)", // nieuw, nalezen // nagelezen AI 28 nov
    's.workphotos.1': "Je ne mets pas de photos du travail en ligne.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workphotos.2': "J’efface la photo tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workphotos.3': "Son visage est sur la photo.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.q': "Je peux te prendre en photo ? Pour internet.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.a': "Non, plutôt pas. Je ne veux pas être sur internet.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.device': "Un téléphone et un ordinateur sûrs", // nieuw, nalezen // nagelezen AI 28 nov
    'w.update': "la mise à jour (une nouvelle version d’une appli ou d’un programme)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.virus': "le virus (un programme qui abîme ton ordinateur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wifi': "le wifi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.usbstick': "la clé USB", // nieuw, nalezen // nagelezen AI 28 nov
    'w.installeren': "installer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.openbaar': "public (pour tout le monde)", // nieuw, nalezen // nagelezen AI 28 nov
    's.device.1': "J’installe la mise à jour ce soir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.device.2': "Cette clé USB était par terre.", // nieuw, nalezen // nagelezen AI 28 nov
    's.device.3': "Ce wifi est sûr ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.q': "Je peux mettre cette appli sur le téléphone de travail ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a': "Demande d’abord au service informatique.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy': "Appelle, ou envoie un court message", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.b': "Lis bien l’annonce : les heures, le lieu, et ce que tu dois avoir, comme un permis de conduire ou un certificat. Tu n’as pas besoin d’avoir tout : si tu as presque tout, essaie quand même. Appelle ou écris un court message : dis ton nom, quel poste, et pourquoi tu le veux. Ne paie jamais pour avoir un travail, et n’envoie jamais tes codes de connexion pour une annonce.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.p': "Je n’ai pas de diplôme, mais j’ai beaucoup d’expérience.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.s': "Une annonce demande 3 ans d’expérience. Tu as 2 ans. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.o1': "Tu postules quand même, et tu dis ce que tu sais faire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.o2': "Tu ne postules pas : tu n’as pas assez.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.o3': "Tu écris 3 ans : personne ne vérifie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.w': "Une annonce demande souvent plus que ce dont le poste a vraiment besoin. Être honnête sur ce que tu sais faire marche mieux que mentir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result': "Un non, ce n’est pas la fin", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.b': "Pas de nouvelles après une semaine ? Tu peux rappeler et demander poliment. Tu as reçu un non ? Demande ce que tu peux faire mieux la prochaine fois : beaucoup d’employeurs te le disent. Ensuite, essaie encore : la plupart des gens reçoivent d’abord quelques non. Tu as reçu un oui ? Demande quand tu commences, et demande ton contrat avant de commencer. On t’invite pour un jour d’essai ? Demande avant combien de temps il dure, et s’il est payé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.p': "Qu’est-ce que je peux faire mieux la prochaine fois ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.s': "Après un entretien d’embauche, tu reçois un non par e-mail. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.o1': "Tu demandes poliment ce que tu peux faire mieux.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.o2': "Tu réponds qu’ils ont fait une erreur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.o3': "Tu arrêtes de postuler : ça ne marche pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.w': "Un retour t’aide pour ton prochain entretien. Une question polie laisse aussi une bonne image de toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence': "Tes papiers : vérifie la date", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.b': "Tu viens de l’UE ? Alors tu peux vivre et travailler ici avec un passeport ou une carte d’identité valable : tu n’as pas besoin de titre de séjour. Tu viens d’un pays hors de l’UE ? Alors tu as besoin d’un titre de séjour valable. Sur la carte, il est écrit si tu as le droit de travailler. Vérifie la date d’expiration de tes papiers. Demande un nouveau titre de séjour à l’IND à temps : des mois avant la date, pas la dernière semaine. Garde une copie de chaque lettre. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.p': "Mon titre de séjour expire bientôt. Qu’est-ce que je dois faire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.s': "Ton titre de séjour expire dans deux mois. Tu as beaucoup de travail. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.o1': "Tu en demandes un nouveau maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.o2': "Tu attends la dernière semaine.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.o3': "Tu ne fais rien : le travail passe d’abord.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.w': "Sans titre de séjour valable, tu n’as peut-être plus le droit de travailler. Un nouveau titre prend du temps, alors tu commences tôt.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome': "Nouvelle adresse ? Dis-le à tout le monde", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.b': "Tu déménages ? Donne vite ta nouvelle adresse à la commune (gemeente) : c’est obligatoire. Donne-la aussi à ton employeur, ta banque, ton assurance et ton médecin. Mets ton nom sur la boîte aux lettres, sinon les lettres n’arrivent pas. Le jour du déménagement, note les relevés des compteurs et prends-les en photo. Comme ça, tu paies seulement ce que tu as utilisé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.p': "J’ai déménagé. Voici ma nouvelle adresse.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.s': "Tu as déménagé il y a deux semaines. Tes lettres arrivent encore à ton ancienne adresse. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.o1': "Tu donnes ta nouvelle adresse à la commune maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.o2': "Tu attends : le courrier finira par te trouver.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.o3': "Tu demandes à ton ancien voisin de garder tes lettres.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.w': "Les lettres importantes, comme les amendes ou les lettres des impôts, ont des dates. Quand elles vont à la mauvaise adresse, tu peux les rater.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts': "Lis chaque ligne", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.b': "Ta fiche de paie a beaucoup de lignes et de mots courts. En haut : ton nom, ton matricule et la période. Ensuite ton salaire brut, tes heures et les éventuels suppléments. Ensuite ce qui est retenu : les impôts et les cotisations. Dans beaucoup d’emplois, toi et ton employeur payez tous les deux pour ta retraite : tu vois ta part sur ta fiche de paie. En bas : ton salaire net. Tu ne comprends pas une ligne ? Demande à ton employeur de te l’expliquer. Garde toutes tes fiches de paie. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.p': "Que veut dire cette ligne sur ma fiche de paie ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.s': "Sur ta fiche de paie, de l’argent va à « pensioen ». Tu ne sais pas pourquoi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.o1': "Tu demandes à ton employeur de l’expliquer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.o2': "Tu demandes d’arrêter, pour avoir plus d’argent maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.o3': "Tu ne t’en occupes pas : tu ne vas pas rester si longtemps.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.w': "L’argent de la retraite est mis de côté pour toi, pour plus tard. En général, tu le gardes quand tu changes de travail. Poser la question t’aide à savoir ce qui est à toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay': "Salaire en retard ou en liquide ? Agis à temps", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.b': "Ton salaire doit arriver le jour écrit dans ton contrat ou ta cao. Il est en retard, ou il manque de l’argent ? Pose la question par écrit, par exemple dans un e-mail. Garde tes relevés bancaires et ta propre liste d’heures. On te paie en liquide, sans fiche de paie ? Alors c’est souvent du travail au noir (zwart) : tes heures ne sont pas déclarées, et plus tard c’est difficile de prouver ton travail ou d’avoir une allocation. Demande une fiche de paie. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.p': "Mon salaire n’est pas encore arrivé. Quand est-ce qu’il arrive ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.s': "Ton patron dit : “À partir de maintenant, je te paie en liquide. Pas de fiche de paie, c’est plus simple.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.o1': "Tu dis non, et tu demandes une fiche de paie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.o2': "Tu dis oui : en liquide, c’est plus d’argent.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.o3': "Tu dis oui, mais seulement ce mois-ci.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.w': "Sans fiche de paie, ton travail n’est pas sur papier. Alors tu peux perdre des droits, par exemple à une allocation quand tu perds ton travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday': "Tes jours de congé : prends-les à temps", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.b': "Vérifie combien de jours de congé il te reste : c’est souvent sur ta fiche de paie ou dans l’appli. Prévois tes vacances tôt, et fais ta demande par écrit. Tes jours de congé légaux expirent 6 mois après la fin de l’année, sauf si tu n’as pas pu les prendre. Les jours en plus de ta cao ou de ton contrat restent valables plus longtemps, en général 5 ans. Ton travail se termine ? Alors tu reçois de l’argent pour les jours que tu n’as pas pris. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.p': "Je veux prendre mes jours de congé cette année.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.s': "On est en novembre. Il te reste 12 jours de congé de cette année. Ton responsable ne dit rien. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.o1': "Tu demandes quand tu peux les prendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.o2': "Tu ne fais rien : ils restent pour toujours.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.o3': "Tu les oublies : ils sont perdus maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.w': "Les jours de congé sont faits pour te reposer, et ils peuvent expirer. Si tu demandes à temps, tu peux encore les prévoir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special': "Un mariage, un enterrement, un bébé", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.b': "Ton bébé est né, et tu es le ou la partenaire ? Alors tu as droit à 1 semaine de congé de naissance payé, dans les 4 premières semaines. Ensuite, tu peux avoir jusqu’à 5 semaines de plus, dans les 6 mois après la naissance. L’UWV paie alors au maximum 70 % de ton salaire. Ta cao donne souvent un congé spécial (bijzonder verlof) pour ton mariage, ou pour un enterrement dans ta famille. Les jours fériés, comme Noël : aucune loi ne dit que tu es libre. Ton contrat ou ta cao dit si tu es libre, ou si tu reçois un supplément de salaire. Demande tes jours de congé à temps. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.special.p': "Ma femme va avoir un bébé. Comment je demande le congé de naissance ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.s': "Ton père est décédé à l’étranger. Tu veux aller à l’enterrement. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.o1': "Tu préviens ton employeur, et tu demandes quel congé tu peux avoir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.o2': "Tu pars, et tu le dis quand tu reviens.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.o3': "Tu n’y vas pas : tu n’as plus de jours de congé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.w': "Ton employeur comprend que c’est très important. Beaucoup de cao donnent un congé spécial, et tu peux aussi utiliser tes jours de congé.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell': "Malade au travail, ou en vacances", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.b': "Tu te sens malade au travail ? Dis-le à ton responsable avant de rentrer chez toi : c’est ta déclaration de maladie. Ne pars pas comme ça. Tu as été malade pendant tes vacances ? Préviens ton employeur de la même façon qu’à la maison, aussi depuis l’étranger. Alors, en général, les jours de maladie ne comptent pas comme jours de congé. Tu auras peut-être besoin d’un papier d’un médecin là-bas. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.p': { m: "Je suis tombé malade en vacances.", f: "Je suis tombée malade en vacances.", x: "J’ai été malade en vacances." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.s': "Tu es en vacances dans ton pays. Tu as la grippe et tu restes au lit 5 jours. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.o1': "Tu préviens tout de suite ton employeur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.o2': "Rien : de toute façon, tu es en vacances.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.o3': "Tu le dis à ton employeur quand tu reviens.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.w': "Si tu préviens à temps, en général les jours de maladie ne comptent pas comme jours de congé. Alors tu peux encore utiliser ces jours plus tard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury': "Blessure au travail : note tout", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.b': "Tu t’es fait mal au travail ? Note ce qui s’est passé, quand et où, et qui l’a vu. Prends des photos, et garde tous les papiers du médecin. Demande une copie du rapport d’accident. Tu t’es fait mal parce que le travail n’était pas sûr ? Alors, en général, ton employeur doit t’indemniser. Tu n’as pas besoin de prouver que c’était sa faute : l’employeur doit montrer qu’il a fait assez pour ta sécurité. Demande conseil avant de signer quoi que ce soit. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.p': "Je peux avoir une copie du rapport ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.s': "Tu te blesses à la main sur une machine sans protection. Plus tard, ton patron te demande de signer un papier : “C’était ma propre faute.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.o1': "Tu ne signes pas. Tu demandes d’abord conseil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.o2': "Tu signes, comme ça il n’y a pas de problèmes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.o3': "Tu signes, mais tu gardes une photo du papier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.w': "Ce que tu signes peut compter plus tard, par exemple quand tu demandes une indemnisation. Demande d’abord conseil au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt': "Une dette qui ne finit jamais", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.b': "Aux Pays-Bas, une agence n’a pas le droit de te demander de l’argent pour te trouver un emploi. Tu as dû emprunter de l’argent pour le voyage ou pour le travail, et la dette continue d’augmenter ? Tu dois rester jusqu’à ce qu’elle soit payée ? C’est un signe d’exploitation. Une dette ne veut jamais dire que tu dois continuer à travailler : tu as le droit d’arrêter. Garde chaque papier et chaque message sur la dette. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.p': "Combien je dois encore payer ? Je le veux sur papier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.s': "L’agence a payé ton billet de bus. Maintenant, elle retient de l’argent sur ton salaire chaque semaine, et la dette ne diminue pas. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.o1': "Tu demandes une liste sur papier, et tu cherches de l’aide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.o2': "Tu travailles plus d’heures pour payer plus vite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.o3': "Tu ne dis rien : l’agence t’a rendu service.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.w': "Une dette qui ne diminue pas te bloque. Avec la liste, le syndicat ou FairWork peut vérifier si c’est juste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection': "L’inspection est là pour toi", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.b': "La Nederlandse Arbeidsinspectie vérifie si le travail est sûr et juste : le salaire, les heures et l’exploitation. Les inspecteurs peuvent venir sur ton lieu de travail et parler aux travailleurs. Tu peux leur dire la vérité : ils ne disent pas à ton patron qui a signalé quelque chose. Tu as besoin d’aide dans ta langue ? Demande un interprète. FairWork aide gratuitement les victimes d’exploitation, aussi les personnes sans papiers valables. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.p': "Je veux dire quelque chose, mais sans mon patron.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.s': "Un inspecteur pose des questions sur tes heures. Ton patron t’a dit de dire 8 heures. Tu travailles 12 heures. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.o1': "Tu dis la vérité à l’inspecteur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.o2': "Tu dis 8 heures, comme ton patron l’a dit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.o3': "Tu ne dis rien, et tu pars.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.w': "L’inspecteur peut seulement aider s’il connaît la vérité. Ce que tu dis t’aide, et aide aussi tes collègues.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool': "En voiture : la ceinture, et un accord sur les frais", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.b': "Tout le monde dans la voiture met sa ceinture, aussi à l’arrière. Le conducteur doit avoir un permis de conduire valable, et ne doit pas boire d’alcool avant de conduire. Trop de monde dans la camionnette, ou le conducteur conduit de façon dangereuse ? Dis-le, et ne monte pas. Tu fais du covoiturage avec des collègues ? Mettez-vous d’abord d’accord sur le partage des frais d’essence. Dans la camionnette de travail de l’agence ? Demande combien ça te coûte, et demande-le sur papier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.p': "Il y a trop de monde dans la camionnette. Je ne monte pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.s': "La camionnette de travail a 9 places. Ce matin, 11 personnes veulent monter. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.o1': "Tu ne montes pas, et tu appelles ton responsable.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.o2': "Tu t’assois par terre à l’arrière.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.o3': "Tu te serres : c’est seulement 20 minutes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.w': "Sans place et sans ceinture, un petit accident peut être très grave. Ton employeur ou ton agence peut trouver une autre solution.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train': "Train en retard ? Envoie tout de suite un message", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.b': "Regarde le planificateur de trajet avant de partir : les trains et les bus peuvent être en retard ou supprimés. Ton train est en retard ? Envoie tout de suite un message à ton responsable, avec l’heure où tu vas arriver. Les jours de tempête ou de travaux sur la voie, prends un train plus tôt. Après un long retard, tu peux souvent te faire rembourser : regarde sur le site de la compagnie de train.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.p': "Mon train a du retard. Je serai là à neuf heures.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.s': "Ton train est supprimé. Le prochain part dans 30 minutes. Ton service commence dans 40 minutes. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.o1': "Tu envoies tout de suite un message pour dire que tu seras en retard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.o2': "Tu attends, et tu expliques en arrivant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.o3': "Tu rentres chez toi : ce n’est pas ta faute.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.w': "Ton responsable peut mieux organiser le travail s’il le sait tôt. Un retard n’est pas ta faute, mais le signaler, c’est ton travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist': "Vérifie d’abord toi-même", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.b': "Avant de dire « klaar » (fini), vérifie ton propre travail. Utilise la liste de contrôle s’il y en a une, et coche chaque étape. Regarde ton travail comme si tu étais le client. Quelque chose ne va pas ? Refais-le maintenant : c’est plus rapide que plus tard. Tu as un doute ? Demande à un collègue de regarder. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.p': "J’ai fini. Tu peux vérifier un moment ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.s': "Tu as fini. Sur la liste de contrôle, une étape n’est pas cochée. Tu penses que tu l’as faite. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.o1': "Tu vérifies encore cette étape, puis tu la coches.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.o2': "Tu la coches : tu l’as sûrement faite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.o3': "Tu la laisses ouverte : personne ne lit la liste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.w': "Une liste de contrôle aide seulement si elle est vraie. Regarder encore une fois prend une minute. Une erreur peut prendre des heures.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite': "Laisse tout comme tu veux le retrouver", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.b': "À la fin de ton travail, laisse ta place propre et sûre. Remets les outils et le matériel à leur place, et balaie le sol. Éteins les machines et les lumières que tu as utilisées. C’est toi qui pars en dernier ? Vérifie les fenêtres et les portes, et ferme à clé comme ton entreprise le demande. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.p': { m: "Je suis le dernier. Je dois fermer la porte à clé ?", f: "Je suis la dernière. Je dois fermer la porte à clé ?", x: "Je pars en dernier. Je dois fermer la porte à clé ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.s': "C’est toi qui pars en dernier du travail. Tu ne sais pas comment mettre l’alarme. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.o1': "Tu appelles ton responsable et tu demandes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.o2': "Tu pars sans mettre l’alarme : il est tard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.o3': "Tu essaies des boutons jusqu’à ce que ça bipe.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.w': "Un bâtiment sans alarme n’est pas sûr. Ton responsable préfère recevoir un appel que trouver un problème demain.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays': "Un élève, et un collègue", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.b': "En stage, tu es là pour apprendre, mais tu travailles comme un collègue : à l’heure, avec le règlement, et tu appelles quand tu es malade. Tu peux poser beaucoup de questions : c’est pour ça que tu es là. Ton travail doit t’aider à apprendre, pas seulement nettoyer ou porter toute la journée. Ce n’est pas le cas ? Parle à ton référent de stage à l’école. Une gratification de stage n’est pas toujours donnée : renseigne-toi avant de commencer. Les règles changent d’une école à l’autre : demande à ton référent de stage.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.p': "Je veux apprendre ça aussi. Je peux regarder ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.s': "Pendant ton stage, tu nettoies seulement la cantine, tous les jours, depuis trois semaines. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.o1': "Tu en parles avec ton référent de stage.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.o2': "Tu le fais et tu ne dis rien : tu es élève.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.o3': "Tu restes chez toi jusqu’à ce qu’on te donne un autre travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.w': "Un stage sert à apprendre ton métier. Ton référent peut parler avec l’entreprise de tâches plus utiles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend': "Bien finir, et demander une référence", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.b': "Pendant l’entretien final, tu entends ce qui s’est bien passé et ce qui peut être mieux. Demande des exemples, et note-les pour ton prochain travail. Ça s’est bien passé ? Demande si tu peux donner leur nom comme référence. Le dernier jour, remercie tes collègues : ici, beaucoup de gens apportent un petit quelque chose à manger, comme un gâteau ou des bonbons. Les règles changent d’une école à l’autre : demande à ton référent de stage.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.p': "Je peux donner votre nom comme référence ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.s': "C’est le dernier jour de ton stage. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.o1': "Tu remercies tes collègues, et tu dis au revoir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.o2': "Tu pars discrètement, sans rien dire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.o3': "Tu demandes un cadeau à l’entreprise.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.w': "Un bon au revoir laisse une bonne image. Peut-être que tu veux travailler là plus tard, ou que tu as besoin d’eux comme référence.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours': "Dis bonjour à tes voisins", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.b': "Tu viens d’arriver dans une rue ? Dis bonjour à tes voisins et dis-leur ton nom. Comme ça, les problèmes sont plus faciles à régler plus tard. Tu travailles la nuit, ou tu vis avec beaucoup de gens ? Fais peu de bruit tard le soir et la nuit. Sors tes poubelles le bon jour. À la bibliothèque et à la maison de quartier, tu peux souvent pratiquer le néerlandais, parfois gratuitement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.p': "Bonjour, je suis Ali. J’habite à côté.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.s': "Tu vis avec cinq collègues. Un voisin dit qu’il y a souvent du bruit la nuit. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.o1': "Tu t’excuses, et tu promets de faire moins de bruit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.o2': "Tu dis que vous travaillez tous et que vous avez besoin de vous détendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.o3': "Tu ne dis rien, et tu fermes la porte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.w': "Une bonne discussion tôt évite des problèmes plus grands. Les voisins qui te connaissent sont souvent plus gentils et plus serviables.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join': "Participe : tu apprends le néerlandais plus vite", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.b': "En dehors du travail, tu apprends le néerlandais le plus vite en faisant des choses avec des gens : du sport, un club, ou du bénévolat. Ton enfant va à l’école ? Va à la réunion de parents, même si ton néerlandais n’est pas parfait : l’enseignant veut te rencontrer. Tu peux demander qu’on parle lentement, ou utiliser une appli de traduction. Le bénévolat fait aussi bien sur ton CV.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.p': "Vous pouvez parler un peu plus lentement ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.s': "On t’invite à la réunion de parents. Ton néerlandais n’est pas encore bon. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.o1': "Tu y vas, et tu utilises un néerlandais simple ou une appli.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.o2': "Tu n’y vas pas : l’enseignant ne va pas te comprendre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.o3': { m: "Tu envoies un petit message pour dire que tu es occupé.", f: "Tu envoies un petit message pour dire que tu es occupée.", x: "Tu envoies un petit message pour dire que tu n’as pas le temps." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.w': "L’enseignant veut parler de ton enfant, pas de ton néerlandais. Venir montre que ton enfant compte pour toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos': "Demande d’abord, publie ensuite", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.b': "Une photo au travail peut montrer plus que tu ne penses : un client, un usager, un écran ou un papier avec des noms. Ne mets pas de photos du travail en ligne sans l’accord de ton employeur, et jamais de photos de personnes sans leur oui. Les données des clients restent au travail : ne les envoie pas sur ton propre téléphone ou ton propre e-mail. Tu as envoyé quelque chose par erreur ? Dis-le tout de suite à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.p': "Je demande d’abord l’autorisation.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.s': "Un collègue met une photo drôle d’un client dans l’appli de l’équipe. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.o1': "Tu dis que ce n’est pas correct, et tu ne la partages pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.o2': "Tu la partages : c’est seulement dans l’appli de l’équipe.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.o3': "Tu la likes, mais tu ne la partages pas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.w': "Le client n’a pas dit oui pour cette photo. Les photos dans une appli peuvent aller partout, vite. Le dire gentiment protège le client et ton collègue.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device': "Les mises à jour oui, les clés bizarres non", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.b': "Installe les mises à jour sur ton téléphone et ton ordinateur : elles ferment les failles que les pirates utilisent. Tu as trouvé une clé USB ? Ne la mets pas dans ton ordinateur : donne-la au service informatique. Sur un téléphone ou un ordinateur de travail, installe seulement les applis que ton travail autorise. Sur un wifi public, ne te connecte pas à ta banque ou à ton travail. Verrouille ton téléphone avec un code. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.p': "J’ai trouvé une clé USB. Qu’est-ce que je dois en faire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.s': "Tu trouves une clé USB sur le parking. Il est écrit « Salaris » dessus. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.o1': "Tu la donnes au service informatique.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.o2': "Tu la mets dans ton ordinateur pour voir à qui elle est.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.o3': "Tu la prends chez toi et tu la regardes là-bas.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.w': "Une clé peut avoir un virus, même quand elle a l’air intéressante. Le service informatique peut la vérifier sans danger.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" (four lessons) and the VOG lesson of "Werken via een uitzendbureau" (23 November 2026).
    'u.safework': "La sécurité au travail", // nieuw, nalezen // nagelezen AI 28 nov
    'l.vog': "Ton passé : la VOG", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vog': "le certificat de bonne conduite (VOG : un papier du gouvernement qui dit que ton passé n’est pas un problème pour ce travail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.strafblad': "le casier judiciaire (le dossier de la justice sur les crimes pour lesquels on t’a puni ou soupçonné)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.screening': "le contrôle des antécédents (une vérification de ton passé avant de commencer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.personenregister': "le registre pour la garde d’enfants (toute personne qui travaille dans la garde d’enfants doit y être inscrite)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beveiligerspas': "la carte d’agent de sécurité (la carte qu’il te faut pour travailler comme agent de sécurité)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verleden': "le passé", // nieuw, nalezen // nagelezen AI 28 nov
    's.vog.1': "Dans les soins, on demande presque toujours une VOG.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vog.2': "J’ai une VOG et je figure dans le registre pour la garde d’enfants.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vog.3': "Je reçois ma carte d’agent de sécurité après le contrôle des antécédents.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.q': "L’agence demande une VOG. Tu l’as déjà ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.a': "Non. J’attends encore l’e-mail de Justis.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.safetysigns': "Les panneaux de sécurité", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verbodentoegang': "accès interdit (un panneau rond rouge sur une porte ou une clôture : tu ne peux pas entrer)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oordoppen': "les bouchons d’oreilles (un panneau rond bleu avec des oreilles dit : porte-les ici)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hoogspanning': "haute tension (un panneau jaune avec un éclair noir : danger, électricité)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pijl': "la flèche (sur un panneau vert, elle montre le chemin vers la sortie)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.alleenpersoneel': "réservé au personnel (un panneau sur une porte : seules les personnes qui travaillent ici peuvent entrer)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pictogram': "le pictogramme (un dessin simple qui dit quelque chose sans mots)", // nieuw, nalezen // nagelezen AI 28 nov
    's.safetysigns.1': "Un panneau rond et rouge veut dire : c’est interdit.", // nieuw, nalezen // nagelezen AI 28 nov
    's.safetysigns.2': "Un panneau bleu dit ce que tu dois faire.", // nieuw, nalezen // nagelezen AI 28 nov
    's.safetysigns.3': "Suis les flèches vertes jusqu’à la sortie de secours.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safetysigns.q': "Qu’est-ce que ce panneau jaune veut dire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.a': "Attention, haute tension. Ne touche pas.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.substances': "Les produits dangereux", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stofmasker': "le masque anti-poussière (il couvre ton nez et ta bouche)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.giftig': "toxique (c’est du poison)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijtend': "corrosif (ça brûle la peau ou ça ronge le métal)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drinkfles': "la bouteille de boisson (une bouteille pour boire, une gourde)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opbergen': "ranger (à sa propre place, par exemple une armoire qui ferme à clé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dop': "le bouchon (d’une bouteille ou d’un bidon)", // nieuw, nalezen // nagelezen AI 28 nov
    's.substances.1': "Regarde d’abord le pictogramme de danger sur l’étiquette.", // nieuw, nalezen // nagelezen AI 28 nov
    's.substances.2': "Ne le verse jamais dans une bouteille de boisson.", // nieuw, nalezen // nagelezen AI 28 nov
    's.substances.3': "Ici, tu dois porter un masque anti-poussière.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.q': "Ce produit est toxique ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a': "C’est sur la fiche de données de sécurité. Je vais regarder.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.firefight': "Le feu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ruiken': "sentir (par exemple de la fumée)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zuurstof': "l’oxygène (dans l’air ; le feu en a besoin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blussen': "éteindre (un feu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blusdeken': "la couverture anti-feu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.openvuur': "le feu nu (une flamme, par exemple d’un briquet ou d’un brûleur à gaz)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandslang': "le tuyau d’incendie (sur un enrouleur dans le mur)", // nieuw, nalezen // nagelezen AI 28 nov
    's.firefight.1': "Ne jette jamais d’eau sur de l’huile qui brûle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firefight.2': "Tu éteins toi-même seulement un petit feu.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firefight.3': "Mets la couverture anti-feu sur la casserole.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.q': "Il y a le feu dans la poubelle !", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.a': "Il est petit. Je vais chercher l’extincteur.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.permitwork': "Permis, espaces confinés et levage", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkvergunningveilig': "le permis de travail sécurité (un papier de sécurité pour un travail dangereux : quoi, où et quels dangers ; pas tes papiers de séjour ou de travail)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beslotenruimte': "l’espace confiné (une cuve, une fosse ou un égout : petit, avec peu d’air frais)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gasmeting': "la mesure des gaz (tu mesures l’air avant d’entrer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mangatwacht': "le surveillant extérieur (la personne qui reste dehors à l’ouverture, garde le contact et donne l’alarme)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.signaalgever': "le signaleur (la personne qui fait les signes de la main au grutier)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hijsen': "lever (une charge avec une grue)", // nieuw, nalezen // nagelezen AI 28 nov
    's.permitwork.1': "Sans permis de travail sécurité, on ne commence pas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.permitwork.2': "On fait d’abord une mesure des gaz. Ensuite seulement, on entre dans l’espace confiné.", // nieuw, nalezen // nagelezen AI 15 dec
    's.permitwork.3': "Regarde le signaleur : lever, descendre, stop.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.q': "Qui reste dehors près de la cuve ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.a': { m: "Moi. Je suis le surveillant extérieur.", f: "Moi. Je suis la surveillante extérieure.", x: "Moi. C’est moi qui surveille de l’extérieur." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog': "La VOG : un contrôle de ton passé", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.b': "Pour certains emplois, l’agence ou l’employeur demande une VOG (Verklaring Omtrent het Gedrag). C’est un papier du gouvernement : il dit que ton passé n’est pas un problème pour ce travail. Dans les soins, la garde d’enfants et la sécurité, il en faut presque toujours une. En général, l’employeur commence la demande en ligne. Tu reçois un e-mail de Justis, et tu termines la demande avec DigiD et tu paies. Demande d’abord qui paie : souvent, l’employeur te rembourse. Pour les bénévoles qui travaillent avec des enfants ou des personnes vulnérables, c’est souvent gratuit. Tu as un casier judiciaire ? Ça ne veut pas toujours dire pas de VOG : Justis regarde ce qui compte pour ce travail. Tu as un doute ? Demande au Juridisch Loket. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.p': "Je dois payer la VOG moi-même ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.s': "Ton nouveau travail dans une maison de soins demande une VOG. Il y a des années, tu as eu un problème avec la police. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.o1': "Tu fais la demande, et tu demandes au Juridisch Loket si ça t’inquiète.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.o2': "Tu ne fais pas la demande : tu ne l’auras jamais.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.o3': "Tu dis que tu n’as pas le temps, et tu cherches un autre travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.w': "Justis regarde seulement ce qui compte pour le travail. Beaucoup de gens avec quelque chose dans leur passé reçoivent quand même une VOG. Un conseil aide si tu as un doute.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns': "C’est quoi, le VCA ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.b': "Le VCA est un certificat de sécurité. Beaucoup d’entreprises le demandent, aussi via une agence, par exemple dans la construction et l’industrie. La plupart des travailleurs font le B-VCA (VCA Basis) ; un responsable fait le VOL-VCA. Tu suis une formation, et tu passes un examen avec des questions à choix multiples dans un centre d’examen reconnu. Tu peux souvent passer l’examen en plusieurs langues, par exemple en anglais ou en polonais : demande au centre d’examen. Le diplôme est valable 10 ans. Souvent, l’employeur ou l’agence paie : demande avant de payer toi-même. Une agence ne peut pas retenir n’importe quels frais sur ton salaire (voir le thème sur le travail en intérim). Dans ces leçons, tu apprends quelques mots que tu rencontres dans le travail en sécurité et dans le VCA. Pour le VCA, tu suis une formation et tu passes un examen. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.p': "Qui paie la formation VCA ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.s': "Une agence dit : “Il te faut le VCA. Tu paies la formation, ou on la retient sur ton salaire.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.o1': "Tu demandes qui paie, et tu le fais mettre par écrit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.o2': "Tu paies tout de suite, pour avoir le travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.o3': "Tu ne dis rien, et tu signes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.w': "Souvent, l’employeur ou l’agence paie le VCA. Si tu dois payer quelque chose, tu veux le savoir avant, sur papier.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances': "Lis l’étiquette, ensuite travaille", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.b': "Un produit dangereux a un losange rouge sur l’étiquette, avec un dessin noir dedans : le pictogramme de danger. Le dessin montre le danger, par exemple le feu, le poison, ou un produit qui brûle la peau. L’étiquette et la fiche de données de sécurité (veiligheidsblad) disent comment travailler avec sans danger, et quoi faire si quelque chose tourne mal. Porte ce qu’elles disent : des gants, des lunettes de sécurité ou un masque. Ferme le bouchon, et range le produit à sa propre place. Ne le verse jamais dans une bouteille de boisson : quelqu’un peut le boire. Ne mange pas, ne bois pas et ne fume pas pendant que tu travailles avec, et lave-toi les mains après. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.p': "Où est la fiche de données de sécurité de ce produit ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.s': "Un collègue verse un produit de nettoyage dans une bouteille d’eau vide, pour l’emporter. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.o1': "Tu dis que c’est dangereux : quelqu’un peut le boire.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.o2': "Rien : c’est sa bouteille à lui.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.o3': "Tu mets un petit autocollant sur la bouteille.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.w': "Dans une bouteille de boisson, un produit ressemble à de l’eau ou à de la limonade. Quelqu’un peut le boire par erreur. Un produit reste dans son propre emballage, avec l’étiquette.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight': "Petit feu ou grand feu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.b': "Le feu a besoin de trois choses : du combustible, de l’air et de la chaleur. C’est le triangle du feu. Enlève une des trois, et le feu s’éteint. Une couverture anti-feu enlève l’air. L’eau enlève la chaleur, mais n’utilise jamais d’eau sur de l’huile ou de la graisse qui brûle, ni sur des appareils électriques. Regarde l’extincteur : il dit à quoi il sert. La mousse et la poudre marchent sur beaucoup de feux ; le CO2 est bon pour les feux électriques. Garde les étincelles et le feu nu loin des produits qui brûlent facilement. Éteins toi-même seulement un petit feu, et seulement quand c’est sans danger. Il est plus grand ? Sors, ferme la porte derrière toi, et donne l’alarme. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.p': "Où est la couverture anti-feu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.s': "À la cantine, de l’huile prend feu dans une casserole. Les flammes sont encore petites. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.o1': "Tu mets la couverture anti-feu sur la casserole.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.o2': "Tu jettes un verre d’eau dessus.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.o3': "Tu portes la casserole dehors.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.w': "De l’eau sur de l’huile qui brûle fait une grosse boule de feu. La couverture enlève l’air, et le feu s’éteint. Éteins la plaque de cuisson si tu peux.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork': "Travail dangereux : d’abord le permis", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.b': "Pour un travail dangereux, comme souder près de choses qui brûlent, ou travailler dans une cuve ou une fosse, l’entreprise utilise souvent un permis de travail sécurité (werkvergunning). C’est un papier de sécurité, pas tes papiers de séjour ou de travail. Il dit ce que tu fais, où, quels dangers il y a, et quoi faire contre eux. Lis-le, et commence seulement quand il est signé. Dans un espace confiné, il peut y avoir trop peu d’air ou un gaz dangereux : d’abord une mesure des gaz, et un surveillant reste dehors. Quelqu’un a un problème à l’intérieur ? Donne l’alarme : n’entre jamais sans protection. Avec une grue, une seule personne fait les signes : le signaleur. Ne te mets jamais sous une charge suspendue. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.p': "Le permis de travail sécurité est déjà signé ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.s': { m: "Ton collègue dans une cuve ne répond pas. Tu es le surveillant extérieur. Que fais-tu ?", f: "Ton collègue dans une cuve ne répond pas. Tu es la surveillante extérieure. Que fais-tu ?", x: "Ton collègue dans une cuve ne répond pas. C’est toi qui surveilles de l’extérieur. Que fais-tu ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.o1': "Tu donnes l’alarme, et tu restes dehors.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.o2': "Tu entres vite pour l’aider.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.o3': "Tu attends quelques minutes, puis tu regardes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.w': "Le gaz qui a fait du mal à ton collègue peut te faire du mal aussi. Beaucoup de victimes dans les cuves étaient des sauveteurs. Après l’alarme, une aide avec protection arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'l.height': "Travailler en hauteur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klimmen': "grimper, monter (sur une échelle ou un échafaudage)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.trede': "la marche, l’échelon (d’une échelle : la partie où tu poses le pied)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.leuning': "la rambarde (tu t’y tiens, et elle t’empêche de tomber)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wiebelen': "bouger, vaciller (ça bouge, ça ne tient pas bien)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rand': "le bord (d’un toit, d’un plancher ou d’un trou : tu peux tomber)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hoogwerker': "la nacelle élévatrice (une machine avec un panier qui te monte en hauteur)", // nieuw, nalezen // nagelezen AI 15 dec
    's.height.1': "Ne monte pas sur les marches du haut.", // nieuw, nalezen // nagelezen AI 15 dec
    's.height.2': "Ici, il n’y a pas de rambarde. Reste loin du bord.", // nieuw, nalezen // nagelezen AI 15 dec
    's.height.3': "Ce travail est long. On prend la nacelle.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.q': "L’échelle bouge. Tu peux la tenir un moment ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.a': "Oui. Je la tiens jusqu’à ce que tu sois en bas.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height': "L’échelle, c’est pour un travail court", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.b': "Les chutes de hauteur sont une des causes les plus fréquentes d’accidents graves au travail. Une échelle, c’est pour un travail court et léger. Pour un travail plus long, l’entreprise te donne un échafaudage ou une nacelle élévatrice (hoogwerker). Pose l’échelle sur un sol plat et solide. Elle bouge ? Descends et remets-la bien. Elle n’est toujours pas stable ? Demande à un collègue de la tenir. Monte face à l’échelle, et garde trois points d’appui : deux pieds et une main, ou deux mains et un pied. Ne monte pas sur les marches du haut. Près d’un bord où tu peux tomber, il faut une rambarde, ou tu portes une protection antichute. Ça ne te semble pas sûr ? Dis-le avant de monter. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.p': "Qui tient l’échelle ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.s': "Tu dois travailler en haut d’un mur pendant deux heures. Il y a seulement une échelle. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.o1': "Tu demandes un échafaudage ou une nacelle.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.o2': "Tu prends l’échelle : c’est plus rapide.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.o3': "Tu poses l’échelle sur une table, pour monter plus haut.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.w': "Une échelle, c’est pour un travail court et léger. Deux heures sur une échelle, ça fatigue, et les gens fatigués tombent. Un échafaudage ou une nacelle, c’est plus sûr.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie", the fourth own unit of Productie (23 November 2026).
    'u.process': "Opérateur dans l’industrie de process", // nieuw, nalezen // nagelezen AI 28 nov
    'l.plantround': "La ronde et la salle de contrôle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.controlekamer': "la salle de contrôle (là où les opérateurs surveillent toute l’usine sur des écrans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.operator': "l’opérateur (la personne qui fait tourner et surveille les machines d’une usine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukmeter': "le manomètre (un compteur rond avec une aiguille)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.niveau': "le niveau (à quel point une cuve ou un silo est plein)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snelheid': "la vitesse (à quelle vitesse une ligne ou une machine tourne)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmmelding': "le message d’alarme (un avertissement sur l’écran : quelque chose ne va pas)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantround.1': "Je fais ma ronde.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantround.2': "La pression est trop haute.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantround.3': "Je note la valeur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.q': "Pourquoi il y a une alarme sur l’écran ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.a': "Le niveau dans la cuve deux est trop haut.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.plantfault': "Une panne", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stilstand': "l’arrêt (la ligne s’arrête, et rien n’est produit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opstarten': "démarrer (une machine ou une ligne, étape par étape)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stilzetten': "arrêter (arrêter une machine de la bonne façon)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.technischedienst': "le service de maintenance (le TD : ils réparent les machines)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderhoudsmonteur': "le technicien de maintenance", // nieuw, nalezen // nagelezen AI 28 nov
    'w.resetten': "réarmer (effacer un défaut sur l’écran ou sur le pupitre de commande)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantfault.1': "En cas de panne, j’appelle le chef de poste.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantfault.2': "Ne mets jamais la main dans une machine qui tourne.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantfault.3': "Le service de maintenance arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.q': "Je peux redémarrer la ligne ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a': "Non, attends. Le cadenas du mécanicien est encore dessus.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shiftwork': "Les équipes et les nuits", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ploeg': "l’équipe (le groupe qui travaille aux mêmes horaires)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ploegwissel': "le changement d’équipe (une équipe rentre chez elle, l’équipe suivante commence)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.volcontinu': "en continu (l’usine tourne jour et nuit, tous les jours de la semaine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overdagslapen': "dormir le jour (après un service de nuit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.broodtrommel': "la boîte à repas", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aflosser': "la relève (le collègue qui prend ta place)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shiftwork.1': "Notre usine tourne en continu.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shiftwork.2': "Écris-le dans le registre pour l’équipe suivante.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shiftwork.3': "Je suis à l’heure pour la transmission.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.q': "Qu’est-ce qui s’est passé cette nuit ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a': "La pompe trois s’est arrêtée. C’est dans le registre.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.heatdust': "Chaleur, vapeur et poussière", // nieuw, nalezen // nagelezen AI 28 nov
    'w.smeltoven': "le four de fusion (un four très chaud qui fait fondre le verre ou le métal)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoom': "la vapeur (de la vapeur d’eau très chaude)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoomleiding': "la conduite de vapeur (elle est chaude, même quand tu ne vois pas de vapeur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hittekleding': "les vêtements de protection contre la chaleur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwartsstof': "la poussière de quartz (une poussière très fine d’argile, de sable ou de pierre ; elle abîme tes poumons)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.explosiegevaar': "le risque d’explosion (la poussière ou la vapeur dans l’air peut exploser ; un panneau jaune avec EX)", // nieuw, nalezen // nagelezen AI 28 nov
    's.heatdust.1': "Bois souvent de l’eau près du four de fusion.", // nieuw, nalezen // nagelezen AI 28 nov
    's.heatdust.2': "La poussière de quartz ne se voit pas. Mets ton masque anti-poussière.", // nieuw, nalezen // nagelezen AI 28 nov
    's.heatdust.3': "Ici, il y a un risque d’explosion : pas d’étincelles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.q': "Je peux entrer dans cette zone avec mon téléphone ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a': "Non. Ici, il y a un risque d’explosion.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround': "Fais ta ronde, et note tout", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.b': "Une usine qui tourne jour et nuit a besoin d’yeux et d’oreilles. Pendant ta ronde, tu regardes, tu écoutes et tu sens : un nouveau bruit, une fuite ou une odeur bizarre peut être le premier signe d’un problème. Tu lis les compteurs : la température, la pression, la vitesse et le niveau. Note chaque valeur tout de suite, avec l’heure, sur la liste ou dans le système. Pas plus tard, de mémoire. Une valeur est trop haute ou trop basse ? Dis-le tout de suite à la salle de contrôle ou à ton chef de poste. Une alarme sur l’écran n’est jamais « juste une alarme » : ne l’éteins pas avant de savoir pourquoi elle s’est déclenchée. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.p': "La température est trop haute.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.s': "Pendant ta ronde, la pression est un peu trop haute. Ton service est presque fini. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.o1': "Tu le dis tout de suite à la salle de contrôle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.o2': "Tu le notes, et tu ne le dis à personne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.o3': "Tu laisses ça à l’équipe suivante.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.w': "Dans une usine, un petit changement peut grandir vite. Quand la salle de contrôle le sait tôt, elle peut agir avant qu’un problème arrive.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault': "Arrêter, cadenasser, puis réparer", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.b': "Quand il y a une panne, la ligne s’arrête, et tout le monde veut qu’elle tourne vite à nouveau. Mais c’est justement à ce moment-là qu’il y a beaucoup d’accidents. Ne mets jamais la main dans une machine qui tourne, même pas « juste un instant ». Appelle ton chef de poste ou le service de maintenance. Avant que quelqu’un travaille sur la machine, elle est arrêtée et cadenassée, pour que personne ne puisse la démarrer. Souvent, chaque personne qui travaille dessus met son propre cadenas. Redémarre seulement quand tous les cadenas sont enlevés et que ton chef de poste dit que c’est sans danger. Redémarre étape par étape, comme tu l’as appris. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.p': "Il y a encore un cadenas dessus.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.s': "Un produit est coincé dans la machine. La machine tourne encore. Un collègue dit : “Tire-le vite.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.o1': "Tu ne mets pas la main dedans : tu appelles le chef de poste.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.o2': "Tu le tires vite avec la main.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.o3': "Tu le pousses avec un bâton pendant que la machine tourne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.w': "Une machine qui tourne encore peut bouger à tout moment. Une machine arrêtée et cadenassée ne peut pas te blesser.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork': "Les nuits : dormir, manger, être à l’heure", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.b': "Beaucoup d’usines tournent jour et nuit, tous les jours de la semaine. Tu travailles le matin, le soir et la nuit à tour de rôle, souvent en trois ou cinq équipes. Après un service de nuit, dors dans une chambre sombre et calme, et dis à ta famille quand tu dors. Mange à heures fixes, et apporte ta propre nourriture : la nuit, la cantine est souvent fermée. Sois à l’heure pour la transmission : ton collègue attend, et l’usine ne peut pas rester sans personne. Pour le travail de nuit, il y a des règles en plus, dans la loi et souvent dans la convention collective (cao), par exemple sur le repos après tes nuits. Demande quelles sont les règles là où tu travailles. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.p': "Quelles sont les règles pour les services de nuit ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.s': { m: "Après quatre nuits, ton chef de poste te demande de travailler encore une nuit. Tu es très fatigué. Que fais-tu ?", f: "Après quatre nuits, ton chef de poste te demande de travailler encore une nuit. Tu es très fatiguée. Que fais-tu ?", x: "Après quatre nuits, ton chef de poste te demande de travailler encore une nuit. Tu ressens une très grande fatigue. Que fais-tu ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.o1': { m: "Tu dis que tu es très fatigué, et tu demandes quelles sont les règles.", f: "Tu dis que tu es très fatiguée, et tu demandes quelles sont les règles.", x: "Tu parles de ta grande fatigue, et tu demandes quelles sont les règles." }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.o2': "Tu dis oui, et tu bois beaucoup de café.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.o3': "Tu dis oui, et tu dors un peu pendant ta pause.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.w': "Les gens fatigués font plus d’erreurs, et dans une usine, une erreur peut être dangereuse. Il y a des règles sur le repos après les services de nuit.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust': "Chaleur, poussière et étincelles", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.b': "Près d’un four de fusion, d’un four de cuisson ou de la vapeur, il fait très chaud. Bois souvent de l’eau, même avant d’avoir soif. Porte les vêtements de protection contre la chaleur, et ne touche pas les tuyaux ou les pièces sans gants : la vapeur et le métal chaud brûlent, même quand tu ne les vois pas. Tu as la tête qui tourne ou tu te sens mal ? Arrête-toi, va dans un endroit frais et dis-le à quelqu’un. La poussière d’argile, de sable ou de pierre peut contenir de la poussière de quartz (kwartsstof). Tu ne la vois pas, mais elle abîme tes poumons. Utilise l’aspiration, porte ton masque anti-poussière, et ne souffle jamais la poussière avec de l’air comprimé. Dans certaines zones, la poussière ou la vapeur peut exploser : un panneau jaune avec EX le montre. Là : pas d’étincelles, pas de feu, et souvent pas de téléphone normal. Demande ce qui est permis dans chaque zone. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.p': "Je ne me sens pas bien. Je vais dans un endroit frais.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.s': "Il y a de la poussière d’argile fine sur ta machine. Un collègue dit : “Souffle-la avec la soufflette.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.o1': "Tu nettoies à l’humide, ou avec l’aspirateur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.o2': "Tu souffles : c’est plus rapide.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.o3': "Tu laisses ça à l’équipe suivante.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.w': "Souffler fait voler la poussière, dans l’air et dans tes poumons. Un chiffon humide ou un aspirateur garde la poussière au sol.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (debts, taxes, discrimination, the union, kiln, mixing lab, first weeks, order picking) (26 November 2026).
    'l.discrimination': "Discrimination et intimidation", // nieuw, nalezen // nagelezen AI 28 nov
    'w.andersbehandelen': "traiter différemment (moins bien que les autres)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkomst': "l’origine (le pays ou le groupe d’où viennent toi ou ta famille)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geloof': "la religion, la foi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitschelden': "insulter (dire des mots méchants à quelqu’un)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedreigen': "menacer (dire qu’on va faire du mal à quelqu’un)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geweld': "la violence", // nieuw, nalezen // nagelezen AI 28 nov
    's.discrimination.1': "On me traite différemment à cause de ma religion.", // nieuw, nalezen // nagelezen AI 28 nov
    's.discrimination.2': "Il me menace. Je ne me sens pas en sécurité.", // nieuw, nalezen // nagelezen AI 28 nov
    's.discrimination.3': "J’ai le droit de dire non, même à mon patron.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.q': "Ça va ? Ils t’insultent tout le temps.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.a': "Non, ça ne va pas. Je vais le signaler.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.union': "Le syndicat et le conseil d’entreprise", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lidworden': "devenir membre, adhérer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.contributie': "la cotisation (tu la paies chaque mois)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opkomenvoor': "défendre (défendre les intérêts de quelqu’un)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderhandelen': "négocier (parler jusqu’à ce que les deux côtés soient d’accord)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loonsverhoging': "l’augmentation de salaire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ondernemingsraad': "le conseil d’entreprise (l’OR : des collègues élus pour parler avec le directeur)", // nieuw, nalezen // nagelezen AI 28 nov
    's.union.1': "Je deviens membre du syndicat.", // nieuw, nalezen // nagelezen AI 28 nov
    's.union.2': "Le syndicat négocie la cao.", // nieuw, nalezen // nagelezen AI 28 nov
    's.union.3': "Qui fait partie du conseil d’entreprise ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.q': "Pourquoi tu es membre du syndicat ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.a': "Ils me défendent quand il y a un problème.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.debthelp': "Les dettes et l’aide", // nieuw, nalezen // nagelezen AI 28 nov
    'w.herinnering': "le rappel (une lettre : tu n’as pas encore payé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanmaning': "le dernier rappel (paie avant une date, sinon il peut y avoir des frais en plus)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.betalingsregeling': "le plan de paiement (tu paies une dette en petites parties)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deurwaarder': "l’huissier de justice (un officiel qui récupère une dette, souvent après la décision d’un juge)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuldhulp': "l’aide aux dettes (une aide gratuite pour tes dettes, par la commune)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterstand': "l’arriéré (l’argent que tu aurais déjà dû payer)", // nieuw, nalezen // nagelezen AI 28 nov
    's.debthelp.1': "J’ai reçu un dernier rappel.", // nieuw, nalezen // nagelezen AI 28 nov
    's.debthelp.2': "Je peux payer en plusieurs fois ?", // nieuw, nalezen // nagelezen AI 28 nov
    's.debthelp.3': "Je veux de l’aide pour mes dettes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.q': "Vous n’avez pas encore payé la facture.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.a': "C’est vrai. Je peux avoir un plan de paiement ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.taxes': "Les impôts et les allocations", // nieuw, nalezen // nagelezen AI 28 nov
    'w.jaaropgave': "le relevé annuel (un papier de ton employeur avec ton salaire de toute l’année)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blauweenvelop': "l’enveloppe bleue (les lettres de la Belastingdienst arrivent dedans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teruggave': "le remboursement (l’argent des impôts que tu récupères)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitstel': "le délai (tu peux le faire plus tard)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huurtoeslag': "l’aide au loyer (de l’argent de l’État pour t’aider à payer le loyer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.belastingtelefoon': "la ligne téléphonique gratuite de la Belastingdienst", // nieuw, nalezen // nagelezen AI 28 nov
    's.taxes.1': "J’ai besoin de mon relevé annuel pour la déclaration d’impôts.", // nieuw, nalezen // nagelezen AI 28 nov
    's.taxes.2': "Je gagne plus maintenant. Je le signale tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    's.taxes.3': "Je récupère de l’argent de la Belastingdienst.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.q': "Il y a une enveloppe bleue pour toi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.a': "Merci. Je l’ouvre tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.kiln': "Four, verre et céramique", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pers': "la presse (une machine qui presse l’argile ou la poudre dans une forme)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glazuur': "l’émail (une couche brillante, comme du verre, sur un carreau ou une tasse)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tunneloven': "le four tunnel (un long four ; les produits le traversent lentement)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherf': "l’éclat (un morceau coupant de verre ou de carreau cassé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gloeiend': "chauffé au rouge (tellement chaud qu’il brille en rouge)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.armbeschermer': "la manchette de protection (une manche qui protège ton bras contre les coupures)", // nieuw, nalezen // nagelezen AI 28 nov
    's.kiln.1': "Les carreaux passent lentement dans le four tunnel.", // nieuw, nalezen // nagelezen AI 28 nov
    's.kiln.2': "Ce carreau a une fissure. Il part au rebut.", // nieuw, nalezen // nagelezen AI 28 nov
    's.kiln.3': "Porte tes manchettes de protection près du verre.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.q': "Je peux ramasser les éclats avec la main ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.a': "Non. Utilise la balayette et la pelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mixlab': "La salle de mélange et le labo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.batch': "le lot (une quantité faite en une fois, avec une seule recette)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwegen': "peser (peser exactement la quantité que dit la recette)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mengvat': "la cuve de mélange (une grande cuve avec un mélangeur dedans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.labjas': "la blouse de labo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laboratorium': "le laboratoire (le labo : ici, on teste le produit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grondstof': "la matière première (ce avec quoi on fait le produit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.mixlab.1': "Pèse exactement les matières premières.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mixlab.2': "Je prends un échantillon pour le labo.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mixlab.3': "C’est quel lot ? Regarde l’étiquette.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.q': "Le lot est approuvé ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a': "Pas encore. Le labo teste l’échantillon.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination': "On te traite injustement ? Ce n’est pas ta faute", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.b': "La discrimination, c’est quand on te traite différemment ou moins bien à cause de qui tu es : ton origine, ta couleur de peau, ta religion, ton genre, ton âge, un handicap ou la personne que tu aimes. L’intimidation, c’est par exemple des contacts physiques non désirés, des remarques sexuelles, des menaces ou des insultes. Les deux sont interdites au travail, et ce n’est jamais ta faute. Tu as le droit de dire non, même à ton patron. Note ce qui s’est passé, quand, et qui l’a vu. Parles-en à ton responsable, ou à la personne de confiance (vertrouwenspersoon) si ton entreprise en a une. En dehors de ton travail, le service contre la discrimination de ta ville t’aide gratuitement (discriminatie.nl). Le College voor de Rechten van de Mens peut donner son jugement sur ton cas, gratuitement aussi. De la violence ou une menace ? Va à la police. En danger : appelle le 112. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.p': "Je veux signaler quelque chose. Je peux vous parler en confidence ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.s': "Un collègue t’insulte souvent à cause de ton origine. Les autres rient. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.o1': "Tu le notes, et tu en parles à une personne de confiance.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.o2': "Tu ne dis rien : ça fait partie du travail.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.o3': "Tu démissionnes, et tu ne dis à personne pourquoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.w': "Insulter quelqu’un à cause de son origine, c’est de la discrimination, et c’est interdit. Si tu le notes et que tu en parles, quelqu’un peut t’aider à faire arrêter ça.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union': "Ensemble, on est plus forts", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.b': "Un syndicat (vakbond), par exemple la FNV ou la CNV, défend les travailleurs. Il fait des accords avec les employeurs sur le salaire et le travail : la cao. Beaucoup de cao s’appliquent à tout le monde dans un secteur, même quand tu n’es pas membre. Les membres paient une cotisation (contributie) chaque mois, et reçoivent des conseils et de l’aide, par exemple pour un problème de salaire ou de licenciement. Deviens membre à temps : souvent, le syndicat aide seulement pour un problème qui commence après ton adhésion. Devenir membre, c’est ton propre choix, et ton employeur n’a pas le droit de te punir pour ça. Une entreprise de 50 travailleurs ou plus doit avoir un conseil d’entreprise (ondernemingsraad, OR) : des collègues élus par les travailleurs. L’OR parle avec le directeur, par exemple, des horaires de travail et de la sécurité. Une entreprise plus petite peut avoir une représentation du personnel (personeelsvertegenwoordiging). Des questions ? Demande à un collègue de l’OR. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.p': "J’ai une question sur les nouveaux plannings. L’OR peut faire quelque chose ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.s': "Ton entreprise prévoit beaucoup plus de services du soir. Beaucoup de collègues ne sont pas contents. Que peux-tu faire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.o1': "Tu en parles à un collègue de l’OR.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.o2': "Tu arrêtes de venir le soir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.o3': "Tu ne dis rien : rien ne peut changer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.w': "L’OR a son mot à dire sur les règles des horaires de travail. Il peut en parler avec le directeur, pour tous les travailleurs ensemble.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp': "Ouvre chaque lettre, et demande de l’aide tôt", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.b': "Tu n’as pas payé une facture à temps ? Alors tu reçois d’abord un rappel (herinnering), et plus tard un dernier rappel (aanmaning). Avant qu’une entreprise puisse te faire payer des frais en plus pour ça, elle doit te donner 14 jours pour payer. Alors ouvre chaque lettre, même quand elle te fait peur. Tu ne peux pas tout payer en une fois ? Appelle ou écris, et demande un plan de paiement (betalingsregeling). Un deurwaarder (huissier de justice) est un officiel qui récupère les dettes, souvent après la décision d’un juge. Il peut, par exemple, prendre une partie de ton salaire, mais il doit toujours te laisser assez pour vivre. Des dettes ? Demande de l’aide tôt, quand elles sont encore petites. La gemeente donne une aide gratuite pour les dettes (schuldhulp). Sur geldfit.nl, tu peux faire un test gratuit et trouver de l’aide près de chez toi. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.p': "Je ne peux pas tout payer en une fois. Je peux payer en plusieurs fois ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.s': "Tu reçois un dernier rappel pour ta facture de téléphone. Tu n’as pas l’argent ce mois-ci. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.o1': "Tu appelles l’entreprise, et tu demandes un plan de paiement.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.o2': "Tu ranges la lettre, et tu attends.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.o3': "Tu empruntes vite de l’argent avec “acheter maintenant, payer plus tard”.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.w': "Quand tu le dis à temps, l’entreprise peut souvent accepter de petits paiements. Une lettre rangée ne disparaît pas : les frais ne font qu’augmenter.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes': "Ta déclaration d’impôts et tes allocations", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.b': "La déclaration d’impôts (aangifte) pour l’année passée doit être faite avant le 1er mai. Tu as reçu une lettre qui te demande de la faire ? Alors tu dois la faire. Parfois, tu récupères de l’argent. Tu as besoin du relevé annuel (jaaropgave) de ton employeur. Pas le temps ? Tu peux demander plus de temps (uitstel). Les allocations (toeslagen), comme la zorgtoeslag et la huurtoeslag, sont une avance : elles dépendent de ce que tu vas gagner cette année. Tu gagnes plus, ou quelque chose d’autre change ? Signale-le tout de suite dans Mijn toeslagen. Sinon, tu risques de devoir rembourser une grosse somme plus tard. Tu dois rembourser ? Tu peux demander un plan de paiement. Aide gratuite : la BelastingTelefoon, un bureau de la Belastingdienst (prends d’abord rendez-vous) ou la bibliothèque. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.p': "Mes revenus ont changé. Comment je le signale ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.s': "Tu as un nouveau travail et tu gagnes plus chaque mois. Tu reçois la huurtoeslag. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.o1': "Tu signales ton nouveau revenu dans Mijn toeslagen.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.o2': "Tu attends que la Belastingdienst te le demande.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.o3': "Tu arrêtes de payer ton loyer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.w': "Ton allocation dépend de ce que tu gagnes. Si tu signales le changement à temps, tu reçois le bon montant, et tu ne dois pas rembourser une grosse somme plus tard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln': "Coupant, chaud et lourd", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.b': "Dans une usine de carreaux ou de verre, les produits sont pressés dans une forme, reçoivent un émail, et passent lentement dans un long four. Après le four, ils doivent refroidir : ne les touche pas quand ils sont chauds, ou porte des gants résistants à la chaleur. Le verre et les carreaux cassés coupent beaucoup. Porte des gants anti-coupure, des manchettes de protection et des lunettes de sécurité. N’essaie jamais de rattraper une plaque de verre qui tombe : recule. Ramasse les éclats avec la balayette et la pelle, jamais avec les mains, et mets-les dans la bonne poubelle. L’émail et la poussière peuvent contenir des substances nocives : lave-toi les mains avant de manger ou de boire. À la presse, ne mets jamais la main dedans pendant qu’elle tourne. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.p': "Attention, des éclats ! Je vais chercher la balayette et la pelle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.s': "Une plaque de verre glisse du support et commence à tomber. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.o1': "Tu recules, et tu la laisses tomber.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.o2': "Tu la rattrapes avec les mains.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.o3': "Tu l’arrêtes avec ta jambe.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.w': "Une plaque qui tombe peut couper très profond, même à travers des gants. Une plaque cassée coûte seulement de l’argent.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab': "Suis exactement la recette", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.b': "Dans une salle de mélange, tu fais un lot avec une recette : quelles matières premières, combien, et dans quel ordre. Pèse tout exactement, et note ce que tu as ajouté, avec le numéro de lot. Un doute ? Demande, ne devine pas. Avant d’utiliser un fût ou un sac, lis l’étiquette : ce qu’il y a dedans, le numéro de lot et les pictogrammes de danger. Ne mets jamais dans un fût ou un sac quelque chose qui n’a rien à y faire. Pour un échantillon, utilise une cuillère propre et un pot propre, et mets tout de suite une étiquette dessus. La poudre et la vapeur peuvent être nocives : utilise l’aspiration, et porte ce qu’il faut, comme une blouse de labo, des lunettes, des gants ou un masque. Dans l’alimentaire, tu portes aussi une charlotte et tu te laves souvent les mains. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.p': { m: "Je ne suis pas sûr. Il faut en mettre combien ?", f: "Je ne suis pas sûre. Il faut en mettre combien ?", x: "Je ne sais pas exactement. Il faut en mettre combien ?" }, // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.s': "La recette dit 25 kilos. Par erreur, tu mets 26 kilos, et c’est déjà dans la cuve de mélange. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.o1': "Tu le dis à ton chef de poste, et tu le notes.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.o2': "Tu ne dis rien : un kilo, ce n’est pas beaucoup.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.o3': "Tu en retires un peu à la main.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.w': "Une seule mauvaise quantité peut gâcher tout le lot. Si le chef de poste le sait à temps, le labo peut vérifier avant que le lot continue.", // nieuw, nalezen // nagelezen AI 28 nov
    // four new lessons (performance review, forms, voicemail, the dentist) (27 November 2026).
    'l.forms': "Remplir un formulaire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.invullen': "remplir (un formulaire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vakje': "la case (un petit carré sur un formulaire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aankruisen': "cocher (mettre une croix dans une case)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verplichtveld': "le champ obligatoire (tu dois le remplir ; souvent marqué d’un *)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postcode': "le code postal (un code court pour ta rue ou ta ville, une partie de ton adresse)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoofdletters': "les majuscules (A, B, C)", // nieuw, nalezen // nagelezen AI 28 nov
    's.forms.1': "Écris ton nom en majuscules.", // nieuw, nalezen // nagelezen AI 28 nov
    's.forms.2': "Coche la bonne case.", // nieuw, nalezen // nagelezen AI 28 nov
    's.forms.3': "Vous pouvez m’aider avec ce formulaire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.q': "Tu as déjà rempli le formulaire ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.a': "Presque. Où est-ce que je signe ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.voicemail': "La messagerie vocale et le rappel", // nieuw, nalezen // nagelezen AI 28 nov
    'w.piep': "le bip (le son court ; après, tu dis ton message)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beluisteren': "écouter (un message)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boodschap': "le message (ce que tu dis sur la messagerie vocale de quelqu’un)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.noemen': "dire, donner (ton nom, ton numéro)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zosnelmogelijk': "le plus vite possible", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opnieuw': "de nouveau (encore une fois)", // nieuw, nalezen // nagelezen AI 28 nov
    's.voicemail.1': "C’est Ali Haddad. J’appelle pour mon planning.", // nieuw, nalezen // nagelezen AI 28 nov
    's.voicemail.2': "J’écoute ma messagerie vocale tous les jours.", // nieuw, nalezen // nagelezen AI 28 nov
    's.voicemail.3': "Je rappelle plus tard.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.q': "Laissez votre nom et votre numéro après le bip.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.a': "C’est Ali. Vous pouvez me rappeler le plus vite possible ?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.dentist': "Le dentiste", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tandarts': "le dentiste", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kiespijn': "le mal de dents", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gaatje': "la carie (un petit trou dans une dent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vulling': "le plombage (le dentiste ferme le trou dans une dent)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gebit': "les dents (toutes tes dents ensemble)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanvullendeverzekering': "l’assurance complémentaire (tu peux la choisir en plus de l’assurance maladie de base)", // nieuw, nalezen // nagelezen AI 28 nov
    's.dentist.1': "J’ai mal aux dents depuis deux jours.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dentist.2': "J’ai une carie. On va me faire un plombage.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dentist.3': "Combien coûte un plombage ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.q': "La dernière fois que tu as vu le dentiste, c’était quand ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.a': "Il y a un an. Je voudrais un contrôle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms': "Un formulaire : écris clairement, et protège ton BSN", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.b': "Un formulaire demande souvent ton nom, ta date de naissance, ton adresse et ton code postal. Écris clairement, souvent en majuscules. Un champ avec une étoile (*) est obligatoire : tu dois le remplir. Coche la bonne case. Tu ne comprends pas une question ? Demande de l’aide avant de signer. Ne signe jamais ce que tu ne comprends pas. Ton BSN : seules certaines organisations ont le droit de le demander, comme ton employeur, la gemeente, la Belastingdienst, ton assureur maladie, ton médecin et ta banque. Un magasin ou un club de sport n’en a pas le droit. Ne donne jamais ton BSN à un inconnu, dans une appli ou au téléphone. Tu as un doute ? Demande pourquoi ils en ont besoin. Beaucoup de bibliothèques aident gratuitement à remplir les formulaires, souvent pendant une permanence sans rendez-vous. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.p': "Mon BSN est obligatoire ici ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.s': "Tu t’inscris dans un club de sport. Le formulaire demande ton BSN. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.o1': "Tu laisses la case vide, et tu demandes pourquoi ils en ont besoin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.o2': "Tu le remplis : tous les formulaires peuvent le demander.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.o3': "Tu donnes ton identifiant DigiD à la place.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.w': "Un club de sport n’a pas le droit d’utiliser ton BSN. Seules certaines organisations en ont le droit, comme ton employeur, la gemeente et ton assureur maladie. Quand tu demandes pourquoi, tu protèges ton numéro.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail': "Un message : qui, pourquoi, ton numéro", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.b': "Pas de réponse ? Laisse un court message (boodschap) après le bip (piep). Dis ton nom, pourquoi tu appelles, et ton numéro de téléphone. Parle lentement, et dis ton numéro deux fois. Tu as manqué un appel ? Écoute d’abord ta messagerie vocale, puis rappelle le plus vite possible. Tu ne comprends pas un message ? Écoute-le encore une fois, ou demande à un collègue de l’écouter avec toi. Configure ta messagerie vocale, et écoute-la tous les jours. Tu te déclares malade ? Dans beaucoup d’entreprises, un message ne suffit pas : rappelle jusqu’à ce que tu parles à quelqu’un. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.p': "Je peux laisser un message ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.s': "Tu vas être en retard, et tu appelles ta responsable. Tu tombes sur sa messagerie vocale. Que dis-tu après le bip ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.o1': "Ton nom, pourquoi tu appelles, et ton numéro.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.o2': "Seulement “Bel me terug”, et tu raccroches.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.o3': "Rien : tu raccroches, et tu attends.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.w': "Avec ton nom, la raison et ton numéro, ta responsable sait ce qui se passe, et peut te rappeler tout de suite.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist': "Le dentiste : un contrôle, et demande le prix", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.b': "Inscris-toi chez un dentiste (tandarts) près de chez toi, et va régulièrement au contrôle (controle), souvent une fois par an. Mal aux dents ? Appelle ton dentiste et dis que ça fait très mal : alors, tu as souvent vite un rendez-vous. La nuit ou le week-end, appelle ton propre dentiste : le message téléphonique te dit quel dentiste aide maintenant. Pour les adultes, l’assurance maladie de base paie très peu chez le dentiste : en général, ni le contrôle ni un plombage. Tu peux choisir une assurance complémentaire (aanvullende verzekering) pour le dentiste : vérifie ce qu’elle paie. Pour les enfants de moins de 18 ans, l’assurance de base paie la plupart des soins dentaires. Demande ce que coûte un traitement avant qu’il commence. Pour un gros traitement, le dentiste doit d’abord te donner le prix sur papier. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.p': "J’ai très mal. Je peux encore venir aujourd’hui ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.s': "C’est samedi soir. Tu as très mal aux dents, et un antidouleur n’aide pas. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.o1': "Tu appelles ton dentiste : le message dit qui aide maintenant.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.o2': "Tu appelles le 112 : c’est une urgence.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.o3': "Tu attends lundi, et tu prends plus d’antidouleurs.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.w': "En dehors des heures de bureau, un dentiste de garde aide en cas de douleur urgente. Le 112, c’est seulement pour une urgence, comme un danger de mort.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'u.past': "Qu’est-ce qui s’est passé ?", // nieuw, nalezen // nagelezen AI 15 dec
    'l.donetoday': "Fini ! Qu’est-ce que tu as fait ?", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gedaan': "fait (de doen : faire)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.opgeruimd': "rangé (de opruimen : ranger)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schoongemaakt': "nettoyé (de schoonmaken : nettoyer)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gecontroleerd': "vérifié (de controleren : vérifier)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.al': "déjà", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afgemaakt': "fini, terminé (de afmaken : finir une tâche)", // nieuw, nalezen // nagelezen AI 15 dec
    's.donetoday.1': "J’ai nettoyé le couloir.", // nieuw, nalezen // nagelezen AI 15 dec
    's.donetoday.2': "J’ai tout vérifié.", // nieuw, nalezen // nagelezen AI 15 dec
    's.donetoday.3': "Je n’ai pas encore fait les toilettes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.q': "Tu as déjà fait le sol ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.a': "Oui. Et j’ai aussi rangé la cantine.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.happened': "Il s’est passé quelque chose", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebeurd': "passé, arrivé (de gebeuren : se passer, arriver)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebroken': "cassé (de breken : casser)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gestopt': "arrêté (de stoppen : arrêter, s’arrêter)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gezien': "vu (de zien : voir)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gemeld': "signalé (de melden : signaler)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.perongeluk': "par accident (pas exprès)", // nieuw, nalezen // nagelezen AI 15 dec
    's.happened.1': "Qu’est-ce qui s’est passé ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.happened.2': "La machine s’est arrêtée.", // nieuw, nalezen // nagelezen AI 15 dec
    's.happened.3': "J’ai cassé un bouton par accident.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.q': "Qui l’a vu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a': "Moi. Je l’ai signalé tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.yesterday': "Hier", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gisteren': "hier", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geleden': "il y a (« twee dagen geleden » = il y a deux jours)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.was': "étais, était (de zijn : être)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geweest': "été (de zijn : être)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebeld': "appelé, téléphoné (de bellen : appeler)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gestuurd': "envoyé (de sturen : envoyer)", // nieuw, nalezen // nagelezen AI 15 dec
    's.yesterday.1': "J’étais malade hier.", // nieuw, nalezen // nagelezen AI 15 dec
    's.yesterday.2': { m: "Je suis allé chez le médecin.", f: "Je suis allée chez le médecin.", x: "J’ai vu le médecin." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.yesterday.3': "J’ai envoyé une photo il y a deux jours.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.q': "Tu étais où hier ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a': "J’étais malade. J’ai appelé à sept heures.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.howwasit': "Comment ça s’est passé ?", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vanochtend': "ce matin", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ging': "allait (de gaan : aller)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gewerkt': "travaillé (de werken : travailler)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geholpen': "aidé (de helpen : aider)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gewacht': "attendu (de wachten : attendre)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.elkaar': "l’un l’autre, les uns les autres", // nieuw, nalezen // nagelezen AI 15 dec
    's.howwasit.1': "Il y avait beaucoup de travail aujourd’hui.", // nieuw, nalezen // nagelezen AI 15 dec
    's.howwasit.2': "On s’est aidés les uns les autres.", // nieuw, nalezen // nagelezen AI 15 dec
    's.howwasit.3': "J’ai attendu le camion pendant une heure.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.q': "Comment ça s’est passé ce matin ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a': "Bien. On a beaucoup travaillé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday': "Fini ou pas encore ? Dis-le honnêtement", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.b': "À la fin d’une tâche ou d’un service, dis à ton responsable ou au collègue suivant ce que tu as fait. Dis aussi ce que tu n’as pas encore fait, et pourquoi. « Heb je de vloer al gedaan? » est une question normale : on en a besoin pour le planning. Ça ne veut pas dire qu’on ne te fait pas confiance. Réponds honnêtement : « nog niet » (pas encore) vaut mieux qu’un « ja » (oui) qui n’est pas vrai.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.p': "Ça, je l’ai fait. Ça, pas encore.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.s': "Ton responsable demande : « Heb je de kantine al gedaan? » Tu n’as pas encore eu le temps. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.o1': "Tu dis « nog niet », et quand tu vas le faire.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.o2': "Tu dis « ja », et tu le fais vite maintenant.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.o3': "Tu ne dis rien, et tu espères qu’on oublie.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.w': "Un « nog niet » honnête aide le planning. Un « ja » qui n’est pas vrai pose des problèmes plus tard, pour toi et pour ton équipe.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened': "Raconte ce qui s’est passé, même quand c’était toi", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.b': "Quelque chose s’est mal passé au travail ? Quelque chose s’est cassé ou est tombé, ou une machine s’est arrêtée ? Dis-le tout de suite à ton responsable, même quand c’était ta propre erreur. Reste sur les faits : ce qui s’est passé, où et quand. Tu n’as à accuser personne. Beaucoup d’entreprises ont un formulaire ou une appli pour le signaler. Quelqu’un est blessé ? Va d’abord chercher de l’aide. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.p': "Il s’est passé quelque chose. Vous pouvez venir un moment ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.s': "Tu as fait tomber une boîte par accident. Une bouteille dedans s’est cassée. Personne ne l’a vu. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.o1': "Tu rends l’endroit sûr, et tu préviens ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.o2': "Tu nettoies et tu ne dis rien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.o3': "Tu laisses comme ça : quelqu’un d’autre va le trouver.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.w': "Tout le monde fait une erreur de temps en temps. Quand tu le dis, on peut la réparer, et tu montres que tu es honnête. Une erreur cachée devient plus grave.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday': "De retour après un jour d’absence ? Demande ce que tu as manqué", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.b': "Tu étais malade ou en congé hier ? Quand tu reviens, dis bonjour et demande ce que tu as manqué : « Wat heb ik gemist? » Le planning a peut-être changé, ou il y a une nouvelle consigne. Lis aussi les messages dans l’appli de l’équipe. Une question au début de la journée évite des erreurs plus tard.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.p': "Qu’est-ce que j’ai manqué ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.s': "Tu n’étais pas là pendant deux jours. Le matin, au travail, les choses ont l’air différentes. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.o1': "Tu demandes à ton équipe ce que tu as manqué.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.o2': "Tu travailles comme avant.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.o3': "Tu attends que quelqu’un te le dise.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.w': "Au travail, les choses changent vite. Quand tu demandes, tu connais la nouvelle façon de faire avant de faire une erreur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit': "Comment ça s’est passé ? Dis-le, même quand c’était dur", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.b': "À la fin de la journée ou de la semaine, ton responsable peut demander : « Hoe ging het? » C’est une vraie question. Dis ce qui s’est bien passé, et aussi ce qui était difficile : il y avait trop de travail, tu as dû attendre, ou il manquait quelque chose. Dis-le calmement, avec un exemple. Comme ça, ton responsable peut améliorer les choses la prochaine fois.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.howwasit.p': "Ça s’est bien passé, mais on a attendu longtemps.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.s': "Ton responsable demande : « Hoe ging het vandaag? » Tu as attendu une livraison pendant une heure et tu n’as pas pu travailler. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.o1': "Tu dis que ça s’est bien passé, mais que tu as attendu une heure.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.o2': "Tu dis « goed », et rien de plus.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.o3': "Tu te plains de la livraison pendant dix minutes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.w': "Une réponse courte et honnête, avec un exemple, aide ton responsable à mieux planifier. Ce n’est pas se plaindre.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'u.reason': "Pourquoi ? Donner une raison", // nieuw, nalezen // nagelezen AI 15 dec
    'l.because': "En retard ? Dis pourquoi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.want': "car, parce que", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waarom': "pourquoi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.staking': "la grève (les travailleurs arrêtent de travailler, par exemple dans les bus)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.lekkeband': "le pneu crevé", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verslapen': "se réveiller trop tard", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wekker': "le réveil", // nieuw, nalezen // nagelezen AI 15 dec
    's.because.1': "Je suis en retard, car j’ai un pneu crevé.", // nieuw, nalezen // nagelezen AI 15 dec
    's.because.2': "J’ai dormi trop longtemps, car mon réveil n’a pas sonné.", // nieuw, nalezen // nagelezen AI 15 dec
    's.because.3': "Je ne viens pas, car je suis malade.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.q': "Pourquoi tu appelles ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.a': "Je suis en retard, car il y a une grève.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.safereason': "Une règle a une raison", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omdat': "parce que (le verbe va à la fin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschermen': "protéger", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voorkomen': "éviter (faire en sorte que ça n’arrive pas)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitglijden': "glisser", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veiligheid': "la sécurité", // nieuw, nalezen // nagelezen AI 15 dec
    'w.nat': "mouillé", // nieuw, nalezen // nagelezen AI 15 dec
    's.safereason.1': "Je porte des gants, parce que c’est dangereux.", // nieuw, nalezen // nagelezen AI 15 dec
    's.safereason.2': "Je marche lentement, parce que le sol est mouillé.", // nieuw, nalezen // nagelezen AI 15 dec
    's.safereason.3': "On soulève le carton ensemble, parce qu’il est lourd.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.q': "Pourquoi la porte est fermée ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a': "Parce que le sol est mouillé. Comme ça, tu ne glisses pas.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.thatswhy': "C’est pour ça", // nieuw, nalezen // nagelezen AI 15 dec
    'w.daarom': "c’est pour ça, donc", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afzetten': "fermer, baliser (mettre un ruban ou une barrière autour d’un endroit)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.opvegen': "balayer (et ramasser)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omlopen': "faire le tour (prendre un autre chemin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voorlopig': "pour l’instant (jusqu’à ce que ça change)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gevolg': "le résultat, la conséquence", // nieuw, nalezen // nagelezen AI 15 dec
    's.thatswhy.1': "Il y a des déchets par terre. C’est pour ça que je les balaie tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    's.thatswhy.2': "La machine est en panne. C’est pour ça que je l’éteins.", // nieuw, nalezen // nagelezen AI 15 dec
    's.thatswhy.3': "J’ai mal au dos. C’est pour ça que je demande une pause.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.q': "Pourquoi le couloir est fermé ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a': "Il y a de l’eau par terre. C’est pour ça que tu dois faire le tour.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.askwhy': "Je peux demander pourquoi ?", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zodat': "pour que (le verbe va à la fin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bedoeling': "l’idée, le but (ce que quelqu’un veut qu’il se passe)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.snappen': "piger, comprendre", // nieuw, nalezen // nagelezen AI 15 dec
    'w.logisch': "logique, ça a du sens", // nieuw, nalezen // nagelezen AI 15 dec
    'w.nut': "l’utilité, l’intérêt (à quoi sert quelque chose)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voorstel': "la proposition (une idée que tu donnes)", // nieuw, nalezen // nagelezen AI 15 dec
    's.askwhy.1': "Je peux demander pourquoi ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.askwhy.2': "Quel est le but de ce formulaire ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.askwhy.3': "Maintenant je comprends. C’est logique.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.q': "Pourquoi on porte un gilet ici ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a': "Pour que le chauffeur nous voie bien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because': "En retard ? Donne la raison et l’heure", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.b': "Tu es en retard, ou tu ne peux pas venir ? Appelle ou envoie un message avant ton heure de début. Dis la raison en une phrase courte, avec “want” : “Ik ben later, want ik heb een lekke band.” Ensuite, dis quand tu seras là. Une raison claire suffit : tu n’as pas besoin de raconter une longue histoire. Ça va arriver plus souvent, par exemple pendant une grève des bus ? Préviens ton responsable tôt, et demande ce que tu peux faire.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.p': "J’aurai une demi-heure de retard, car le bus ne circule pas.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.s': "Ton train est annulé. Tu vas avoir 40 minutes de retard. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.o1': "Tu appelles tout de suite : la raison, et quand tu arrives.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.o2': "Tu arrives en retard, et tu expliques à ce moment-là.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.o3': "Tu restes chez toi : ce n’est pas ta faute.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.w': "Avec la raison et l’heure, ton responsable peut organiser le travail. Un petit appel avant de commencer suffit.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason': "Une règle de sécurité a une raison", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.b': "Chaque règle de sécurité a une raison : des gants parce que le couteau est coupant, marcher lentement parce que le sol est mouillé. Quand tu connais la raison, tu te souviens mieux de la règle. Explique aussi la raison à un nouveau collègue, avec “omdat”. Tu ne sais pas pourquoi une règle existe ? Demande à ton responsable. N’ignore jamais une règle pour aller plus vite. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.p': "Ici, on marche calmement, parce que ça glisse.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.s': "Un nouveau collègue demande : “Waarom moet ik deze bril op? Ik zie niks gevaarlijks.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.o1': "Tu expliques : des éclats peuvent sauter dans les yeux.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.o2': "Tu dis : “C’est la règle”, et rien de plus.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.o3': "Tu es d’accord, et tu le laisses enlever ses lunettes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.w': "Une règle avec une raison est plus facile à suivre. Quand ton collègue sait pourquoi, il la respecte, même quand tu n’es pas là.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy': "Dis le problème et ce que tu as fait", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.b': "Quand tu signales un problème, dis deux choses : ce qui ne va pas, et ce que tu as fait. Par exemple : “De machine lekt olie. Daarom heb ik hem uitgezet.” Comme ça, ton responsable sait que c’est sûr pour l’instant, et ce qu’il faut encore faire. Tu n’as encore rien fait ? Dis-le aussi, et demande ce que tu dois faire. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.p': "La machine fuit. C’est pour ça que je l’ai éteinte.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.s': "Tu trouves du verre cassé dans le couloir, et tu le balaies. Que dis-tu à ton responsable ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.o1': "Le verre, et que tu l’as balayé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.o2': "Rien : c’est déjà propre maintenant.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.o3': "Seulement qu’il y avait du verre cassé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.w': "Peut-être que d’autres morceaux de verre sont tombés, ou que quelqu’un est blessé. Quand ton responsable sait ce qui s’est passé et ce que tu as fait, il peut vérifier le reste.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.askwhy': "Demander pourquoi, c’est permis", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.b': "Ici, au travail, tu peux demander “waarom?”. Demande-le calmement et gentiment : “Mag ik vragen waarom?” En général, ton responsable va t’expliquer. Ce n’est pas impoli : ça montre que tu réfléchis avec l’équipe. Tu as une meilleure idée ? Dis : “Mag ik een voorstel doen?” Quand il s’agit de sécurité, fais d’abord ce qu’on te demande, puis demande pourquoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.p': "Je peux demander pourquoi il faut faire comme ça ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.s': "Ton responsable dit : “Vanaf morgen beginnen we om zeven uur.” Tu ne comprends pas pourquoi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.o1': "Tu demandes calmement : “Mag ik vragen waarom?”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.o2': "Tu ne dis rien, et tu te plains aux collègues.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.o3': "Tu dis : “C’est une mauvaise idée.”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.w': "Une question calme reçoit une réponse. Te plaindre aux collègues ne change rien, et ton responsable ne sait pas ce que tu penses.", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.lastday': "Ton dernier jour de travail", // nieuw, nalezen // nagelezen AI 15 dec
    'w.inleveren': "rendre (redonner)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laatstewerkdag': "le dernier jour de travail", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontvangstbewijs': "le reçu, la preuve (un papier qui dit qu’on l’a reçu de toi)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.spullen': "les affaires, tes affaires", // nieuw, nalezen // nagelezen AI 15 dec
    'w.samenwerking': "le travail ensemble, la collaboration", // nieuw, nalezen // nagelezen AI 15 dec
    'w.missen': "manquer (quelqu’un te manque)", // nieuw, nalezen // nagelezen AI 15 dec
    's.lastday.1': "Où est-ce que je dois rendre mon badge et mes vêtements de travail ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.lastday.2': "Merci pour le bon moment passé à travailler ensemble.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lastday.3': "Est-ce que je récupère ma caution ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.q': "Aujourd’hui, c’est ton dernier jour de travail, non ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.a': "Oui. Vous allez me manquer !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday': "Ton dernier jour : rendre les affaires et dire au revoir", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.b': "Le dernier jour, rends ce qui appartient à l’entreprise : ton badge, les clés, les vêtements de travail et les outils. Demande un reçu (ontvangstbewijs), ou un court e-mail qui dit que tout est rendu. Tu as payé une caution (borg) ? Demande quand tu la récupères. Dis au revoir à tes collègues et à ton responsable. Un petit merci laisse un bon souvenir, et tu auras peut-être besoin d’une référence plus tard. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.p': "Je peux avoir une preuve que j’ai tout rendu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.s': "C’est ton dernier jour. Tu rends tes clés et tes vêtements de travail. Personne ne note rien. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.o1': "Demande un reçu ou un court e-mail.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.o2': "Rien : ils s’en souviendront.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.o3': "Pars : c’est à eux de vérifier.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.w': "Parfois, une entreprise dit plus tard qu’il manque quelque chose, et demande de l’argent pour ça. Un reçu montre que tu as tout rendu.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.photo': "Le montrer avec une photo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.fotomaken': "prendre une photo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschadiging': "l’endroit abîmé, le dommage (par exemple une bosse ou une rayure)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.knipperen': "clignoter (une lumière)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wazig': "flou (pas net)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.scheur': "la fissure, la déchirure", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vastleggen': "noter, garder une trace (en photo ou par écrit, pour ne pas oublier)", // nieuw, nalezen // nagelezen AI 15 dec
    's.photo.1': "Je prends une photo du dégât.", // nieuw, nalezen // nagelezen AI 15 dec
    's.photo.2': "La photo est floue. J’en prends une autre.", // nieuw, nalezen // nagelezen AI 15 dec
    's.photo.3': "Est-ce que je peux prendre des photos ici ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.q': "Qu’est-ce qui ne va pas avec la machine ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a': "Un voyant rouge clignote. Je t’envoie une photo.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo': "Montre le problème avec une photo", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.b': "Quelque chose est cassé ou abîmé, et c’est difficile à expliquer en néerlandais ? Prends une photo et envoie-la à ton responsable, avec une phrase courte : quoi et où. Demande d’abord si les photos sont autorisées. À certains endroits, elles ne le sont pas, par exemple là où il y a des patients, des enfants ou des produits secrets. Ne prends jamais une personne en photo sans demander, et ne partage jamais de photos du travail en ligne. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.p': "Je t’envoie une photo du problème.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.s': "Une livraison arrive avec un carton abîmé. Ton responsable n’est pas là. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.o1': "Prends une photo et envoie-la à ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.o2': "Pose le carton sur l’étagère avec le reste.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.o3': "Attends que ton responsable pose la question.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.w': "Une photo montre tout de suite ce qui ne va pas. Ton responsable peut décider vite, et la photo montre que le dégât était déjà là à l’arrivée. Le chauffeur est encore là ? Alors demande-lui aussi d’écrire le dégât sur le bon de livraison.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'u.customers': "Aider les clients", // nieuw, nalezen // nagelezen AI 15 dec
    'l.greetvisitor': "Un visiteur te pose une question", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wegwijzen': "indiquer le chemin", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aanspreken': "aborder quelqu’un (commencer à lui parler)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.rechtdoor': "tout droit", // nieuw, nalezen // nagelezen AI 15 dec
    'w.linksaf': "à gauche", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rechtsaf': "à droite", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verdwalen': "se perdre", // nieuw, nalezen // nagelezen AI 15 dec
    's.greetvisitor.1': "Bonjour, je peux vous aider ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.greetvisitor.2': "L’ascenseur est là-bas, au bout du couloir.", // nieuw, nalezen // nagelezen AI 15 dec
    's.greetvisitor.3': "Je ne sais pas. Vous pouvez demander à l’accueil.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.q': "Excusez-moi, où est la salle de réunion ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.a': "Au deuxième étage. Prenez l’ascenseur, puis tournez à gauche.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor': "Un visiteur te demande le chemin", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.b': "Les clients et les visiteurs demandent souvent à la première personne qu’ils voient, aussi quand tu nettoies, construis ou livres. Arrête-toi un moment, regarde-les et dis bonjour. Tu connais le chemin ? Dis-le en petites étapes : “Rechtdoor, dan linksaf.” Tu ne sais pas ? Dis-le, et envoie-les vers quelqu’un qui sait : l’accueil, le comptoir ou un collègue. Dis “u” aux clients et aux visiteurs, sauf s’ils te demandent de dire “je”.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.p': "Je ne sais pas, mais l’accueil peut vous aider.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.s': "Tu nettoies le hall d’un bureau. Un visiteur te demande où est la salle de réunion. Tu ne sais pas. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.o1': "Tu le dis, et tu l’envoies à l’accueil.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.o2': "Tu continues et tu fais comme si tu n’avais rien entendu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.o3': "Tu montres une porte et tu espères que c’est la bonne.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.w': "Une réponse courte et honnête, et une personne qui sait, aident le plus un visiteur. Une supposition peut l’envoyer dans la mauvaise direction.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.checkfirst': "Un doute ? Vérifie d’abord", // nieuw, nalezen // nagelezen AI 15 dec
    'w.momentje': "un instant", // nieuw, nalezen // nagelezen AI 15 dec
    'w.terugkomen': "revenir", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beloven': "promettre", // nieuw, nalezen // nagelezen AI 15 dec
    'w.prijs': "le prix", // nieuw, nalezen // nagelezen AI 15 dec
    'w.levertijd': "le délai de livraison (le temps avant que ça arrive)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.vandaagnog': "aujourd’hui même", // nieuw, nalezen // nagelezen AI 15 dec
    's.checkfirst.1': "Un instant, je me renseigne.", // nieuw, nalezen // nagelezen AI 15 dec
    's.checkfirst.2': { m: "Je ne suis pas sûr. Je ne peux pas vous le promettre.", f: "Je ne suis pas sûre. Je ne peux pas vous le promettre.", x: "J’ai un doute. Je ne peux pas vous le promettre." }, // nieuw, nalezen (AI-correctie 15 dec 2026)
    's.checkfirst.3': "Vous pouvez patienter un instant ? Je reviens tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.q': "Est-ce que ça peut être prêt aujourd’hui même ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a': { m: "Je ne suis pas sûr. Je vais demander à mon patron.", f: "Je ne suis pas sûre. Je vais demander à mon patron.", x: "J’ai un doute. Je vais demander à mon patron." }, // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.checkfirst': "En cas de doute, ne promets rien", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.b': "Un client demande : “C’est prêt aujourd’hui ?” ou “Vous pouvez me faire une remise ?” Tu as un doute ? Alors ne dis pas oui. Dis : “Een momentje, ik vraag het na.” Demande à ton responsable, et reviens avec la réponse. Ça prend plus de temps ? Reviens quand même, et dis que tu te renseignes encore. Une mauvaise promesse pose plus de problèmes qu’une courte attente.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.p': "Je me renseigne. Je reviens tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.s': "Un client demande si sa commande peut être livrée demain. Tu penses que oui, mais tu as un doute. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.o1': "Tu dis que tu vas d’abord vérifier.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.o2': "Tu dis oui, pour que le client soit content.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.o3': "Tu dis non, par précaution.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.w': "Une promesse que tu ne peux pas tenir met le client en colère plus tard. Vérifier d’abord prend une minute et donne une vraie réponse.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.complaint': "Un client se plaint", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klagen': "se plaindre", // nieuw, nalezen // nagelezen AI 15 dec
    'w.excuses': "les excuses (« mijn excuses » = je m’excuse)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontevreden': "pas content, mécontent", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.vervelend': "embêtant, désagréable", // nieuw, nalezen // nagelezen AI 15 dec
    'w.agressief': "agressif", // nieuw, nalezen // nagelezen AI 15 dec
    'w.weglopen': "partir, s’éloigner", // nieuw, nalezen // nagelezen AI 15 dec
    's.complaint.1': { m: "Je suis désolé pour vous.", f: "Je suis désolée pour vous.", x: "C’est vraiment embêtant pour vous." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.complaint.2': "Je comprends votre mécontentement.", // nieuw, nalezen // nagelezen AI 15 dec
    's.complaint.3': "Je transmets votre plainte à mon patron.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.q': "C’est déjà la deuxième fois que ça s’est mal passé !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a': "C’est vraiment embêtant pour vous. Je vais chercher mon patron.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint': "Une plainte n’est pas contre toi", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.b': "Un client en colère est en colère à cause du problème, pas contre toi. Reste calme, écoute, et laisse-le finir. Dis : “Wat vervelend voor u.” Tu n’as pas à le résoudre toi-même : transmets-le à ton responsable. Un client t’insulte ou te menace ? Alors tu peux partir et aller chercher de l’aide. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.p': "Je vais chercher mon responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.s': "Une cliente est en colère parce que sa livraison est en retard. Elle te parle fort. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.o1': "Tu écoutes calmement et tu appelles ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.o2': "Tu lui parles aussi fort qu’elle te parle.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.o3': "Tu pars sans dire un seul mot.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.w': "Écouter calme la plupart des clients. Ton responsable peut décider quoi faire pour le problème.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.athome': "Chez le client", // nieuw, nalezen // nagelezen AI 15 dec
    'w.binnenkomen': "entrer", // nieuw, nalezen // nagelezen AI 15 dec
    'w.overschoen': "la surchaussure (on la met sur les chaussures, à l’intérieur)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.woonkamer': "le salon", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stofzuigen': "passer l’aspirateur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stof': "la poussière", // nieuw, nalezen // nagelezen AI 15 dec
    'w.reparatie': "la réparation", // nieuw, nalezen // nagelezen AI 15 dec
    's.athome.1': "Je peux entrer ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.athome.2': "Je mets juste des surchaussures.", // nieuw, nalezen // nagelezen AI 15 dec
    's.athome.3': "J’ai fini. Vous pouvez signer le bon d’intervention ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.q': "Ça va encore durer combien de temps ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.a': "Environ une heure. Ensuite, je range tout bien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome': "Chez un client, tu es en visite", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.b': "Tu travailles chez quelqu’un, par exemple pour réparer, nettoyer, livrer ou soigner ? Sonne, et dis qui tu es et de quelle entreprise tu viens. Montre ta carte d’entreprise, même quand on ne te la demande pas. Demande où tu peux poser tes affaires. Garde l’endroit propre, et n’entre pas dans d’autres pièces sans demander. Quand tu as fini, montre ce que tu as fait, et dis au revoir. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.p': "Bonjour, je viens pour la réparation.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.s': "Tu répares quelque chose dans la cuisine d’un client. Tu dois aller aux toilettes. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.o1': "Tu demandes poliment si tu peux les utiliser.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.o2': "Tu cherches les toilettes sans demander.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.o3': "Tu attends d’être de retour à la camionnette.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.w': "C’est chez eux. Demander d’abord, c’est poli, et la plupart des clients disent oui.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'u.livestock': "Travailler avec le bétail", // nieuw, nalezen // nagelezen AI 15 dec
    'l.feeding': "Nourrir les animaux", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voer': "la nourriture (animaux)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voeren': "nourrir", // nieuw, nalezen // nagelezen AI 15 dec
    'w.drinkbak': "l’abreuvoir", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hooi': "le foin", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stro': "la paille", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kalf': "le veau", // nieuw, nalezen // nagelezen AI 15 dec
    's.feeding.1': "Donne du lait aux veaux deux fois par jour.", // nieuw, nalezen // nagelezen AI 15 dec
    's.feeding.2': "L’abreuvoir est vide ? Remplis-le tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    's.feeding.3': "Mets de la paille fraîche pour les veaux.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.q': "Tu as déjà nourri les veaux ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.a': "Oui, et j’ai vérifié les abreuvoirs.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding': "D’abord l’eau, à chaque ronde", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.b': "Un animal peut rester un moment sans manger, mais pas sans eau. Regarde chaque abreuvoir à chaque ronde, même quand il fait froid. Un abreuvoir est vide, sale ou cassé ? Remplis-le ou nettoie-le tout de suite, et signale un abreuvoir cassé à ton responsable. Un animal ne vient pas manger ? Note-le et dis-le. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.p': "L’abreuvoir est cassé. Qui peut le réparer ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.s': "Pendant ta ronde, tu vois qu’un abreuvoir de l’étable des veaux ne donne pas d’eau. Ton service finit dans dix minutes. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.o1': "Tu les fais boire autrement et tu préviens ton responsable.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.feeding.o2': "Tu laisses l’équipe suivante s’en occuper.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.o3': "Tu donnes de l’eau aux veaux demain matin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.w': "Sans eau, les animaux souffrent en quelques heures. Avec un petit message avant de partir, quelqu’un peut réparer dès aujourd’hui.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.mucking': "Nettoyer l’étable", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stal': "l’étable", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitmesten': "curer l’étable (enlever le fumier de l’étable)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.mest': "le fumier, le lisier", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mestkelder': "la fosse à lisier (sous le sol de l’étable)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.trekker': "le tracteur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ventilatie': "la ventilation", // nieuw, nalezen // nagelezen AI 15 dec
    's.mucking.1': "Je cure l’étable tous les matins.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mucking.2': "N’entre jamais dans la fosse à lisier.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mucking.3': "Attention, le tracteur recule.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.q': "Pourquoi toutes les portes sont ouvertes ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a': "On va mélanger le lisier. Alors, un gaz dangereux se dégage. Reste dehors.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking': "Gaz du lisier : reste dehors", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.b': "Le lisier dégage des gaz. Certains n’ont pas d’odeur, et ils peuvent te faire perdre connaissance en quelques secondes. N’entre jamais dans une fosse à lisier, une cuve à lisier ou un silo fermé, même pas pour aider quelqu’un. Avant qu’on mélange le lisier, ouvre les portes et sors de l’étable. Reste dehors jusqu’à la fin. Quelqu’un tombe près du lisier ? N’y va pas pour le chercher : appelle à l’aide. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.p': "Quelqu’un est allongé près de la fosse à lisier. Appelle le 112 !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.s': "Un collègue fait tomber son téléphone dans la fosse à lisier. Il te demande de tenir l’échelle pendant qu’il descend. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.o1': "Tu dis non, et tu préviens ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.o2': "Tu tiens l’échelle, ça ne prend qu’une minute.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.o3': "Tu descends toi-même, tu es plus rapide.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.w': "Le gaz d’une fosse à lisier peut tuer en quelques secondes, et souvent ceux qui aident meurent aussi. Un téléphone ne vaut jamais ça.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.milking': "La traite", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koe': "la vache", // nieuw, nalezen // nagelezen AI 15 dec
    'w.melken': "traire", // nieuw, nalezen // nagelezen AI 15 dec
    'w.melkrobot': "le robot de traite", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uier': "le pis", // nieuw, nalezen // nagelezen AI 15 dec
    'w.melktank': "le tank à lait", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oormerk': "la boucle auriculaire (le numéro dans l’oreille d’un animal)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    's.milking.1': "Je trais les vaches à cinq heures.", // nieuw, nalezen // nagelezen AI 15 dec
    's.milking.2': "Regarde d’abord la boucle auriculaire.", // nieuw, nalezen // nagelezen AI 15 dec
    's.milking.3': "Le lait de cette vache ne doit pas aller dans le tank.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.q': "Quelle vache reçoit des médicaments ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a': "La numéro 312. Son lait ne va pas dans le tank à lait.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking': "Le lait avec médicaments reste hors du tank", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.b': "Une vache qui reçoit des médicaments, comme des antibiotiques, donne du lait qui ne doit pas aller dans le tank pendant quelques jours. Dans la plupart des fermes, cette vache a une marque : un bracelet à la patte, un panneau ou une note dans le robot de traite. Regarde toujours la boucle auriculaire et la marque avant de traire. Un doute ? Demande d’abord. Une seule erreur peut rendre tout un tank de lait inutilisable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.p': "Cette vache reçoit des médicaments ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.s': "Tu es en train de traire. Une vache a un bracelet rouge à la patte. Personne ne t’a dit pourquoi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.o1': "Tu demandes avant de la traire.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.o2': "Tu la trais comme les autres vaches.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.o3': "Tu ne la trais pas, et tu ne dis rien.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.milking.w': "Le bracelet peut vouloir dire que son lait doit rester hors du tank. Demander prend une minute ; un tank gâché coûte cher à la ferme.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.farmhygiene': "Propre à l’entrée, propre à la sortie", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontsmetten': "désinfecter", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bedrijfskleding': "la tenue de la ferme (des vêtements qui restent au travail)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.varken': "le cochon", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kip': "la poule", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dierziekte': "la maladie animale", // nieuw, nalezen // nagelezen AI 15 dec
    'w.douchen': "se doucher", // nieuw, nalezen // nagelezen AI 15 dec
    's.farmhygiene.1': "Je me douche avant d’aller voir les cochons.", // nieuw, nalezen // nagelezen AI 15 dec
    's.farmhygiene.2': "Mets d’abord la tenue de la ferme.", // nieuw, nalezen // nagelezen AI 15 dec
    's.farmhygiene.3': "Désinfecte tes bottes à la porte.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.q': "Mon ami peut jeter un œil dans l’étable ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a': "Non, ce n’est pas permis. Comme ça, aucune maladie animale n’entre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene': "Propre à l’entrée, propre à la sortie", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.b': "Les maladies animales se propagent vite, par les bottes, les vêtements et les mains. Beaucoup de fermes ont un côté propre et un côté sale. Mets la tenue et les bottes de la ferme, et dans certaines fermes, tu te douches d’abord. Désinfecte tes bottes à la porte. Ne fais pas entrer tes amis ou ta famille dans les étables. Tu as des cochons ou des poules chez toi ? Dis-le à ton employeur : certaines fermes ont des règles à ce sujet. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.p': "Où est-ce que je mets la tenue de la ferme ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.s': "C’est ton premier jour dans un élevage de cochons. Tu n’as pas beaucoup de temps, et tu portes déjà des vêtements de travail propres de chez toi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.o1': "Tu mets quand même la tenue de la ferme.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.o2': "Tu entres avec tes propres vêtements.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.o3': "Tu mets la tenue de la ferme par-dessus tes vêtements.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.w': "Les vêtements de l’extérieur peuvent apporter une maladie. La tenue de la ferme reste à la ferme, pour que les animaux restent en bonne santé.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.animalcare': "Les soins aux animaux", // nieuw, nalezen // nagelezen AI 15 dec
    'l.kennel': "Cages et chenils", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hond': "le chien", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kat': "le chat", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kooi': "la cage", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voerbak': "la gamelle", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitlaten': "promener (un chien)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.riem': "la laisse", // nieuw, nalezen // nagelezen AI 15 dec
    's.kennel.1': "Je promène les chiens à huit heures.", // nieuw, nalezen // nagelezen AI 15 dec
    's.kennel.2': "Nettoie la cage tous les jours.", // nieuw, nalezen // nagelezen AI 15 dec
    's.kennel.3': "Ferme bien la porte de la cage.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.q': "Quel chien doit encore sortir ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.a': "Max. Prends une laisse courte, il tire fort.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel': "Ferme chaque porte, vérifie-la deux fois", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.b': "Un animal qui s’échappe peut se perdre, se blesser sur la route ou se battre avec un autre animal. Ferme chaque cage, chenil et portail derrière toi, même quand tu pars juste un instant. Vérifie deux fois : le loquet est-il vraiment fermé ? Un animal s’est échappé ? Préviens tout de suite un collègue, et ne cours pas après lui : souvent, ça le fait fuir. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.p': "Un chien s’est échappé !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.s': "Tu ramènes un chien dans son chenil. Le téléphone sonne au bureau. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.o1': "Tu fermes d’abord le chenil, puis tu réponds.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.o2': "Tu réponds au téléphone, le chien restera là.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.o3': "Tu laisses la porte ouverte, tu reviens vite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.w': "Un chien peut disparaître en quelques secondes. Le téléphone peut attendre un instant ; un animal perdu ou blessé, c’est irréparable.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.animalsafe': "En sécurité avec les animaux", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bijten': "mordre", // nieuw, nalezen // nagelezen AI 15 dec
    'w.krabben': "griffer", // nieuw, nalezen // nagelezen AI 15 dec
    'w.muilkorf': "la muselière", // nieuw, nalezen // nagelezen AI 15 dec
    'w.grommen': "grogner", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aaien': "caresser", // nieuw, nalezen // nagelezen AI 15 dec
    'w.trappen': "ruer, donner un coup", // nieuw, nalezen // nagelezen AI 15 dec
    's.animalsafe.1': "Ne te mets pas derrière le cheval.", // nieuw, nalezen // nagelezen AI 15 dec
    's.animalsafe.2': "Ce chien mord. Mets-lui d’abord la muselière.", // nieuw, nalezen // nagelezen AI 15 dec
    's.animalsafe.3': { m: "J’ai été mordu. Qu’est-ce que je dois faire ?", f: "J’ai été mordue. Qu’est-ce que je dois faire ?", x: "J’ai une morsure. Qu’est-ce que je dois faire ?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.q': "Je peux caresser le chat ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a': "Mieux vaut pas. Il a peur et il griffe vite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe': "Une morsure ou une griffure : dis-le toujours", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.b': "Même un animal gentil peut mordre, griffer ou ruer quand il a peur ou mal. Bouge calmement, parle doucement, et approche par le côté, jamais par derrière. Tu as une morsure ou une griffure ? Lave la plaie avec de l’eau et du savon, et préviens ton responsable. La morsure a traversé la peau ? Appelle le médecin le jour même. Une griffure : va chez le médecin si elle gonfle, fait mal ou devient rouge. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.p': { m: "J’ai été mordu. J’ai lavé la plaie.", f: "J’ai été mordue. J’ai lavé la plaie.", x: "J’ai une morsure. Je l’ai lavée." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.s': "Un chat te griffe la main. Ça saigne un peu. Tu as beaucoup de travail. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.o1': "Tu laves bien la plaie, et tu préviens ton responsable.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.animalsafe.o2': "Tu n’y fais pas attention, ce n’est qu’une griffure.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.animalsafe.o3': "Tu mets un pansement et tu ne dis rien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.w': "Les morsures et les griffures d’animaux s’infectent facilement. Laver aide, et ton responsable sait ce qu’il faut faire ensuite.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.sickanimal': "Un animal malade", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dierenarts': "le vétérinaire", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mank': "boiteux (il marche mal)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.eetlust': "l’appétit", // nieuw, nalezen // nagelezen AI 15 dec
    'w.lusteloos': "abattu, sans énergie", // nieuw, nalezen // nagelezen AI 15 dec
    'w.apartzetten': "isoler, mettre à part", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gedrag': "le comportement", // nieuw, nalezen // nagelezen AI 15 dec
    's.sickanimal.1': "Ce chien boite.", // nieuw, nalezen // nagelezen AI 15 dec
    's.sickanimal.2': "Le chat ne mange pas. Est-ce que le vétérinaire doit venir ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.sickanimal.3': "Mets l’animal malade à part.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.q': "Qu’est-ce qu’il a, Bello ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a': "Il ne mange pas et il reste couché sans bouger toute la journée. Je l’ai noté.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal': "Dis ce que tu vois", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.b': "Tu vois les animaux tous les jours, alors tu remarques souvent en premier que quelque chose ne va pas. Un animal mange moins, boite, reste immobile ou se comporte autrement ? Note ce que tu vois, quel animal, et depuis quand. Préviens ton responsable ou le vétérinaire. Ne donne jamais de médicaments de toi-même, même pas un médicament qui a aidé un autre animal. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.p': "Le numéro 12 ne mange plus depuis ce matin.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.sickanimal.s': "Un lapin ne mange plus depuis hier. Sur l’étagère, il y a un médicament qui a aidé un autre lapin. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.o1': "Tu dis à ton responsable ce que tu as vu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.o2': "Tu donnes toi-même ce médicament au lapin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.o3': "Tu attends quelques jours pour voir s’il mange.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.w': "Seul le vétérinaire décide des médicaments. Ce que tu as vu, et depuis quand, aide le plus le vétérinaire.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.petowner': "Le propriétaire et l’animal", // nieuw, nalezen // nagelezen AI 15 dec
    'w.eigenaar': "le propriétaire", // nieuw, nalezen // nagelezen AI 15 dec
    'w.huisdier': "l’animal de compagnie", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vaccinatie': "le vaccin", // nieuw, nalezen // nagelezen AI 15 dec
    'w.chip': "la puce électronique", // nieuw, nalezen // nagelezen AI 15 dec
    'w.borstelen': "brosser", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vacht': "le pelage, le poil", // nieuw, nalezen // nagelezen AI 15 dec
    's.petowner.1': "Vous pouvez venir chercher Bello à cinq heures.", // nieuw, nalezen // nagelezen AI 15 dec
    's.petowner.2': "Votre chien a eu tous ses vaccins ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.petowner.3': "Aujourd’hui, j’ai brossé son pelage.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.q': "Comment ça s’est passé avec Luna ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a': "Bien. Elle a bien mangé et beaucoup joué.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner': "Dis au propriétaire comment ça s’est passé", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.b': "Pour beaucoup de gens, un animal de compagnie fait partie de la famille. Quand un propriétaire amène ou vient chercher un animal, dis bonjour à l’animal et au propriétaire. Dis “u” au propriétaire. Raconte-lui en bref comment ça s’est passé : il a mangé, joué, dormi ? Tu as remarqué quelque chose, comme une blessure ou moins d’appétit ? Dis-le calmement, et dis à qui il peut poser ses questions.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.p': "Elle a bien mangé et beaucoup joué.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.s': "Une propriétaire vient chercher son chien. Tu as remarqué que le chien s’est beaucoup gratté l’oreille. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.o1': "Tu lui dis calmement ce que tu as vu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.o2': "Tu ne dis rien, elle le verra elle-même.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.o3': "Tu lui dis que le chien est malade.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.w': "La propriétaire veut savoir comment va son animal. Ce que tu as vu l’aide à décider si elle va chez le vétérinaire.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'u.hotel': "Travailler dans un hôtel", // nieuw, nalezen // nagelezen AI 15 dec
    'l.buffet': "Le buffet du petit-déjeuner", // nieuw, nalezen // nagelezen AI 15 dec
    'w.buffet': "le buffet", // nieuw, nalezen // nagelezen AI 15 dec
    'w.roerei': "les œufs brouillés", // nieuw, nalezen // nagelezen AI 15 dec
    'w.servet': "la serviette de table", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dekken': "mettre la table", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koffiekan': "la cafetière", // nieuw, nalezen // nagelezen AI 15 dec
    'w.op': "fini, épuisé", // nieuw, nalezen // nagelezen AI 15 dec
    's.buffet.1': "Les œufs brouillés sont presque finis. Je vais en chercher d’autres.", // nieuw, nalezen // nagelezen AI 15 dec
    's.buffet.2': "Je mets la table pour le petit-déjeuner.", // nieuw, nalezen // nagelezen AI 15 dec
    's.buffet.3': "Le buffet ferme à dix heures et demie.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.q': "Il reste du café ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.a': "Oui, j’apporte tout de suite une nouvelle cafetière.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet': "Les clients d’abord, aussi dans le couloir", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.b': "À l’hôtel, les clients passent en premier : dans le couloir, dans l’ascenseur et au buffet. Arrête-toi, mets-toi sur le côté et dis bonjour : “Goedemorgen”. Ne parle pas fort avec tes collègues ou au téléphone là où les clients peuvent t’entendre. Garde le buffet plein et bien rangé, et enlève tout de suite les plats vides. Ne mange pas au buffet, sauf si ton responsable te dit que tu peux. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.p': "Bonjour. Après vous.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.s': "Tu portes un plateau plein dans un couloir étroit. Un client arrive vers toi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.o1': "Tu t’arrêtes, tu te pousses et tu dis bonjour.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.o2': "Tu continues vite : le plateau est lourd.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.o3': "Tu demandes au client de se pousser.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.w': "Les clients remarquent comment le personnel les traite. S’arrêter un instant et dire bonjour, c’est ce qu’un bon hôtel attend.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.linen': "À la lingerie", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wasgoed': "le linge", // nieuw, nalezen // nagelezen AI 15 dec
    'w.linnenkamer': "la lingerie (la pièce de l’hôtel où on garde les draps et les serviettes)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.vouwen': "plier", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vlek': "la tache", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wasmachine': "la machine à laver", // nieuw, nalezen // nagelezen AI 15 dec
    'w.droger': "le sèche-linge", // nieuw, nalezen // nagelezen AI 15 dec
    's.linen.1': "Plie les serviettes comme ça, avec le bord vers l’avant.", // nieuw, nalezen // nagelezen AI 15 dec
    's.linen.2': "Ce drap a une tache. Je le mets de côté.", // nieuw, nalezen // nagelezen AI 15 dec
    's.linen.3': "Le sèche-linge a fini. Sors le linge.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.q': "Pourquoi tu mets ce drap de côté ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a': "Il y a une tache dessus. On ne donne pas ça à un client.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen': "Le linge mouillé est lourd", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.b': "Une charge de draps et de serviettes mouillés peut peser plus lourd que tu ne crois. Utilise le chariot, et ne le remplis pas trop : tu dois pouvoir voir par-dessus. Plie les genoux quand tu sors le linge d’une machine. Ne mets jamais la main dans une machine qui tourne encore. Un drap avec une tache ou un trou va dans un sac à part, pas dans une chambre. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.p': "Le chariot est trop plein. Je fais deux trajets.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.s': "Le chariot de linge est très plein et tu ne vois pas par-dessus. L’ascenseur est au bout du couloir. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.o1': "Tu en enlèves une partie, et tu fais deux trajets.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.o2': "Tu le pousses quand même, lentement et prudemment.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.o3': "Tu le tires derrière toi pour bien voir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.w': "Un chariot qui te cache la vue peut heurter un client ou un collègue. Le tirer n’est pas mieux : c’est mauvais pour ton dos, et tu ne vois pas ce qu’il y a derrière toi. Deux trajets prennent quelques minutes ; un accident prend beaucoup plus de temps.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.knock': "Frappe d’abord", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aankloppen': "frapper (à la porte)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.nietstoren': "ne pas déranger", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schoonmaakkar': "le chariot de ménage", // nieuw, nalezen // nagelezen AI 15 dec
    'w.minibar': "le minibar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sleutelkaart': "la carte-clé", // nieuw, nalezen // nagelezen AI 15 dec
    'w.later': "plus tard", // nieuw, nalezen // nagelezen AI 15 dec
    's.knock.1': "Frappe deux fois, et dis qui tu es.", // nieuw, nalezen // nagelezen AI 15 dec
    's.knock.2': "Il y a “ne pas déranger” sur la porte ? Alors n’entre pas.", // nieuw, nalezen // nagelezen AI 15 dec
    's.knock.3': "Ma carte-clé ne marche pas sur cette porte.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.q': "Vous pouvez faire ma chambre plus tard ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a': "Bien sûr. Quelle heure vous convient ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock': "Frappe, attends, dis qui tu es", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.b': "Avant d’entrer dans la chambre d’un client : frappe deux fois, dis qui tu es (“Schoonmaak” ou “Housekeeping”) et attends un moment. Frappe encore une fois. Seulement après, ouvre la porte, et laisse-la ouverte pendant que tu travailles. Le client est encore dans la chambre ? Demande quand tu peux revenir. Un panneau “Niet storen” veut dire : n’entre pas. Le panneau reste accroché toute la journée ? Dis-le à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.p': "Bonjour, c’est le ménage. Puis-je entrer ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.s': "Tu frappes et tu dis qui tu es. Personne ne répond, mais tu entends l’eau couler dans la salle de bain. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.o1': "Tu reviens plus tard, et tu fais d’abord une autre chambre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.o2': "Tu entres sans bruit et tu commences par le lit.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.o3': "Tu frappes à la porte de la salle de bain et tu demandes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.w': "Le client est dans la chambre et ne t’attend pas. Revenir plus tard respecte l’intimité du client, et la tienne.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.lostfound': "Tu as trouvé un objet ? Remets-le", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gevonden': "l’objet trouvé", // nieuw, nalezen // nagelezen AI 15 dec
    'w.portemonnee': "le porte-monnaie, le portefeuille", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afgeven': "remettre, déposer", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oplader': "le chargeur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sieraad': "le bijou", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zonnebril': "les lunettes de soleil", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostfound.1': "J’ai trouvé un portefeuille dans la chambre 108.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostfound.2': "Dépose-le à la réception.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostfound.3': "Note où et quand tu l’as trouvé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.q': "Qu’est-ce que tu fais avec ce chargeur ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a': "Il était dans la chambre 12. Je le dépose à la réception.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound': "Trouvé ? Remets-le toujours", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.b': "Les clients oublient des choses : un chargeur, des lunettes, une bague, de l’argent. Tout ce que tu trouves, même une petite chose ou une chose pas chère, tu le remets tout de suite à la réception ou à ton responsable. Dis ou écris dans quelle chambre et quand tu l’as trouvé. Ne garde jamais rien, et ne le donne jamais à quelqu’un qui dit que c’est à lui : c’est la réception qui vérifie. Garder un objet trouvé peut te coûter ton travail. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.p': "J’ai trouvé ça dans la chambre 12.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.s': "Sous le lit d’une chambre, tu trouves un billet de 20 euros. Le client est déjà parti. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.o1': "Tu le remets, et tu dis dans quelle chambre.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.lostfound.o2': "Tu le gardes, le client ne le cherchera pas.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.o3': "Tu le laisses là pour le prochain client.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.w': "L’argent aussi est un objet trouvé. Le remettre te protège : personne ne peut dire plus tard que tu l’as pris.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.recreation': "Camping, parc et événements", // nieuw, nalezen // nagelezen AI 15 dec
    'l.campsite': "Au camping", // nieuw, nalezen // nagelezen AI 15 dec
    'w.camping': "le camping", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tent': "la tente", // nieuw, nalezen // nagelezen AI 15 dec
    'w.caravan': "la caravane", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sanitairgebouw': "le bloc sanitaire", // nieuw, nalezen // nagelezen AI 15 dec
    'w.standplaats': "l’emplacement", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bungalow': "le bungalow", // nieuw, nalezen // nagelezen AI 15 dec
    's.campsite.1': "Je nettoie le bloc sanitaire trois fois par jour.", // nieuw, nalezen // nagelezen AI 15 dec
    's.campsite.2': "Votre emplacement est le numéro 45, près de la pelouse.", // nieuw, nalezen // nagelezen AI 15 dec
    's.campsite.3': "Le bungalow doit être vide à dix heures.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.q': "Où est-ce que je peux jeter mes déchets ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.a': "Les conteneurs sont à l’entrée. Je vous accompagne.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite': "Eux sont en vacances, toi tu travailles", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.b': "Dans un camping ou un parc de vacances, les clients sont détendus, et parfois bruyants. Sois aimable, mais le règlement compte pour tout le monde : calme la nuit, pas de voitures sur l’herbe, les déchets dans les conteneurs. Ne te dispute pas avec eux. Explique la règle calmement, et appelle un collègue ou la sécurité si un client n’écoute pas. La nuit, ne va jamais sans collègue vers un groupe bruyant. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.campsite.p': "Vous pourriez baisser un peu la musique ? C’est l’heure du silence.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.s': "À onze heures et demie du soir, un groupe de clients met de la musique forte. D’autres clients se plaignent auprès de toi. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.o1': "Tu y vas avec un collègue, et tu demandes gentiment.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.o2': "Tu vas éteindre toi-même leur musique.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.o3': "Tu attends, ils vont bien s’arrêter tout seuls.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.w': "Une demande aimable marche souvent, et avec un collègue, vous êtes deux. Si ça continue, la sécurité prend le relais : c’est son travail, pas ton combat.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'l.themepark': "À l’attraction", // nieuw, nalezen // nagelezen AI 15 dec
    'w.attractie': "l’attraction", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wachtrij': "la file d’attente", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beugel': "la barre de sécurité", // nieuw, nalezen // nagelezen AI 15 dec
    'w.meetlat': "la toise (elle montre si on est assez grand)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.draaimolen': "le manège", // nieuw, nalezen // nagelezen AI 15 dec
    'w.groot': "assez grand", // nieuw, nalezen // nagelezen AI 15 dec
    's.themepark.1': "Baissez la barre jusqu’à ce que vous entendiez un clic.", // nieuw, nalezen // nagelezen AI 15 dec
    's.themepark.2': { m: "Tu n’as pas encore la taille pour cette attraction. Désolé.", f: "Tu n’as pas encore la taille pour cette attraction. Désolée.", x: "Tu n’as pas encore la taille pour cette attraction. Je regrette." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.themepark.3': "Ne vous levez pas avant l’arrêt complet de l’attraction.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.q': "Mon fils peut y aller quand même ? Il est presque assez grand.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.a': { m: "Non, désolé. C’est pour sa sécurité.", f: "Non, désolée. C’est pour sa sécurité.", x: "Non, je regrette. C’est pour sa sécurité." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark': "La règle de sécurité ne se discute pas", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.b': "À une attraction, la sécurité passe avant un client content. Vérifie toi-même chaque barre de sécurité, même quand le client dit qu’elle est fermée. La toise est une règle stricte : sous la ligne, c’est non, même quand un parent se fâche. Lance l’attraction seulement quand tout le monde est assis et que la zone est libre. Tu vois quelque chose de bizarre pendant le tour ? Appuie sur le bouton d’arrêt et appelle ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.themepark.p': { m: "Je suis désolé, ce n’est vraiment pas permis. C’est pour sa sécurité.", f: "Je suis désolée, ce n’est vraiment pas permis. C’est pour sa sécurité.", x: "Je regrette, ce n’est vraiment pas permis. C’est pour sa sécurité." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.s': "Un garçon est juste sous la ligne de la toise. Son père dit : “Allez, c’est seulement un centimètre.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.o1': "Tu dis non gentiment, et tu expliques pourquoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.o2': "Tu le laisses monter, un centimètre, ce n’est rien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.o3': "Tu le laisses monter si son père s’assoit à côté.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.w': "La barre de sécurité est faite pour un corps d’une certaine taille. Sous la ligne, un enfant peut glisser dehors.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.festival': "À un festival", // nieuw, nalezen // nagelezen AI 15 dec
    'w.festival': "le festival", // nieuw, nalezen // nagelezen AI 15 dec
    'w.podium': "la scène", // nieuw, nalezen // nagelezen AI 15 dec
    'w.polsbandje': "le bracelet (ton billet)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.afbouwen': "démonter", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dranghek': "la barrière", // nieuw, nalezen // nagelezen AI 15 dec
    'w.menigte': "la foule", // nieuw, nalezen // nagelezen AI 15 dec
    's.festival.1': "Montrez votre bracelet, s’il vous plaît.", // nieuw, nalezen // nagelezen AI 15 dec
    's.festival.2': "Après le festival, nous démontons la scène.", // nieuw, nalezen // nagelezen AI 15 dec
    's.festival.3': "Laisse toujours la sortie de secours libre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.q': "J’ai perdu mon bracelet. Je peux entrer quand même ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.a': "Ce n’est pas à moi de décider. Allez à la caisse à l’entrée, s’il vous plaît.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival': "De l’eau, des bouchons d’oreilles et un œil sur la foule", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.b': "Les jours de festival sont longs, chauds et bruyants. Bois souvent de l’eau, et porte les bouchons d’oreilles qu’on te donne. Sache où sont les sorties de secours et le poste de secours. Garde les sorties et les passages libres. Tu vois quelqu’un qui a l’air de se sentir mal, ou des gens écrasés contre la barrière ? Signale-le tout de suite à la radio, et reste avec la personne jusqu’à l’arrivée des secours. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.p': "Quelqu’un se sent mal près de la scène. Envoyez les premiers secours.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.s': "Devant la scène, une fille est très pâle. Elle s’assoit par terre. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.o1': "Tu restes avec elle et tu appelles les secours par radio.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.o2': "Tu lui donnes un peu de ton eau, et tu repars.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.o3': "Tu dis à ses amis de l’emmener dehors.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.w': "Dans une foule, les secours peuvent mettre du temps à arriver. Ton appel radio et ta présence font la différence.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.lostchild': "Un enfant perdu", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verdwaald': "perdu", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontmoetingspunt': "le point de rencontre", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omroepen': "annoncer au micro", // nieuw, nalezen // nagelezen AI 15 dec
    'w.jas': "le manteau", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pet': "la casquette", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschrijving': "la description", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostchild.1': "Comment tu t’appelles ? Où sont tes parents ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostchild.2': "Qu’est-ce qu’il porte ? Un manteau rouge et une casquette bleue.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostchild.3': "Viens avec moi au point de rencontre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.q': "Je ne vois plus mon fils !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a': "Restez calme. Qu’est-ce qu’il porte ? Je le signale tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild': "Enfant perdu : reste, décris, appelle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.b': "Un enfant perdu a peur. Reste avec l’enfant, mets-toi à sa hauteur et parle calmement. Signale-le d’abord : appelle le point de rencontre ou ton responsable à la radio. Ensuite, fais ce qu’on te dit : souvent, tu emmènes l’enfant au point de rencontre, par des chemins fréquentés. Ne quitte jamais le parc ou le terrain avec un enfant. Dis à quoi ressemble l’enfant : âge, vêtements, couleur des cheveux. Si un parent cherche un enfant, demande la même chose, et signale-le tout de suite. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.p': "J’ai trouvé un enfant, un garçon d’environ cinq ans, avec un manteau rouge.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.s': "Près du manège, une petite fille pleure. Elle ne trouve plus sa mère. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.o1': "Tu restes avec elle, et tu appelles le point de rencontre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.o2': "Tu la prends par la main et tu cherches dans le parc.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.o3': "Tu lui dis d’attendre ici, et tu vas chercher.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.w': "Les parents cherchent aussi. Signale-le d’abord : alors le parc est au courant, et envoie les parents au même endroit.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'u.homeinstall': "Chez le client : chauffage et panneaux solaires", // nieuw, nalezen // nagelezen AI 15 dec
    'l.housecall': "Chez le client", // nieuw, nalezen // nagelezen AI 15 dec
    'w.deurbel': "la sonnette", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bedrijfspas': "la carte d’entreprise (avec ton nom et ta photo)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afdekfolie': "la bâche de protection (un plastique pour couvrir le sol ou les meubles)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tapijt': "le tapis, la moquette", // nieuw, nalezen // nagelezen AI 15 dec
    'w.meubels': "les meubles", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kruipruimte': "le vide sanitaire (l’espace bas sous le plancher d’une maison)", // nieuw, nalezen // nagelezen AI 15 dec
    's.housecall.1': "Je sonne et je montre ma carte d’entreprise.", // nieuw, nalezen // nagelezen AI 15 dec
    's.housecall.2': "Je mets une bâche de protection sur le tapis.", // nieuw, nalezen // nagelezen AI 15 dec
    's.housecall.3': "Je peux pousser les meubles un moment ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.q': "Qu’est-ce que vous allez faire ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.a': "D’abord je regarde dans le vide sanitaire. Ensuite je vous explique.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall': "Couvre le sol, laisse tout propre", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.b': "Chez un client, tu travailles dans sa maison. Sonne, dis qui tu es et montre ta carte d’entreprise. Mets des couvre-chaussures, ou demande si tu dois enlever tes chaussures. Avant de commencer, couvre le sol et les meubles près de ton travail avec une bâche de protection. Dis au client ce que tu vas faire et combien de temps ça prend. Quand tu as fini, nettoie, emporte tes déchets et les vieilles pièces, et montre ce que tu as fait. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.p': "D’abord je mets une bâche sur le sol.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.s': "Tu as fini. Par terre, il y a de la poussière et un morceau de vieux tuyau. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.o1': "Tu nettoies, et tu emportes le vieux tuyau.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.o2': "Tu laisses ça : le client peut nettoyer.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.o3': "Tu le mets dans la poubelle du client.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.w': "Le client voit comment tu laisses sa maison. Une maison propre fait partie du bon travail.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.boiler': "La chaudière", // nieuw, nalezen // nagelezen AI 15 dec
    'w.cvketel': "la chaudière (du chauffage central)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.radiator': "le radiateur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waterdruk': "la pression d’eau (du chauffage)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontluchten': "purger (faire sortir l’air d’un radiateur)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.thermostaat': "le thermostat (il règle la chaleur de la maison)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gasleiding': "la conduite de gaz", // nieuw, nalezen // nagelezen AI 15 dec
    's.boiler.1': "La pression d’eau est trop basse. Je remplis la chaudière.", // nieuw, nalezen // nagelezen AI 15 dec
    's.boiler.2': "D’abord je purge les radiateurs.", // nieuw, nalezen // nagelezen AI 15 dec
    's.boiler.3': "Je ne travaille pas sur la conduite de gaz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.q': "Ma chaudière affiche une panne. Vous pouvez l’ouvrir ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a': "Non, c’est le technicien qui fait ça. Je l’appelle tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler': "Le gaz, c’est pour le technicien", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.b': "Remettre de la pression d’eau ou purger un radiateur, c’est un travail normal. Ouvrir la chaudière ou travailler sur la conduite de gaz, non : seul un technicien formé et qualifié peut le faire. La chaudière affiche une panne ? Note le code et dis-le à ton responsable. Tu sens le gaz ? Ne fais pas d’étincelle : ne touche pas à un interrupteur, à la sonnette ou à un briquet. Ouvre les fenêtres et les portes, fais sortir tout le monde, et appelle depuis dehors. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.p': "Ça sent le gaz. Tout le monde dehors !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.s': "Une chaudière affiche une panne. Le client demande : “Vous pouvez juste l’ouvrir et regarder ?” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.o1': "Tu dis non, et tu appelles le technicien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.o2': "Tu l’ouvres : tu veux seulement regarder.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.o3': "Tu enlèves le capot, mais tu ne touches à rien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.w': "Derrière le capot, il y a du gaz et du feu. Seul un technicien formé peut l’ouvrir, pour que ça reste sûr.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.solar': "Panneaux solaires et ventilation", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zonnepaneel': "le panneau solaire", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omvormer': "l’onduleur (il change le courant des panneaux solaires en courant pour la maison)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zolder': "le grenier (la pièce sous le toit)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ventilatiebox': "le caisson de ventilation (une boîte qui fait passer de l’air frais dans la maison)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.filter': "le filtre (il attrape la poussière de l’air)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schaduw': "l’ombre", // nieuw, nalezen // nagelezen AI 15 dec
    's.solar.1': "L’onduleur est accroché au grenier.", // nieuw, nalezen // nagelezen AI 15 dec
    's.solar.2': "Le filtre est sale. J’en mets un nouveau.", // nieuw, nalezen // nagelezen AI 15 dec
    's.solar.3': "Ce panneau solaire est à l’ombre.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.q': "Pourquoi il y a une lumière rouge sur l’onduleur ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a': "Il y a une panne. J’appelle mon patron.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar': "Les panneaux solaires font toujours du courant", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.b': "Un panneau solaire fait du courant dès qu’il y a de la lumière, aussi par temps gris et aussi quand l’onduleur est éteint. Donc les câbles entre les panneaux et l’onduleur peuvent être sous tension. N’ouvre pas l’onduleur et ne tire pas sur ses câbles : c’est le travail d’un installateur formé. Nettoyer ou changer le filtre d’un caisson de ventilation, c’est plus simple : éteins d’abord le caisson, et porte un masque anti-poussière quand il y a beaucoup de poussière. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.p': "D’abord j’éteins le caisson de ventilation.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.s': "Un câble des panneaux solaires pend, détaché, près de l’onduleur. Le temps est gris. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.o1': "Tu ne touches à rien, et tu appelles un installateur formé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.o2': "Tu le rebranches : il n’y a pas de soleil.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.o3': "Tu éteins l’onduleur, puis tu le rebranches.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.w': "Les panneaux font du courant même avec très peu de lumière. Éteindre l’onduleur ne rend pas ces câbles sûrs.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'l.roof': "Travailler sur le toit", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dak': "le toit", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dakpan': "la tuile", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dakgoot': "la gouttière (elle reçoit la pluie au bord du toit)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ankerpunt': "le point d’ancrage (tu y accroches ta ligne de sécurité)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.harnas': "le harnais de sécurité", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wind': "le vent", // nieuw, nalezen // nagelezen AI 15 dec
    's.roof.1': "Accroche ton harnais au point d’ancrage.", // nieuw, nalezen // nagelezen AI 15 dec
    's.roof.2': "Il y a trop de vent. Aujourd’hui, on ne monte pas sur le toit.", // nieuw, nalezen // nagelezen AI 15 dec
    's.roof.3': "Ne marche pas sur les tuiles. Elles peuvent casser.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.q': "Je peux monter sur le toit sans collègue ? Ça ne prend que cinq minutes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a': "Non, tu ne montes jamais sur le toit sans collègue. Et mets d’abord ton harnais.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof': "Sur le toit : harnais accroché, jamais sans collègue", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.b': "Une chute d’un toit peut te tuer. Vérifie ton harnais avant de monter, et garde-le accroché à un point d’ancrage ou à une ligne de vie tout le temps. Pose l’échelle sur un sol solide, attache-la en haut, et laisse-la dépasser du bord du toit. Ne travaille jamais sur un toit sans collègue. Le vent, la pluie et le gel rendent un toit dangereux : par vent fort ou sur un toit glissant, tu restes en bas. C’est ton responsable qui décide quand c’est sûr. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.p': "Il y a trop de vent. Je ne monte pas.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.s': "Le toit est mouillé et il y a du vent. Un collègue dit : “Viens, on monte vite.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.o1': "Tu restes en bas, et tu demandes à ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.o2': "Tu montes, mais tu marches très prudemment.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.o3': "Tu montes sans collègue, ça va vite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.w': "Sur un toit mouillé et venteux, tu peux glisser, ou le vent peut te pousser par-dessus le bord. Ton responsable décide quand c’est de nouveau sûr.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.evbike': "Voitures électriques, contrôle technique et vélos", // nieuw, nalezen // nagelezen AI 15 dec
    'l.evcar': "La voiture électrique", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laadpaal': "la borne de recharge (pour une voiture électrique)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laadkabel': "le câble de recharge", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hybride': "la voiture hybride (elle a un moteur et une grosse batterie)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bevoegd': "habilité (tu as la formation, et tu as le droit de le faire)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.isolatiehandschoen': "les gants isolants (ils protègent contre une décharge électrique)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waarschuwingsbord': "le panneau d’avertissement", // nieuw, nalezen // nagelezen AI 15 dec
    's.evcar.1': "D’abord, débranche le câble de recharge de la voiture.", // nieuw, nalezen // nagelezen AI 15 dec
    's.evcar.2': "Seul un mécanicien habilité travaille sur la haute tension.", // nieuw, nalezen // nagelezen AI 15 dec
    's.evcar.3': "Il y a un panneau d’avertissement sur la voiture. Ne touche pas !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.q': "Tu peux débrancher ce câble orange ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a': { m: "Non, je ne suis pas habilité. Seul Mark a le droit de le faire.", f: "Non, je ne suis pas habilitée. Seul Mark a le droit de le faire.", x: "Non, je n’ai pas l’habilitation. Seul Mark a le droit de le faire." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar': "Haute tension : seulement avec la bonne formation", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.b': "Une voiture électrique ou hybride a une batterie à très haute tension. Seul un mécanicien avec une formation spéciale, habilité par l’entreprise, peut mettre la voiture en sécurité ou travailler sur les pièces orange. Pas de formation ? Alors tu ne touches pas aux câbles orange, même avec des gants. Il y a un panneau d’avertissement sur la voiture ? Alors ne touche à rien. Une voiture avec une batterie abîmée peut devenir très chaude ou prendre feu, même des jours plus tard : reste à distance et préviens ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.p': { m: "Je ne suis pas habilité. Qui peut faire ça ?", f: "Je ne suis pas habilitée. Qui peut faire ça ?", x: "Je n’ai pas l’habilitation. Qui peut faire ça ?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.s': "Un collègue te demande de l’aider à débrancher un câble orange. Tu n’as pas de formation haute tension. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.o1': "Tu dis non, et tu vas chercher un mécanicien habilité.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.o2': "Tu aides : ton collègue sait comment faire.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.o3': "Tu aides, mais avec des gants épais.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.w': "La haute tension peut tuer, même quand la voiture est éteinte. Seule une personne avec la formation et le bon équipement peut faire ça.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.apk': "Le contrôle technique", // nieuw, nalezen // nagelezen AI 15 dec
    'w.apk': "le contrôle technique (le contrôle officiel qui vérifie qu’une voiture est sûre sur la route)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.keurmeester': "le contrôleur (il fait le contrôle technique)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.goedgekeurd': "accepté (la voiture est en ordre)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afgekeurd': "refusé (la voiture n’est pas en ordre)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.profielmeter': "la jauge de profondeur (elle mesure les sculptures d’un pneu)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.knipperlicht': "le clignotant (la lumière qui clignote quand tu tournes)", // nieuw, nalezen // nagelezen AI 15 dec
    's.apk.1': "Cette voiture passe le contrôle technique demain.", // nieuw, nalezen // nagelezen AI 15 dec
    's.apk.2': "Le clignotant droit ne marche pas.", // nieuw, nalezen // nagelezen AI 15 dec
    's.apk.3': "Mesure les sculptures avec la jauge de profondeur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.q': "La voiture a passé le contrôle ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a': "Non, elle est refusée. Les sculptures des pneus sont trop usées.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.apk': "C’est le contrôleur qui décide, pas le client", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.b': "Avant le contrôle technique, tu vérifies la voiture : toutes les lumières, les pneus, les freins, les essuie-glaces et le klaxon. Note ce qui ne va pas, et répare seulement si le client est d’accord. Au contrôle, c’est le contrôleur qui décide si la voiture passe. Ne cache jamais un défaut, et ne fais jamais une réparation qui marche seulement pour le contrôle : le contrôle technique existe pour que les voitures sur la route soient sûres. La voiture est refusée ? Le rapport dit ce qu’il faut réparer. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.p': "Qu’est-ce que dit le rapport ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.s': "Avant le contrôle technique, un client dit : “Faites juste en sorte qu’elle passe. Personne ne le verra.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.o1': "Tu dis non, et tu préviens ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.o2': "Tu caches le défaut, juste pour le contrôle.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.o3': "Tu le fais : c’est le client qui paie.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.w': "Le contrôle technique vérifie qu’une voiture est sûre. Un défaut caché met en danger le conducteur et les autres.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.carready': "Préparer une voiture", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wasstraat': "la station de lavage", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vloermat': "le tapis de sol (dans une voiture)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschermhoes': "la housse de protection (pour un siège ou le volant)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ruit': "la vitre (le verre d’une voiture)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sleutelkast': "l’armoire à clés", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kilometerstand': "le kilométrage (combien de kilomètres la voiture a roulé)", // nieuw, nalezen // nagelezen AI 15 dec
    's.carready.1': "Sors les tapis de sol et passe l’aspirateur dans la voiture.", // nieuw, nalezen // nagelezen AI 15 dec
    's.carready.2': "Nettoie les vitres à l’intérieur.", // nieuw, nalezen // nagelezen AI 15 dec
    's.carready.3': "Note le kilométrage sur le bon de travail.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.q': "La voiture est prête ? Le client vient à quatre heures.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.a': "Presque. J’enlève encore les housses de protection.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready': "Le client voit d’abord la voiture", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.b': "Quand les clients viennent chercher leur voiture, ils voient d’abord si elle est propre. Enlève les housses des sièges et les housses de protection, et remets les tapis de sol. Cherche des traces de doigts sales ou de l’huile sur les sièges, le volant et les portières. Note le kilométrage quand la voiture arrive et quand elle repart. Laisse les affaires du client là où elles étaient. Remets la clé dans l’armoire à clés, avec son étiquette. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.p': "La voiture est prête. Voici la clé.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.s': "Tu passes l’aspirateur dans une voiture. Entre les sièges, tu trouves une bague et un peu d’argent. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.o1': "Tu les donnes à ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.o2': "Tu les mets dans la boîte à gants.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.o3': "Tu gardes l’argent : c’est un pourboire.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.w': "Le client peut les chercher. Ton responsable prévient le client, et personne ne peut dire que tu les as pris.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.ebike': "Vélos et vélos électriques", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ebike': "le vélo électrique (un vélo avec un moteur et une batterie)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ketting': "la chaîne (d’un vélo)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.binnenband': "la chambre à air (l’anneau en caoutchouc avec de l’air dans un pneu)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.plakken': "réparer une crevaison (fermer un trou dans un pneu)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.fietspomp': "la pompe à vélo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bandenlichter': "le démonte-pneu (pour sortir un pneu de la jante)", // nieuw, nalezen // nagelezen AI 15 dec
    's.ebike.1': "Enlève la batterie avant de travailler sur le vélo électrique.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ebike.2': "Il y a un trou dans la chambre à air. Je vais le réparer.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ebike.3': "La chaîne est sèche. Mets un peu d’huile dessus.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.q': "Tu peux réparer ce pneu ?", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.ebike.a': "Oui. D’abord je le gonfle, puis je cherche le trou.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike': "Une batterie abîmée : mets-la à part", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.b': "Avant de travailler sur un vélo électrique, éteins-le et enlève la batterie. Une batterie qui est tombée, qui a pris l’eau ou qui a une fissure peut chauffer et prendre feu, même des heures plus tard. Ne la charge pas. Mets-la à l’endroit sûr prévu dans ton atelier, et préviens ton responsable. Charge une batterie seulement avec le chargeur de ce vélo. Et garde tes doigts loin de la chaîne quand quelqu’un tourne les pédales. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.p': "Cette batterie est tombée. Où est-ce qu’elle doit aller ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.s': "Un client apporte un vélo électrique. La batterie est tombée et elle a une fissure. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.o1': "Tu ne la charges pas, et tu préviens ton responsable.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.o2': "Tu la charges pour voir si elle marche encore.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.o3': "Tu la mets sur l’étagère avec les autres.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.w': "Une batterie abîmée peut prendre feu, même des heures plus tard. Ton responsable sait où elle peut être en sécurité.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'u.foodintake': "Réception, boulangerie et viande", // nieuw, nalezen // nagelezen AI 15 dec
    'l.goodsin': "Réceptionner la marchandise", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontvangst': "la réception (l’endroit où les livraisons arrivent et sont contrôlées)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.leverancier': "le fournisseur (l’entreprise qui envoie la marchandise)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.levering': "la livraison (la marchandise qui arrive)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pakbon': "le bon de livraison (le papier qui dit ce qu’il y a dans la livraison)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koelwagen': "le camion frigorifique (un camion qui garde la nourriture au froid)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.terugsturen': "renvoyer", // nieuw, nalezen // nagelezen AI 15 dec
    's.goodsin.1': "Le camion frigorifique du fournisseur est à la réception.", // nieuw, nalezen // nagelezen AI 15 dec
    's.goodsin.2': "Je mesure la température de la livraison.", // nieuw, nalezen // nagelezen AI 15 dec
    's.goodsin.3': "Est-ce que la livraison correspond au bon de livraison ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.q': "La livraison est trop chaude. On l’accepte ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.a': "Non, on la renvoie.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin': "D’abord contrôler, puis signer", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.b': "À la réception, tu es le premier contrôle de la nourriture. Avant que le chauffeur parte, contrôle la livraison : est-elle assez froide, l’emballage est-il entier et propre, la date est-elle bonne, et correspond-elle au bon de livraison ? Mesure la température comme ton entreprise le fait, et note-la. Quelque chose ne va pas ? Ne le prends pas : dis-le à ton chef de poste, et écris-le sur le bon de livraison. Signe seulement quand tout est bon. La nourriture réfrigérée et surgelée va tout de suite en chambre froide : elle n’attend pas à la porte. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.p': "Je signe seulement quand tout est bon.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.s': "Une livraison de viande arrive. Le chauffeur est pressé : “Signe, c’est bon.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.o1': "Tu contrôles d’abord, puis tu signes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.o2': "Tu signes : le chauffeur sait ce qu’il fait.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.o3': "Tu signes maintenant, et tu contrôles plus tard.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.w': "Une fois que tu as signé, c’est difficile de la renvoyer. Une livraison chaude ou abîmée repart avec le chauffeur.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.dough': "La pâte et le four", // nieuw, nalezen // nagelezen AI 15 dec
    'w.deeg': "la pâte", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kneedmachine': "le pétrin (une machine qui pétrit la pâte)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rijzen': "lever (la pâte devient plus grosse)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oven': "le four", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bakplaat': "la plaque de cuisson", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ovenwanten': "les gants de four", // nieuw, nalezen // nagelezen AI 15 dec
    's.dough.1': "La pâte doit lever pendant une heure.", // nieuw, nalezen // nagelezen AI 15 dec
    's.dough.2': "Éteins le pétrin avant de prendre la pâte.", // nieuw, nalezen // nagelezen AI 15 dec
    's.dough.3': "Prends la plaque avec les gants de four.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.q': "Je peux prendre cette plaque ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a': "Non, elle vient de sortir du four. Elle est chaude.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough': "Plaques chaudes, et les mains hors du pétrin", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.b': "Dans une boulangerie, le four et le pétrin sont les grands dangers. Prends les plaques chaudes seulement avec des gants de four secs : la chaleur passe à travers un gant mouillé. Marque une plaque chaude comme ta boulangerie le fait, et dis “Heet!” quand tu la poses. Ouvre la porte du four et recule un instant : de la vapeur chaude sort. Ne mets jamais la main dans un pétrin qui tourne : éteins-le et attends qu’il soit complètement arrêté. La poussière de farine est mauvaise pour tes poumons : ne la souffle pas, et ne secoue pas fort les sacs. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.p': "Attention, chaud !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.s': "Le pétrin tourne. Un peu de pâte colle au bord de la cuve. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.o1': "Tu l’éteins, tu attends, puis tu racles la pâte.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.o2': "Tu racles vite pendant qu’il tourne.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.o3': "Tu pousses la pâte vers le bas avec une cuillère.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.w': "Un pétrin est puissant. Il peut attraper ta main ou ta manche en une seconde.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.meat': "La viande : la cotte de mailles et le hachoir", // nieuw, nalezen // nagelezen AI 15 dec
    'w.malienhandschoen': "le gant en cotte de mailles (un gant en anneaux d’acier qui protège ta main du couteau)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aanzetstaal': "le fusil à aiguiser (une tige en acier qui garde un couteau aiguisé)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.messenhouder': "le porte-couteaux (la place fixe pour les couteaux)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vleeshaak': "le crochet à viande", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gehaktmolen': "le hachoir à viande (une machine qui hache la viande)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vleeszaag': "la scie à os (une machine avec une lame qui coupe la viande et les os)", // nieuw, nalezen // nagelezen AI 15 dec
    's.meat.1': "Mets le gant en cotte de mailles sur ton autre main.", // nieuw, nalezen // nagelezen AI 15 dec
    's.meat.2': "Remets le couteau dans le porte-couteaux.", // nieuw, nalezen // nagelezen AI 15 dec
    's.meat.3': "Garde tes mains loin de la scie à os.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.q': "La viande est coincée dans le hachoir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a': "Éteins-le d’abord. Ne mets jamais la main dedans !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat': "Machines à viande : jamais la main", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.b': "Un hachoir et une scie à os coupent la viande et les os en une seconde, et une main aussi. Utilise-les seulement après qu’on t’a montré comment faire. Pousse la viande dans le hachoir avec le poussoir, jamais avec les doigts. À la scie, garde tes mains loin de la lame et utilise la protection. Quelque chose est coincé, ou tu veux nettoyer la machine ? Éteins-la, fais en sorte que personne ne puisse la rallumer, et attends qu’elle soit complètement arrêtée. Quand tu coupes à la main, porte le gant en cotte de mailles, et remets chaque couteau dans le porte-couteaux. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.meat.p': "Attends, la machine tourne encore !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.s': "Tu veux nettoyer la scie à os. Elle est éteinte, mais la lame tourne encore lentement. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.o1': "Tu attends que la lame soit complètement arrêtée.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.o2': "Tu arrêtes la lame avec un chiffon.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.o3': "Tu nettoies autour de la lame avec prudence.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.w': "Une lame qui tourne lentement coupe encore profondément. Attends qu’elle soit complètement arrêtée.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.fifo': "Premier entré, premier sorti", // nieuw, nalezen // nagelezen AI 15 dec
    'w.fifo': "FIFO : premier entré, premier sorti (ce qui est arrivé en premier sort en premier)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vooraan': "devant", // nieuw, nalezen // nagelezen AI 15 dec
    'w.opslag': "le stockage (l’endroit où on garde le stock)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geopend': "ouvert", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tgt': "à consommer jusqu’au (après cette date, ne plus l’utiliser)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tht': "à consommer de préférence avant (jusqu’à cette date, la qualité est bonne)", // nieuw, nalezen // nagelezen AI 15 dec
    's.fifo.1': "Mets les nouveaux cartons derrière et les anciens devant.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fifo.2': "Ce sachet est ouvert. Écris la date dessus.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fifo.3': "Dans le stockage, on travaille en FIFO.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.q': "Quel carton je prends en premier ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.a': "Le plus ancien. Il est devant.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo': "Deux dates, et le plus ancien d’abord", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.b': "FIFO veut dire : ce qui est arrivé en premier sort en premier. Mets le nouveau stock derrière l’ancien, et utilise le plus ancien d’abord. Regarde la date sur chaque carton, sachet ou pot. “Te gebruiken tot” (à consommer jusqu’au) concerne la sécurité : après cette date, la nourriture n’est plus sûre. “Ten minste houdbaar tot” (à consommer de préférence avant) concerne la qualité. Un produit a dépassé sa date ? Ne l’utilise pas : mets-le à part et dis-le à ton chef de poste. Quand tu ouvres un sachet ou un pot, écris la date dessus. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.p': "Celui-ci a dépassé sa date. Je le mets de côté.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.s': "Tu apportes de nouveaux cartons de fromage. D’anciens cartons du même fromage sont encore sur l’étagère. Que fais-tu ?", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.fifo.o1': "Tu mets les nouveaux cartons derrière les anciens.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.o2': "Tu mets les nouveaux cartons devant les anciens.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.o3': "Tu les mets là où il y a de la place.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.w': "Comme ça, l’ancien fromage est utilisé en premier, avant que sa date soit dépassée.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.stock': "Stock, retours et chambre froide", // nieuw, nalezen // nagelezen AI 15 dec
    'l.restock': "Les retours", // nieuw, nalezen // nagelezen AI 15 dec
    'w.retourbon': "le bon de retour (le papier dans un colis renvoyé, avec la raison)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ongeopend': "pas ouvert (encore fermé, comme neuf)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebruikt': "utilisé (quelqu’un l’a utilisé)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.defect': "en panne, défectueux (ça ne marche pas)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.handleiding': "le mode d’emploi (le petit livret qui explique comment ça marche)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verzegeling': "le scellé (un autocollant ou un ruban qui montre que la boîte n’a jamais été ouverte)", // nieuw, nalezen // nagelezen AI 15 dec
    's.restock.1': "Lis d’abord le bon de retour. Quelle est la raison ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.restock.2': "Cette boîte n’a pas été ouverte. Elle peut retourner dans le stock.", // nieuw, nalezen // nagelezen AI 15 dec
    's.restock.3': "Le mode d’emploi manque.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.q': "Ces chaussures ont été portées. Qu’est-ce que j’en fais ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a': "On ne les remet pas en stock. Je vais demander au chef d’équipe.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.restock': "Un retour : le contrôler avant qu’il reparte en stock", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.b': "Un retour est un produit qu’un client a renvoyé. Avant qu’il retourne dans le stock, contrôle-le : est-il complet, pas utilisé et propre, et l’emballage est-il entier ? Lis la raison sur le bon de retour. Seul un produit comme neuf retourne à son emplacement. Il est utilisé, en panne ou pas complet ? Mets-le à l’endroit pour les retours, et suis ce que ton entreprise fait avec. Il y a quelque chose de bizarre dans un colis, comme une bouteille qui fuit ou une batterie chaude ou gonflée ? Ne l’ouvre pas plus, et va chercher ton chef d’équipe. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.p': "Celui-ci a été utilisé. Il ne peut pas retourner en stock.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.s': "Une boîte de téléphone renvoyée est ouverte. Le téléphone a l’air neuf, mais le chargeur manque. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.o1': "Tu le mets à part, et tu signales ce qui manque.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.o2': "Tu le remets en stock : le téléphone est neuf.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.o3': "Tu prends un chargeur dans une autre boîte de téléphone.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.w': "Le prochain client doit recevoir un produit complet. C’est ton entreprise qui décide ce qu’on fait de celui-ci.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.stockcount': "Compter le stock", // nieuw, nalezen // nagelezen AI 15 dec
    'w.inventarisatie': "l’inventaire (tout le monde compte tout le stock)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hertellen': "recompter", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verschil': "la différence, l’écart", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stuk': "la pièce (un article : “twaalf stuks”, c’est douze pièces)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laag': "la couche (sur une palette : un niveau de cartons)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stapel': "la pile (des choses les unes sur les autres)", // nieuw, nalezen // nagelezen AI 15 dec
    's.stockcount.1': "Sur la palette, il y a cinq couches de dix cartons.", // nieuw, nalezen // nagelezen AI 15 dec
    's.stockcount.2': "Il y a douze pièces dans chaque carton.", // nieuw, nalezen // nagelezen AI 15 dec
    's.stockcount.3': "Il y a un écart. Je vais recompter.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.q': "Combien de cartons il y a à cet emplacement ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a': "Quarante. Mais la liste dit cinquante.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount': "Compte ce que tu vois", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.b': "Pendant un inventaire, tu comptes chaque emplacement, même quand il a l’air plein ou vide. Compte ce que tu vois vraiment, pas ce que dit la liste ou le scanner. Compte une palette par couches : les cartons d’une couche fois le nombre de couches. Puis vérifie qu’il n’y a pas de trou au milieu. Il y a un écart ? Recompte, puis signale-le. Ne change jamais un chiffre pour que ça tombe juste. Ne déplace pas de stock pendant le comptage, sauf si ton chef d’équipe te le demande. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.p': "Je l’ai compté deux fois.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.s': "Tu comptes 38 cartons. La liste dit 40. Un collègue dit : “Écris 40, c’est tout.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.o1': "Tu recomptes, puis tu écris ce que tu vois.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.o2': "Tu écris 40, comme sur la liste.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.o3': "Tu écris 39, au milieu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.w': "Un comptage aide seulement quand il est vrai. Un écart doit être trouvé, pas caché.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.handscanner': "Le scanner et le système", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ringscanner': "le scanner bague (un petit scanner que tu portes au doigt)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.foutmelding': "le message d’erreur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.systeem': "le système (le programme informatique qui connaît tout le stock)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.order': "la commande (ce qu’un client a commandé)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.handmatig': "à la main (pas avec le scanner)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.overslaan': "sauter (laisser de côté pour l’instant)", // nieuw, nalezen // nagelezen AI 15 dec
    's.handscanner.1': "Mon scanner affiche un message d’erreur.", // nieuw, nalezen // nagelezen AI 15 dec
    's.handscanner.2': "Le code-barres est abîmé. Je peux le taper à la main ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.handscanner.3': "Le système dit que l’emplacement est vide.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.q': "Pourquoi ta commande est encore ouverte ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a': "J’ai sauté un article. L’emplacement était vide.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner': "Le système connaît seulement ce que tu scannes", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.b': "Le système connaît seulement ce que tu scannes. Scanne chaque article et chaque emplacement, même quand tu dois faire vite : un mauvais scan, c’est une mauvaise commande pour un client, ou un stock faux. Le scanner affiche une erreur ? Lis-la, et n’appuie pas juste sur OK. Tu ne la comprends pas ? Demande, et montre l’écran. Tape un code à la main seulement si ton entreprise le permet. Connecte-toi avec ton propre code, jamais avec celui d’un collègue : le système note qui a fait quoi. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.p': "Je ne comprends pas ce message d’erreur. Tu peux regarder ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.s': "Ton scanner affiche une erreur. Tu dois faire vite. Un collègue dit : “Appuie sur OK, c’est tout.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.o1': "Tu la lis, et tu demandes si ce n’est pas clair.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.o2': "Tu appuies sur OK et tu continues.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.o3': "Tu éteins le scanner et tu le rallumes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.w': "Une erreur dit que quelque chose ne va pas : un mauvais article ou un mauvais emplacement. Appuyer sur OK cache l’erreur.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.freezer': "La chambre de congélation et les produits dangereux", // nieuw, nalezen // nagelezen AI 15 dec
    'w.noodknop': "le bouton d’urgence (dans la chambre froide : tu appuies dessus quand tu as besoin d’aide)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ijs': "la glace", // nieuw, nalezen // nagelezen AI 15 dec
    'w.muts': "le bonnet (un bonnet chaud)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gevaarlijkestoffen': "les produits dangereux (des choses qui peuvent brûler, empoisonner ou abîmer ta peau)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veiligheidskast': "l’armoire de sécurité (une armoire solide pour les produits dangereux)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geur': "l’odeur", // nieuw, nalezen // nagelezen AI 15 dec
    's.freezer.1': "Tu sais où est le bouton d’urgence dans la chambre de congélation ?", // nieuw, nalezen // nagelezen AI 15 dec
    's.freezer.2': "Attention, il y a de la glace par terre.", // nieuw, nalezen // nagelezen AI 15 dec
    's.freezer.3': "Une odeur bizarre sort de ce carton.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.q': "Une bouteille fuit près des produits dangereux.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a': "N’y touche pas. Je le signale tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer': "Une fuite ou la chambre de congélation : savoir quoi faire", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.b': "Les produits dangereux ont un pictogramme sur le carton : il montre le danger, comme le feu, le poison ou un liquide qui brûle la peau. Ils ont leur propre place. Quelque chose fuit, ou il y a une odeur bizarre ? N’y touche pas et ne le sens pas. Reste loin, garde les autres loin, et signale-le tout de suite. Avant d’entrer dans la chambre de congélation, sache où est le bouton d’urgence et comment la porte s’ouvre de l’intérieur. Dis à un collègue quand tu entres. Porte les vêtements chauds, les gants et le bonnet qu’on te donne, va te réchauffer à temps, et fais attention à la glace par terre. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.p': "Quelque chose fuit. Restez loin !", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.s': "Un carton avec un pictogramme de flamme est mouillé en dessous. Il y a une odeur bizarre. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.o1': "Tu restes loin, et tu le signales tout de suite.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.o2': "Tu essuies avec un chiffon.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.o3': "Tu le sens pour savoir ce que c’est.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.w': "Tu ne sais pas ce que c’est. Ce sont des personnes formées, avec le bon équipement, qui nettoient.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'u.weather': "La météo et le travail", // nieuw, nalezen
    'l.heatwork': "Travailler dans la chaleur", // nieuw, nalezen
    'w.hittegolf': "la canicule (beaucoup de jours très chauds)", // nieuw, nalezen
    'w.dorst': "la soif (« ik heb dorst » : j’ai soif)", // nieuw, nalezen
    'w.zweten': "transpirer", // nieuw, nalezen
    'w.waterfles': "la bouteille d’eau", // nieuw, nalezen
    'w.zonnebrand': "la crème solaire (une crème contre le soleil)", // nieuw, nalezen
    'w.zonnesteek': "l’insolation (on est malade à cause de trop de soleil et de chaleur)", // nieuw, nalezen
    's.heatwork.1': "Il fait chaud aujourd’hui. Bois souvent un peu d’eau.", // nieuw, nalezen
    's.heatwork.2': "Je transpire beaucoup. Je remplis ma bouteille d’eau.", // nieuw, nalezen
    's.heatwork.3': "Mets de la crème solaire sur ta nuque et sur tes bras.", // nieuw, nalezen
    'l.coldwork': "Froid, glace et neige", // nieuw, nalezen
    'w.kou': "le froid", // nieuw, nalezen
    'w.vriezen': "geler (« het vriest » : la température est sous zéro)", // nieuw, nalezen
    'w.sneeuw': "la neige", // nieuw, nalezen
    'w.gladheid': "les routes glissantes (de la glace ou de la neige par terre)", // nieuw, nalezen
    'w.strooien': "saler (mettre du sel sur la glace)", // nieuw, nalezen
    'w.winterjas': "le manteau d’hiver", // nieuw, nalezen
    's.coldwork.1': "Il va geler cette nuit. Demain, ce sera glissant.", // nieuw, nalezen
    's.coldwork.2': "Je mets du sel à l’entrée.", // nieuw, nalezen
    's.coldwork.3': "Porte un manteau d’hiver, un bonnet et des gants.", // nieuw, nalezen
    'l.windrain': "Vent, pluie et orage", // nieuw, nalezen
    'w.waaien': "souffler (« het waait » : il y a du vent)", // nieuw, nalezen
    'w.storm': "la tempête (un vent très fort)", // nieuw, nalezen
    'w.bui': "l’averse (une pluie courte et forte)", // nieuw, nalezen
    'w.bliksem': "l’éclair, la foudre", // nieuw, nalezen
    'w.schuilen': "s’abriter (attendre dans un endroit sûr jusqu’à ce que ce soit fini)", // nieuw, nalezen
    'w.wegwaaien': "être emporté par le vent", // nieuw, nalezen
    's.windrain.1': "Il y a beaucoup de vent. Fixe bien les panneaux.", // nieuw, nalezen
    's.windrain.2': "Une averse arrive. On attend un moment à l’intérieur.", // nieuw, nalezen
    's.windrain.3': "Je vois des éclairs. On arrête de travailler.", // nieuw, nalezen
    'l.weatheralert': "Les alertes météo", // nieuw, nalezen
    'w.weerbericht': "la météo (les prévisions du temps)", // nieuw, nalezen
    'w.weerapp': "l’appli météo", // nieuw, nalezen
    'w.waarschuwing': "l’alerte, l’avertissement", // nieuw, nalezen
    'w.codeoranje': "code orange (une alerte pour un temps dangereux)", // nieuw, nalezen
    'w.doorgaan': "avoir lieu (ça se passe quand même)", // nieuw, nalezen
    'w.afgelast': "annulé (ça n’a pas lieu)", // nieuw, nalezen
    's.weatheralert.1': "Tu as vu la météo ?", // nieuw, nalezen
    's.weatheralert.2': "Demain, il y a un code orange pour une tempête.", // nieuw, nalezen
    's.weatheralert.3': "Je regarde l’appli météo tous les matins.", // nieuw, nalezen
    'c.heatwork.q': "Ça va ? Ton visage est tout rouge.", // nieuw, nalezen
    'c.heatwork.a': "J’ai la tête qui tourne. Je vais me rafraîchir à l’ombre.", // nieuw, nalezen
    'c.coldwork.q': "Pourquoi tu marches si lentement ?", // nieuw, nalezen
    'c.coldwork.a': "C’est glissant. Je ne veux pas glisser.", // nieuw, nalezen
    'c.windrain.q': "On continue à travailler avec cet orage ?", // nieuw, nalezen
    'c.windrain.a': "Non. On s’abrite dans la camionnette jusqu’à ce que ce soit fini.", // nieuw, nalezen
    'c.weatheralert.q': "Le travail a lieu demain ?", // nieuw, nalezen
    'c.weatheralert.a': "Non, c’est annulé. Une grosse tempête arrive.", // nieuw, nalezen
    'c.heatwork': "Chaleur : boire, se reposer à l’ombre, et le dire", // nieuw, nalezen
    'c.heatwork.b': "Quand il fait chaud, ton corps perd beaucoup d’eau. Bois souvent un peu d’eau, même avant d’avoir soif. Prends tes pauses à l’ombre, porte une casquette, et mets de la crème solaire. Tu as mal à la tête, la tête qui tourne, ou tu te sens mal ? Arrête-toi, dis-le à ton responsable, et va te rafraîchir à l’ombre. Un collègue est confus, ou quelqu’un s’évanouit ? Appelle le 112. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.heatwork.p': "Je ne me sens pas bien. Je dois me rafraîchir un moment.", // nieuw, nalezen
    'c.heatwork.s': "Il fait très chaud. Tu travailles dehors et tu commences à avoir la tête qui tourne. Tes collègues continuent à travailler. Que fais-tu ?", // nieuw, nalezen
    'c.heatwork.o1': "Tu t’arrêtes, tu le dis à ton responsable, et tu te reposes à l’ombre.", // nieuw, nalezen
    'c.heatwork.o2': "Tu continues à travailler, pour ne pas avoir l’air faible.", // nieuw, nalezen
    'c.heatwork.o3': "Tu bois une boisson énergisante et tu continues.", // nieuw, nalezen
    'c.heatwork.w': "Avoir la tête qui tourne, c’est un signe que ton corps a trop chaud. Le repos, l’ombre et l’eau aident. Si tu continues, ça peut devenir dangereux.", // nieuw, nalezen
    'c.coldwork': "Froid et glace : des petits pas, des couches chaudes", // nieuw, nalezen
    'c.coldwork.b': "En hiver, il peut geler, et alors les sols, les marches et les routes deviennent glissants. Marche à petits pas et tiens la rampe. Porte des vêtements chauds en plusieurs couches, un bonnet et des gants, et garde tes vêtements secs. Pendant tes pauses, va te réchauffer à l’intérieur. Tu vois de la glace à l’entrée ou sur un chemin ? Signale-le, pour que quelqu’un puisse mettre du sel dessus. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.coldwork.p': "C’est glissant à l’entrée. Quelqu’un peut mettre du sel ?", // nieuw, nalezen
    'c.coldwork.s': "Tu arrives tôt au travail. Les marches de l’entrée sont couvertes de glace. Que fais-tu ?", // nieuw, nalezen
    'c.coldwork.o1': "Tu marches prudemment, et tu signales la glace tout de suite.", // nieuw, nalezen
    'c.coldwork.o2': "Tu ne dis rien : la glace va fondre plus tard.", // nieuw, nalezen
    'c.coldwork.o3': "Tu montes les marches en courant.", // nieuw, nalezen
    'c.coldwork.w': "Un collègue ou un visiteur peut glisser sur la glace. Quand tu le signales, on peut mettre du sel avant que quelqu’un tombe.", // nieuw, nalezen
    'c.windrain': "Orage et tempête : s’arrêter et s’abriter", // nieuw, nalezen
    'c.windrain.b': "Tu vois des éclairs ou tu entends le tonnerre ? Arrête de travailler dehors, surtout en hauteur : sur un toit, sur un échafaudage, dans une grue, ou près du métal. Va dans un bâtiment, une voiture ou une camionnette, et attends que l’orage soit fini. Pendant une tempête, les objets qui ne sont pas fixés peuvent s’envoler : range les panneaux, les outils et le matériel, ou fixe-les bien. Quand le vent est trop fort, les grues et les nacelles élévatrices s’arrêtent. C’est ton responsable qui décide quand le travail reprend. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.windrain.p': "Un orage arrive. Où est-ce qu’on peut s’abriter ?", // nieuw, nalezen
    'c.windrain.s': "Tu travailles sur un échafaudage. Tu entends le tonnerre au loin. Un collègue dit : “Il est encore loin.” Que fais-tu ?", // nieuw, nalezen
    'c.windrain.o1': "Tu descends et tu t’abrites à l’intérieur.", // nieuw, nalezen
    'c.windrain.o2': "Tu continues à travailler jusqu’à ce qu’il commence à pleuvoir.", // nieuw, nalezen
    'c.windrain.o3': "Tu te tiens à l’échafaudage en métal.", // nieuw, nalezen
    'c.windrain.w': "La foudre peut tomber avant que la pluie arrive, et un endroit haut et en métal est l’endroit le plus dangereux. Dans un bâtiment ou un véhicule, tu es en sécurité.", // nieuw, nalezen
    'c.weatheralert': "Une alerte météo : vérifier avant de partir", // nieuw, nalezen
    'c.weatheralert.b': "Quand un temps dangereux arrive, le service météo donne une alerte en couleurs : jaune, orange ou rouge. Avec le code orange ou rouge, les routes peuvent être dangereuses, et le travail peut commencer plus tard ou s’arrêter. Regarde l’appli météo ou les informations le soir et le matin. Tu ne peux pas aller au travail en sécurité ? Appelle ton responsable avant le début de ton service. Demande à l’avance ce que ton entreprise fait par mauvais temps. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.weatheralert.p': "Il y a un code orange. Qu’est-ce qu’on fait demain ?", // nieuw, nalezen
    'c.weatheralert.s': "Le soir, les informations disent : “Demain matin, code orange pour les routes glissantes.” Tu vas au travail à vélo. Que fais-tu ?", // nieuw, nalezen
    'c.weatheralert.o1': "Tu demandes ce soir à ton responsable ce qu’il faut faire demain.", // nieuw, nalezen
    'c.weatheralert.o2': "Tu pars demain à l’heure habituelle, et tu verras bien.", // nieuw, nalezen
    'c.weatheralert.o3': "Tu restes à la maison sans prévenir personne.", // nieuw, nalezen
    'c.weatheralert.w': "Ton responsable sait ce que l’entreprise fait par mauvais temps. Quand tu demandes à temps, tu peux organiser ton trajet, ou commencer plus tard.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'u.future': "Plus tard et demain", // nieuw, nalezen
    'l.goingto': "Qu’est-ce que tu vas faire ?", // nieuw, nalezen
    'w.gaan': "aller ; avec un autre verbe : aller faire quelque chose (« ik ga werken » : je vais travailler)", // nieuw, nalezen
    'w.zometeen': "dans un instant, très bientôt", // nieuw, nalezen
    'w.vanmiddag': "cet après-midi", // nieuw, nalezen
    'w.vanavond': "ce soir", // nieuw, nalezen
    'w.aanvullen': "remplir, réapprovisionner (remettre ce qui a été utilisé)", // nieuw, nalezen
    'w.klaarzetten': "préparer, mettre en place (pour le travail suivant)", // nieuw, nalezen
    's.goingto.1': "Je vais remplir les rayons dans un instant.", // nieuw, nalezen
    's.goingto.2': "Cet après-midi, nous allons préparer les palettes.", // nieuw, nalezen
    's.goingto.3': "Qu’est-ce que tu vas faire ce soir ?", // nieuw, nalezen
    'l.nextweek': "Demain et la semaine prochaine", // nieuw, nalezen
    'w.morgenvroeg': "demain matin (tôt)", // nieuw, nalezen
    'w.binnenkort': "bientôt", // nieuw, nalezen
    'w.volgendemaand': "le mois prochain", // nieuw, nalezen
    'w.vanplan': "avoir l’intention de, prévoir de (« ik ben van plan om ... » : j’ai l’intention de ...)", // nieuw, nalezen
    'w.inplannen': "planifier (mettre quelqu’un dans le planning)", // nieuw, nalezen
    'w.verzetten': "déplacer (un rendez-vous) à un autre moment", // nieuw, nalezen
    's.nextweek.1': "Demain matin, je commence à six heures.", // nieuw, nalezen
    's.nextweek.2': "J’ai l’intention de suivre une formation.", // nieuw, nalezen
    's.nextweek.3': "Je peux déplacer mon rendez-vous ?", // nieuw, nalezen
    'l.compare': "Plus lourd, plus long, aussi grand", // nieuw, nalezen
    'w.groter': "plus grand (de groot : grand)", // nieuw, nalezen
    'w.kleiner': "plus petit (de klein : petit)", // nieuw, nalezen
    'w.zwaarder': "plus lourd (de zwaar : lourd)", // nieuw, nalezen
    'w.langer': "plus long (de lang : long)", // nieuw, nalezen
    'w.sneller': "plus rapide (de snel : rapide)", // nieuw, nalezen
    'w.netzo': "aussi ... que (« net zo groot als » : aussi grand que)", // nieuw, nalezen
    's.compare.1': "Ce carton est plus lourd que celui-là.", // nieuw, nalezen
    's.compare.2': "J’ai besoin d’une échelle plus longue.", // nieuw, nalezen
    's.compare.3': "Ce chariot est aussi grand que celui-là.", // nieuw, nalezen
    'l.prefer': "Plutôt, et par-dessus tout", // nieuw, nalezen
    'w.liever': "plutôt (« ik werk liever ... » : je préfère travailler ...)", // nieuw, nalezen
    'w.hetliefst': "le plus, de préférence (« ik werk het liefst ... » : ce que je préfère, c’est travailler ...)", // nieuw, nalezen
    'w.voorkeur': "la préférence (ce que tu aimes mieux)", // nieuw, nalezen
    'w.hetzelfde': "la même chose (« het is mij hetzelfde » : ça m’est égal)", // nieuw, nalezen
    'w.minder': "moins, moins de", // nieuw, nalezen
    'w.weekenddienst': "le service du week-end", // nieuw, nalezen
    's.prefer.1': "Je préfère travailler le matin.", // nieuw, nalezen
    's.prefer.2': "Je n’ai pas de préférence. Ça m’est égal.", // nieuw, nalezen
    's.prefer.3': "Je préfère avoir moins de services le week-end.", // nieuw, nalezen
    'c.goingto.q': "Qu’est-ce que tu vas faire maintenant ?", // nieuw, nalezen
    'c.goingto.a': "D’abord, je vais faire une pause. Ensuite, je vais remplir les rayons.", // nieuw, nalezen
    'c.nextweek.q': "Tu travailles aussi la semaine prochaine ?", // nieuw, nalezen
    'c.nextweek.a': "Oui. Je suis au planning lundi et mardi.", // nieuw, nalezen
    'c.compare.q': "Je prends quelle échelle ?", // nieuw, nalezen
    'c.compare.a': "La grande. Elle est plus longue que la petite.", // nieuw, nalezen
    'c.prefer.q': "Tu veux le service du matin ou le service du soir ?", // nieuw, nalezen
    'c.prefer.a': "Le service du matin, si possible. Comme ça, je rentre à la maison à temps.", // nieuw, nalezen
    'c.goingto': "Dis où tu vas", // nieuw, nalezen
    'c.goingto.b': "Tu quittes ta place, par exemple pour chercher du matériel, faire une pause ou aller aux toilettes ? Dis-le à un collègue ou à ton responsable en une phrase courte : “Ik ga even naar het magazijn.” Comme ça, ils savent où tu es, et personne ne doit te chercher. Ça prend plus de temps ? Dis quand tu reviens. En cas d’urgence, l’équipe doit savoir qui est encore à l’intérieur. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.goingto.p': "Je vais juste un moment à l’entrepôt.", // nieuw, nalezen
    'c.goingto.s': "Tu as besoin de nouveaux cartons de l’entrepôt. Ton collègue est occupé au téléphone. Que fais-tu ?", // nieuw, nalezen
    'c.goingto.o1': "Tu lui fais un signe, et tu le lui dis après.", // nieuw, nalezen
    'c.goingto.o2': "Tu y vas, tout simplement : tu reviens vite.", // nieuw, nalezen
    'c.goingto.o3': "Tu attends la fin de l’appel.", // nieuw, nalezen
    'c.goingto.w': "Quand ton équipe sait où tu es, personne ne doit te chercher, et en cas d’urgence, elle sait qui est où.", // nieuw, nalezen
    'c.nextweek': "Le planning : regarde-le, et préviens à temps", // nieuw, nalezen
    'c.nextweek.b': "Beaucoup d’entreprises font le planning (les horaires) une semaine ou plus à l’avance. Regarde-le dès qu’il sort, par exemple dans l’appli ou sur le tableau, et mets tes services dans ton téléphone. Tu sais déjà que tu as un rendez-vous, par exemple à la mairie ou chez le médecin ? Dis-le à ton responsable ou au planificateur dès que tu le sais, pas la veille. Plus tu le dis tôt, plus c’est facile de trouver quelqu’un d’autre. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.nextweek.p': "J’ai un rendez-vous vendredi de la semaine prochaine.", // nieuw, nalezen
    'c.nextweek.s': "Dans trois semaines, tu as un rendez-vous à la mairie, pendant ton service. Que fais-tu ?", // nieuw, nalezen
    'c.nextweek.o1': "Tu le dis au planificateur maintenant.", // nieuw, nalezen
    'c.nextweek.o2': "Tu attends que le planning sorte.", // nieuw, nalezen
    'c.nextweek.o3': "Tu te déclares malade ce jour-là.", // nieuw, nalezen
    'c.nextweek.w': "Plus le planificateur le sait tôt, plus c’est facile de changer le planning ou de trouver quelqu’un d’autre.", // nieuw, nalezen
    'c.compare': "Trop court ou trop lourd ? N’improvise pas", // nieuw, nalezen
    'c.compare.b': "Le bon outil rend le travail plus sûr : une échelle assez longue, un chariot assez grand, un carton qu’une personne peut porter. Quelque chose est trop court, trop petit ou trop lourd ? Ne fais pas avec. Dis-le, et demandes-en un plus long, plus grand ou plus léger, ou demande de l’aide. C’est avec “Het gaat zo ook wel” que les accidents arrivent. Il n’y a pas de meilleur outil ? Dis-le à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.compare.p': "Cette échelle est trop courte. Il y en a une plus longue ?", // nieuw, nalezen
    'c.compare.s': "Tu dois atteindre l’étagère du haut. L’échelle ici est trop courte, et une plus longue est dans l’autre hall. Que fais-tu ?", // nieuw, nalezen
    'c.compare.o1': "Tu vas chercher l’échelle plus longue.", // nieuw, nalezen
    'c.compare.o2': "Tu montes sur la dernière marche.", // nieuw, nalezen
    'c.compare.o3': "Tu grimpes sur les étagères.", // nieuw, nalezen
    'c.compare.w': "Sur une échelle trop courte, tu t’étires, et tu perds l’équilibre. Aller à l’autre hall prend quelques minutes ; une chute peut te coûter des mois.", // nieuw, nalezen
    'c.prefer': "Tu peux dire ce que tu préfères", // nieuw, nalezen
    'c.prefer.b': "Le planificateur ou ton responsable te demande ce que tu préfères : tôt ou tard, quelle tâche, quels jours ? Dis-le, poliment et avec une courte raison : “Ik werk liever vroeg, want ik haal mijn kinderen op.” Ici, on attend que tu le dises : personne ne peut deviner. Ce n’est pas toujours possible, mais demander, c’est normal et pas impoli. Ça t’est vraiment égal ? Dis-le aussi : “Het is mij hetzelfde.”", // nieuw, nalezen
    'c.prefer.p': "Je préfère travailler tôt, si possible.", // nieuw, nalezen
    'c.prefer.s': "Le planificateur demande : “Wil je vroege of late diensten?” Tu préfères travailler tôt, mais tu ne veux pas être difficile. Que fais-tu ?", // nieuw, nalezen
    'c.prefer.o1': "Tu dis poliment ce que tu préfères, et pourquoi.", // nieuw, nalezen
    'c.prefer.o2': "Tu dis “Alles is goed”, et tu te plains plus tard.", // nieuw, nalezen
    'c.prefer.o3': "Tu ne dis rien, et tu espères avoir des services du matin.", // nieuw, nalezen
    'c.prefer.w': "Le planificateur demande parce qu’il veut savoir. Quand tu le dis, il peut en tenir compte, et tu peux organiser ta vie.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'u.field': "Dans les champs", // nieuw, nalezen
    'l.fruitpick': "Cueillir des fruits", // nieuw, nalezen
    'w.aardbei': "la fraise", // nieuw, nalezen
    'w.appel': "la pomme", // nieuw, nalezen
    'w.boomgaard': "le verger (un champ avec des arbres fruitiers)", // nieuw, nalezen
    'w.plukken': "cueillir (des fruits, à la main)", // nieuw, nalezen
    'w.kist': "la caisse (une caisse en bois ou en plastique pour les fruits)", // nieuw, nalezen
    'w.rot': "pourri (mauvais, on ne peut pas le manger)", // nieuw, nalezen
    's.fruitpick.1': "Cueille seulement les fraises rouges.", // nieuw, nalezen
    's.fruitpick.2': "Cette pomme est pourrie. Elle ne va pas dans la caisse.", // nieuw, nalezen
    's.fruitpick.3': "Ma caisse est pleine. Où est-ce que je la pose ?", // nieuw, nalezen
    'l.vegetables': "Les légumes des champs", // nieuw, nalezen
    'w.asperge': "l’asperge (un légume blanc ou vert qui pousse dans la terre)", // nieuw, nalezen
    'w.steken': "couper (les asperges, avec un long couteau)", // nieuw, nalezen
    'w.prei': "le poireau", // nieuw, nalezen
    'w.kool': "le chou", // nieuw, nalezen
    'w.aardappel': "la pomme de terre", // nieuw, nalezen
    'w.modder': "la boue", // nieuw, nalezen
    's.vegetables.1': "Je coupe les asperges avec un long couteau.", // nieuw, nalezen
    's.vegetables.2': "Coupe le chou et mets-le dans la caisse.", // nieuw, nalezen
    's.vegetables.3': "Il y a beaucoup de boue sur mes bottes.", // nieuw, nalezen
    'l.fieldbody': "S’agenouiller, s’accroupir, s’étirer", // nieuw, nalezen
    'w.knielen': "s’agenouiller, être à genoux", // nieuw, nalezen
    'w.kniebeschermer': "les genouillères", // nieuw, nalezen
    'w.hurken': "s’accroupir (s’asseoir bas sur ses pieds)", // nieuw, nalezen
    'w.blaar': "l’ampoule (une bulle sur la peau, à cause du frottement)", // nieuw, nalezen
    'w.uitrekken': "s’étirer (le dos, les bras)", // nieuw, nalezen
    'w.afwisselen': "se relayer, changer (d’une tâche à une autre)", // nieuw, nalezen
    's.fieldbody.1': "Je suis à genoux sur mes genouillères.", // nieuw, nalezen
    's.fieldbody.2': "J’ai une ampoule à la main.", // nieuw, nalezen
    's.fieldbody.3': "Je m’étire juste un peu le dos. Il est raide.", // nieuw, nalezen
    'l.season': "La saison", // nieuw, nalezen
    'w.seizoen': "la saison (les semaines avec beaucoup de travail dans les champs)", // nieuw, nalezen
    'w.seizoenswerker': "le travailleur saisonnier (travaille seulement pendant les semaines chargées)", // nieuw, nalezen
    'w.stukloon': "le salaire à la pièce (payé par caisse, par kilo ou par rangée)", // nieuw, nalezen
    'w.bijhouden': "noter, tenir le compte (l’écrire chaque jour)", // nieuw, nalezen
    'w.ploegbaas': "le chef d’équipe (dirige un groupe de cueilleurs dans les champs)", // nieuw, nalezen
    'w.rustdag': "le jour de repos (le jour de la semaine sans travail)", // nieuw, nalezen
    's.season.1': "La saison dure huit semaines.", // nieuw, nalezen
    's.season.2': "J’ai un salaire à la pièce ou un salaire horaire ?", // nieuw, nalezen
    's.season.3': "Chaque jour, je note combien de caisses je cueille.", // nieuw, nalezen
    'c.fruitpick.q': "Comment je cueille les pommes ?", // nieuw, nalezen
    'c.fruitpick.a': "Tourne doucement la pomme pour la détacher de la branche. Ne tire pas.", // nieuw, nalezen
    'c.vegetables.q': "Tu as coupé combien d’asperges ?", // nieuw, nalezen
    'c.vegetables.a': "Deux caisses. Ça va lentement, la terre est dure.", // nieuw, nalezen
    'c.fieldbody.q': "On se relaie ? Tu portes les caisses, je cueille.", // nieuw, nalezen
    'c.fieldbody.a': "Oui, volontiers. J’ai mal aux genoux à force d’être à genoux.", // nieuw, nalezen
    'c.season.q': "Comment je vais au champ demain ?", // nieuw, nalezen
    'c.season.a': "Le minibus vient te chercher à six heures au logement.", // nieuw, nalezen
    'c.fruitpick': "Cueille comme on te le montre", // nieuw, nalezen
    'c.fruitpick.b': "Chaque ferme a sa propre façon de cueillir : seulement les fruits mûrs, avec ou sans la queue, doucement dans la caisse. Regarde comment fait un collègue qui a de l’expérience, et demande quand tu as un doute. Les fruits pourris ou abîmés vont souvent dans une caisse à part. Un fruit écrasé ou tombé par terre ne peut pas être vendu. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.fruitpick.p': "Il faut garder la queue ?", // nieuw, nalezen
    'c.fruitpick.s': "C’est ton premier jour à la cueillette des fraises. Tu ne sais pas si tu dois aussi cueillir les fraises pâles. Que fais-tu ?", // nieuw, nalezen
    'c.fruitpick.o1': "Tu demandes au responsable lesquelles cueillir.", // nieuw, nalezen
    'c.fruitpick.o2': "Tu les cueilles toutes, pour aller plus vite.", // nieuw, nalezen
    'c.fruitpick.o3': "Tu sautes cette rangée et tu ne dis rien.", // nieuw, nalezen
    'c.fruitpick.w': "Chaque ferme veut quelque chose de différent. Demander prend un instant ; cueillir les mauvais fruits coûte de l’argent à la ferme et du temps à toi.", // nieuw, nalezen
    'c.vegetables': "Un couteau tranchant a sa place", // nieuw, nalezen
    'c.vegetables.b': "Dans les champs, tu travailles souvent avec un couteau tranchant : pour le chou, la salade ou les asperges. Coupe toujours loin de ton corps et de ton autre main. Porte le couteau la pointe vers le bas, ou dans son étui. Quand tu t’arrêtes, mets-le dans son étui ou à l’endroit que le responsable t’a montré, jamais par terre ou dans ta poche. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.vegetables.p': "Où est-ce que je laisse le couteau pendant la pause ?", // nieuw, nalezen
    'c.vegetables.s': "Tu coupes des choux. Tu as besoin de tes deux mains pour soulever une caisse pleine. Où va ton couteau ?", // nieuw, nalezen
    'c.vegetables.o1': "Dans son étui ou à sa place.", // nieuw, nalezen
    'c.vegetables.o2': "Dans ta poche, pour l’avoir près de toi.", // nieuw, nalezen
    'c.vegetables.o3': "Par terre, à côté de la caisse.", // nieuw, nalezen
    'c.vegetables.w': "Un couteau dans ta poche ou par terre peut te couper, toi ou un collègue. À sa place, il est sans danger, et tu le retrouves.", // nieuw, nalezen
    'c.fieldbody': "Change souvent de position", // nieuw, nalezen
    'c.fieldbody.b': "Le travail dans les champs est dur pour ton dos et tes genoux : tu te penches, tu t’agenouilles et tu t’accroupis pendant des heures. Change souvent de position : mets-toi à genoux sur des genouillères, puis accroupis-toi, puis lève-toi un moment. Étire ton dos pendant les petites pauses. La douleur ne part pas ? Dis-le à ton responsable : tu peux peut-être faire une autre tâche pendant un moment. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.fieldbody.p': "J’ai mal au dos. Je peux faire autre chose pendant un moment ?", // nieuw, nalezen
    'c.fieldbody.s': "Depuis ce matin, tu travailles à genoux dans les fraises. Tu as très mal au dos et aux genoux. Que fais-tu ?", // nieuw, nalezen
    'c.fieldbody.o1': "Tu le dis au responsable, tu demandes un autre travail.", // nieuw, nalezen
    'c.fieldbody.o2': "Tu continues et tu ne dis rien.", // nieuw, nalezen
    'c.fieldbody.o3': "Tu rentres chez toi sans le dire à personne.", // nieuw, nalezen
    'c.fieldbody.w': "Une douleur que tu ignores peut s’aggraver, et alors tu ne peux plus travailler du tout. Un petit changement de tâche aide souvent, et ton responsable peut l’organiser seulement si tu le dis.", // nieuw, nalezen
    'c.season': "Salaire à la pièce : compte toi-même", // nieuw, nalezen
    'c.season.b': "Pendant la saison, beaucoup de fermes paient par caisse, par kilo ou par rangée : c’est le salaire à la pièce (stukloon). Même avec un salaire à la pièce, tu dois gagner au moins le salaire minimum pour chaque heure de travail. Note chaque jour quand tu commences, quand tu t’arrêtes et combien de caisses tu as remplies. Compare ta liste avec ta fiche de paie. L’employeur s’occupe aussi de ton logement ou de ton transport ? Demande combien ça te coûte. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen
    'c.season.p': "Il y a combien de caisses sur mon numéro ?", // nieuw, nalezen
    'c.season.s': "On te paie par caisse. Ta fiche de paie montre moins de caisses que ce que tu as noté. Que fais-tu ?", // nieuw, nalezen
    'c.season.o1': "Tu montres ta liste et tu demandes une vérification.", // nieuw, nalezen
    'c.season.o2': "Tu ne dis rien : la ferme compte bien.", // nieuw, nalezen
    'c.season.o3': "Tu arrêtes de noter : ça ne sert à rien.", // nieuw, nalezen
    'c.season.w': "Ta propre liste montre ce que tu as fait. Les erreurs arrivent, et avec ta liste, tu peux demander qu’on les corrige. Si ce n’est pas corrigé, demande de l’aide.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'u.truck': "Dans le camion", // nieuw, nalezen
    'l.truckload': "Bien fixer le chargement", // nieuw, nalezen
    'w.oplegger': "la semi-remorque (la longue partie arrière d’un gros camion)", // nieuw, nalezen
    'w.lading': "le chargement (tout ce qui est dans le camion)", // nieuw, nalezen
    'w.laadklep': "le hayon élévateur (la plateforme à l’arrière qui monte et descend)", // nieuw, nalezen
    'w.spanband': "la sangle à cliquet (une bande solide pour tenir le chargement)", // nieuw, nalezen
    'w.verschuiven': "bouger, glisser (quitter sa place)", // nieuw, nalezen
    'w.antislipmat': "le tapis antidérapant (un tapis en caoutchouc pour que le chargement ne glisse pas)", // nieuw, nalezen
    's.truckload.1': "Je fixe le chargement avec des sangles.", // nieuw, nalezen
    's.truckload.2': "Le chargement a bougé. Je m’arrête un moment.", // nieuw, nalezen
    's.truckload.3': "Le hayon ne monte pas.", // nieuw, nalezen
    'c.truckload.q': "Tu peux partir ?", // nieuw, nalezen
    'c.truckload.a': "Pas encore. Je vérifie d’abord les sangles.", // nieuw, nalezen
    'l.drivetimes': "Temps de conduite et de repos", // nieuw, nalezen
    'w.rijtijd': "le temps de conduite (les heures où tu as le droit de conduire)", // nieuw, nalezen
    'w.tachograaf': "le tachygraphe (l’appareil qui enregistre ta conduite et ton repos)", // nieuw, nalezen
    'w.chauffeurskaart': "la carte conducteur (ta propre carte pour le tachygraphe)", // nieuw, nalezen
    'w.rustplaats': "l’aire de repos (un endroit le long de l’autoroute pour s’arrêter et se reposer)", // nieuw, nalezen
    'w.overnachten': "passer la nuit (dormir quelque part, pas chez toi)", // nieuw, nalezen
    'w.rit': "le trajet (aller une fois de A à B)", // nieuw, nalezen
    's.drivetimes.1': "Il me reste encore une heure de temps de conduite.", // nieuw, nalezen
    's.drivetimes.2': "Après quatre heures et demie de conduite, je fais une pause.", // nieuw, nalezen
    's.drivetimes.3': "Je mets ma carte conducteur dans le tachygraphe.", // nieuw, nalezen
    'c.drivetimes.q': "Tu peux faire ce trajet en plus ?", // nieuw, nalezen
    'c.drivetimes.a': "Non, mon temps de conduite est presque fini. Je dois me reposer maintenant.", // nieuw, nalezen
    'l.timeslot': "Au centre de distribution", // nieuw, nalezen
    'w.tijdslot': "le créneau (l’heure à laquelle on t’attend)", // nieuw, nalezen
    'w.wachttijd': "le temps d’attente", // nieuw, nalezen
    'w.afleveradres': "l’adresse de livraison", // nieuw, nalezen
    'w.portier': "le gardien (la personne à l’entrée qui te fait entrer)", // nieuw, nalezen
    'w.dockdeur': "la porte de quai (la grande porte où on charge ou décharge un camion)", // nieuw, nalezen
    'w.palletruil': "l’échange de palettes (tu rends des palettes vides contre des palettes pleines)", // nieuw, nalezen
    's.timeslot.1': "Mon créneau est à dix heures.", // nieuw, nalezen
    's.timeslot.2': "À quelle porte de quai je dois décharger ?", // nieuw, nalezen
    's.timeslot.3': "Il manque deux palettes. Je l’écris sur la lettre de voiture.", // nieuw, nalezen
    'c.timeslot.q': "Vous êtes en retard. Votre créneau était à huit heures.", // nieuw, nalezen
    'c.timeslot.a': { m: "Désolé, j’étais dans un bouchon. Je peux encore décharger ?", f: "Désolée, j’étais dans un bouchon. Je peux encore décharger ?", x: "Pardon, j’étais dans un bouchon. Je peux encore décharger ?" }, // nieuw, nalezen
    'l.breakdown': "Une panne sur la route", // nieuw, nalezen
    'w.pech': "la panne (“ik heb pech” : mon véhicule ne roule plus)", // nieuw, nalezen
    'w.alarmlichten': "les feux de détresse (tous les clignotants clignotent en même temps)", // nieuw, nalezen
    'w.vluchtstrook': "la bande d’arrêt d’urgence (la bande sur le côté de l’autoroute)", // nieuw, nalezen
    'w.vangrail': "la glissière de sécurité (la barrière en métal le long de la route)", // nieuw, nalezen
    'w.gevarendriehoek': "le triangle de signalisation (un triangle rouge que tu poses derrière le véhicule)", // nieuw, nalezen
    'w.takelwagen': "la dépanneuse (elle emporte un véhicule en panne)", // nieuw, nalezen
    's.breakdown.1': "Je suis en panne sur l’autoroute.", // nieuw, nalezen
    's.breakdown.2': "J’allume les feux de détresse et je mets mon gilet fluo.", // nieuw, nalezen
    's.breakdown.3': "J’attends la dépanneuse derrière la glissière de sécurité.", // nieuw, nalezen
    'c.breakdown.q': "Tu es où exactement ?", // nieuw, nalezen
    'c.breakdown.a': "Sur la bande d’arrêt d’urgence, juste après la sortie. Les feux de détresse sont allumés.", // nieuw, nalezen
    'c.truckload': "Vérifie le chargement avant de partir", // nieuw, nalezen
    'c.truckload.b': "Un chargement qui bouge peut faire basculer le camion, ou tomber quand on ouvre les portes. Avant de partir, vérifie que le chargement est bien fixé : avec des sangles, des tapis antidérapants ou contre les parois de la semi-remorque. Vérifie encore après les premiers kilomètres, et après chaque arrêt où on a chargé ou déchargé quelque chose. Tu as un doute ? Demande avant de partir, pas sur la route. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.truckload.p': "Le chargement est bien fixé ?", // nieuw, nalezen
    'c.truckload.s': "L’entrepôt a chargé ta semi-remorque. Tu vois que les palettes à l’arrière ne sont pas sanglées. Que fais-tu ?", // nieuw, nalezen
    'c.truckload.o1': "Tu les sangles d’abord, puis tu pars.", // nieuw, nalezen
    'c.truckload.o2': "Tu pars : c’est l’entrepôt qui a chargé.", // nieuw, nalezen
    'c.truckload.o3': "Tu roules doucement, ça ira.", // nieuw, nalezen
    'c.truckload.w': "Tu es la dernière personne à voir le chargement avant la route. Quelques minutes pour sangler, c’est moins de travail qu’un chargement sur la route.", // nieuw, nalezen
    'c.drivetimes': "Ton temps de conduite est une règle, pas un souhait", // nieuw, nalezen
    'c.drivetimes.b': "Pour les camions de plus de 3,5 tonnes, des règles européennes disent combien de temps tu peux conduire. Après quatre heures et demie de conduite, tu fais une pause d’au moins 45 minutes. Le tachygraphe enregistre ta conduite et ton repos, avec ta carte conducteur. L’entreprise doit planifier tes trajets pour que tu puisses suivre ces règles. Ne laisse jamais personne modifier le tachygraphe, et ne conduis jamais avec la carte d’une autre personne. Informations générales. Pour ta situation : demande au syndicat, au Juridisch Loket ou à FairWork.", // nieuw, nalezen
    'c.drivetimes.p': "Je dois d’abord prendre ma pause maintenant.", // nieuw, nalezen
    'c.drivetimes.s': "Le planificateur appelle : “Roule encore une heure, et tu y es.” Tu as conduit quatre heures et demie. Que fais-tu ?", // nieuw, nalezen
    'c.drivetimes.o1': "Tu prends d’abord ta pause, puis tu repars.", // nieuw, nalezen
    'c.drivetimes.o2': "Tu continues : c’est seulement une heure.", // nieuw, nalezen
    'c.drivetimes.o3': "Tu retires ta carte et tu continues.", // nieuw, nalezen
    'c.drivetimes.w': "Les chauffeurs fatigués causent des accidents. La pause, c’est la règle, et l’entreprise doit planifier ton trajet pour que tu puisses la prendre.", // nieuw, nalezen
    'c.timeslot': "Écris-le sur la lettre de voiture avant de signer", // nieuw, nalezen
    'c.timeslot.b': "Au centre de distribution, on vérifie ce que tu apportes. Il manque quelque chose, ou quelque chose est abîmé ? Écris-le sur la lettre de voiture (vrachtbrief) avant que quelqu’un signe, et demande au destinataire de signer aussi. Prends une photo si ton entreprise le permet. Sans note, c’est difficile de montrer plus tard qu’il y avait un problème. Tu es en retard pour ton créneau ? Appelle ton planificateur dès que tu le sais. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.timeslot.p': "J’écris les dégâts sur la lettre de voiture.", // nieuw, nalezen
    'c.timeslot.s': "Au déchargement, une palette est cassée. Le destinataire dit : “Signez, on va régler ça plus tard.” Que fais-tu ?", // nieuw, nalezen
    'c.timeslot.o1': "Tu l’écris sur la lettre de voiture, puis tu signes.", // nieuw, nalezen
    'c.timeslot.o2': "Tu signes : ils vont régler ça.", // nieuw, nalezen
    'c.timeslot.o3': "Tu reprends la palette sans rien dire.", // nieuw, nalezen
    'c.timeslot.w': "Une note sur la lettre de voiture montre ce qui n’allait pas à la livraison. Sans elle, c’est difficile à montrer plus tard.", // nieuw, nalezen
    'c.breakdown': "En panne : va derrière la glissière", // nieuw, nalezen
    'c.breakdown.b': "Si tu tombes en panne, essaie d’aller sur la bande d’arrêt d’urgence ou sur une aire de repos. Allume les feux de détresse, et mets ton gilet fluo avant de descendre. Descends du côté opposé à la circulation, et attends derrière la glissière de sécurité, pas dans le camion ni à côté. Pose le triangle de signalisation seulement si tu peux le faire sans danger. Ensuite, appelle ton planificateur ou le service de dépannage. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.breakdown.p': "Je suis en panne. Je suis sur la bande d’arrêt d’urgence.", // nieuw, nalezen
    'c.breakdown.s': "Ton camion s’arrête sur l’autoroute. Tu es sur la bande d’arrêt d’urgence. Que fais-tu ?", // nieuw, nalezen
    'c.breakdown.o1': "Tu allumes les feux, tu mets ton gilet, tu attends derrière la glissière.", // nieuw, nalezen
    'c.breakdown.o2': "Tu restes dans la cabine et tu attends.", // nieuw, nalezen
    'c.breakdown.o3': "Tu te mets à côté du camion et tu téléphones.", // nieuw, nalezen
    'c.breakdown.w': "Une voiture peut percuter un véhicule sur la bande d’arrêt d’urgence. Derrière la glissière, tu n’es pas sur son chemin.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'u.parent': "Parent et travail", // nieuw, nalezen
    'l.callschool': "Ton enfant est malade : préviens l’école", // nieuw, nalezen
    'w.juf': "la maîtresse (une femme, à l’école primaire)", // nieuw, nalezen
    'w.meester': "le maître (un homme, à l’école primaire)", // nieuw, nalezen
    'w.thuisblijven': "rester à la maison", // nieuw, nalezen
    'w.besmettelijk': "contagieux (les autres peuvent l’attraper)", // nieuw, nalezen
    'w.luizen': "les poux (de tout petits insectes dans les cheveux)", // nieuw, nalezen
    'w.beterschap': "bon rétablissement (tu le dis à quelqu’un qui est malade)", // nieuw, nalezen
    's.callschool.1': "Bonjour, c’est la mère de Sara.", // nieuw, nalezen
    's.callschool.2': "Sara est malade. Elle reste à la maison aujourd’hui.", // nieuw, nalezen
    's.callschool.3': "Vous pouvez prévenir la maîtresse ?", // nieuw, nalezen
    'c.callschool.q': "Qu’est-ce qu’il a ?", // nieuw, nalezen
    'c.callschool.a': "Il a de la fièvre. J’appellerai quand il ira mieux.", // nieuw, nalezen
    'l.schoolapp': "Les messages de l’école", // nieuw, nalezen
    'w.schoolapp': "l’appli de l’école (l’école y envoie des messages)", // nieuw, nalezen
    'w.nieuwsbrief': "la lettre d’information (les nouvelles de l’école)", // nieuw, nalezen
    'w.studiedag': "la journée pédagogique (pas d’école pour les enfants, les enseignants se forment)", // nieuw, nalezen
    'w.schoolreisje': "la sortie scolaire", // nieuw, nalezen
    'w.gymspullen': "les affaires de sport (vêtements et chaussures pour le sport à l’école)", // nieuw, nalezen
    'w.meegeven': "donner (à ton enfant) quelque chose à emporter", // nieuw, nalezen
    's.schoolapp.1': "Vendredi, il y a une journée pédagogique. Ce jour-là, il n’y a pas d’école.", // nieuw, nalezen
    's.schoolapp.2': "Mardi, donne ses affaires de sport à ton enfant.", // nieuw, nalezen
    's.schoolapp.3': "Je lis la lettre d’information dans l’appli de l’école.", // nieuw, nalezen
    'c.schoolapp.q': "Pourquoi tu regardes ton téléphone ?", // nieuw, nalezen
    'c.schoolapp.a': "Il y a un message de l’école. Demain, les enfants partent en sortie scolaire.", // nieuw, nalezen
    'l.teachertalk': "Un entretien avec l’enseignant", // nieuw, nalezen
    'w.oudergesprek': "l’entretien avec les parents (une courte rencontre sur ton enfant à l’école)", // nieuw, nalezen
    'w.klas': "la classe (les enfants, et leur salle)", // nieuw, nalezen
    'w.huiswerk': "les devoirs", // nieuw, nalezen
    'w.rekenen': "calculer (les maths à l’école)", // nieuw, nalezen
    'w.meedoen': "participer", // nieuw, nalezen
    'w.ontwikkeling': "le développement (comment ton enfant grandit et apprend)", // nieuw, nalezen
    's.teachertalk.1': "Comment ça va pour Omar en classe ?", // nieuw, nalezen
    's.teachertalk.2': "Je peux venir à l’entretien avec un interprète ?", // nieuw, nalezen
    's.teachertalk.3': "Je travaille jusqu’à cinq heures. L’entretien peut être après ?", // nieuw, nalezen
    'c.teachertalk.q': "Vous avez encore des questions ?", // nieuw, nalezen
    'c.teachertalk.a': "Oui. Comment je peux aider pour la lecture à la maison ?", // nieuw, nalezen
    'l.schooltimes': "Les horaires de l’école et ton planning", // nieuw, nalezen
    'w.schooltijden': "les horaires de l’école (quand l’école commence et finit)", // nieuw, nalezen
    'w.bso': "la garderie, l’accueil périscolaire (les enfants y vont après l’école)", // nieuw, nalezen
    'w.gastouder': "la nounou, l’assistante maternelle (elle garde des enfants chez elle)", // nieuw, nalezen
    'w.schoolvakantie': "les vacances scolaires", // nieuw, nalezen
    'w.leerplicht': "l’obligation scolaire (ton enfant doit aller à l’école)", // nieuw, nalezen
    'w.directeur': "le directeur / la directrice (de l’école)", // nieuw, nalezen
    's.schooltimes.1': "Après l’école, ma fille va à la garderie.", // nieuw, nalezen
    's.schooltimes.2': "Pendant les vacances scolaires, j’aimerais être en congé.", // nieuw, nalezen
    's.schooltimes.3': "Le mercredi, je vais chercher mon fils à midi.", // nieuw, nalezen
    'c.schooltimes.q': "Tu peux commencer tôt la semaine prochaine ?", // nieuw, nalezen
    'c.schooltimes.a': "Je ne sais pas encore. Je dois d’abord organiser la garde.", // nieuw, nalezen
    'c.callschool': "Ton enfant est malade : préviens l’école avant le début des cours", // nieuw, nalezen
    'c.callschool.b': "Ton enfant est malade ? Préviens l’école avant le début des cours : appelle, ou envoie un message dans l’appli de l’école. Donne ton nom, le nom de ton enfant et sa classe, et ce qu’il a. C’est quelque chose de contagieux, comme des poux ? Dis-le à l’école, pour que les autres parents puissent faire attention aussi. Tu dois toi-même rester à la maison ? Alors appelle aussi ton travail.", // nieuw, nalezen
    'c.callschool.p': "Mon fils est malade. Il ne vient pas aujourd’hui.", // nieuw, nalezen
    'c.callschool.s': "Ta fille a de la fièvre. L’école commence à huit heures et demie. Que fais-tu ?", // nieuw, nalezen
    'c.callschool.o1': "Tu préviens l’école avant huit heures et demie.", // nieuw, nalezen
    'c.callschool.o2': "Tu ne dis rien : l’enseignant verra qu’elle n’est pas là.", // nieuw, nalezen
    'c.callschool.o3': "Tu l’envoies quand même à l’école.", // nieuw, nalezen
    'c.callschool.w': "L’école s’inquiète quand un enfant manque sans message. Un court message suffit, et un enfant malade guérit plus vite à la maison.", // nieuw, nalezen
    'c.schoolapp': "Regarde l’appli de l’école tous les jours", // nieuw, nalezen
    'c.schoolapp.b': "La plupart des écoles envoient leurs nouvelles dans une appli : une journée pédagogique, une sortie, le jour de sport, un formulaire à signer. Active les notifications et regarde tous les jours, aussi les jours de travail. Tu ne comprends pas un message ? Demande à l’enseignant, ou demande à un autre parent de te l’expliquer. Une appli de traduction peut aussi aider.", // nieuw, nalezen
    'c.schoolapp.p': "Je ne comprends pas ce message. Vous pouvez me l’expliquer ?", // nieuw, nalezen
    'c.schoolapp.s': "Dans l’appli de l’école, il y a un long message en néerlandais difficile. C’est peut-être pour demain. Que fais-tu ?", // nieuw, nalezen
    'c.schoolapp.o1': "Tu demandes à l’enseignant ou à un autre parent ce que ça veut dire.", // nieuw, nalezen
    'c.schoolapp.o2': "Tu laisses tomber : ce n’est sûrement pas important.", // nieuw, nalezen
    'c.schoolapp.o3': "Tu attends que ton enfant te le dise.", // nieuw, nalezen
    'c.schoolapp.w': "Un message dit souvent ce dont ton enfant a besoin demain, ou quand il n’y a pas d’école. Demander prend une minute ; le rater peut te coûter un jour de congé.", // nieuw, nalezen
    'c.teachertalk': "Va à l’entretien : l’enseignant veut t’entendre aussi", // nieuw, nalezen
    'c.teachertalk.b': "Ici, les écoles veulent que les parents participent. Quelques fois par an, l’enseignant te demande de venir pour un court entretien sur ton enfant. Vas-y, même si ton néerlandais n’est pas parfait : tu peux venir avec une personne de confiance, ou demander à l’école si un interprète est possible. L’heure tombe pendant ton travail ? Demande un autre moment. Dis à l’enseignant ce que tu vois à la maison, et demande comment tu peux aider.", // nieuw, nalezen
    'c.teachertalk.p': "On peut faire l’entretien à un autre moment ?", // nieuw, nalezen
    'c.teachertalk.s': "L’enseignant te demande de venir mardi à trois heures. Tu travailles jusqu’à cinq heures. Que fais-tu ?", // nieuw, nalezen
    'c.teachertalk.o1': "Tu demandes à l’enseignant un moment après ton travail.", // nieuw, nalezen
    'c.teachertalk.o2': "Tu n’y vas pas : le travail passe d’abord.", // nieuw, nalezen
    'c.teachertalk.o3': "Tu quittes le travail sans prévenir ton responsable.", // nieuw, nalezen
    'c.teachertalk.w': "Les enseignants ont souvent d’autres moments possibles. Quand tu demandes, tu peux aller à l’entretien et garder ton travail.", // nieuw, nalezen
    'c.schooltimes': "Les congés : prends-les pendant les vacances scolaires", // nieuw, nalezen
    'c.schooltimes.b': "Ton enfant doit aller à l’école à partir de cinq ans. Partir en vacances en dehors des vacances scolaires est interdit sans l’autorisation du directeur de l’école, et cette autorisation est rare. Alors prévois tes congés pendant les vacances scolaires, et demande-les à temps au travail : beaucoup de collègues veulent les mêmes semaines. Tu as besoin d’une garde avant ou après l’école, ou pendant une journée pédagogique ? Organise-la tôt : garderie, nounou ou famille. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.schooltimes.p': "Je veux prendre mes congés pendant les vacances scolaires.", // nieuw, nalezen
    'c.schooltimes.s': "Les billets pour ton pays d’origine sont moins chers la semaine avant les vacances scolaires. Un collègue dit : “Retire simplement ton enfant de l’école une semaine plus tôt.” Que fais-tu ?", // nieuw, nalezen
    'c.schooltimes.o1': "Tu réserves pendant les vacances, ou tu demandes d’abord au directeur.", // nieuw, nalezen
    'c.schooltimes.o2': "Tu pars une semaine plus tôt sans rien dire.", // nieuw, nalezen
    'c.schooltimes.o3': "Tu déclares ton enfant malade cette semaine-là.", // nieuw, nalezen
    'c.schooltimes.w': "Sans autorisation, l’enfant est absent de l’école sans motif, et l’école doit le signaler. Demande au directeur à temps, ou garde le voyage pendant les vacances scolaires.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'u.feast': "Les fêtes et la foi", // nieuw, nalezen
    'l.feastdays': "Les jours fériés aux Pays-Bas", // nieuw, nalezen
    'w.koningsdag': "la fête du Roi (27 avril, l’anniversaire du roi)", // nieuw, nalezen
    'w.pasen': "Pâques", // nieuw, nalezen
    'w.pinksteren': "la Pentecôte (une fête chrétienne en mai ou en juin)", // nieuw, nalezen
    'w.hemelvaartsdag': "l’Ascension (une fête chrétienne, toujours un jeudi)", // nieuw, nalezen
    'w.bevrijdingsdag': "la fête de la Libération (5 mai, la fin de la guerre en 1945)", // nieuw, nalezen
    'w.oudennieuw': "le réveillon du Nouvel An et le jour de l’An", // nieuw, nalezen
    's.feastdays.1': "Pour la fête du Roi, le bureau est fermé.", // nieuw, nalezen
    's.feastdays.2': "Est-ce que je travaille le lundi de Pâques ?", // nieuw, nalezen
    's.feastdays.3': "À la Pentecôte, il y a beaucoup de monde au magasin.", // nieuw, nalezen
    'c.feastdays.q': "Tu travailles le jour de l’Ascension ?", // nieuw, nalezen
    'c.feastdays.a': "Oui, mais le lendemain, je suis en congé.", // nieuw, nalezen
    'l.ownfeast': "Ta propre fête", // nieuw, nalezen
    'w.ramadan': "le ramadan (le mois du jeûne dans l’islam)", // nieuw, nalezen
    'w.vasten': "jeûner (ne pas manger ni boire pendant un temps)", // nieuw, nalezen
    'w.suikerfeest': "l’Aïd el-Fitr (la fête à la fin du ramadan)", // nieuw, nalezen
    'w.offerfeest': "l’Aïd el-Adha (la fête du sacrifice)", // nieuw, nalezen
    'w.moskee': "la mosquée", // nieuw, nalezen
    'w.kerk': "l’église", // nieuw, nalezen
    's.ownfeast.1': "La semaine prochaine, c’est l’Aïd. Je peux prendre un jour de congé ?", // nieuw, nalezen
    's.ownfeast.2': "Pendant le ramadan, je ne mange pas la journée.", // nieuw, nalezen
    's.ownfeast.3': "Notre Noël, c’est le sept janvier.", // nieuw, nalezen
    'c.ownfeast.q': "Pourquoi tu ne manges pas avec nous ?", // nieuw, nalezen
    'c.ownfeast.a': "Je jeûne. Je mangerai ce soir, quand le soleil sera couché.", // nieuw, nalezen
    'l.faithwork': "La foi au travail", // nieuw, nalezen
    'w.bidden': "prier", // nieuw, nalezen
    'w.stilteruimte': "la salle de recueillement (une pièce pour prier ou se reposer en silence)", // nieuw, nalezen
    'w.hoofddoek': "le foulard", // nieuw, nalezen
    'w.halal': "halal (permis à manger dans l’islam)", // nieuw, nalezen
    'w.varkensvlees': "le porc", // nieuw, nalezen
    'w.vegetarisch': "végétarien (sans viande ni poisson)", // nieuw, nalezen
    's.faithwork.1': "Je peux prier pendant ma pause ?", // nieuw, nalezen
    's.faithwork.2': "Il y a un endroit calme pour prier ?", // nieuw, nalezen
    's.faithwork.3': "Je ne mange pas de porc. C’est halal ?", // nieuw, nalezen
    'c.faithwork.q': "Tu peux commencer vendredi à une heure ?", // nieuw, nalezen
    'c.faithwork.a': "Je préfère commencer à une heure et demie. Je vais d’abord à la mosquée.", // nieuw, nalezen
    'l.colleagueparty': "Faire la fête avec les collègues", // nieuw, nalezen
    'w.jarig': "avoir son anniversaire (c’est ton anniversaire aujourd’hui)", // nieuw, nalezen
    'w.taart': "le gâteau", // nieuw, nalezen
    'w.borrel': "le pot (avec les collègues, après le travail)", // nieuw, nalezen
    'w.kerstpakket': "le colis de Noël (un cadeau de ton employeur)", // nieuw, nalezen
    'w.verjaardagskalender': "le calendrier des anniversaires (avec l’anniversaire de tout le monde)", // nieuw, nalezen
    'w.alcoholvrij': "sans alcool", // nieuw, nalezen
    's.colleagueparty.1': "Demain, c’est mon anniversaire. J’apporte du gâteau.", // nieuw, nalezen
    's.colleagueparty.2': "Joyeux anniversaire !", // nieuw, nalezen
    's.colleagueparty.3': "Il y a aussi quelque chose sans alcool ?", // nieuw, nalezen
    'c.colleagueparty.q': "Tu viens au pot vendredi ?", // nieuw, nalezen
    'c.colleagueparty.a': "Oui, un moment. Je ne bois pas d’alcool.", // nieuw, nalezen
    'c.feastdays': "Les jours fériés : regarde ton planning à temps", // nieuw, nalezen
    'c.feastdays.b': "Les jours fériés, beaucoup de bureaux sont fermés, mais les magasins, les hôpitaux, les hôtels, les restaurants et les transports continuent souvent. Regarde ton planning à temps, pour savoir si tu travailles. Tu veux un jour de congé autour d’un jour férié ? Demande tôt : beaucoup de collègues veulent les mêmes jours. Tu ne sais pas bien ce que fait l’entreprise un jour férié ? Demande à ton responsable. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.feastdays.p': "Je dois travailler pour la fête du Roi ?", // nieuw, nalezen
    'c.feastdays.s': "D’après ton planning, tu travailles le lundi de Pâques. Tu avais prévu une visite à ta famille. Que fais-tu ?", // nieuw, nalezen
    'c.feastdays.o1': "Tu demandes tout de suite à ton responsable si tu peux échanger.", // nieuw, nalezen
    'c.feastdays.o2': "Tu ne viens simplement pas travailler ce jour-là.", // nieuw, nalezen
    'c.feastdays.o3': "Tu te déclares malade ce jour-là.", // nieuw, nalezen
    'c.feastdays.w': "Un planning se fait des semaines à l’avance. Quand tu demandes tôt, un échange est souvent possible.", // nieuw, nalezen
    'c.ownfeast': "Ta propre fête : demande un jour de congé à temps", // nieuw, nalezen
    'c.ownfeast.b': "L’Aïd, le Noël orthodoxe ou une autre fête de ta foi n’est souvent pas un jour férié ici. Tu peux demander à prendre un jour de tes congés pour cette fête. Demande à temps, par écrit. Ton employeur accepte ta demande, sauf s’il a une raison sérieuse contre, par exemple quand trop de collègues sont en congé ce jour-là. Pendant le ramadan, tu peux demander si ta pause peut être à un autre moment. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.ownfeast.p': "Je peux prendre un jour de congé pour l’Aïd ?", // nieuw, nalezen
    'c.ownfeast.s': "L’Aïd, c’est dans trois semaines. Tu veux être en congé ce jour-là. Que fais-tu ?", // nieuw, nalezen
    'c.ownfeast.o1': "Tu demandes le jour de congé maintenant, par écrit.", // nieuw, nalezen
    'c.ownfeast.o2': "Tu attends la veille de l’Aïd.", // nieuw, nalezen
    'c.ownfeast.o3': "Tu restes à la maison sans demander.", // nieuw, nalezen
    'c.ownfeast.w': "Quand tu demandes tôt, ton employeur peut s’organiser, et pour dire non, il lui faut une raison sérieuse.", // nieuw, nalezen
    'c.faithwork': "Prier au travail : demande, et trouvez une solution ensemble", // nieuw, nalezen
    'c.faithwork.b': "Tous les lieux de travail n’ont pas de salle de recueillement, mais souvent il y a un endroit que tu peux utiliser pendant ta pause. Demande à ton responsable, et dis ce dont tu as besoin : par exemple une courte pause à une heure fixe, ou échanger ton service du vendredi. Des collègues te poseront peut-être des questions sur ta foi parce qu’ils sont curieux. C’est toi qui décides ce que tu racontes. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen
    'c.faithwork.p': "Il y a un endroit calme où je peux prier ?", // nieuw, nalezen
    'c.faithwork.s': "Tu veux prier au travail pendant ta pause, mais tu ne sais pas où. Que fais-tu ?", // nieuw, nalezen
    'c.faithwork.o1': "Tu demandes un endroit calme à ton responsable.", // nieuw, nalezen
    'c.faithwork.o2': "Tu pries par terre entre les machines.", // nieuw, nalezen
    'c.faithwork.o3': "Tu quittes ton travail sans prévenir personne.", // nieuw, nalezen
    'c.faithwork.w': "Ton responsable connaît le bâtiment et les règles de sécurité. Ensemble, vous pouvez trouver un endroit et un moment.", // nieuw, nalezen
    'c.colleagueparty': "Ton anniversaire : c’est toi qui apportes le gâteau", // nieuw, nalezen
    'c.colleagueparty.b': "Dans beaucoup d’entreprises ici, pour ton anniversaire, tu offres quelque chose à tes collègues : tu apportes du gâteau, des biscuits ou autre chose à partager. Les collègues te félicitent, et souvent il y a un calendrier des anniversaires. Au borrel, un pot après le travail, personne ne t’oblige à boire de l’alcool : il y a en général de l’eau, des sodas ou de la bière sans alcool. Dire « non, merci » est normal.", // nieuw, nalezen
    'c.colleagueparty.p': "Non, merci. Je ne bois pas d’alcool.", // nieuw, nalezen
    'c.colleagueparty.s': "Au pot, un collègue te donne une bière. Tu ne bois pas d’alcool. Que fais-tu ?", // nieuw, nalezen
    'c.colleagueparty.o1': "Tu dis « non, merci » et tu demandes de l’eau.", // nieuw, nalezen
    'c.colleagueparty.o2': "Tu la bois, pour ne pas te faire remarquer.", // nieuw, nalezen
    'c.colleagueparty.o3': "Tu rentres chez toi sans rien dire.", // nieuw, nalezen
    'c.colleagueparty.w': "Beaucoup de gens ici ne boivent pas d’alcool non plus. Un non aimable suffit ; tu n’as pas besoin de donner une raison.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'u.caseworker': "Ton conseiller à la mairie", // nieuw, nalezen
    'l.citytalk': "Un entretien à la mairie", // nieuw, nalezen
    'w.klantmanager': "le conseiller, la conseillère (ton contact à la mairie pour le travail et les allocations)", // nieuw, nalezen
    'w.uitnodiging': "la convocation (la lettre qui dit quand tu dois venir)", // nieuw, nalezen
    'w.wachtkamer': "la salle d’attente", // nieuw, nalezen
    'w.meenemen': "apporter, prendre avec soi", // nieuw, nalezen
    'w.kopie': "la copie (la même page encore une fois)", // nieuw, nalezen
    'w.afzeggen': "annuler (dire que tu ne viens pas)", // nieuw, nalezen
    's.citytalk.1': "J’ai une convocation de mon conseiller.", // nieuw, nalezen
    's.citytalk.2': "Je peux déplacer le rendez-vous ? Je dois travailler à ce moment-là.", // nieuw, nalezen
    's.citytalk.3': "Est-ce qu’il peut y avoir un interprète à l’entretien ?", // nieuw, nalezen
    'c.citytalk.q': "Pourquoi est-ce que vous n’étiez pas là la semaine dernière ?", // nieuw, nalezen
    'c.citytalk.a': "J’étais malade. J’ai annulé le rendez-vous ce matin-là.", // nieuw, nalezen
    'l.langroute': "Ton intégration civique", // nieuw, nalezen
    'w.taalschool': "l’école de langue", // nieuw, nalezen
    'w.avondles': "le cours du soir", // nieuw, nalezen
    'w.leerroute': "le parcours d’apprentissage (quels cours tu suis, et jusqu’à quel niveau)", // nieuw, nalezen
    'w.leerbaarheidstoets': "le test d’apprentissage (il montre quel parcours te convient)", // nieuw, nalezen
    'w.taalniveau': "le niveau de langue (à quel point tu connais la langue)", // nieuw, nalezen
    'w.plan': "le plan (ce que tu vas faire, étape par étape)", // nieuw, nalezen
    's.langroute.1': "Est-ce qu’il y a aussi des cours du soir ? La journée, je travaille.", // nieuw, nalezen
    's.langroute.2': "Quel parcours d’apprentissage me convient ?", // nieuw, nalezen
    's.langroute.3': "J’ai le droit de travailler à côté de mon cours de langue ?", // nieuw, nalezen
    'c.langroute.q': "Comment ça se passe à l’école de langue ?", // nieuw, nalezen
    'c.langroute.a': "Bien. Parler, ça va déjà mieux, mais écrire, c’est encore difficile.", // nieuw, nalezen
    'l.towork': "De l’allocation au travail", // nieuw, nalezen
    'w.bijstand': "l’aide sociale (de l’argent de la mairie quand tu as trop peu de revenus)", // nieuw, nalezen
    'w.branche': "le secteur (le type de travail, par exemple les soins ou la construction)", // nieuw, nalezen
    'w.jobcoach': "le job coach (une personne qui t’aide dans ton nouveau travail)", // nieuw, nalezen
    'w.werkervaringsplek': "la place pour acquérir de l’expérience (tu apprends dans une entreprise, en général sans salaire)", // nieuw, nalezen
    'w.proefplaatsing': "le placement à l’essai (tu montres dans une entreprise ce que tu sais faire, en général sans salaire)", // nieuw, nalezen
    'w.bijverdienen': "gagner un peu d’argent en plus (à côté de ton allocation)", // nieuw, nalezen
    's.towork.1': "J’aimerais travailler dans les soins.", // nieuw, nalezen
    's.towork.2': "Est-ce que je reçois un salaire pendant le placement à l’essai ?", // nieuw, nalezen
    's.towork.3': "Combien j’ai le droit de gagner en plus ?", // nieuw, nalezen
    'c.towork.q': "Dans quel secteur cherchez-vous du travail ?", // nieuw, nalezen
    'c.towork.a': { m: "Dans la technique. Dans mon pays, j’étais électricien.", f: "Dans la technique. Dans mon pays, j’étais électricienne.", x: "Dans la technique. Dans mon pays, je travaillais dans l’électricité." }, // nieuw, nalezen
    'l.passon': "Signaler un changement et contester", // nieuw, nalezen
    'w.inkomsten': "les revenus (tout l’argent qui rentre, par exemple du travail)", // nieuw, nalezen
    'w.spaargeld': "les économies (l’argent que tu as mis de côté)", // nieuw, nalezen
    'w.partner': "le ou la partenaire (ton mari, ta femme, ton copain ou ta copine)", // nieuw, nalezen
    'w.samenwonen': "vivre ensemble (dans le même logement, en couple)", // nieuw, nalezen
    'w.termijn': "le délai (tu dois le faire avant cette date)", // nieuw, nalezen
    'w.opsturen': "envoyer (par la poste ou en ligne)", // nieuw, nalezen
    's.passon.1': "J’ai trouvé du travail. Je le signale tout de suite.", // nieuw, nalezen
    's.passon.2': "Je ne suis pas d’accord avec cette lettre.", // nieuw, nalezen
    's.passon.3': "Quel est le délai pour une contestation ?", // nieuw, nalezen
    'c.passon.q': "Est-ce que quelque chose a changé depuis la dernière fois ?", // nieuw, nalezen
    'c.passon.a': "Oui. Depuis lundi, je travaille dix heures par semaine.", // nieuw, nalezen
    'c.citytalk': "Tu ne peux pas venir ? Appelle avant le rendez-vous", // nieuw, nalezen
    'c.citytalk.b': "Le conseiller (klantmanager) de la commune t’aide pour ton allocation, tes cours de langue et ta recherche de travail. La convocation dit quand et où a lieu l’entretien, et ce que tu dois apporter. Tu ne peux pas venir, par exemple parce que tu es malade ou que tu dois travailler ? Appelle avant le rendez-vous et demande un autre moment. Si tu ne viens pas sans bonne raison, la commune peut baisser ton allocation pendant un certain temps. Tu ne comprends pas la lettre ? Demande de l’aide à temps, ou demande s’il peut y avoir un interprète. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.citytalk.p': "Je ne peux pas venir demain. C’est possible un autre jour ?", // nieuw, nalezen
    'c.citytalk.s': "Tu as un entretien à la mairie demain matin. Maintenant, tu dois travailler. Que fais-tu ?", // nieuw, nalezen
    'c.citytalk.o1': "Tu appelles aujourd’hui et tu demandes un autre moment.", // nieuw, nalezen
    'c.citytalk.o2': "Tu vas au travail et tu n’en parles pas.", // nieuw, nalezen
    'c.citytalk.o3': "Tu attends une nouvelle lettre de la mairie.", // nieuw, nalezen
    'c.citytalk.w': "Quand tu appelles à temps, on peut souvent déplacer le rendez-vous. Ne pas venir sans prévenir peut te coûter de l’argent.", // nieuw, nalezen
    'c.langroute': "Ton plan de langue : demande comment combiner les cours et le travail", // nieuw, nalezen
    'c.langroute.b': "Tu dois faire l’intégration civique (inburgering) ? Alors la commune a d’abord un entretien avec toi, et tu passes un test d’apprentissage. Ensuite, la commune fait un plan avec toi. Ce plan dit quel parcours d’apprentissage te convient, et ce que tu vas faire. Alors dis ce que tu veux et ce qui est difficile pour toi, par exemple que tu travailles la journée. Respecte les accords du plan, parce que sinon tu peux recevoir une amende. Quelque chose change ? Dis-le tout de suite à ton conseiller. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.langroute.p': "Je peux combiner les cours de langue avec mon travail ?", // nieuw, nalezen
    'c.langroute.s': "Tu peux commencer un travail, mais tes cours de langue sont au même moment. Que fais-tu ?", // nieuw, nalezen
    'c.langroute.o1': "Tu demandes d’autres heures de cours à ton conseiller.", // nieuw, nalezen
    'c.langroute.o2': "Tu ne vas plus aux cours et tu ne dis rien.", // nieuw, nalezen
    'c.langroute.o3': "Tu refuses le travail sans demander à personne.", // nieuw, nalezen
    'c.langroute.w': "Le travail et les cours vont souvent ensemble, par exemple avec des cours du soir. Si tu arrêtes simplement, tu peux recevoir une amende.", // nieuw, nalezen
    'c.towork': "Chercher du travail avec une allocation : dis ce que tu sais faire et ce que tu veux", // nieuw, nalezen
    'c.towork.b': "Avec l’aide sociale (bijstand), en général, tu dois chercher du travail et accepter le travail que tu peux faire. Ton conseiller t’aide pour ça. Alors raconte quel travail tu faisais avant, ce que tu sais bien faire et ce que tu veux apprendre. Parfois, tu peux commencer par une place pour acquérir de l’expérience ou par un placement à l’essai. En général, tu gardes alors ton allocation et tu ne reçois pas de salaire. Demande combien de temps ça dure, ce que tu vas apprendre, et si tu as une chance d’avoir un contrat après. Demande les accords sur papier. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.towork.p': "Est-ce que j’ai une chance d’avoir un contrat après ?", // nieuw, nalezen
    'c.towork.s': "Ton conseiller te propose un placement à l’essai dans une boulangerie. Que fais-tu ?", // nieuw, nalezen
    'c.towork.o1': "Tu demandes combien de temps ça dure, et si un emploi peut suivre.", // nieuw, nalezen
    'c.towork.o2': "Tu ne dis rien. Tu commences, et tu verras bien.", // nieuw, nalezen
    'c.towork.o3': "Tu dis non tout de suite, parce qu’il n’y a pas de salaire.", // nieuw, nalezen
    'c.towork.w': "Un placement à l’essai est fait pour mener à un emploi. Avec des accords clairs sur papier, tu sais à quoi t’attendre.", // nieuw, nalezen
    'c.passon': "Quelque chose change ? Signale-le tout de suite", // nieuw, nalezen
    'c.passon.b': "Avec l’aide sociale, tu dois signaler les changements tout de suite : un travail, des revenus, des économies, une nouvelle adresse, ou un partenaire qui vient vivre avec toi. Fais-le aussi quand personne ne le demande. Si tu ne le fais pas, tu devras peut-être rembourser de l’argent, et tu peux recevoir une amende. Tu as reçu une décision et tu n’es pas d’accord ? Alors tu peux la contester par écrit, en général dans un délai de 6 semaines. La lettre dit comment faire. Le Juridisch Loket peut t’aider gratuitement. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.passon.p': "Je veux signaler un changement.", // nieuw, nalezen
    'c.passon.s': "Tu as une allocation. Maintenant, tu as trouvé un travail de dix heures par semaine. Que fais-tu ?", // nieuw, nalezen
    'c.passon.o1': "Tu le signales tout de suite à la commune.", // nieuw, nalezen
    'c.passon.o2': "Tu attends que la commune pose la question.", // nieuw, nalezen
    'c.passon.o3': "Tu le signales après ton premier mois de travail.", // nieuw, nalezen
    'c.passon.w': "Comme ça, la commune peut calculer à temps le bon montant, et tu n’as pas à rembourser de l’argent plus tard.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'u.family': "Toi et ta famille", // nieuw, nalezen
    'l.aboutme': "Parler de toi", // nieuw, nalezen
    'w.wonen': "habiter", // nieuw, nalezen
    'w.taal': "la langue", // nieuw, nalezen
    'w.hobby': "le loisir, le hobby (ce que tu aimes faire pendant ton temps libre)", // nieuw, nalezen
    'w.muziek': "la musique", // nieuw, nalezen
    'w.voetballen': "jouer au football", // nieuw, nalezen
    'w.leeftijd': "l’âge", // nieuw, nalezen
    's.aboutme.1': "J’habite à Utrecht.", // nieuw, nalezen
    's.aboutme.2': "Je parle deux langues.", // nieuw, nalezen
    's.aboutme.3': "Mon loisir, c’est la musique.", // nieuw, nalezen
    'c.aboutme.q': "Tu viens d’où ?", // nieuw, nalezen
    'c.aboutme.a': "Du Maroc. Maintenant, j’habite à Breda.", // nieuw, nalezen
    'c.aboutme': "Pose une question en retour", // nieuw, nalezen
    'c.aboutme.b': "Les gens que tu rencontres demandent souvent d’où tu viens ou ce que tu aimes faire. C’est une façon gentille de commencer une conversation. Donne une réponse courte, puis pose une question en retour. C’est comme ça qu’on apprend à se connaître.", // nieuw, nalezen
    'c.aboutme.p': "Et toi ? Qu’est-ce que tu aimes faire ?", // nieuw, nalezen
    'c.aboutme.s': "Pendant la pause, quelqu’un te demande quel est ton loisir. Que fais-tu ?", // nieuw, nalezen
    'c.aboutme.o1': "Tu racontes quelque chose en bref et tu demandes la même chose.", // nieuw, nalezen
    'c.aboutme.o2': "Tu dis seulement « oui » et tu regardes de nouveau ton téléphone.", // nieuw, nalezen
    'c.aboutme.o3': "Tu dis que ce n’est pas une question normale.", // nieuw, nalezen
    'c.aboutme.w': "Une question en retour montre ton intérêt. Alors la conversation continue toute seule.", // nieuw, nalezen
    'l.myfamily': "Ta famille", // nieuw, nalezen
    'w.moeder': "la mère", // nieuw, nalezen
    'w.vader': "le père", // nieuw, nalezen
    'w.broer': "le frère", // nieuw, nalezen
    'w.zus': "la sœur", // nieuw, nalezen
    'w.zoon': "le fils", // nieuw, nalezen
    'w.dochter': "la fille (de ses parents)", // nieuw, nalezen
    's.myfamily.1': "Ma sœur habite en Pologne.", // nieuw, nalezen
    's.myfamily.2': "Mon frère travaille dans le bâtiment.", // nieuw, nalezen
    's.myfamily.3': "Ma fille a cinq ans.", // nieuw, nalezen
    'c.myfamily.q': "Tu as des frères ou des sœurs ?", // nieuw, nalezen
    'c.myfamily.a': "Oui, un frère et deux sœurs.", // nieuw, nalezen
    'c.myfamily': "C’est toi qui choisis ce que tu racontes", // nieuw, nalezen
    'c.myfamily.b': { m: "Beaucoup de gens parlent de leur famille pendant la pause. Une question sur ta famille est en général gentille. Mais tu n’es pas obligé de tout raconter. C’est privé, ou ça fait mal ? Alors dis-le gentiment.", f: "Beaucoup de gens parlent de leur famille pendant la pause. Une question sur ta famille est en général gentille. Mais tu n’es pas obligée de tout raconter. C’est privé, ou ça fait mal ? Alors dis-le gentiment.", x: "Beaucoup de gens parlent de leur famille pendant la pause. Une question sur ta famille est en général gentille. Mais tu n’es pas obligé de tout raconter. C’est privé, ou ça fait mal ? Alors dis-le gentiment." }, // nieuw, nalezen
    'c.myfamily.p': "Je préfère ne pas en parler.", // nieuw, nalezen
    'c.myfamily.s': "Quelqu’un te pose une question sur ta famille. Tu ne veux pas en parler. Que fais-tu ?", // nieuw, nalezen
    'c.myfamily.o1': "Tu dis gentiment que tu préfères ne pas en parler.", // nieuw, nalezen
    'c.myfamily.o2': "Tu te fâches, parce que ça ne regarde personne.", // nieuw, nalezen
    'c.myfamily.o3': "Tu racontes tout, parce qu’il faut répondre.", // nieuw, nalezen
    'c.myfamily.w': "C’est toi qui décides de ce que tu partages. Une phrase gentille suffit, et les gens respectent ça.", // nieuw, nalezen
    'l.together': "Partenaire, enfants et amis", // nieuw, nalezen
    'w.getrouwd': "marié, mariée", // nieuw, nalezen
    'w.gescheiden': "divorcé, divorcée", // nieuw, nalezen
    'w.vriend': "l’ami (aussi : le petit ami)", // nieuw, nalezen
    'w.kinderen': "les enfants", // nieuw, nalezen
    'w.baby': "le bébé", // nieuw, nalezen
    'w.oma': "la grand-mère", // nieuw, nalezen
    's.together.1': { m: "Je suis marié.", f: "Je suis mariée.", x: "J’ai un mari ou une femme." }, // nieuw, nalezen
    's.together.2': "Nous avons trois enfants.", // nieuw, nalezen
    's.together.3': "Ma grand-mère habite chez nous.", // nieuw, nalezen
    'c.together.q': "Qu’est-ce que tu fais ce week-end ?", // nieuw, nalezen
    'c.together.a': "Je vais chez un ami. Il a un bébé.", // nieuw, nalezen
    'c.together': "Un bébé est né : félicite et demande quand tu peux venir", // nieuw, nalezen
    'c.together.b': "Quelqu’un a eu un bébé ? Dis « gefeliciteerd » ou envoie une carte. Aux Pays-Bas, on ne passe pas sans prévenir : demande d’abord quand tu peux venir. Souvent, on te donne une biscotte avec des petites perles de sucre roses, bleues ou blanches. Un petit cadeau fait plaisir, mais ce n’est pas obligatoire.", // nieuw, nalezen
    'c.together.p': "Félicitations ! Quand est-ce que je peux passer ?", // nieuw, nalezen
    'c.together.s': "Un ami a eu un bébé hier. Tu veux voir le bébé. Que fais-tu ?", // nieuw, nalezen
    'c.together.o1': "Tu félicites et tu demandes quel moment convient.", // nieuw, nalezen
    'c.together.o2': "Tu y vas ce soir avec toute ta famille.", // nieuw, nalezen
    'c.together.o3': "Tu ne dis rien jusqu’à votre prochaine rencontre.", // nieuw, nalezen
    'c.together.w': "Les premiers jours sont chargés et fatigants. Avec un rendez-vous, on a vraiment du temps pour toi.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'u.groceries': "Courses et vêtements", // nieuw, nalezen
    'l.foodday': "Manger tous les jours", // nieuw, nalezen
    'w.brood': "le pain", // nieuw, nalezen
    'w.melk': "le lait", // nieuw, nalezen
    'w.kaas': "le fromage", // nieuw, nalezen
    'w.groente': "les légumes", // nieuw, nalezen
    'w.fruit': "les fruits", // nieuw, nalezen
    'w.rijst': "le riz", // nieuw, nalezen
    's.foodday.1': "J’apporte du pain.", // nieuw, nalezen
    's.foodday.2': "Tu veux aussi des fruits ?", // nieuw, nalezen
    's.foodday.3': "Il n’y a plus de lait.", // nieuw, nalezen
    'c.foodday.q': "Qu’est-ce que tu manges pendant la pause ?", // nieuw, nalezen
    'c.foodday.a': "Du pain avec du fromage. Et toi ?", // nieuw, nalezen
    'c.foodday': "Ici, le repas de midi est souvent froid", // nieuw, nalezen
    'c.foodday.b': "Beaucoup de gens aux Pays-Bas mangent du pain à midi, souvent avec du fromage. Le repas chaud est en général le soir, vers six heures. Bien sûr, tu peux manger ce que tu veux. Avant de commencer, on se dit « eet smakelijk ».", // nieuw, nalezen
    'c.foodday.p': "Bon appétit !", // nieuw, nalezen
    'c.foodday.s': "Tu t’assois à une table. Les autres commencent juste à manger. Que fais-tu ?", // nieuw, nalezen
    'c.foodday.o1': "Tu dis « eet smakelijk », puis tu manges.", // nieuw, nalezen
    'c.foodday.o2': "Tu attends que tout le monde ait fini de manger.", // nieuw, nalezen
    'c.foodday.o3': "Tu prends ton repas et tu vas t’asseoir à l’écart.", // nieuw, nalezen
    'c.foodday.w': "C’est une petite habitude sympathique. Souvent, on te répond « jij ook » ou « dank je ».", // nieuw, nalezen
    'l.supermarket': "Au supermarché", // nieuw, nalezen
    'w.supermarkt': "le supermarché", // nieuw, nalezen
    'w.boodschappen': "les courses (ce que tu achètes pour la maison)", // nieuw, nalezen
    'w.boodschappenlijstje': "la liste de courses", // nieuw, nalezen
    'w.mandje': "le panier", // nieuw, nalezen
    'w.zelfscankassa': "la caisse automatique (tu scannes et tu paies toi-même)", // nieuw, nalezen
    'w.goedkoop': "pas cher, bon marché", // nieuw, nalezen
    's.supermarket.1': "Où est le riz ?", // nieuw, nalezen
    's.supermarket.2': "Je fais les courses après mon travail.", // nieuw, nalezen
    's.supermarket.3': "Ce fromage n’est pas cher.", // nieuw, nalezen
    'c.supermarket.q': "Vous voulez le ticket ?", // nieuw, nalezen
    'c.supermarket.a': "Oui, s’il vous plaît. Et un sac aussi.", // nieuw, nalezen
    'c.supermarket': "Un contrôle à la caisse automatique, c’est normal", // nieuw, nalezen
    'c.supermarket.b': "Dans beaucoup de supermarchés, tu peux scanner et payer toi-même. Parfois, un employé contrôle quelques articles. C’est le hasard, et ça arrive à tout le monde. Tu as eu un problème en scannant ? Dis-le tout de suite, et vous trouverez une solution ensemble.", // nieuw, nalezen
    'c.supermarket.p': "Vous pouvez m’aider à scanner ?", // nieuw, nalezen
    'c.supermarket.s': "À la caisse automatique, tu vois que tu n’as pas scanné un article. Que fais-tu ?", // nieuw, nalezen
    'c.supermarket.o1': "Tu demandes de l’aide à un employé avant de payer.", // nieuw, nalezen
    'c.supermarket.o2': "Tu paies et tu pars, parce que c’est un seul article.", // nieuw, nalezen
    'c.supermarket.o3': "Tu laisses toutes tes affaires et tu t’en vas.", // nieuw, nalezen
    'c.supermarket.w': "Tout le monde se trompe parfois. Si tu le dis toi-même, il n’y a pas de problème.", // nieuw, nalezen
    'l.clothes': "Acheter des vêtements", // nieuw, nalezen
    'w.kleren': "les vêtements", // nieuw, nalezen
    'w.broek': "le pantalon", // nieuw, nalezen
    'w.trui': "le pull", // nieuw, nalezen
    'w.schoenen': "les chaussures", // nieuw, nalezen
    'w.sokken': "les chaussettes", // nieuw, nalezen
    'w.shirt': "le tee-shirt", // nieuw, nalezen
    's.clothes.1': "Je cherche un pantalon noir.", // nieuw, nalezen
    's.clothes.2': "Vous avez ce pull une taille au-dessus ?", // nieuw, nalezen
    's.clothes.3': "Ces chaussures sont trop petites.", // nieuw, nalezen
    'c.clothes.q': "Je peux vous aider ?", // nieuw, nalezen
    'c.clothes.a': "Oui, je cherche un pull chaud.", // nieuw, nalezen
    'c.clothes': "Avant de payer, demande si tu peux échanger", // nieuw, nalezen
    'c.clothes.b': "À la maison, ça ne va pas ? Dans beaucoup de magasins, tu peux échanger un vêtement, mais le magasin n’est pas obligé si l’article n’a pas de défaut. Demande donc avant de payer. Garde le ticket et laisse l’étiquette du prix. Tu achètes en ligne ? Alors tu as en général 14 jours de réflexion.", // nieuw, nalezen
    'c.clothes.p': "Je peux échanger si ça ne va pas ?", // nieuw, nalezen
    'c.clothes.s': "Tu achètes un pantalon pour ton fils. Tu as un doute sur la taille. Que fais-tu ?", // nieuw, nalezen
    'c.clothes.o1': "Tu demandes si tu peux échanger, et tu gardes le ticket.", // nieuw, nalezen
    'c.clothes.o2': "Tu coupes l’étiquette et tu jettes le ticket.", // nieuw, nalezen
    'c.clothes.o3': "Tu achètes trois tailles, car chaque magasin les reprend.", // nieuw, nalezen
    'c.clothes.w': "Chaque magasin a ses règles. Avec le ticket, tu montres où et quand tu as acheté l’article.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'u.clock': "Heure, mois et nombres", // nieuw, nalezen
    'l.clocktime': "Quelle heure est-il ?", // nieuw, nalezen
    'w.klok': "l’horloge", // nieuw, nalezen
    'w.kwartover': "huit heures et quart (8 h 15)", // nieuw, nalezen
    'w.kwartvoor': "neuf heures moins le quart (8 h 45)", // nieuw, nalezen
    'w.halfacht': "sept heures et demie (7 h 30)", // nieuw, nalezen
    'w.ochtend': "le matin", // nieuw, nalezen
    'w.avond': "le soir", // nieuw, nalezen
    's.clocktime.1': "Quelle heure est-il ?", // nieuw, nalezen
    's.clocktime.2': "Il est sept heures et demie.", // nieuw, nalezen
    's.clocktime.3': "Je commence à huit heures et quart.", // nieuw, nalezen
    'c.clocktime.q': "À quelle heure tu commences demain ?", // nieuw, nalezen
    'c.clocktime.a': "À sept heures et demie. Je viens en bus.", // nieuw, nalezen
    'c.clocktime': "« Half acht », c’est 7 h 30, pas 8 h 30", // nieuw, nalezen
    'c.clocktime.b': "En néerlandais, « half acht » veut dire : à mi-chemin vers huit heures, donc 7 h 30. En français, c’est le contraire. C’est pour ça que des gens arrivent parfois une heure trop tard. Tu as un doute ? Dis l’heure en chiffres et demande si c’est juste.", // nieuw, nalezen
    'c.clocktime.p': "Half acht, c’est sept heures trente ?", // nieuw, nalezen
    'c.clocktime.s': "Quelqu’un dit : « We beginnen om half negen. » À quelle heure tu commences ?", // nieuw, nalezen
    'c.clocktime.o1': "À 8 h 30.", // nieuw, nalezen
    'c.clocktime.o2': "À 9 h 30.", // nieuw, nalezen
    'c.clocktime.o3': "À 9 h.", // nieuw, nalezen
    'c.clocktime.w': "« Half negen », c’est à mi-chemin vers neuf heures. Donc 8 h 30.", // nieuw, nalezen
    'l.months1': "De janvier à juin", // nieuw, nalezen
    'w.januari': "janvier", // nieuw, nalezen
    'w.februari': "février", // nieuw, nalezen
    'w.maart': "mars", // nieuw, nalezen
    'w.april': "avril", // nieuw, nalezen
    'w.mei': "mai", // nieuw, nalezen
    'w.juni': "juin", // nieuw, nalezen
    's.months1.1': "Mon anniversaire est en mars.", // nieuw, nalezen
    's.months1.2': "En mai, j’ai une semaine de congé.", // nieuw, nalezen
    's.months1.3': "Mon contrat commence le premier juin.", // nieuw, nalezen
    'c.months1.q': "Ton anniversaire est en quel mois ?", // nieuw, nalezen
    'c.months1.a': "En avril. Et toi ?", // nieuw, nalezen
    'c.months1': "D’abord le jour, puis le mois", // nieuw, nalezen
    'c.months1.b': "Aux Pays-Bas, on écrit d’abord le jour, puis le mois, puis l’année. 3-5, c’est donc le trois mai, pas le cinq mars. En néerlandais, les mois n’ont pas de majuscule. Tu as un doute sur une date ? Dis le mois en toutes lettres.", // nieuw, nalezen
    'c.months1.p': "C’est le trois mai ou le cinq mars ?", // nieuw, nalezen
    'c.months1.s': "Dans une lettre, ton rendez-vous est le 4-6. C’est quand ?", // nieuw, nalezen
    'c.months1.o1': "Le quatre juin.", // nieuw, nalezen
    'c.months1.o2': "Le six avril.", // nieuw, nalezen
    'c.months1.o3': "Entre quatre et six heures.", // nieuw, nalezen
    'c.months1.w': "Ici, le jour est toujours en premier. 4-6, c’est donc le quatre juin.", // nieuw, nalezen
    'l.months2': "De juillet à décembre", // nieuw, nalezen
    'w.juli': "juillet", // nieuw, nalezen
    'w.augustus': "août", // nieuw, nalezen
    'w.september': "septembre", // nieuw, nalezen
    'w.oktober': "octobre", // nieuw, nalezen
    'w.november': "novembre", // nieuw, nalezen
    'w.december': "décembre", // nieuw, nalezen
    's.months2.1': "En août, je pars en vacances.", // nieuw, nalezen
    's.months2.2': "En décembre, il y a beaucoup de travail.", // nieuw, nalezen
    's.months2.3': "Mon contrat se termine en octobre.", // nieuw, nalezen
    'c.months2.q': "Quand est-ce que tu pars en vacances ?", // nieuw, nalezen
    'c.months2.a': "En juillet, deux semaines.", // nieuw, nalezen
    'c.months2': "C’est quoi, « week 32 » ?", // nieuw, nalezen
    'c.months2.b': "Les Néerlandais parlent souvent en numéros de semaine. Chaque semaine de l’année a un numéro, de 1 à 52 ou 53. Tu l’entends au travail, à l’école, ou quand on prévoit un colis ou une réparation. Le numéro est dans le calendrier de ton téléphone. Ou demande simplement la date.", // nieuw, nalezen
    'c.months2.p': "C’est à quelle date ?", // nieuw, nalezen
    'c.months2.s': "Quelqu’un dit : « Ik kom in week 32. » Tu ne sais pas quand c’est. Que fais-tu ?", // nieuw, nalezen
    'c.months2.o1': "Tu demandes à quelle date c’est.", // nieuw, nalezen
    'c.months2.o2': "Tu comptes 32 jours à partir d’aujourd’hui.", // nieuw, nalezen
    'c.months2.o3': "Tu dis oui et tu attends.", // nieuw, nalezen
    'c.months2.w': "Même les Néerlandais cherchent les numéros de semaine. Demander la date, c’est tout à fait normal.", // nieuw, nalezen
    'l.bignumbers': "Les grands nombres", // nieuw, nalezen
    'w.veertig': "quarante (40)", // nieuw, nalezen
    'w.vijftig': "cinquante (50)", // nieuw, nalezen
    'w.zestig': "soixante (60)", // nieuw, nalezen
    'w.negentig': "quatre-vingt-dix (90)", // nieuw, nalezen
    'w.honderd': "cent (100)", // nieuw, nalezen
    'w.duizend': "mille (1 000)", // nieuw, nalezen
    's.bignumbers.1': "Il y a cent cartons.", // nieuw, nalezen
    's.bignumbers.2': "Ça coûte cinquante euros.", // nieuw, nalezen
    's.bignumbers.3': "Mille personnes sont venues.", // nieuw, nalezen
    'c.bignumbers.q': "Il y en a combien ?", // nieuw, nalezen
    'c.bignumbers.a': "Quatre-vingts. Je les ai comptés deux fois.", // nieuw, nalezen
    'c.bignumbers': "45 : d’abord le cinq, puis le quarante", // nieuw, nalezen
    'c.bignumbers.b': "En néerlandais, on dit le dernier chiffre en premier : 45, c’est « vijfenveertig ». On confond donc facilement 45 et 54. Il s’agit d’argent, d’une heure ou d’une adresse ? Écris le nombre et montre-le. Ou demande à l’autre personne de l’écrire.", // nieuw, nalezen
    'c.bignumbers.p': "Vous pouvez écrire le nombre ?", // nieuw, nalezen
    'c.bignumbers.s': "Tu entends : « Het kost vijfenzestig euro. » C’est combien ?", // nieuw, nalezen
    'c.bignumbers.o1': "65 euros.", // nieuw, nalezen
    'c.bignumbers.o2': "56 euros.", // nieuw, nalezen
    'c.bignumbers.o3': "560 euros.", // nieuw, nalezen
    'c.bignumbers.w': "Tu entends d’abord le cinq, puis le soixante. Ensemble, ça fait 65.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'u.peoplebody': "Les gens, les émotions et le corps", // nieuw, nalezen
    'l.peoplearound': "Les gens autour de toi", // nieuw, nalezen
    'w.jongen': "le garçon", // nieuw, nalezen
    'w.meisje': "la fille", // nieuw, nalezen
    'w.vrouw': "la femme", // nieuw, nalezen
    'w.vriendin': "l’amie, la copine", // nieuw, nalezen
    'w.buurman': "le voisin", // nieuw, nalezen
    'w.heten': "s’appeler", // nieuw, nalezen
    's.peoplearound.1': "Le garçon joue dehors.", // nieuw, nalezen
    's.peoplearound.2': "Mon voisin est gentil.", // nieuw, nalezen
    's.peoplearound.3': "Elle s’appelle Sara.", // nieuw, nalezen
    'c.peoplearound.q': "Qui est cette femme ?", // nieuw, nalezen
    'c.peoplearound.a': "C’est mon amie. Elle s’appelle Dewi.", // nieuw, nalezen
    'l.feelings': "Comment tu te sens ?", // nieuw, nalezen
    'w.blij': "content, heureux", // nieuw, nalezen
    'w.verdrietig': "triste", // nieuw, nalezen
    'w.honger': "la faim", // nieuw, nalezen
    'w.lachen': "rire", // nieuw, nalezen
    'w.voelen': "sentir, ressentir", // nieuw, nalezen
    'w.denken': "penser", // nieuw, nalezen
    's.feelings.1': "Ma fille est contente.", // nieuw, nalezen
    's.feelings.2': "J’ai faim.", // nieuw, nalezen
    's.feelings.3': "Je pense à ma famille.", // nieuw, nalezen
    'c.feelings.q': "Pourquoi vous riez ?", // nieuw, nalezen
    'c.feelings.a': "On est contents. Le travail est fini.", // nieuw, nalezen
    'l.headtotoe': "Ton corps", // nieuw, nalezen
    'w.neus': "le nez", // nieuw, nalezen
    'w.oor': "l’oreille", // nieuw, nalezen
    'w.mond': "la bouche", // nieuw, nalezen
    'w.tand': "la dent", // nieuw, nalezen
    'w.been': "la jambe", // nieuw, nalezen
    'w.voet': "le pied", // nieuw, nalezen
    's.headtotoe.1': "J’ai mal au pied.", // nieuw, nalezen
    's.headtotoe.2': "Je n’entends rien de cette oreille.", // nieuw, nalezen
    's.headtotoe.3': "L’enfant a une nouvelle dent.", // nieuw, nalezen
    'c.headtotoe.q': "Ta jambe est cassée ?", // nieuw, nalezen
    'c.headtotoe.a': "Non, mais ça fait mal.", // nieuw, nalezen
    'l.howitlooks': "À quoi ça ressemble ?", // nieuw, nalezen
    'w.mooi': "beau, joli", // nieuw, nalezen
    'w.lelijk': "laid, moche", // nieuw, nalezen
    'w.klein': "petit", // nieuw, nalezen
    'w.vuil': "sale", // nieuw, nalezen
    'w.dik': "épais, gros", // nieuw, nalezen
    'w.dun': "fin, mince", // nieuw, nalezen
    's.howitlooks.1': "Quelle belle maison !", // nieuw, nalezen
    's.howitlooks.2': "Cette veste est trop petite.", // nieuw, nalezen
    's.howitlooks.3': "Le sol est sale.", // nieuw, nalezen
    'c.howitlooks.q': "Ce pull est assez épais ?", // nieuw, nalezen
    'c.howitlooks.a': "Non, il est trop fin. Il fait froid dehors.", // nieuw, nalezen
    'l.whatcolour': "Blanc, noir et gris", // nieuw, nalezen
    'w.wit': "blanc", // nieuw, nalezen
    'w.zwart': "noir", // nieuw, nalezen
    'w.grijs': "gris", // nieuw, nalezen
    'w.bruin': "brun, marron", // nieuw, nalezen
    'w.jurk': "la robe", // nieuw, nalezen
    'w.hemd': "la chemise", // nieuw, nalezen
    's.whatcolour.1': "Le mur est blanc.", // nieuw, nalezen
    's.whatcolour.2': "Je cherche un pantalon noir.", // nieuw, nalezen
    's.whatcolour.3': "Elle porte une belle robe.", // nieuw, nalezen
    'c.whatcolour.q': "De quelle couleur est la voiture ?", // nieuw, nalezen
    'c.whatcolour.a': "Grise, avec une porte blanche.", // nieuw, nalezen
    'u.dayandtown': "La journée, la ville et les loisirs", // nieuw, nalezen
    'l.daynight': "Le jour et la nuit", // nieuw, nalezen
    'w.dag': "le jour", // nieuw, nalezen
    'w.middag': "l’après-midi", // nieuw, nalezen
    'w.nacht': "la nuit", // nieuw, nalezen
    'w.jaar': "l’année", // nieuw, nalezen
    'w.soms': "parfois", // nieuw, nalezen
    'w.vaak': "souvent", // nieuw, nalezen
    's.daynight.1': "Je travaille parfois la nuit.", // nieuw, nalezen
    's.daynight.2': "L’après-midi, je suis à la maison.", // nieuw, nalezen
    's.daynight.3': "J’habite ici depuis un an.", // nieuw, nalezen
    'c.daynight.q': "Tu travailles souvent la nuit ?", // nieuw, nalezen
    'c.daynight.a': "Non, je travaille souvent l’après-midi.", // nieuw, nalezen
    'l.seasons': "Les quatre saisons", // nieuw, nalezen
    'w.lente': "le printemps", // nieuw, nalezen
    'w.zomer': "l’été", // nieuw, nalezen
    'w.herfst': "l’automne", // nieuw, nalezen
    'w.winter': "l’hiver", // nieuw, nalezen
    'w.warm': "chaud", // nieuw, nalezen
    'w.droog': "sec", // nieuw, nalezen
    's.seasons.1': "En été, il fait chaud.", // nieuw, nalezen
    's.seasons.2': "En automne, il pleut souvent.", // nieuw, nalezen
    's.seasons.3': "Le linge est sec.", // nieuw, nalezen
    'c.seasons.q': "Il fait froid ici en hiver ?", // nieuw, nalezen
    'c.seasons.a': "Oui, parfois avec de la neige.", // nieuw, nalezen
    'l.intown': "En ville", // nieuw, nalezen
    'w.kopen': "acheter", // nieuw, nalezen
    'w.winkel': "le magasin", // nieuw, nalezen
    'w.markt': "le marché", // nieuw, nalezen
    'w.stad': "la ville", // nieuw, nalezen
    'w.dorp': "le village", // nieuw, nalezen
    'w.fietsen': "faire du vélo", // nieuw, nalezen
    's.intown.1': "J’achète des fruits au marché.", // nieuw, nalezen
    's.intown.2': "J’habite dans un petit village.", // nieuw, nalezen
    's.intown.3': "On va en ville à vélo.", // nieuw, nalezen
    'c.intown.q': "Où est-ce qu’il y a un bon magasin ?", // nieuw, nalezen
    'c.intown.a': "En ville, à côté du marché.", // nieuw, nalezen
    'l.lunchtime': "La cuisine et le déjeuner", // nieuw, nalezen
    'w.koken': "cuisiner", // nieuw, nalezen
    'w.water': "l’eau", // nieuw, nalezen
    'w.thee': "le thé", // nieuw, nalezen
    'w.suiker': "le sucre", // nieuw, nalezen
    'w.zout': "le sel", // nieuw, nalezen
    'w.lunch': "le déjeuner", // nieuw, nalezen
    's.lunchtime.1': "Ce soir, je fais du riz.", // nieuw, nalezen
    's.lunchtime.2': "L’eau est très chaude.", // nieuw, nalezen
    's.lunchtime.3': "Il y a trop de sel dedans.", // nieuw, nalezen
    'c.lunchtime.q': "Du thé avec du sucre ?", // nieuw, nalezen
    'c.lunchtime.a': "Non, sans sucre, merci.", // nieuw, nalezen
    'l.freetime': "Le temps libre", // nieuw, nalezen
    'w.boek': "le livre", // nieuw, nalezen
    'w.film': "le film", // nieuw, nalezen
    'w.sport': "le sport", // nieuw, nalezen
    'w.vogel': "l’oiseau", // nieuw, nalezen
    'w.tuin': "le jardin", // nieuw, nalezen
    'w.wandelen': "se promener", // nieuw, nalezen
    's.freetime.1': "Ce livre est bien.", // nieuw, nalezen
    's.freetime.2': "On regarde un film.", // nieuw, nalezen
    's.freetime.3': "Il y a un oiseau dans le jardin.", // nieuw, nalezen
    'c.freetime.q': "Quel est ton sport préféré ?", // nieuw, nalezen
    'c.freetime.a': "Le football. Et j’aime me promener.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'u.doctor': "Chez le médecin", // nieuw, nalezen
    'l.symptoms': "Dire ce qui ne va pas", // nieuw, nalezen
    'w.hoesten': "tousser", // nieuw, nalezen
    'w.keelpijn': "le mal de gorge", // nieuw, nalezen
    'w.oorpijn': "le mal d’oreille", // nieuw, nalezen
    'w.jeuk': "la démangeaison", // nieuw, nalezen
    'w.pijnstiller': "l’antidouleur (un médicament contre la douleur)", // nieuw, nalezen
    'w.allergisch': "allergique (ton corps réagit mal à quelque chose)", // nieuw, nalezen
    's.symptoms.1': "Je tousse depuis deux semaines.", // nieuw, nalezen
    's.symptoms.2': "Mon bras me démange.", // nieuw, nalezen
    's.symptoms.3': "Je suis allergique aux noix.", // nieuw, nalezen
    'c.symptoms.q': "Depuis quand avez-vous ce problème ?", // nieuw, nalezen
    'c.symptoms.a': "Depuis trois jours. Ça empire.", // nieuw, nalezen
    'c.symptoms': "L’assistante demande pourquoi tu appelles", // nieuw, nalezen
    'c.symptoms.b': "Pour la plupart des problèmes, tu appelles d’abord ton médecin généraliste (huisarts). L’assistante demande ce que tu as et depuis quand. C’est normal : comme ça, elle sait si c’est urgent. Elle aussi doit garder le secret. Dis que c’est privé si tu ne veux pas tout raconter au téléphone.", // nieuw, nalezen
    'c.symptoms.p': "Je voudrais un rendez-vous avec le médecin.", // nieuw, nalezen
    'c.symptoms.s': "Tu appelles le médecin. L’assistante demande ce que tu as. Que fais-tu ?", // nieuw, nalezen
    'c.symptoms.o1': "Tu dis en bref ce que tu as et depuis quand.", // nieuw, nalezen
    'c.symptoms.o2': "Tu raccroches et tu vas tout de suite à l’hôpital.", // nieuw, nalezen
    'c.symptoms.o3': "Tu dis que ça ne la regarde pas.", // nieuw, nalezen
    'c.symptoms.w': "Avec une réponse courte, elle peut mieux t’aider et voir quand tu dois venir.", // nieuw, nalezen
    'l.gpvisit': "Au cabinet du médecin", // nieuw, nalezen
    'w.doktersassistente': "l’assistante du médecin", // nieuw, nalezen
    'w.verwijzing': "la lettre d’orientation (de ton médecin, pour l’hôpital)", // nieuw, nalezen
    'w.specialist': "le spécialiste (un médecin de l’hôpital pour un type de problème)", // nieuw, nalezen
    'w.bloedprikken': "faire une prise de sang (pour une analyse)", // nieuw, nalezen
    'w.bijsluiter': "la notice (le papier dans la boîte de médicaments)", // nieuw, nalezen
    'w.onderzoek': "l’examen (le médecin regarde ce qui ne va pas)", // nieuw, nalezen
    's.gpvisit.1': "J’ai besoin d’une lettre d’orientation ?", // nieuw, nalezen
    's.gpvisit.2': "Je dois prendre ce médicament combien de fois ?", // nieuw, nalezen
    's.gpvisit.3': "Vous pouvez l’expliquer encore une fois ?", // nieuw, nalezen
    'c.gpvisit.q': "Vous prenez des médicaments ?", // nieuw, nalezen
    'c.gpvisit.a': "Oui, un comprimé chaque matin.", // nieuw, nalezen
    'c.gpvisit': "D’abord ton médecin, puis l’hôpital", // nieuw, nalezen
    'c.gpvisit.b': "Pour un spécialiste à l’hôpital, il faut en général une lettre de ton médecin généraliste. Une visite chez lui ne compte pas dans ta franchise (eigen risico). Une analyse de sang, des médicaments ou l’hôpital peuvent te coûter de l’argent, tant que ta franchise n’est pas épuisée. Pose donc la question avant. C’est une urgence ? Alors tu n’as pas besoin de lettre.", // nieuw, nalezen
    'c.gpvisit.p': "Est-ce que ça compte dans ma franchise ?", // nieuw, nalezen
    'c.gpvisit.s': "Tu as mal au genou depuis des semaines et tu veux voir un spécialiste. Que fais-tu ?", // nieuw, nalezen
    'c.gpvisit.o1': "Tu prends d’abord rendez-vous avec ton médecin.", // nieuw, nalezen
    'c.gpvisit.o2': "Tu vas aux urgences pendant la nuit.", // nieuw, nalezen
    'c.gpvisit.o3': "Tu appelles le 112 et tu demandes un spécialiste.", // nieuw, nalezen
    'c.gpvisit.w': "Souvent, le médecin généraliste peut déjà t’aider, et sinon il te donne une lettre.", // nieuw, nalezen
    'l.pregnancy': "Avoir un bébé", // nieuw, nalezen
    'w.zwangerschap': "la grossesse", // nieuw, nalezen
    'w.verloskundige': "la sage-femme (elle t’aide pendant la grossesse et à la naissance)", // nieuw, nalezen
    'w.echo': "l’échographie (une image du bébé dans le ventre)", // nieuw, nalezen
    'w.bevallen': "accoucher", // nieuw, nalezen
    'w.kraamzorg': "l’aide à la maison après la naissance (les premiers jours)", // nieuw, nalezen
    'w.consultatiebureau': "le centre de santé pour bébés (on y suit la croissance de ton bébé)", // nieuw, nalezen
    's.pregnancy.1': "Ma femme est enceinte.", // nieuw, nalezen
    's.pregnancy.2': "C’est quand, la prochaine échographie ?", // nieuw, nalezen
    's.pregnancy.3': "Comment j’organise l’aide après la naissance ?", // nieuw, nalezen
    'c.pregnancy.q': "Le bébé arrive quand ?", // nieuw, nalezen
    'c.pregnancy.a': "En septembre. C’est notre premier.", // nieuw, nalezen
    'c.pregnancy': "Un bébé arrive ? Appelle tôt la sage-femme", // nieuw, nalezen
    'c.pregnancy.b': "Aux Pays-Bas, pour une grossesse normale, on va chez une sage-femme (verloskundige). Tu peux l’appeler directement, sans lettre du médecin. Les premiers jours après la naissance, quelqu’un vient t’aider à la maison (kraamzorg). Organise ça tôt, car il n’y a pas toujours de place. Ensuite, tu vas avec ton bébé au consultatiebureau.", // nieuw, nalezen
    'c.pregnancy.p': "Je voudrais un rendez-vous avec la sage-femme.", // nieuw, nalezen
    'c.pregnancy.s': "Toi ou ta partenaire attendez un bébé. Que fais-tu d’abord ?", // nieuw, nalezen
    'c.pregnancy.o1': "Tu appelles une sage-femme et tu prends rendez-vous.", // nieuw, nalezen
    'c.pregnancy.o2': "Tu attends que le bébé soit presque là.", // nieuw, nalezen
    'c.pregnancy.o3': "Tu vas tout de suite au consultatiebureau.", // nieuw, nalezen
    'c.pregnancy.w': "La sage-femme vérifie tôt que tout va bien, et te dit ce que tu dois organiser.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'u.findhome': "Trouver et garder un logement", // nieuw, nalezen
    'l.homesearch': "Chercher un logement", // nieuw, nalezen
    'w.appartement': "l’appartement", // nieuw, nalezen
    'w.woningcorporatie': "l’organisme de logement social (il loue des logements abordables)", // nieuw, nalezen
    'w.socialehuur': "le logement social (avec un loyer plus bas)", // nieuw, nalezen
    'w.wachtlijst': "la liste d’attente", // nieuw, nalezen
    'w.makelaar': "l’agent immobilier (il vend ou loue des logements)", // nieuw, nalezen
    'w.bezichtiging': "la visite (tu vas voir le logement)", // nieuw, nalezen
    's.homesearch.1': "Je cherche un appartement de deux pièces.", // nieuw, nalezen
    's.homesearch.2': "La liste d’attente est longue comment ?", // nieuw, nalezen
    's.homesearch.3': "C’est quand, la visite ?", // nieuw, nalezen
    'c.homesearch.q': "Vous êtes déjà sur la liste d’attente ?", // nieuw, nalezen
    'c.homesearch.a': "Oui, depuis l’année dernière.", // nieuw, nalezen
    'c.homesearch': "Inscris-toi aujourd’hui, ne paie jamais avant la visite", // nieuw, nalezen
    'c.homesearch.b': "Pour un logement social, on attend souvent des années. Inscris-toi donc le plus tôt possible, même si tu ne veux pas encore déménager. Chaque région a son site. Attention aux logements sur les réseaux sociaux : ne paie jamais avant d’avoir vu le logement et d’avoir un contrat. Une personne qui demande d’abord de l’argent est souvent un escroc.", // nieuw, nalezen
    'c.homesearch.p': "Je veux m’inscrire comme demandeur de logement.", // nieuw, nalezen
    'c.homesearch.s': "En ligne, tu vois un appartement pas cher. Tu dois payer la caution aujourd’hui, avant la visite. Que fais-tu ?", // nieuw, nalezen
    'c.homesearch.o1': "Tu ne paies rien, et tu demandes à le voir d’abord.", // nieuw, nalezen
    'c.homesearch.o2': "Tu paies vite, sinon quelqu’un d’autre l’aura.", // nieuw, nalezen
    'c.homesearch.o3': "Tu paies la moitié maintenant et le reste après la visite.", // nieuw, nalezen
    'c.homesearch.w': "Un vrai propriétaire te montre d’abord le logement. Si tu paies avant, ton argent est souvent perdu.", // nieuw, nalezen
    'l.rentproblem': "Un problème dans ton logement", // nieuw, nalezen
    'w.verhuurder': "le propriétaire (la personne ou la société qui te loue le logement)", // nieuw, nalezen
    'w.huurverhoging': "l’augmentation de loyer", // nieuw, nalezen
    'w.huurcommissie': "la commission des loyers (elle décide si toi et le propriétaire n’êtes pas d’accord)", // nieuw, nalezen
    'w.servicekosten': "les charges (de l’argent en plus du loyer, par exemple pour nettoyer l’escalier)", // nieuw, nalezen
    'w.onderhoud': "l’entretien (garder quelque chose en bon état)", // nieuw, nalezen
    'w.buren': "les voisins", // nieuw, nalezen
    's.rentproblem.1': "Le chauffage ne marche pas.", // nieuw, nalezen
    's.rentproblem.2': "Quand est-ce que vous venez le réparer ?", // nieuw, nalezen
    's.rentproblem.3': "Je ne comprends pas l’augmentation de loyer.", // nieuw, nalezen
    'c.rentproblem.q': "Quel est le problème dans le logement ?", // nieuw, nalezen
    'c.rentproblem.a': "Il y a de la moisissure dans la chambre. J’ai des photos.", // nieuw, nalezen
    'c.rentproblem': "Quelque chose est cassé ? Écris à ton propriétaire", // nieuw, nalezen
    'c.rentproblem.b': "Il y a de la moisissure, une fuite, ou le chauffage est cassé ? Écris un mail ou une lettre à ton propriétaire, avec des photos et la date. Garde une copie. Demande une réparation dans les six semaines, ou plus vite si c’est urgent. Rien ne se passe ? Pour beaucoup de logements, tu peux aller à la Huurcommissie. N’arrête pas simplement de payer le loyer, car tu peux perdre ton logement. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.rentproblem.p': "Je vous envoie un mail avec des photos aujourd’hui.", // nieuw, nalezen
    'c.rentproblem.s': "Le chauffage est cassé depuis une semaine. Tu as appelé, mais rien ne se passe. Que fais-tu ?", // nieuw, nalezen
    'c.rentproblem.o1': "Tu envoies un mail avec la date, et tu gardes une copie.", // nieuw, nalezen
    'c.rentproblem.o2': "Tu ne paies plus le loyer tant qu’il fait froid.", // nieuw, nalezen
    'c.rentproblem.o3': "Tu attends le printemps, car il fera chaud.", // nieuw, nalezen
    'c.rentproblem.w': "Par écrit, tu peux prouver quand tu l’as signalé. Tu en as besoin si tu demandes de l’aide plus tard.", // nieuw, nalezen
    'l.energybill': "La facture d’énergie", // nieuw, nalezen
    'w.energierekening': "la facture d’énergie (pour l’électricité et le gaz)", // nieuw, nalezen
    'w.gas': "le gaz (pour cuisiner et se chauffer)", // nieuw, nalezen
    'w.energiecontract': "le contrat d’énergie", // nieuw, nalezen
    'w.termijnbedrag': "la mensualité (ce que tu paies d’avance chaque mois)", // nieuw, nalezen
    'w.verbruik': "la consommation (combien tu utilises)", // nieuw, nalezen
    'w.zuinig': "économe (tu utilises seulement ce qu’il faut)", // nieuw, nalezen
    's.energybill.1': "Éteins la lumière, c’est économe.", // nieuw, nalezen
    's.energybill.2': "Ma mensualité est trop élevée.", // nieuw, nalezen
    's.energybill.3': "Combien de gaz est-ce que nous consommons ?", // nieuw, nalezen
    'c.energybill.q': "Pourquoi ta facture est si élevée ?", // nieuw, nalezen
    'c.energybill.a': "L’hiver a été froid.", // nieuw, nalezen
    'c.energybill': "Une facture que tu ne peux pas payer ? Appelle tout de suite", // nieuw, nalezen
    'c.energybill.b': "Pour le gaz et l’électricité, tu paies une somme fixe chaque mois. Une fois par an, tu vois ce que tu as vraiment consommé. Alors on te rend de l’argent, ou tu dois payer plus. C’est trop en une fois ? Appelle tout de suite ta société d’énergie et demande si tu peux payer en plusieurs fois. La commune peut aussi t’aider gratuitement.", // nieuw, nalezen
    'c.energybill.p': "Je peux payer en plusieurs fois ?", // nieuw, nalezen
    'c.energybill.s': "Tu dois payer 400 euros de plus pour l’énergie. Tu n’as pas cette somme. Que fais-tu ?", // nieuw, nalezen
    'c.energybill.o1': "Tu appelles vite et tu demandes à payer en plusieurs fois.", // nieuw, nalezen
    'c.energybill.o2': "Tu ranges la lettre et tu n’ouvres pas la suivante.", // nieuw, nalezen
    'c.energybill.o3': "Tu empruntes vite de l’argent à quelqu’un en ligne.", // nieuw, nalezen
    'c.energybill.w': "Les sociétés acceptent souvent un paiement en plusieurs fois. Si tu attends, des frais s’ajoutent.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'u.digid': "DigiD et aides", // nieuw, nalezen
    'l.digidlogin': "Ton DigiD", // nieuw, nalezen
    'w.digid': "le DigiD (ton identifiant pour l’administration)", // nieuw, nalezen
    'w.activeren': "activer (faire en sorte que ça marche)", // nieuw, nalezen
    'w.activeringscode': "le code d’activation (il arrive dans une lettre)", // nieuw, nalezen
    'w.machtigen': "donner procuration (laisser quelqu’un faire quelque chose pour toi)", // nieuw, nalezen
    'w.loket': "le guichet (où on t’aide dans une administration)", // nieuw, nalezen
    'w.berichtenbox': "la boîte aux lettres numérique (pour lire le courrier de l’administration)", // nieuw, nalezen
    's.digidlogin.1': "Je voudrais demander un DigiD.", // nieuw, nalezen
    's.digidlogin.2': "Le code d’activation n’est pas encore arrivé.", // nieuw, nalezen
    's.digidlogin.3': "Je dois aller à quel guichet ?", // nieuw, nalezen
    'c.digidlogin.q': "Je peux utiliser ton DigiD un moment ?", // nieuw, nalezen
    'c.digidlogin.a': "Non, il est seulement à moi.", // nieuw, nalezen
    'c.digidlogin': "Besoin d’aide ? Donne procuration, ne partage pas ton DigiD", // nieuw, nalezen
    'c.digidlogin.b': "Avec DigiD, tu te connectes à l’administration, aux impôts et à ton assurance santé. La personne qui a ton DigiD peut changer tes aides et voir tes données. Ne le donne donc à personne, même pas à ta famille. Tu veux que quelqu’un t’aide ? Tu peux lui donner procuration (machtigen) : alors cette personne utilise son propre DigiD. Beaucoup de bibliothèques t’aident aussi gratuitement.", // nieuw, nalezen
    'c.digidlogin.p': "Je ne donne mon DigiD à personne.", // nieuw, nalezen
    'c.digidlogin.s': "Un ami veut remplir un formulaire pour toi et demande ton mot de passe DigiD. Que fais-tu ?", // nieuw, nalezen
    'c.digidlogin.o1': "Tu te connectes toi-même et vous le faites ensemble.", // nieuw, nalezen
    'c.digidlogin.o2': "Tu envoies le mot de passe dans un message.", // nieuw, nalezen
    'c.digidlogin.o3': "Tu l’écris sur un papier pour plus tard.", // nieuw, nalezen
    'c.digidlogin.w': "Tu gardes le contrôle de tes données, et tu as quand même de l’aide.", // nieuw, nalezen
    'l.childmoney': "Allocations familiales et aides", // nieuw, nalezen
    'w.kinderbijslag': "les allocations familiales (de l’argent pour les parents, de la SVB)", // nieuw, nalezen
    'w.kinderopvangtoeslag': "l’aide pour la garde d’enfants (pour payer une partie des frais)", // nieuw, nalezen
    'w.kwartaal': "le trimestre (trois mois)", // nieuw, nalezen
    'w.schatten': "estimer (dire à peu près combien)", // nieuw, nalezen
    'w.stopzetten': "arrêter (une aide ou un abonnement)", // nieuw, nalezen
    'w.ouders': "les parents", // nieuw, nalezen
    's.childmoney.1': "Est-ce que j’ai droit à une aide ?", // nieuw, nalezen
    's.childmoney.2': "Je voudrais demander les allocations familiales.", // nieuw, nalezen
    's.childmoney.3': "Mon revenu a augmenté.", // nieuw, nalezen
    'c.childmoney.q': "Combien gagnez-vous cette année ?", // nieuw, nalezen
    'c.childmoney.a': "Je ne sais pas exactement. Je l’estime.", // nieuw, nalezen
    'c.childmoney': "Plus de revenus ? Signale-le, sinon tu devras rembourser", // nieuw, nalezen
    'c.childmoney.b': "Une aide (toeslag) aide à payer par exemple le loyer, l’assurance santé ou la garde d’enfants. Le montant dépend de ton revenu et des personnes qui habitent avec toi. Tu vas gagner plus, ou quelqu’un vient habiter chez toi ? Signale-le dans les quatre semaines, sinon tu devras peut-être rembourser beaucoup plus tard. Les allocations familiales, c’est autre chose : tu les demandes à la SVB, et elles ne dépendent pas de ton revenu. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.childmoney.p': "Je voudrais signaler mon nouveau revenu.", // nieuw, nalezen
    'c.childmoney.s': "Tu vas travailler plus d’heures. Tu reçois une aide au loyer. Que fais-tu ?", // nieuw, nalezen
    'c.childmoney.o1': "Tu signales tout de suite ton nouveau revenu.", // nieuw, nalezen
    'c.childmoney.o2': "Tu attends une lettre des impôts.", // nieuw, nalezen
    'c.childmoney.o3': "Tu le signales à la fin de l’année.", // nieuw, nalezen
    'c.childmoney.w': "Alors le montant est de nouveau juste, et tu n’as pas une grosse facture plus tard.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'u.safehome': "En sécurité à la maison", // nieuw, nalezen
    'l.homesafe': "Quand la maison n’est pas sûre", // nieuw, nalezen
    'w.ruzie': "la dispute", // nieuw, nalezen
    'w.slaan': "frapper", // nieuw, nalezen
    'w.verbieden': "interdire (dire que quelque chose n’est pas permis)", // nieuw, nalezen
    'w.opsluiten': "enfermer quelqu’un", // nieuw, nalezen
    'w.huilen': "pleurer", // nieuw, nalezen
    'w.huiselijkgeweld': "la violence domestique (violence de ton partenaire ou de ta famille)", // nieuw, nalezen
    's.homesafe.1': "J’ai peur de rentrer à la maison.", // nieuw, nalezen
    's.homesafe.2': "Ce n’est pas ma faute.", // nieuw, nalezen
    's.homesafe.3': "Est-ce que je peux parler à quelqu’un ?", // nieuw, nalezen
    'c.homesafe.q': "Tout va bien à la maison ?", // nieuw, nalezen
    'c.homesafe.a': "Non, pas bien. Je voudrais parler.", // nieuw, nalezen
    'c.homesafe': "Pas en sécurité chez toi ? Veilig Thuis écoute, jour et nuit", // nieuw, nalezen
    'c.homesafe.b': "Frapper, menacer, enfermer quelqu’un ou lui prendre son argent, ce n’est jamais permis, même par ton partenaire ou ta famille. Ce n’est pas ta faute. Tu peux appeler Veilig Thuis gratuitement, jour et nuit : 0800-2000. Tu n’as pas besoin de dire ton nom. Il y a un danger maintenant ? Appelle le 112.", // nieuw, nalezen
    'c.homesafe.p': "J’ai besoin d’aide. Je ne suis pas en sécurité.", // nieuw, nalezen
    'c.homesafe.s': "Une amie te raconte que son partenaire la frappe. Que fais-tu ?", // nieuw, nalezen
    'c.homesafe.o1': "Tu écoutes, et tu lui parles de Veilig Thuis.", // nieuw, nalezen
    'c.homesafe.o2': "Tu dis que c’est une affaire privée.", // nieuw, nalezen
    'c.homesafe.o3': "Tu vas voir son partenaire et tu te fâches.", // nieuw, nalezen
    'c.homesafe.w': "C’est elle qui décide. Tu l’aides en écoutant et en sachant où trouver de l’aide. Toi aussi, tu peux appeler pour un conseil.", // nieuw, nalezen
    'l.safehelp': "Trouver de l’aide", // nieuw, nalezen
    'w.wijkteam': "l’équipe de quartier (elle aide gratuitement pour des problèmes à la maison)", // nieuw, nalezen
    'w.maatschappelijkwerker': "l’assistant social, l’assistante sociale", // nieuw, nalezen
    'w.opvang': "le refuge (un endroit sûr pour quelque temps)", // nieuw, nalezen
    'w.scheiding': "le divorce, la séparation", // nieuw, nalezen
    'w.aangiftedoen': "porter plainte (à la police)", // nieuw, nalezen
    'w.steunen': "soutenir", // nieuw, nalezen
    's.safehelp.1': "Cette conversation est secrète ?", // nieuw, nalezen
    's.safehelp.2': "Je veux porter plainte.", // nieuw, nalezen
    's.safehelp.3': "Où est-ce que je peux dormir cette nuit ?", // nieuw, nalezen
    'c.safehelp.q': "Vous voulez que quelqu’un vienne avec vous ?", // nieuw, nalezen
    'c.safehelp.a': "Oui, s’il vous plaît. Je préfère y aller avec quelqu’un.", // nieuw, nalezen
    'c.safehelp': "Peur pour ton titre de séjour ? Demande d’abord conseil", // nieuw, nalezen
    'c.safehelp.b': "Certaines personnes restent avec un partenaire violent parce que leur titre de séjour dépend de lui. Pour les victimes de violence domestique, il y a des règles spéciales : parfois, tu peux avoir ton propre titre. Ne laisse donc personne te faire peur avec ça. Demande à Veilig Thuis ou à un avocat ce qui vaut pour toi. Un refuge peut te donner un endroit sûr pour dormir, aussi avec tes enfants. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au Juridisch Loket.", // nieuw, nalezen
    'c.safehelp.p': "Est-ce que je peux parler à un avocat ?", // nieuw, nalezen
    'c.safehelp.s': "Quelqu’un à la maison dit : « Si tu pars, on te renverra du pays. » Que fais-tu ?", // nieuw, nalezen
    'c.safehelp.o1': "Tu demandes à Veilig Thuis ou à un avocat si c’est vrai.", // nieuw, nalezen
    'c.safehelp.o2': "Tu le crois et tu n’en parles plus.", // nieuw, nalezen
    'c.safehelp.o3': "Tu donnes ton passeport, pour que ça reste calme.", // nieuw, nalezen
    'c.safehelp.w': "Une menace, ce n’est pas la loi. Une personne qui connaît les règles peut te dire ce que tu peux faire.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'u.alert': "En cas d’urgence", // nieuw, nalezen
    'l.nlalert': "Une alerte sur ton téléphone", // nieuw, nalezen
    'w.nlalert': "le NL-Alert (une alerte du gouvernement sur ton téléphone)", // nieuw, nalezen
    'w.binnenblijven': "rester à l’intérieur", // nieuw, nalezen
    'w.nieuws': "les informations, les nouvelles", // nieuw, nalezen
    'w.evacueren': "évacuer (quitter une zone dangereuse)", // nieuw, nalezen
    'w.ramp': "la catastrophe", // nieuw, nalezen
    'w.overstroming': "l’inondation", // nieuw, nalezen
    's.nlalert.1': "Restez à l’intérieur et fermez les fenêtres.", // nieuw, nalezen
    's.nlalert.2': "Que dit le message ?", // nieuw, nalezen
    's.nlalert.3': "Préviens aussi les voisins.", // nieuw, nalezen
    'c.nlalert.q': "Mon téléphone fait beaucoup de bruit. C’est quoi ?", // nieuw, nalezen
    'c.nlalert.a': "C’est un NL-Alert. Lis le message.", // nieuw, nalezen
    'c.nlalert': "Un NL-Alert dit ce qui se passe et ce que tu dois faire", // nieuw, nalezen
    'c.nlalert.b': "Il y a un danger près de toi, par exemple la fumée d’un grand incendie ? Alors ton téléphone fait un bruit fort et montre un message : un NL-Alert. Il dit ce qui se passe et ce que tu dois faire. Fais-le tout de suite, et aide les gens qui ne peuvent pas le lire. Parfois, c’est un test : alors le message dit que tu n’as rien à faire.", // nieuw, nalezen
    'c.nlalert.p': "Qu’est-ce qu’on doit faire maintenant ?", // nieuw, nalezen
    'c.nlalert.s': "Tu reçois un NL-Alert, mais tu ne comprends pas le néerlandais. Que fais-tu ?", // nieuw, nalezen
    'c.nlalert.o1': "Tu demandes vite à quelqu’un, ou tu le traduis.", // nieuw, nalezen
    'c.nlalert.o2': "Tu le fermes, parce que c’est sûrement de la publicité.", // nieuw, nalezen
    'c.nlalert.o3': "Tu appelles le 112 pour demander ce que ça veut dire.", // nieuw, nalezen
    'c.nlalert.w': "Le message peut être important pour ta sécurité. Le 112 sert seulement quand quelqu’un a besoin d’aide tout de suite.", // nieuw, nalezen
    'l.emergencykit': "De quoi tenir trois jours", // nieuw, nalezen
    'w.noodpakket': "le kit d’urgence (des choses pour quand il n’y a plus de courant ou d’eau)", // nieuw, nalezen
    'w.stroomuitval': "la panne de courant", // nieuw, nalezen
    'w.radio': "la radio", // nieuw, nalezen
    'w.deken': "la couverture", // nieuw, nalezen
    'w.houdbaar': "qui se conserve longtemps", // nieuw, nalezen
    'w.powerbank': "la batterie externe (elle charge ton téléphone sans prise)", // nieuw, nalezen
    's.emergencykit.1': "Il n’y a plus de courant.", // nieuw, nalezen
    's.emergencykit.2': "Tu as une lampe de poche ?", // nieuw, nalezen
    's.emergencykit.3': "Nous avons de l’eau pour trois jours.", // nieuw, nalezen
    'c.emergencykit.q': "Tu as un kit d’urgence à la maison ?", // nieuw, nalezen
    'c.emergencykit.a': "Oui, avec de l’eau, à manger et une radio.", // nieuw, nalezen
    'c.emergencykit': "De l’eau et à manger pour trois jours", // nieuw, nalezen
    'c.emergencykit.b': "Le gouvernement demande à tout le monde de pouvoir tenir trois jours sans courant ou sans eau. Rassemble chez toi : de l’eau (trois litres par personne et par jour), de la nourriture qui se conserve, une lampe de poche, une radio à piles, des couvertures chaudes et un peu d’argent liquide. Tu ne dois pas tout acheter en une fois. Décide aussi avec ta famille où vous vous retrouvez.", // nieuw, nalezen
    'c.emergencykit.p': "On a assez d’eau à la maison ?", // nieuw, nalezen
    'c.emergencykit.s': "Tu veux faire un kit d’urgence, mais tu as peu d’argent. Que fais-tu ?", // nieuw, nalezen
    'c.emergencykit.o1': "Tu commences par l’eau et tu achètes une chose par semaine.", // nieuw, nalezen
    'c.emergencykit.o2': "Tu empruntes de l’argent et tu achètes tout cette semaine.", // nieuw, nalezen
    'c.emergencykit.o3': "Tu ne fais rien, parce que ça n’arrive jamais ici.", // nieuw, nalezen
    'c.emergencykit.w': "Souvent, tu as déjà beaucoup de choses chez toi. Chaque petit pas aide.", // nieuw, nalezen
  },
};

export default t;
