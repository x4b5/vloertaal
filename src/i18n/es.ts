import type { HelpLanguageSource } from './types';

const lang: HelpLanguageSource = {
  code: 'es',
  name: 'Spanish',
  nativeName: 'Español',
  dir: 'ltr',
  reviewed: false,
  ui: {
    theme: 'Apariencia',
    themeAuto: 'Automático',
    themeSand: 'Arena', // nieuw, nalezen // nagelezen AI 28 nov
    themeHarbour: 'Puerto', // nieuw, nalezen // nagelezen AI 28 nov
    themeWorkwear: 'Chaqueta de trabajo', // nieuw, nalezen // nagelezen AI 28 nov
    themeDark: 'Oscuro',
    voice: 'Voz en neerlandés',
    voiceAuto: 'Automática',
    voiceHint: 'Toca 🔊 para escuchar. Las voces de Vloertaal suenan igual en todos los teléfonos; las demás vienen de tu teléfono.',
    voiceNone: 'Este dispositivo no tiene voz en neerlandés. Puedes añadir una en los ajustes del teléfono (Texto a voz).',
    appTagline: 'Neerlandés para el trabajo',
    chooseLanguage: 'Elige tu idioma de ayuda',
    englishOnly: 'Solo inglés',
    beta: 'Traducción aún sin revisar', // nieuw, nalezen // nagelezen AI 28 nov
    dayStreak: { one: 'día seguido', many: 'días seguidos', other: 'días seguidos' },
    streakStarted: '¡Empezaste una racha de días! Vuelve mañana.',
    streakGrew: { one: '¡{n} día seguido! Sigue así.', many: '¡{n} días seguidos! Sigue así.', other: '¡{n} días seguidos! Sigue así.' },
    start: 'Empezar',
    practice: 'Practicar otra vez',
    locked: 'Primero termina la lección anterior',
    newWord: 'Palabra nueva',
    tapToHear: 'Toca para escuchar',
    sayItAloud: 'Dilo en voz alta.', // nieuw, nalezen // nagelezen AI 28 nov
    speakSayInDutch: 'Dilo en neerlandés.', // nieuw, nalezen // nagelezen AI 15 dec
    sayItQuietly: 'Dilo bajito o en tu cabeza.', // nieuw, nalezen // nagelezen AI 28 nov
    whatDoesThisMean: '¿Qué significa esto?',
    snapQuestion: '¿Lo entiendes?', // nieuw, nalezen // nagelezen AI 28 nov
    snapYes: 'Sí, vale.', // nieuw, nalezen // nagelezen AI 28 nov
    snapGoodAsk: '¡Haces bien en preguntar!', // nieuw, nalezen // nagelezen AI 15 dec
    snapRight: '¡Bien entendido!', // nieuw, nalezen // nagelezen AI 28 nov
    snapAskBetter: '¿Ves? Era mejor preguntar.', // nieuw, nalezen // nagelezen AI 28 nov
    whichOneIs: '¿Cuál es “{word}”?',
    mixLesson: 'Repaso mixto',
    whatDoYouHear: '¿Qué oyes?',
    buildSentence: 'Forma esta frase en neerlandés',
    typeWhatYouHear: 'Escribe lo que oyes',
    check: 'Comprobar',
    continue: 'Seguir',
    correct: '¡Muy bien!',
    almost: 'Correcto, pero cuidado con la ortografía',
    incorrect: 'No del todo',
    correctAnswer: 'Respuesta correcta',
    rightAnswerIs: 'La respuesta correcta es:', // nieuw, nalezen // nagelezen AI 28 nov
    bestAnswerIs: 'La mejor respuesta es:', // nieuw, nalezen // nagelezen AI 28 nov
    yourAnswer: 'Tu respuesta',
    inARow: '{n} seguidas',
    cantListen: 'Ahora no puedo escuchar',
    learnWriting: 'También quiero aprender a escribir',
    learnWritingHint: 'Activado: escribe con letras las palabras que oyes. Desactivado: elige la palabra escrita que oyes.',
    tagRepeat: 'Otra vez',
    readAloud: 'Leer en voz alta', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    lessonComplete: '¡Lección terminada!',
    phrasebook: 'Frases de emergencia',
    phrasebookHint: 'Toca una frase para escucharla. También puedes mostrar la pantalla a un compañero.',
    whoToCall: '¿Problemas en el trabajo? Quién puede ayudar',
    who112: 'Emergencia: peligro de muerte, incendio o un delito que está pasando ahora.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    whoLegal: 'Consejo gratis sobre tu contrato, tu sueldo o un despido.',
    whoInspection: 'Denuncia trabajo peligroso, un sueldo demasiado bajo o explotación. Puedes hacerlo de forma anónima.',
    whoFairwork: 'Te explotan en el trabajo, o crees que te explotan.',
    who113: 'Piensas en quitarte la vida o te preocupa alguien. Gratis, de día y de noche.', // nieuw, nalezen // nagelezen AI 28 nov
    whoVeiligThuis: 'Violencia o abuso en casa, contra ti o contra otra persona. Gratis, también sin dar tu nombre.', // nieuw, nalezen // nagelezen AI 28 nov
    settings: 'Ajustes',
    helpLanguage: 'Idioma de ayuda',
    resetProgress: 'Borrar mi progreso',
    resetConfirm: '¿Borrar todo el progreso en este dispositivo?',
    audioUnavailable: 'El sonido no está disponible en este dispositivo.',
    slow: 'Despacio',
    completeChat: 'Completa la conversación',
    meaning: 'Significado',
    navRoute: 'Lecciones',
    navWords: 'Ayuda',
    rightFirstTime: 'Bien a la primera',
    newWords: 'Palabras nuevas',
    wordsLearnedN: { one: '{n} palabra aprendida', many: '{n} palabras aprendidas', other: '{n} palabras aprendidas' },
    practiseMistakes: { one: 'Practica los errores · queda {n}', many: 'Practica los errores · quedan {n}', other: 'Practica los errores · quedan {n}' },
    quitHint: 'Tus respuestas de esta lección no se guardan.',
    keepGoing: 'Seguir',
    stopLesson: 'Parar la lección',
    stopToets: 'Parar la prueba', // nieuw, nalezen
    toetsQuitHint: 'Tus respuestas de esta prueba no se guardan.', // nieuw, nalezen
    fullVersion: 'Versión completa',
    unlockFull: 'Desbloquea la versión completa',
    unlockHint: 'Con el código se abren todas las lecciones. El código es gratis. ¿Aún no tienes código? Pregunta a tu profesor o a tu orientador, o escríbenos un correo:',
    codeNotFull: 'Este código no abre la versión completa. Pide un código nuevo.',
    password: 'Código',
    enterPassword: 'Escribe el código',
    wrongPassword: 'Ese código no es correcto. Inténtalo otra vez.',
    unlock: 'Desbloquear',
    sector: 'Tu trabajo',
    chooseSector: '¿En qué sector trabajas?', // nieuw, nalezen
    // nagelezen (2e lezing) (land: Nederland of België)
    countryTitle: '¿En qué país trabajas?',
    countryHint: 'Así recibes las palabras y los consejos de ese país.', // nieuw, nalezen (taal: woorden en tips, 9 nov 2026) // nagelezen AI 28 nov
    onePhoneTitle: 'Lo que aprendes solo está en este teléfono.', // nieuw, nalezen (één telefoon, 20 nov 2026) // nagelezen AI 28 nov
    onePhoneText: 'Usa siempre este teléfono.', // nieuw, nalezen (één telefoon, 20 nov 2026) // nagelezen AI 28 nov
    countryNl: 'Países Bajos',
    countryBe: 'Bélgica (Flandes)',
    tipsNote: 'Estos consejos son sobre el trabajo en los Países Bajos. Información general, no asesoramiento legal.',
    sectorHint: 'Las lecciones para tu trabajo van primero. Puedes cambiarlo más tarde en Ajustes.',
    otherSectors: 'Otros sectores',
    reviewToday: 'Repaso de hoy',
    reviewTodayN: { one: '{n} palabra para practicar otra vez · unos minutos', many: '{n} palabras para practicar otra vez · unos minutos', other: '{n} palabras para practicar otra vez · unos minutos' },
    notSureYet: 'Todavía no lo sé',
    lifeChoice: 'Aprendo para la vida diaria', // nieuw, nalezen
    homeTitle: '¿Dónde vives?',
    homeHint: 'Así recibes las lecciones sobre vivienda, salud y dinero de ese lugar.', // nieuw, nalezen
    borderNote: 'Vives y trabajas en países distintos. Para ti esto puede ser diferente. Pide consejo gratis en el GrensInfoPunt.', // nieuw, nalezen
    sectorLogistics: 'Logística',
    sectorConstruction: 'Construcción',
    sectorProduction: 'Producción',
    sectorCare: 'Cuidados',
    sectorHospitality: 'Restaurantes y bares', // nieuw, nalezen // nagelezen AI 15 dec
    sectorRetail: 'Tienda y supermercado', // nieuw, nalezen // nagelezen AI 28 nov
    sectorCleaning: 'Limpieza',
    sectorHorticulture: 'Horticultura', // nieuw (30 okt 2026), nagelezen (2e lezing)
    sectorTechnical: 'Técnica', // nieuw (30 okt 2026), nalezen // nagelezen AI 28 nov
    sectorGarage: 'Taller mecánico', // nieuw (30 okt 2026), nalezen // nagelezen AI 28 nov
    sound: 'Sonido',
    soundOn: 'Con sonido',
    withoutSound: 'Sin sonido',
    quietHint: 'Sin sonido, las lecciones no tienen preguntas de escuchar y nada suena solo. Toca 🔊 para oír una palabra, por ejemplo con auriculares.',
    soundOffToast: 'Sin sonido. Puedes activar el sonido en Ajustes.',
    soundOffLesson: 'Sin sonido, solo en esta lección.', // nieuw, nalezen
    noInternetSound: 'Sin internet: el sonido no funciona ahora.', // nieuw, nalezen // nagelezen AI 28 nov
    stillToDo: 'Pendiente para hoy',
    streakStopped: { one: 'Tu racha terminó en {n} día. Empieza otra vez hoy.', many: 'Tu racha terminó en {n} días. Empieza otra vez hoy.', other: 'Tu racha terminó en {n} días. Empieza otra vez hoy.' },
    recordN: { one: 'Tu récord: {n} día', many: 'Tu récord: {n} días', other: 'Tu récord: {n} días' },
    welcomeBack: '¡Qué bien verte de nuevo!', // nieuw, nalezen
    welcomeBackLine: 'Nos alegra que estés aquí. Lo que has aprendido no se pierde.', // nieuw, nalezen
    workWeek: 'Tu semana de trabajo',
    freeDaysN: { one: 'Días libres: {n}. Si te saltas un día, tu racha sigue.', many: 'Días libres: {n}. Si te saltas un día, tu racha sigue.', other: 'Días libres: {n}. Si te saltas un día, tu racha sigue.' },
    restDay: 'Día libre',
    tier3: '3 días seguidos',
    tier7: '1 semana seguida',
    tier14: '2 semanas seguidas',
    tier30: '1 mes seguido',
    reviewDone: 'Listo por hoy',
    tomorrowN: { one: 'Mañana: {n} palabra', many: 'Mañana: {n} palabras', other: 'Mañana: {n} palabras' },
    firstWordsTomorrow: 'Mañana vuelven tus primeras palabras',
    extraRound: 'Ronda extra',
    reviewFirstHint: 'Primero repasa. Así recuerdas más.', // nieuw, nalezen // nagelezen AI 28 nov
    wordsStrongerN: { one: '{n} palabra mejor aprendida', many: '{n} palabras mejor aprendidas', other: '{n} palabras mejor aprendidas' }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    noMistakes: 'Sin errores',
    nextUp: 'Siguiente',
    installTitle: 'Pon Vloertaal en tu pantalla de inicio',
    installHint: 'Así se abre como una app, también sin internet.',
    installAdd: 'Añadir a la pantalla de inicio',
    iosStep1: 'Toca Compartir',
    iosStep2: 'Toca “Añadir a pantalla de inicio”',
    iosStep3: '¡Listo!',
    backupTitle: 'Guarda tu progreso',
    backupHint: 'Tu progreso solo está en este teléfono. Guárdalo como archivo, por ejemplo para un teléfono nuevo.',
    backupSave: 'Descargar',
    backupLoad: 'Recuperar',
    backupBad: 'Este no es un archivo de Vloertaal.',
    backupAsk: '¿Añadir este archivo a tu progreso, o reemplazar tu progreso?',
    backupMerge: 'Juntar',
    backupReplace: 'Reemplazar',
    backupBack: 'Tu progreso ha vuelto.',
    backupNothingNew: 'Nada nuevo: esto ya estaba en tu teléfono.',
    cancel: 'Cancelar',
    myWordsTitle: 'Mis palabras', // nieuw, nalezen
    myWordsEmpty: 'Después de tu primera lección, aquí verás tus palabras.', // nieuw, nalezen
    wordNew: 'Nuevas', // nieuw, nalezen
    wordAlmost: 'Casi', // nieuw, nalezen
    wordSure: 'Seguras', // nieuw, nalezen
    remindTitle: 'Recuérdamelo cada día',
    remindEvent: 'Hora de tu neerlandés (10 minutos)',
    remindHint: 'El calendario de tu teléfono te lo recuerda. No nos llega nada.',
    calTitle: 'Ponlo en tu calendario', // nieuw, nalezen
    calStep1: 'Se abre tu calendario', // nieuw, nalezen
    calStep2: 'Toca Guardar', // nieuw, nalezen
    calStep3: 'Vuelve a Vloertaal', // nieuw, nalezen
    calOpen: 'Abrir mi calendario', // nieuw, nalezen
    remindBefore: 'Antes del trabajo',
    remindAfter: 'Después del trabajo',
    remindOwn: 'Otra hora',
    remindAdd: 'Añadir a mi calendario',
    remindAdded: 'Abre el archivo para añadirlo a tu calendario.',
    remindAddedAsk: '¿Añadido? Entonces lo verás en tu calendario.', // nieuw, nalezen // nagelezen AI 28 nov
    navAbout: 'Sobre la app',
    tagMeaning: 'Significado',
    tagPick: 'Elige',
    tagListen: 'Escucha',
    tagType: 'Escribe',
    tagMatch: 'Parejas',
    tagBuild: 'Frase',
    tagChat: 'Conversación', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    tagSituation: 'Situación',
    tagTip: 'Consejo',
    more: 'Más',
    less: 'Menos',
    daysUnit: { one: 'día', many: 'días', other: 'días' },
    wordsUnit: { one: 'palabra', many: 'palabras', other: 'palabras' },
    countTitle: 'Contar de forma anónima',
    countHint: 'La app cuenta cuántas veces se hacen las lecciones y, más o menos, cuánto tiempo duran. Y si la app tiene algún error. Sin nombre, sin cuenta, sin seguimiento.', // fout-zin nieuw, nalezen // nagelezen AI 28 nov
    certificate: 'Certificado',
    myCertificates: 'Mis certificados',
    certsEmpty: 'Termina todas las lecciones de una unidad. Entonces recibes un certificado.',
    certEarned: '¡Certificado conseguido!',
    certEarnedHint: 'Terminaste todas las lecciones de esta unidad.',
    certView: 'Ver',
    certLater: 'Más tarde',
    certPrint: 'Imprimir o guardar como PDF',
    certSaved: 'La imagen está guardada.',
    certNameHint: 'Solo se queda en este teléfono. Puedes dejarlo vacío.',
    certChangeName: 'Cambiar nombre',
    certPractice: 'Certificado de práctica, no es un diploma oficial',
    resumeLesson: 'Seguir la lección',
    restartLesson: 'Empezar de nuevo',
    restartAsk: '¿Seguro? Lo que hiciste en esta lección se borrará.', // nieuw, nalezen
    reportLabel: 'Avisar de algo', // nieuw, nalezen
    reportAsk: '¿Has visto un error? Envíanos un correo. Puedes escribir en tu idioma. El lugar de la lección ya está incluido.', // nieuw, nalezen
    reportWrite: 'Escribir un correo', // nieuw, nalezen
    reportSwitchOn: 'El botón Avisar está activado en las lecciones. Toca para desactivarlo', // nieuw, nalezen
    reportSwitchOff: 'El botón Avisar está desactivado. Toca para activarlo', // nieuw, nalezen
    quitKept: 'Tu progreso se guarda. Puedes seguir más tarde.',
    bestAnswer: 'Mejor respuesta',
    inReview: 'en revisión',
    today: 'Hoy',
    playAgain: 'Escuchar otra vez',
    daysUnitOne: 'día',
    wordsUnitOne: 'palabra',
    wordsLearnedOne: '{n} palabra aprendida',
    tomorrowOne: 'Mañana: {n} palabra',
    wordsStrongerOne: '{n} palabra mejor aprendida', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    recordOne: 'Tu récord: {n} día',
    streakStoppedOne: 'Tu racha terminó en {n} día. Empieza otra vez hoy.',
    letterTiles: 'Letras',
    useKeyboard: 'Teclado',
    skippedN: { one: '{n} saltada, no cuenta', many: '{n} saltadas, no cuentan', other: '{n} saltadas, no cuentan' },
    stampLater: 'Volverá más tarde', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    stampDone: 'Hecho',
    chooseNext: 'Elige tu próximo tema',
    recommended: 'Recomendado',
    ownWorkLine: 'Tu trabajo:', // nieuw, nalezen
    allTopics: 'Todos los temas',
    topicsOrder: 'Mostrar los temas',
    privacyLink: 'Leer la declaración de privacidad (en neerlandés)', // nieuw, nalezen // nagelezen AI 28 nov
    routeTitle: '¿Qué quieres aprender?', // nieuw, nalezen // nagelezen AI 28 nov
    routeLearn: 'Aprender neerlandés para el trabajo, y cómo funciona el trabajo aquí', // nieuw, nalezen // nagelezen AI 28 nov
    routeRules: 'Ya hablo neerlandés: solo las reglas del trabajo', // nieuw, nalezen // nagelezen AI 28 nov
    routeLearnShort: 'Aprender neerlandés', // nieuw, nalezen // nagelezen AI 28 nov
    switchTitle: '¿Cambiar a Werkregels?', // nieuw, nalezen // nagelezen AI 28 nov
    switchDutch: 'Todo estará en neerlandés. Tu idioma de ayuda se desactiva.', // nieuw, nalezen // nagelezen AI 15 dec
    switchReview: 'Hasta que vuelvas, repasas reglas, no palabras.', // nieuw, nalezen // nagelezen AI 28 nov
    switchKept: 'Tu progreso se queda guardado. Puedes volver desde aquí.', // nieuw, nalezen // nagelezen AI 28 nov
    switchGo: 'Sí, ir a Werkregels', // nieuw, nalezen // nagelezen AI 28 nov
    byTheme: 'Por tema',
    inOrder: 'En orden',
    searchTopics: 'Buscar una palabra o un tema', // nieuw, nalezen
    searchNone: 'No hay ningún tema con esta palabra.', // nieuw, nalezen // nagelezen AI 28 nov
    lessonsUnit: { one: 'lección', many: 'lecciones', other: 'lecciones' },
    lessonsUnitOne: 'lección',
    topicsUnit: { one: 'tema', many: 'temas', other: 'temas' },
    topicsUnitOne: 'tema',
    allTopicsDone: 'Terminaste todos los temas. ¡Muy bien!',
    // Speaking practice
    tagSpeak: 'Habla',
    speakPrompt: 'Escucha y luego dilo',
    tapToSpeak: 'Toca y habla',
    stopRecording: 'Parar',
    micPrivacy: "Nadie más te oye. No se envía nada.", // nieuw, nalezen // nagelezen AI 28 nov
    micUnavailable: 'Micrófono apagado. Dilo ahora en voz alta y luego sigue.',
    cantSpeak: 'Ahora no puedo hablar',
    soundsSame: 'Suena igual',
    sayAgain: 'Dilo otra vez',
    hearMine: 'Escúchate', // nieuw, nalezen // nagelezen AI 28 nov
    recordYourself: 'Grábate', // nieuw, nalezen // nagelezen AI 15 dec
    thenNow: 'Antes y ahora', // nieuw, nalezen // nagelezen AI 28 nov
    thenNowFirst: 'Tu primer intento: {date}', // nieuw, nalezen // nagelezen AI 28 nov
    sayTogether: "Dilo a la vez", // nieuw, nalezen // nagelezen AI 28 nov
    chorusHint: "Dilo al mismo tiempo que la voz. No se graba nada.", // nieuw, nalezen // nagelezen AI 28 nov
    chorusAlone: "Ahora solo tú", // nieuw, nalezen // nagelezen AI 28 nov
    speakBrave: "Los errores son parte de aprender. ¿No te entienden? Dilo otra vez.", // nieuw, nalezen // nagelezen AI 28 nov
    speakBrave2: "¿Te dan nervios? Es normal. Dilo de todos modos.", // nieuw, nalezen // nagelezen AI 15 dec
    speakBrave3: "No tienes que decirlo perfecto. Solo inténtalo.", // nieuw, nalezen // nagelezen AI 28 nov
    reasonTitle: "¿Por qué aprendes neerlandés?", // nieuw, nalezen // nagelezen AI 28 nov
    reasonHint: "Elige lo que va contigo.", // nieuw, nalezen // nagelezen AI 15 dec
    reasonOwnLabel: "O escribe tu propia razón:", // nieuw, nalezen // nagelezen AI 15 dec
    reasonDone: "Listo", // nieuw, nalezen // nagelezen AI 28 nov
    reasonWork: "Hacer bien mi trabajo", // nieuw, nalezen // nagelezen AI 28 nov
    reasonKids: "Mis hijos", // nieuw, nalezen // nagelezen AI 28 nov
    reasonColleagues: "Hablar con mis compañeros", // nieuw, nalezen // nagelezen AI 28 nov
    reasonArrange: "Arreglar las cosas por mi cuenta", // nieuw, nalezen // nagelezen AI 15 dec
    reasonJob: "Un trabajo mejor", // nieuw, nalezen // nagelezen AI 28 nov
    reasonHome: "Sentirme en casa en los Países Bajos", // nieuw, nalezen // nagelezen AI 28 nov
    speakMe: 'Yo',
    speakingPractice: 'Practicar a hablar',
    speakingHint: "Di palabras en voz alta y compara. Nadie más te oye: no se envía nada. Tu primera grabación de una frase se queda en tu teléfono, para comparar más tarde.", // nieuw, nalezen // nagelezen AI 28 nov
    savingOffline: 'Guardando…',
    savedOffline: 'Guardado sin conexión',
    offlineNoSpace: 'No hay espacio suficiente en este teléfono. Quita un tema guardado o libera espacio.',
    offlineFailed: 'No se pudo guardar. Revisa tu internet e inténtalo otra vez.',
    pocketCard: 'Tarjeta de bolsillo',
    pocketSave: 'Guardar como imagen',
    textSize: 'Tamaño del texto',
    textNormal: 'Normal',
    textLarge: 'Grande',
    textXl: 'Muy grande',
    showEnglish: 'Mostrar también el inglés',
    genderTitle: '¿Mujer u hombre?',
    genderHint: 'Así tu idioma te habla de la forma correcta.',
    genderWoman: 'Mujer',
    genderMan: 'Hombre',
    genderNone: 'Prefiero no decirlo',
    langGuessYes: 'Sí',
    langGuessOther: 'Otro idioma',
    langGuessDutch: 'Ya hablo algo de neerlandés', // nieuw, nalezen
    settingsLangMe: 'Idioma y yo',
    settingsLessons: 'Lecciones',
    waybillRules: 'Reglas', // nieuw, nalezen
    waybillStreak: 'Racha más larga', // nieuw, nalezen
    settingsPhone: 'Este teléfono',
    settingOn: 'Activado',
    settingOff: 'Desactivado',
    sectorGroupMake: 'Producir y mover',
    sectorGroupCare: "Cuidados, niños y animales", // nieuw, nalezen // nagelezen AI 15 dec
    sectorGroupShop: 'Comercio, hostelería y ocio', // nieuw, nalezen // nagelezen AI 15 dec
    sectorGroupBuild: 'Construcción y técnica', // nieuw (30 okt 2026), nalezen // nagelezen AI 28 nov
    voiceWoman: 'Voz de mujer',
    voiceMan: 'Voz de hombre',
    writingPick: 'Elige la palabra',
    settingWriting: 'Escribir',
    settingKeepLessons: 'Guardar las lecciones en este teléfono',
    settingKeepLessonsHint: 'El tema que aprendes ahora se guarda en este teléfono, así también funciona sin internet. Cuando terminas un tema, se borra del teléfono.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    otherTopicLink: 'Otro tema',
    remindAsk: '¿Te lo recordamos cada día?',
    remindYes: 'Sí, después del trabajo',
    remindNo: 'No, gracias',
    remindPickTime: '¿Cuándo te lo recordamos?',
    certSaveShare: 'Guardar o compartir',
    pauseTitle: 'Pausa',
    back: 'Atrás',
    quitLesson: 'Salir de la lección',
    playAudio: 'Reproducir',
    scrollDown: 'Bajar',
    lessonProgress: 'Progreso de la lección',
    mainMenu: 'Menú principal',
    spaceKey: 'Espacio',
    langNotOnPhone: 'Este idioma aún no está en este teléfono. Conéctate a internet para cambiarlo.',
    /* G4 r4b: the reminder's own time ("Kies zelf"). */
    remindChooseOwn: 'Elige tú una hora',
    gateWho: 'Tu profesor, tu orientador o tu empresa te da el código.',
    gateTrust: 'Sin cuenta. Sin nombre. Todo se queda en este teléfono.',
    codeAccepted: 'Código aceptado',
    startFree: '¿No tienes código? Empieza con las primeras lecciones',
    bramHello: 'Qué bien verte.',
    bramBack: 'Qué bien que vuelvas. Sigamos.',
    bramRested: 'Ayer fue tu día libre. Tu racha sigue.',
    bramDueN: { one: 'Hoy toca repetir {n} palabra.', many: 'Hoy toca repetir {n} palabras.', other: 'Hoy toca repetir {n} palabras.' },
    bramDueOne: 'Hoy toca repetir {n} palabra.',
    bramDayN: 'Día {n} de tu racha.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    bramDone: 'Listo por hoy. Hasta mañana.',
    bramPerfect: 'Muy bien. Conoces estas palabras.',
    bramGood: 'Buen trabajo. Paso a paso.',
    bramHard: 'Qué bien que hayas practicado. Las palabras difíciles vuelven.',
    bramReview: 'Bien. Repetir te ayuda a recordar.',
    bramIntro: 'Soy Bram, tu compañero.',
    bramIntroHello: 'Hola, soy Bram.',
    showDutch: 'Ver en neerlandés',
    showAnswers: 'Mostrar las respuestas', // nieuw, nalezen // nagelezen AI 28 nov
    lastUpdated: 'Última actualización: {date}',
    /* G4 b3 */
    buildListen: 'Escucha y forma la frase',
    chatWhichQuestion: '¿Qué pregunta va con esta respuesta?',
    reviewWaiting: 'Esperan {n} palabras más. Vuelven en los próximos días.',
    factTitle: '¿Sabías que…?',
    fact3: { m: 'No estás solo: más de 3 millones de adultos en los Países Bajos tienen dificultades para leer, hacer cuentas o usar el ordenador. Practicar ayuda.', f: 'No estás sola: más de 3 millones de adultos en los Países Bajos tienen dificultades para leer, hacer cuentas o usar el ordenador. Practicar ayuda.', x: 'No es solo tu caso: más de 3 millones de adultos en los Países Bajos tienen dificultades para leer, hacer cuentas o usar el ordenador. Practicar ayuda.' }, // nieuw, nalezen (AI-correctie 15 dec 2026)
    fact7: 'De los migrantes que hablan muy bien neerlandés, 69 de cada 100 tienen un trabajo pagado.',
    fact14: 'Muchas bibliotecas tienen un Taalhuis: ayuda gratis para seguir aprendiendo neerlandés.',
    fact30: 'Practicar un poco cada día funciona mejor que mucho de vez en cuando. ¡Lo has hecho durante 30 días!',
    /* Backup, reminder and reset, a second look */
    backupFileN: { one: 'Este archivo tiene {n} lección.', many: 'Este archivo tiene {n} lecciones.', other: 'Este archivo tiene {n} lecciones.' },
    backupFileOne: 'Este archivo tiene {n} lección.',
    backupPhoneN: { one: 'Tienes {n} lección.', many: 'Tienes {n} lecciones.', other: 'Tienes {n} lecciones.' },
    backupPhoneOne: 'Tienes {n} lección.',
    backupFewer: '“Reemplazar” borra las lecciones que no están en el archivo. “Juntar” guarda todo.',
    backupTooBig: 'Este archivo es demasiado grande. Un archivo de Vloertaal es mucho más pequeño.',
    backupNewPhone: '¿Teléfono nuevo? Allí también necesitas tu código.',
    remindEveryDay: 'Tu recordatorio: cada día a las {time}',
    remindStop: 'Quitar el recordatorio',
    remindStopped: 'Abre el archivo para quitar el recordatorio de tu calendario.',
    remindStoppedAndroid: 'Borra tú el recordatorio en Google Calendar.',
    resetKeeps: 'Se borran tus lecciones, palabras, racha y certificados. Tu idioma y tus ajustes se quedan.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    /* The start screen when a file of the app did not load (src/components/Splash.tsx). */
    loadFailed: 'No se ha cargado. ¿Tienes internet?',
    retry: 'Intentar de nuevo',
    /* The start screen when the app cannot start (src/components/Splash.tsx BootFailed). */
    bootFailed: 'Vloertaal no puede arrancar.', // nieuw, nalezen // nagelezen AI 28 nov
    bootFailedHint: 'Primero guarda tu progreso. Después empieza de nuevo.', // nieuw, nalezen // nagelezen AI 28 nov
    startOver: 'Empezar de nuevo', // nieuw, nalezen // nagelezen AI 28 nov
    crashed: 'Algo ha salido mal. Tu progreso está guardado.', // nieuw, nalezen // nagelezen AI 28 nov
    /* "Wat ken je al?" (src/components/Toets.tsx) */
    toetsTitle: '¿Qué sabes ya?', // nieuw, nalezen // nagelezen AI 28 nov
    toetsOffer: 'Unos 10 minutos. No hay notas. Es solo para ti.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsEndOffer: 'Has aprendido mucho. Haz la prueba otra vez y mira lo que sabes ahora.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsPartListen: 'Escuchar', // nieuw, nalezen // nagelezen AI 28 nov
    toetsPartWords: 'Palabras', // nieuw, nalezen // nagelezen AI 28 nov
    toetsPartSentences: 'Frases', // nieuw, nalezen // nagelezen AI 28 nov
    toetsListenAsk: 'Escucha. ¿Qué significa?', // nieuw, nalezen // nagelezen AI 28 nov
    toetsNotSure: '¿No lo sabes? Toca «No lo sé». No pasa nada.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsMicKeep: 'Tu grabación se queda solo en este teléfono. Después podrás escucharte otra vez.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsStartDone: '¡Buen comienzo! Esto ya lo sabes.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsEndDone: '¡Muy bien! Mira lo que sabes ahora.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsYouThen: 'Tú antes', // nieuw, nalezen // nagelezen AI 28 nov
    toetsYouNow: 'Tú ahora', // nieuw, nalezen // nagelezen AI 28 nov
    toetsKeepGoing: 'Practica un poco cada día. Así aprendes cada vez más.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsStart: 'Hacer la prueba', // nieuw, nalezen // nagelezen AI 28 nov
    toetsNextLater: 'La próxima prueba llega más tarde. La verás entonces en tu página de inicio.', // nieuw, nalezen
    toetsIdk: 'No lo sé', // nieuw, nalezen // nagelezen AI 28 nov
    toetsMore: 'Más que antes', // nieuw, nalezen // nagelezen AI 28 nov
    toetsSame: 'Más o menos igual', // nieuw, nalezen // nagelezen AI 28 nov
    toetsMoreAll: 'En total: ahora sabes más que antes.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsSameAll: 'En total: más o menos igual que antes.', // nieuw, nalezen // nagelezen AI 28 nov
    /* "Durf je dit?" (src/components/Toets.tsx DurfQuestion) */
    toetsDurfIntro: 'Primero, 5 preguntas sobre ti. No hay respuestas buenas ni malas.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfAsk: '¿Te atreves a hacerlo?', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfUnderstand: 'Decir que no entiendes algo', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfBoss: 'Preguntar algo a tu encargado', // nieuw, nalezen // nagelezen AI 15 dec
    toetsDurfHelp: 'Pedir ayuda', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfUnsafe: 'Decir que algo no es seguro', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfBreak: 'Charlar un rato con alguien del trabajo en el descanso', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfNotYet: 'Todavía no', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfABit: 'Un poco', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfYes: 'Sí', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfAgain: 'Dentro de unas semanas te lo preguntamos otra vez.', // nieuw, nalezen // nagelezen AI 28 nov
    tempo: 'Velocidad', // nieuw, nalezen // nagelezen AI 28 nov
    tempoCalm: 'Despacio', // nieuw, nalezen // nagelezen AI 28 nov
    tempoNormal: 'Normal', // nieuw, nalezen // nagelezen AI 28 nov
    tempoHint: 'Despacio es lento y claro. Normal es como hablan los compañeros. Elige «Normal» si ya entiendes mucho.', // nieuw, nalezen // nagelezen AI 28 nov
    /* "Laat zien hoe het gaat" (src/lib/kaart.ts) */
    coachCard: 'Muestra cómo te va', // nieuw, nalezen // nagelezen AI 28 nov
    coachCardIntro: 'Esta tarjeta muestra tu progreso. Enséñasela a tu profesor, orientador o jefe. Tú decides.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    coachCardNo: 'También puedes decir que no.', // nieuw, nalezen // nagelezen AI 28 nov
    coachCardKeep: 'Tu teléfono hace la tarjeta. No se envía nada. Vloertaal no guarda nada.', // nieuw, nalezen // nagelezen AI 28 nov
    coachCardWhat: 'En la tarjeta, en neerlandés:', // nieuw, nalezen // nagelezen AI 28 nov
    coachTopics: 'Temas terminados', // nieuw, nalezen // nagelezen AI 28 nov
    coachDays: 'Días de práctica en las últimas 4 semanas', // nieuw, nalezen // nagelezen AI 28 nov
    coachLast: 'Última lección, con la fecha', // nieuw, nalezen // nagelezen AI 28 nov
    coachCode: 'Código: los mismos números, en versión corta, para un resumen del grupo. Sin nombre.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    // "Laat de telefoon luisteren (proef)": on-device recognition (src/lib/listen.ts).
    listenTrial: 'Que el teléfono escuche (experimental)', // nieuw, nalezen // nagelezen AI 31 okt
    listenHint: 'Después de hablar, el teléfono dice si te ha entendido. Esto pasa en el mismo teléfono. No se envía nada, ni a nosotros ni a nadie más.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    listenNeedsPack: 'Primero el teléfono necesita el neerlandés. Es una descarga grande: usa wifi.', // nieuw, nalezen // nagelezen AI 28 nov
    listenDownload: 'Descargar neerlandés', // nieuw, nalezen // nagelezen AI 28 nov
    listenNotNow: 'Ahora no', // nieuw, nalezen // nagelezen AI 28 nov
    listenDownloading: 'El neerlandés se está descargando. Prueba más tarde.', // nieuw, nalezen // nagelezen AI 28 nov
    listenFailed: 'No ha funcionado. Prueba más tarde, con wifi.', // nieuw, nalezen // nagelezen AI 28 nov
    listenPrivacy: 'El teléfono escucha por sí solo. No se envía nada.', // nieuw, nalezen // nagelezen AI 15 dec
    heardWait: 'El teléfono escucha…', // nieuw, nalezen // nagelezen AI 28 nov
    heardOk: 'Entendido', // nieuw, nalezen // nagelezen AI 28 nov
    heardAlmost: 'Casi: di {word} otra vez', // nieuw, nalezen // nagelezen AI 28 nov
    heardNotYet: 'Todavía no se entiende', // nieuw, nalezen // nagelezen AI 28 nov
    goOnAnyway: 'Seguir igualmente', // nieuw, nalezen // nagelezen AI 28 nov
    fasterAsk: '¿Quieres ir más rápido?', // nieuw, nalezen // nagelezen AI 28 nov
    fasterHint: 'Menos explicación en las lecciones nuevas. El neerlandés a velocidad normal.', // nieuw, nalezen // nagelezen AI 28 nov
    fasterYes: 'Sí', // nieuw, nalezen // nagelezen AI 28 nov
    fasterNo: 'No', // nieuw, nalezen // nagelezen AI 28 nov
    easierNext: 'La próxima lección es un poco más corta.', // nieuw, nalezen // nagelezen AI 28 nov
    fasterSetting: 'Aprender más rápido', // nieuw, nalezen // nagelezen AI 28 nov
    fasterSettingHint: 'Activado: menos explicación en las lecciones nuevas y el neerlandés a velocidad normal. Desactivado: como antes.', // nieuw, nalezen // nagelezen AI 28 nov
    feelAsk: '¿Qué te parece Vloertaal?', // nieuw, nalezen // nagelezen AI 28 nov
    feelGood: 'Bien', // nieuw, nalezen // nagelezen AI 28 nov
    feelOk: 'Regular', // nieuw, nalezen // nagelezen AI 28 nov
    feelBad: 'Mal', // nieuw, nalezen // nagelezen AI 28 nov
    feelThanks: '¡Gracias! Esto nos ayuda a mejorar Vloertaal.', // nieuw, nalezen // nagelezen AI 28 nov
    tempoFasterHint: 'Aprender más rápido: menos explicación en las lecciones nuevas y el neerlandés a velocidad normal.', // nieuw, nalezen // nagelezen AI 28 nov
    wordTime: 'Tiempo por palabra', // nieuw, nalezen
    wordTimeHint: 'Con una palabra nueva: ¿cuánto tiempo para mirar, escuchar y decirla tú?', // nieuw, nalezen
    wordTimeLots: 'Mucho tiempo', // nieuw, nalezen
    wordTimeMore: 'Más tiempo', // nieuw, nalezen
    watchAgain: 'Ver otra vez', // nieuw, nalezen
    fromEarlier: 'De una lección anterior', // nieuw, nalezen
    wordTimeLess: 'Menos tiempo', // nieuw, nalezen
    wordTimeLittle: 'Poco tiempo', // nieuw, nalezen
    wordTimeSee: 'Aparece la palabra', // nieuw, nalezen
    wordTimeHear: 'La voz la dice', // nieuw, nalezen
    wordTimeSay: 'Tú la dices', // nieuw, nalezen
    wordTimeHearAgain: 'La voz la dice otra vez', // nieuw, nalezen
    wordTimeTry: 'Pruébalo', // nieuw, nalezen
    wordTimeVoice: 'La rapidez de la voz se elige en «Velocidad».', // nieuw, nalezen
    samenTitle: 'Practicar en pareja', // nieuw, nalezen // nagelezen AI 28 nov
    samenRowHint: 'Dos personas, un teléfono', // nieuw, nalezen // nagelezen AI 28 nov
    samenIntro: 'Practica con un compañero, un amigo o un profesor. Cada uno lee una parte, por turnos.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    samenHow: 'La persona 1 es el compañero. La persona 2 responde.', // nieuw, nalezen // nagelezen AI 28 nov
    samenNoScore: 'No se graba nada. No hay puntuación.', // nieuw, nalezen // nagelezen AI 28 nov
    samenPerson: 'Persona {n}', // nieuw, nalezen // nagelezen AI 28 nov
    samenAnswer: 'Respuesta', // nieuw, nalezen // nagelezen AI 28 nov
    samenHear: 'Escuchar', // nieuw, nalezen // nagelezen AI 28 nov
    samenNext: 'Siguiente', // nieuw, nalezen // nagelezen AI 28 nov
    samenTranslation: 'Traducción', // nieuw, nalezen // nagelezen AI 28 nov
    samenEnd: '¡Muy bien! ¿Cambiar los papeles y hacerlo otra vez?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    samenSwap: 'Cambiar los papeles', // nieuw, nalezen // nagelezen AI 28 nov
    samenStop: 'Terminar', // nieuw, nalezen // nagelezen AI 28 nov
    gesprekTitle: 'Una conversación', // nieuw, nalezen
    gesprekIntro: 'Oyes a la otra persona. Después di tu frase en voz alta.', // nieuw, nalezen
    gesprekAgain: 'Otra vez, de memoria', // nieuw, nalezen
    gesprekEnd: '¡Has tenido una conversación entera en neerlandés!', // nieuw, nalezen
    checkStart: 'Ya lo sé: prueba corta', // nieuw, nalezen // nagelezen AI 28 nov
    checkPassed: 'Ya conoces esto. ¿Marcar este tema como hecho?', // nieuw, nalezen // nagelezen AI 28 nov
    checkNoCert: 'Entonces todavía no hay certificado. Lo recibes después de las lecciones.', // nieuw, nalezen // nagelezen AI 28 nov
    checkNotYet: 'Las lecciones te ayudan con este tema.', // nieuw, nalezen // nagelezen AI 28 nov
    checkMark: 'Marcar', // nieuw, nalezen // nagelezen AI 28 nov
    checkVia: 'con prueba', // nieuw, nalezen // nagelezen AI 28 nov
    checkUndo: 'Hacer las lecciones igualmente', // nieuw, nalezen // nagelezen AI 28 nov
    commLabel: 'Comunicación', // nieuw, nalezen // nagelezen AI 28 nov
    shareInvite: 'Aprendo neerlandés para mi trabajo con Vloertaal. Gratis: {link}', // nieuw, nalezen // nagelezen AI 28 nov
    briefjeWhat: 'Vloertaal es una app gratis para aprender el neerlandés del trabajo.', // nieuw, nalezen // nagelezen AI 15 dec
    briefjeHow: 'Lecciones cortas en tu propio teléfono, con ayuda en tu idioma. Sin cuenta.', // nieuw, nalezen // nagelezen AI 15 dec
    briefjeOpen: 'Ábrelo en tu teléfono:', // nieuw, nalezen // nagelezen AI 15 dec
    workTry: 'Pruébalo hoy en el trabajo', // nieuw, nalezen // nagelezen AI 28 nov
    workKeep: 'Recuerda esta frase para cuando la necesites', // nieuw, nalezen
    briefjeCoach: '¿Preguntas? Pregunta a tu acompañante:', // nieuw, nalezen
    workTryWhen: 'Cuando:', // nieuw, nalezen // nagelezen AI 28 nov
    workTryThen: 'Entonces di:', // nieuw, nalezen // nagelezen AI 28 nov
    colleagueCard: 'Para tus compañeros', // nieuw, nalezen // nagelezen AI 28 nov
    colleagueCardHint: 'Enséñaselo a un compañero que habla neerlandés. Dice cómo puede ayudarte a practicar.', // nieuw, nalezen // nagelezen AI 28 nov
    colleagueShare: 'Envíaselo a tu compañero', // nieuw, nalezen // nagelezen AI 28 nov
    forCoach: 'Para tu orientador', // nieuw, nalezen // nagelezen AI 15 dec
    rulesInDutch: 'Cómo funciona el trabajo aquí, en neerlandés sencillo. El teléfono lo lee en voz alta.', // nieuw, nalezen // nagelezen AI 28 nov
    bridgeTextOne: 'Ya sabes mucho neerlandés. En cada tema también puedes leer cómo funciona el trabajo aquí, en neerlandés sencillo.', // nieuw, nalezen // nagelezen AI 28 nov
    noHelpLanguage: 'Ninguno: hablo neerlandés', // nieuw, nalezen // nagelezen AI 28 nov
    kaartSaid: 'Frases dichas en el trabajo', // nieuw, nalezen // nagelezen AI 28 nov
    kaartHard: 'Palabras que todavía cuestan', // nieuw, nalezen // nagelezen AI 28 nov
    kaartRules: 'Lecciones sobre cómo funciona el trabajo aquí', // nieuw, nalezen // nagelezen AI 28 nov
    coachCardRights: 'Mostrar por su nombre los temas sobre tus derechos', // nieuw, nalezen // nagelezen AI 28 nov
    speakFromMemory: 'Ahora de memoria: ¿cómo era en neerlandés?', // nieuw, nalezen // nagelezen AI 28 nov
    keptNofM: 'Palabras de hace 2 semanas o más: todavía sabías {n} de {m}.', // nieuw, nalezen // nagelezen AI 28 nov
    verbSecond: 'El verbo va en el lugar 2.', // nieuw, nalezen // nagelezen AI 28 nov
    verbPlaceGroup: 'Las palabras que van juntas cuentan como un solo lugar.', // nieuw, nalezen
    pastRule: 'Hecho: heb o ben en el lugar 2, el verbo al final.', // nieuw, nalezen // nagelezen AI 15 dec
    pastRuleBen: 'Ben con ir, venir y empezar (gaan, komen, beginnen), y cuando vas a otro lugar.', // nieuw, nalezen // nagelezen AI 15 dec
    playPoints: 'Puntos', // nieuw, nalezen // nagelezen AI 28 nov
    playTotal: 'Todos tus puntos', // nieuw, nalezen // nagelezen AI 28 nov
    sfeer: 'Ambiente', // nieuw, nalezen // nagelezen AI 28 nov
    sfeerCalm: 'Calma', // nieuw, nalezen // nagelezen AI 28 nov
    sfeerGame: 'Juego', // nieuw, nalezen // nagelezen AI 28 nov
    sfeerHint: 'Calma: sin celebraciones, poco movimiento. La ayuda para pronunciar se queda. Juego: puntos, sonidos y mucho movimiento.', // nieuw, nalezen
    sectorGroupService: "Servicios y seguridad", // nieuw, nalezen // nagelezen AI 28 nov
    sectorGroupOutdoor: "Trabajar al aire libre", // nieuw, nalezen // nagelezen AI 28 nov
    sectorChildcare: "Cuidado infantil", // nieuw, nalezen // nagelezen AI 28 nov
    sectorAnimals: "Animales y ganado", // nieuw, nalezen // nagelezen AI 15 dec
    sectorRecreation: "Hotel y ocio", // nieuw, nalezen // nagelezen AI 15 dec
    sectorWaste: "Residuos y reciclaje", // nieuw, nalezen // nagelezen AI 28 nov
    sectorFood: "Industria alimentaria", // nieuw, nalezen // nagelezen AI 28 nov
    sectorSecurity: "Seguridad", // nieuw, nalezen // nagelezen AI 28 nov
    sectorFacility: "Servicios generales", // nieuw, nalezen // nagelezen AI 28 nov
    sectorGreen: "Jardinería y zonas verdes", // nieuw, nalezen // nagelezen AI 28 nov
    playLevel: 'Nivel', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel1: 'Principiante', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel2: 'Aprendiz', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel3: 'Colega', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel4: 'Profesional', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel5: 'Con experiencia', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel6: 'Especialista', // nieuw, nalezen // nagelezen AI 28 nov
    playLevelUp: 'Nuevo nivel:', // nieuw, nalezen // nagelezen AI 28 nov
    playPerfect: 'Sin errores:', // nieuw, nalezen // nagelezen AI 28 nov
    playDayGoal: 'Meta de hoy', // nieuw, nalezen // nagelezen AI 28 nov
    playDayGoalDone: '¡Meta de hoy cumplida!', // nieuw, nalezen // nagelezen AI 28 nov
    playDayGoalWhat: 'Una lección o el repaso de hoy', // nieuw, nalezen
    infoMore: 'Más explicación', // nieuw, nalezen // nagelezen AI 28 nov
    tipsAbout: 'Sobre estos consejos', // nieuw, nalezen // nagelezen AI 28 nov
    voiceTip: '¿No se oye nada o la voz no es la correcta? Abre los ajustes del teléfono, busca «síntesis de voz» y descarga tu idioma.', // nieuw, nalezen
    tipsNotChecked: 'Un experto todavía no ha revisado esta explicación.', // nieuw, nalezen // nagelezen AI 28 nov
    source: 'Fuente', // nieuw, nalezen
    sourceUpdated: 'Página actualizada: {date}', // nieuw, nalezen
    sourceChecked: 'Revisada por nosotros: {date}', // nieuw, nalezen
    lawStale: 'Fecha de esta explicación: {month}. Para ver las reglas más nuevas, consulta el Juridisch Loket o Work in NL.', // nieuw, nalezen // nagelezen AI 28 nov
    lawStaleBe: 'Fecha de esta explicación: {month}. Para ver las reglas más nuevas, consulta el justitiehuis o werk.belgie.be.', // nieuw, nalezen // nagelezen AI 28 nov
    aboutMore: 'Leer más sobre Vloertaal', // nieuw, nalezen // nagelezen AI 28 nov
    geluktAsk: '¿Lo dijiste en el trabajo?', // nieuw, nalezen // nagelezen AI 28 nov
    geluktYes: 'Sí, funcionó', // nieuw, nalezen // nagelezen AI 28 nov
    geluktNotYet: 'Todavía no', // nieuw, nalezen // nagelezen AI 28 nov
    geluktDoneN: { one: '¡Muy bien! Ya te salió {n} frase en el trabajo.', many: '¡Muy bien! Ya te salieron {n} frases en el trabajo.', other: '¡Muy bien! Ya te salieron {n} frases en el trabajo.' }, // nieuw, nalezen // nagelezen AI 28 nov
    geluktDoneOne: '¡Muy bien! Tu primera frase en el trabajo salió bien.', // nieuw, nalezen // nagelezen AI 28 nov
    geluktWhere: 'Las encuentras en Ajustes.', // nieuw, nalezen // nagelezen AI 28 nov
    geluktTitle: 'Logrado en el trabajo', // nieuw, nalezen // nagelezen AI 28 nov
    geluktListHint: 'Dijiste estas frases en el trabajo.', // nieuw, nalezen // nagelezen AI 28 nov
    nextMinutesN: 'unos {n} min', // nieuw, nalezen // nagelezen AI 28 nov
    saveFailed: 'Tu progreso no se ha guardado. ¿Tu teléfono está lleno? Libera un poco de espacio. O ve a Ajustes: «Guarda tu progreso».', // nieuw, nalezen // nagelezen AI 28 nov
    bewaarNudge: 'Tu teléfono a veces puede borrar tu progreso. Por eso, guarda una copia.', // nieuw, nalezen // nagelezen AI 28 nov
    bewaarGo: 'Guardar ahora', // nieuw, nalezen // nagelezen AI 28 nov
    backupShare: 'Envíatelo', // nieuw, nalezen // nagelezen AI 28 nov
    backupShareHint: 'Envíate el archivo, por ejemplo por WhatsApp o por correo electrónico.', // nieuw, nalezen // nagelezen AI 28 nov
    backupMade: 'Listo. Guarda bien este archivo. Con él recuperas tu progreso más tarde.', // nieuw, nalezen // nagelezen AI 28 nov
    speakTurnPrompt: '¿Qué dices?', // nieuw, nalezen // nagelezen AI 28 nov
    speakTurnExample: 'Ejemplo', // nieuw, nalezen // nagelezen AI 28 nov
    speakTurnReveal: 'Escucha la respuesta', // nieuw, nalezen // nagelezen AI 28 nov
    sceneTitle: 'Escucha en el trabajo', // nieuw, nalezen // nagelezen AI 28 nov
    sceneIntro: 'Hay ruido, como en el trabajo. Escucha. Después vienen las preguntas.', // nieuw, nalezen // nagelezen AI 28 nov
    buildFront: 'Pon la palabra marcada al principio', // nieuw, nalezen // nagelezen AI 28 nov
    buildPast: '¡Listo! Di que ya está hecho', // nieuw, nalezen // nagelezen AI 15 dec
    bridgeTitle: 'Las normas del trabajo', // nieuw, nalezen // nagelezen AI 28 nov
    bridgeText: 'Ya sabes mucho neerlandés. ¿Quieres aprender también las normas del trabajo? Entonces todo está en neerlandés.', // nieuw, nalezen // nagelezen AI 28 nov
    bridgeGo: 'Sí, enséñame', // nieuw, nalezen // nagelezen AI 28 nov
    klankTitle: '¿Cómo se dice?', // nieuw, nalezen // nagelezen AI 28 nov
    klankHint: 'Toca un sonido. Mira cómo lo hace la boca.', // nieuw, nalezen // nagelezen AI 28 nov
    klankSpeed: 'Velocidad', // nieuw, nalezen // nagelezen AI 28 nov
    klankScrub: 'La palabra, sonido a sonido', // nieuw, nalezen // nagelezen AI 28 nov
    tagSound: 'Sonido', // nieuw, nalezen // nagelezen AI 28 nov
    cueMouth: 'Boca', // nieuw, nalezen // nagelezen AI 15 dec
    cueLips: 'Labios', // nieuw, nalezen // nagelezen AI 15 dec
    cueTongue: 'Lengua', // nieuw, nalezen // nagelezen AI 15 dec
    cueLength: 'Duración', // nieuw, nalezen // nagelezen AI 15 dec
    cueJawClosed: 'casi cerrada', // nieuw, nalezen // nagelezen AI 15 dec
    cueJawHalf: 'medio abierta', // nieuw, nalezen // nagelezen AI 15 dec
    cueJawOpen: 'muy abierta', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsForward: 'redondos, hacia delante', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsRound: 'un poco redondos', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsWideTight: 'anchos y tensos', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsWide: 'anchos', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsRelaxed: 'relajados', // nieuw, nalezen // nagelezen AI 15 dec
    cueHigh: 'arriba', // nieuw, nalezen // nagelezen AI 15 dec
    cueMid: 'en el medio', // nieuw, nalezen // nagelezen AI 15 dec
    cueLow: 'abajo', // nieuw, nalezen // nagelezen AI 15 dec
    cueFront: 'delante', // nieuw, nalezen // nagelezen AI 15 dec
    cueBack: 'detrás', // nieuw, nalezen // nagelezen AI 15 dec
    cueShort: 'corto', // nieuw, nalezen // nagelezen AI 15 dec
    cueLong: 'largo', // nieuw, nalezen // nagelezen AI 15 dec
    // "Lees je makkelijk in je eigen taal?" (first run and Settings; src/lib/readAloud.ts).
    readEasyTitle: "¿Lees con facilidad en tu idioma?", // nieuw, nalezen // nagelezen AI 15 dec
    readEasyHint: "Si no, oirás más cosas en tu idioma.", // nieuw, nalezen // nagelezen AI 15 dec
    readEasyYes: "Sí, leo con facilidad", // nieuw, nalezen // nagelezen AI 15 dec
    readEasyNo: "No, léemelo", // nieuw, nalezen // nagelezen AI 15 dec
  },
  gloss: {
    // Themes ("hoofdstukken"): groups of topics (src/content/themes.ts)
    'theme.start': 'Para empezar',
    'theme.safe': 'Trabajar seguro',
    'theme.find': 'Buscar trabajo',
    'theme.job': 'Tu trabajo',
    'theme.together': 'Trabajar juntos',
    'theme.rights': 'Tus derechos',
    'theme.life': 'Vivir en Países Bajos',
    'theme.sector': 'Tu sector',
    // Unit: First day at work
    'u.firstday': 'Primer día de trabajo',
    'l.hello': 'Saludar',
    'w.hallo': 'hola',
    'w.goedemorgen': 'buenos días',
    'w.dankjewel': 'gracias',
    'w.ja': 'sí',
    'w.nee': 'no',
    'w.totmorgen': 'hasta mañana',
    's.hello.1': { m: 'Hola, soy nuevo.', f: 'Hola, soy nueva.', x: 'Hola, acabo de llegar.' }, // nieuw, nalezen // nagelezen AI 15 dec
    's.hello.2': 'Buenos días, soy Amina.',
    's.hello.3': 'Gracias, ¡hasta mañana!',
    'l.people': 'Personas en el trabajo',
    'w.collega': 'el compañero, la compañera (de trabajo)',
    'w.baas': 'el jefe',
    'w.leidinggevende': 'el encargado, la encargada (tu superior)',
    'w.werk': 'el trabajo',
    'w.naam': 'el nombre',
    'w.nieuw': 'nuevo',
    's.people.1': 'Me llamo Henk.',
    's.people.2': '¿Quién es el jefe?',
    's.people.3': { m: 'Soy un compañero nuevo.', f: 'Soy una compañera nueva.', x: 'Acabo de empezar en el equipo.' }, // x: nieuw, nalezen // nagelezen AI 28 nov

    // Unit: Asking for help
    'u.help': 'Pedir ayuda',
    'l.understand': 'No entiendo',
    'w.begrijpniet': 'no lo entiendo',
    'w.nogeenkeer': 'otra vez',
    'w.langzaam': 'despacio',
    'w.helpen': 'ayudar',
    'w.waar': 'dónde',
    'w.wc': 'el baño',
    's.understand.1': '¿Puede repetirlo?',
    's.understand.2': '¿Puede hablar más despacio?',
    's.understand.3': '¿Dónde está el baño?',

    // Unit: Safety first
    'u.safety': 'Primero la seguridad',
    'u.emergency': "Cuando algo sale mal", // nieuw, nalezen // nagelezen AI 22 nov
    'l.gear': 'Equipo de protección',
    'w.helm': 'el casco',
    'w.handschoenen': 'los guantes',
    'w.veiligheidsschoenen': 'los zapatos de seguridad',
    'w.hesje': 'el chaleco reflectante',
    'w.bril': 'las gafas de seguridad',
    'w.dragen': 'llevar puesto',
    's.gear.1': 'Lleva siempre tu casco.',
    's.gear.2': '¿Dónde están los guantes?',
    's.gear.3': 'Llevo puesto mi chaleco.',
    'l.danger': '¡Peligro!',
    'w.pasop': 'cuidado',
    'w.stop': 'alto, para',
    'w.help': 'socorro',
    'w.brand': 'el fuego, el incendio',
    'w.nooduitgang': 'la salida de emergencia',
    'w.ongeluk': 'el accidente',
    's.danger.1': '¡Cuidado, el suelo está mojado!',
    's.danger.2': '¿Dónde está la salida de emergencia?',
    's.danger.3': '¡Hay un accidente!',
    'l.alarm': 'La alarma de incendio y la evacuación', // nieuw, nalezen // nagelezen AI 22 nov
    'w.alarm': 'la alarma', // nieuw, nalezen // nagelezen AI 22 nov
    'w.ontruimen': 'evacuar (todos salen del edificio)', // nieuw, nalezen // nagelezen AI 22 nov
    'w.vluchtroute': 'la ruta de evacuación', // nieuw, nalezen // nagelezen AI 22 nov
    'w.trap': 'la escalera', // nieuw, nalezen // nagelezen AI 22 nov
    'w.verzamelplaats': 'el punto de encuentro (donde todos se reúnen fuera)', // nieuw, nalezen // nagelezen AI 22 nov
    'w.brandblusser': 'el extintor', // nieuw, nalezen // nagelezen AI 22 nov
    's.alarm.1': '¿Dónde está el extintor?', // nieuw, nalezen // nagelezen AI 22 nov
    's.alarm.2': 'Tenemos que evacuar el edificio.', // nieuw, nalezen // nagelezen AI 22 nov
    's.alarm.3': 'Usa la escalera, no el ascensor.', // nieuw, nalezen // nagelezen AI 22 nov
    'l.accident': 'Avisar de un accidente',
    'w.gewond': 'herido',
    'w.bloeden': 'sangrar',
    'w.ehbodoos': 'el botiquín',
    'w.bhver': 'la persona de emergencias de la empresa (primeros auxilios, fuego, evacuación)',
    'w.ziekenhuis': 'el hospital',
    'w.gebeuren': 'pasar, ocurrir',
    's.accident.1': 'Mi compañero se ha caído.',
    's.accident.2': 'Me he cortado.',
    's.accident.3': 'Quiero avisar de un accidente.',

    // Unit: In the warehouse
    'u.warehouse': 'En el almacén',
    'l.things': 'Cosas del almacén',
    'w.doos': 'la caja',
    'w.pallet': 'el palé',
    'w.heftruck': 'la carretilla elevadora, el montacargas', // nieuw, nalezen // nagelezen AI 28 nov
    'w.kar': 'el carro (de mano)',
    'w.stelling': 'la estantería',
    'w.scanner': 'el escáner',
    's.things.1': 'Pon la caja en el palé.',
    's.things.2': '¿Dónde está el escáner?',
    's.things.3': 'Viene la carretilla elevadora.',
    'l.directions': 'Direcciones y acciones',
    'w.links': 'a la izquierda',
    'w.rechts': 'a la derecha',
    'w.boven': 'arriba',
    'w.beneden': 'abajo',
    'w.tillen': 'levantar',
    'w.pakken': 'tomar, agarrar',
    's.directions.1': 'La caja está a la izquierda.',
    's.directions.2': 'Levanta con las piernas.',
    's.directions.3': 'Ve a la derecha.',

    // Unit: Time and schedule
    'u.time': 'Horas y horario',
    'l.shift': 'Mi turno',
    'w.dienst': 'el turno',
    'w.pauze': 'la pausa',
    'w.beginnen': 'empezar',
    'w.klaar': 'terminado, listo',
    'w.telaat': 'tarde (con retraso)',
    'w.morgen': 'mañana',
    's.shift.1': 'Mi turno empieza a las siete.',
    's.shift.2': '¿Cuándo es la pausa?',
    's.shift.3': 'Perdón, llego tarde.',
    'l.sick': 'Avisar por enfermedad',
    'w.ziek': 'enfermo',
    'w.bellen': 'llamar (por teléfono)',
    'w.dokter': 'el médico',
    'w.pijn': 'el dolor',
    'w.vandaag': 'hoy',
    'w.beter': 'mejor',
    's.sick.1': { m: 'Hoy estoy enfermo.', f: 'Hoy estoy enferma.', x: 'Hoy me encuentro mal.' }, // nieuw, nalezen // nagelezen AI 15 dec
    's.sick.2': 'Me duele la espalda.',
    's.sick.3': 'Llamo al médico.',

    'c.hello.q': '¡Que tengas buena noche!',
    'c.hello.a': '¡Hasta mañana!',
    'c.people.q': '¿Cómo te llamas?',
    'c.people.a': 'Me llamo Sara.',
    'l.arrive': 'El primer día: encontrar el camino',
    'w.ingang': 'la entrada',
    'w.receptie': 'la recepción',
    'w.kantine': 'el comedor',
    'w.kleedkamer': 'el vestuario',
    'w.buddy': 'el buddy (un compañero que te ayuda al principio)',
    'w.vinden': 'encontrar',
    's.arrive.1': '¿A quién me tengo que presentar?',
    's.arrive.2': 'No encuentro el vestuario.',
    's.arrive.3': '¿Quién es mi buddy hoy?',
    'c.arrive.q': 'Buenos días, ¿a qué viene?',
    'c.arrive.a': { m: 'Soy nuevo. Empiezo hoy.', f: 'Soy nueva. Empiezo hoy.', x: 'Acabo de llegar. Empiezo hoy.' }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.understand.q': '¿Lo entiendes?',
    'c.understand.a': 'No, otra vez, por favor.',
    'c.gear.q': '¿Tienes tu casco?',
    'c.gear.a': 'Sí, lo llevo puesto.',
    'c.danger.q': '¿Hay un accidente?',
    'c.danger.a': 'Sí, ¡llama al 112!',
    'c.alarm.q': '¿Están todos fuera?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.alarm.a': 'No, mi compañero todavía no está.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.accident.q': '¿Qué ha pasado?',
    'c.accident.a': 'Se ha caído. Está sangrando.',
    'l.notyet': 'Esto todavía no lo he aprendido',
    'w.nogniet': 'todavía no',
    'w.mogen': 'poder (tener permiso)',
    'w.proberen': 'intentar, probar',
    'w.voordoen': 'enseñar cómo se hace (haciéndolo primero)',
    'w.gevaarlijk': 'peligroso',
    'w.uitleg': 'la explicación',
    's.notyet.1': 'Esto todavía no lo he aprendido.',
    's.notyet.2': 'Todavía no me lo han explicado.',
    's.notyet.3': { m: '¿Ya puedo hacer esto solo?', f: '¿Ya puedo hacer esto sola?', x: '¿Ya puedo hacer esto sin ayuda?' }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.notyet.q': 'Pruébalo, es fácil.',
    'c.notyet.a': '¿Me puedes enseñar primero cómo se hace?',
    'c.things.q': '¿Adónde va la caja?',
    'c.things.a': 'La caja va en el palé.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.directions.q': '¿Es a la izquierda o a la derecha?', // nieuw, nalezen // nagelezen AI 15 dec
    'c.directions.a': 'Es a la derecha, junto a la estantería.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.shift.q': '¿Cuándo empieza tu turno?',
    'c.shift.a': 'Mi turno empieza mañana a las siete.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.sick.q': { m: '¿Estás enfermo?', f: '¿Estás enferma?', x: '¿Te encuentras mal?' }, // x: nieuw, nalezen // nagelezen AI 28 nov
    'c.sick.a': 'Sí, hoy me quedo en casa.',
    // Emergency phrases (phrasebook only)
    'p.call112': '¡Llama al 112!',
    'p.hurt': { m: 'Estoy herido.', f: 'Estoy herida.', x: 'Tengo una herida.' }, // nieuw, nalezen // nagelezen AI 15 dec
    // Logistiek at four lessons per unit (14 November 2026).
    'l.picking': "Preparar pedidos", // nieuw, nalezen // nagelezen AI 28 nov
    'w.artikel': "el artículo (un producto)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vak': "el hueco (un sitio en la estantería)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sticker': "la pegatina, la etiqueta", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verzamelen': "recoger, reunir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontbreken': "faltar (no está)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.locatie': "la ubicación (el código del sitio, como A-12)", // nieuw, nalezen // nagelezen AI 28 nov
    's.picking.1': "Recojo los artículos de este pedido.", // nieuw, nalezen // nagelezen AI 28 nov
    's.picking.2': "Falta este artículo. El hueco está vacío.", // nieuw, nalezen // nagelezen AI 28 nov
    's.picking.3': "La pegatina tiene que ir en la caja.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.picking.q': "¿Qué ubicación es?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.picking.a': "Es el pasillo tres, hueco doce.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.loading': "Cargar y descargar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrachtwagen': "el camión", // nieuw, nalezen // nagelezen AI 28 nov
    'w.chauffeur': "el conductor", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lossen': "descargar (sacar las cosas del camión)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pompwagen': "la transpaleta (un carro de mano que levanta un palé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.folie': "el film (plástico fino alrededor de un palé)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrachtbrief': "el albarán (el papel que dice qué hay en el camión)", // nieuw, nalezen // nagelezen AI 28 nov
    's.loading.1': "El camión está en la puerta cuatro.", // nieuw, nalezen // nagelezen AI 28 nov
    's.loading.2': "Primero descargamos estos palés.", // nieuw, nalezen // nagelezen AI 28 nov
    's.loading.3': "El conductor espera el albarán.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.loading.q': "¿Este palé está listo?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.loading.a': "No, todavía hay que ponerle film.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'l.howto': "¿Cómo se hace esto?", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoe': "cómo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zo': "así, de esta manera", // nieuw, nalezen // nagelezen AI 28 nov
    'w.moeilijk': "difícil", // nieuw, nalezen // nagelezen AI 28 nov
    'w.makkelijk': "fácil", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weten': "saber", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klopt': "eso es correcto", // nieuw, nalezen // nagelezen AI 28 nov
    's.howto.1': "¿Cómo se hace esto?", // nieuw, nalezen // nagelezen AI 28 nov
    's.howto.2': "Esto es difícil para mí.", // nieuw, nalezen // nagelezen AI 28 nov
    's.howto.3': "¿Lo hago bien así?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.howto.q': "¿Sabes cómo se hace esto?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.howto.a': "No, eso todavía no lo sé.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mayask': "¿Puedo preguntar algo?", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vragen': "preguntar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wie': "quién", // nieuw, nalezen // nagelezen AI 28 nov
    'w.even': "un momento", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tijd': "el tiempo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.storen': "molestar (a alguien que está ocupado)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.twijfelen': "dudar (no lo sabes seguro)", // nieuw, nalezen // nagelezen AI 28 nov
    's.mayask.1': "¿Puedo preguntar algo?", // nieuw, nalezen // nagelezen AI 28 nov
    's.mayask.2': "Perdón por molestar.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mayask.3': "¿Quién me puede ayudar?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mayask.q': "¿Tienes una pregunta?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mayask.a': "Sí. ¿Tienes un momento?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.whereis': "¿Dónde está?", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hier': "aquí", // nieuw, nalezen // nagelezen AI 28 nov
    'w.daar': "ahí, allí", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwijt': "perdido (no lo encuentras)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitgang': "la salida", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanwijzen': "señalar (mostrar dónde está)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naast': "al lado de", // nieuw, nalezen // nagelezen AI 28 nov
    's.whereis.1': "Me he perdido.", // nieuw, nalezen // nagelezen AI 28 nov
    's.whereis.2': "¿Dónde está la salida?", // nieuw, nalezen // nagelezen AI 28 nov
    's.whereis.3': "El baño está ahí, al lado del comedor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.whereis.q': "¿Lo encuentras?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.whereis.a': "No. ¿Puedes señalarlo?", // nieuw, nalezen // nagelezen AI 28 nov
    // "Tijd en rooster" and "Als het misgaat" at four lessons (23 November 2026): l.roster, l.breaks, l.wound and l.callhelp.
    'l.wound': "Heridas pequeñas y quemaduras", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wond': "la herida", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verband': "la venda", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koelen': "enfriar (con agua fría)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snee': "el corte (una herida pequeña de un cuchillo o de algo afilado)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.flauwvallen': "desmayarse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oogdouche': "la ducha lavaojos (agua para aclararte los ojos)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wound.1': "Enfría la quemadura con agua.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wound.2': "Es un corte pequeño. Aprieta sobre la herida.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wound.3': "¿Dónde está la ducha lavaojos?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.q': "Mi compañero se va a desmayar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a': "Déjalo tumbado un momento. Voy a buscar ayuda.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.callhelp': "Llamar al 112", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hulpdiensten': "los servicios de emergencia (ambulancia, bomberos, policía)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.straatnaam': "el nombre de la calle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisnummer': "el número de la casa", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanspreekbaar': "consciente (la persona reacciona cuando le hablas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opwachten': "esperar y recibir (a alguien en la puerta)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aandelijn': "no colgar (te quedas al teléfono)", // nieuw, nalezen // nagelezen AI 28 nov
    's.callhelp.1': "Llamo al 112. Necesito una ambulancia.", // nieuw, nalezen // nagelezen AI 28 nov
    's.callhelp.2': "¿Cuál es el nombre de la calle y el número?", // nieuw, nalezen // nagelezen AI 28 nov
    's.callhelp.3': "Espero a la ambulancia en la entrada.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.q': "¿Reacciona cuando le hablas?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.a': "No. No reacciona.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'l.lift': "Levantar con seguridad", // nieuw, nalezen // nagelezen AI 15 dec
    'w.knieen': "las rodillas", // nieuw, nalezen // nagelezen AI 15 dec
    'w.buigen': "doblar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rechtop': "erguido (con la espalda recta)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dichtbij': "cerca (de ti)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hulpmiddel': "la ayuda mecánica (un carro o un elevador que hace el trabajo pesado)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tegelijk': "a la vez, al mismo tiempo", // nieuw, nalezen // nagelezen AI 15 dec
    's.lift.1': "Dobla las rodillas. Mantén la espalda recta.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lift.2': "Mantén la caja cerca de tu cuerpo.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lift.3': "Esta caja pesa demasiado. ¿Me ayudas un momento?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lift.q': "¿La levantamos juntos?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lift.a': "Sí. A la de tres levantamos a la vez.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.nearmiss': "Advertir y comunicar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.onveilig': "inseguro, peligroso", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waarschuwen': "advertir, avisar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bijnaongeluk': "el casi accidente (casi pasa algo, nadie se hizo daño)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.snoer': "el cable (de una máquina o una lámpara)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.plas': "el charco (agua o aceite en el suelo)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omvallen': "caerse, volcarse", // nieuw, nalezen // nagelezen AI 15 dec
    's.nearmiss.1': "Cuidado, hay un cable en el suelo.", // nieuw, nalezen // nagelezen AI 15 dec
    's.nearmiss.2': "Esa pila está a punto de caerse.", // nieuw, nalezen // nagelezen AI 15 dec
    's.nearmiss.3': "Quiero avisar de un casi accidente.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.q': "¿Hay alguien herido?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a': "No, pero casi pasa algo.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.roster': "Tu horario", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weekrooster': "el horario semanal (quién trabaja cuándo esta semana)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.roosterapp': "la app del horario (tus turnos en el móvil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beschikbaar': "disponible (puedes trabajar ese día)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wijziging': "el cambio", // nieuw, nalezen // nagelezen AI 28 nov
    'w.invallen': "sustituir (trabajar por alguien que no está)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijedag': "el día libre", // nieuw, nalezen // nagelezen AI 28 nov
    's.roster.1': "El horario nuevo está en la app.", // nieuw, nalezen // nagelezen AI 28 nov
    's.roster.2': "¿Estás disponible el sábado?", // nieuw, nalezen // nagelezen AI 28 nov
    's.roster.3': "¿Puedes sustituir mañana a Sara?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roster.q': "Hay un cambio en tu horario.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roster.a': "Vale. ¿Qué día tengo que trabajar?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.breaks': "Horas y pausas", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lunchpauze': "la pausa para comer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rusttijd': "el descanso (tiempo libre entre dos turnos)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkdag': "el día de trabajo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.urenlijst': "la hoja de horas (donde apuntas las horas que has trabajado)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eerderweg': "irse antes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterelkaar': "seguidos (uno detrás de otro)", // nieuw, nalezen // nagelezen AI 28 nov
    's.breaks.1': "Apunto mis horas en la hoja de horas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.breaks.2': "¿Me puedo ir hoy una hora antes?", // nieuw, nalezen // nagelezen AI 28 nov
    's.breaks.3': "He trabajado seis días seguidos.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.q': "¿Cuándo es tu pausa para comer?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a': "Mi pausa para comer es a las doce. Tengo media hora.", // nieuw, nalezen // nagelezen AI 15 dec
    // eight new lessons (26 November 2026).
    'l.firstweeks': "Tus primeras semanas", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rondleiding': "la visita guiada (alguien te enseña el edificio)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begeleider': "el tutor, la tutora (el compañero que te ayuda en tus primeras semanas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.notitieboekje': "la libreta", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meelopen': "acompañar a un compañero (y mirar cómo trabaja)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onthouden': "recordar, acordarse", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zelfstandig': "por tu cuenta (sin ayuda)", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstweeks.1': "¿Me lo enseñas otra vez?", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstweeks.2': "Hoy acompaño a Sara.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstweeks.3': "Lo apunto en mi libreta.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.q': "¿Te acuerdas de todo de la visita guiada?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a': "De casi todo. ¿Dónde estaba el comedor?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.orderpick': "Preparar pedidos y la carretilla retráctil", // nieuw, nalezen // nagelezen AI 28 nov
    'w.orderpicker': "el preparador de pedidos (el trabajador que recoge los pedidos; también la pequeña máquina en la que vas de pie para coger cosas en alto)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reachtruck': "la carretilla retráctil (una carretilla elevadora para estanterías muy altas; sus horquillas se mueven hacia delante)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.picklijst': "la lista de picking (la lista de artículos que tienes que recoger)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scannen': "escanear", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voetganger': "el peatón (una persona a pie)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opwarmen': "calentarse (en un sitio caliente, después de trabajar en el frío)", // nieuw, nalezen // nagelezen AI 28 nov
    's.orderpick.1': "Escaneo cada artículo de la lista de picking.", // nieuw, nalezen // nagelezen AI 28 nov
    's.orderpick.2': "Los peatones van por el pasillo peatonal.", // nieuw, nalezen // nagelezen AI 28 nov
    's.orderpick.3': "En la cámara de congelación llevo ropa térmica.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.q': "¿Puedes llevar un momento la carretilla retráctil?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a': "No, no me está permitido. No tengo formación para eso.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Basis" (u.basis, 5 December 2026).
    'u.basis': "(Repasa) lo básico", // nieuw, nalezen // nagelezen AI 15 dec
    'l.pronouns': "yo, tú, nosotros, ellos", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ik': "yo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.jij': "tú (también: je)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wij': "nosotros (también: we)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ze': "ellos, ellas (también: ze)", // nieuw, nalezen // nagelezen AI 15 dec
    's.pronouns.1': "Soy Jada. ¿Quién eres tú?", // nieuw, nalezen // nagelezen AI 15 dec
    's.pronouns.2': "Somos compañeros de trabajo.", // nieuw, nalezen // nagelezen AI 15 dec
    's.pronouns.3': "Ellos me ayudan.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pronouns.q': "¿Son nuevos?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pronouns.a': "Sí. Nosotros los ayudamos.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.haveandbe': "Yo soy, yo tengo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikben': "yo soy, yo estoy (de zijn: ser, estar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikheb': "yo tengo (de hebben: tener)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.niet': "no (delante de un verbo o de una palabra)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geen': "ningún, ninguna, no (delante de una cosa: geen tijd = no tengo tiempo)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    's.haveandbe.1': "No tengo tiempo.", // nieuw, nalezen // nagelezen AI 15 dec
    's.haveandbe.2': "No soy el jefe.", // nieuw, nalezen // nagelezen AI 15 dec
    's.haveandbe.3': "Acabo de empezar. Todavía no tengo buddy.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.q': "¿Tienes un momento?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a': "No, lo siento. Ahora no tengo tiempo.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.onetofour': "Del uno al cuatro", // nieuw, nalezen // nagelezen AI 15 dec
    'w.een': "uno (1)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.twee': "dos (2)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.drie': "tres (3)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vier': "cuatro (4)", // nieuw, nalezen // nagelezen AI 15 dec
    's.onetofour.1': "Tengo dos compañeros.", // nieuw, nalezen // nagelezen AI 15 dec
    's.onetofour.2': "Tenemos un jefe.", // nieuw, nalezen // nagelezen AI 15 dec
    's.onetofour.3': "Uno, dos, tres, cuatro: está bien.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.q': "¿Sois tres?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a': "No, somos cuatro.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.mustcan': "Tengo que, puedo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikmoet': "tengo que, debo (de moeten)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikkan': "puedo (de kunnen)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikwil': "quiero (de willen)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikmag': "puedo, me dejan (de mogen: tener permiso)", // nieuw, nalezen // nagelezen AI 15 dec
    's.mustcan.1': "Tengo que ir al baño.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mustcan.2': "No lo encuentro.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mustcan.3': "Quiero ayudar. ¿Puedo?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.q': "¿Me puedes ayudar?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a': "Sí, claro. ¿Qué tengo que hacer?", // nieuw, nalezen // nagelezen AI 15 dec
    'l.fivetoeight': "Del cinco al ocho", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vijf': "cinco (5)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zes': "seis (6)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zeven': "siete (7)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.acht': "ocho (8)", // nieuw, nalezen // nagelezen AI 15 dec
    's.fivetoeight.1': "Empiezo a las siete.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fivetoeight.2': "Seis y dos son ocho.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fivetoeight.3': "Cinco veces más.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.q': "¿Cuántos compañeros hay hoy?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.a': "Somos ocho: siete compañeros y yo.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.ninetotwelve': "Del nueve al doce", // nieuw, nalezen // nagelezen AI 15 dec
    'w.negen': "nueve (9)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tien': "diez (10)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.elf': "once (11)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.twaalf': "doce (12)", // nieuw, nalezen // nagelezen AI 15 dec
    's.ninetotwelve.1': "A las doce estoy aquí.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ninetotwelve.2': "¿Once o doce? Otra vez, por favor.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ninetotwelve.3': "Somos diez.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.q': "¿Empiezas a las diez?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a': "No, empiezo a las nueve.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.fourteen': "Del catorce al dieciocho", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veertien': "catorce (14)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vijftien': "quince (15)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zestien': "dieciséis (16)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.achttien': "dieciocho (18)", // nieuw, nalezen // nagelezen AI 15 dec
    's.fourteen.1': "Trabajo quince horas.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fourteen.2': "No, dieciséis no: catorce.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fourteen.3': "Somos dieciséis compañeros.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.q': "¿Cuántos años tienes?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a': "Tengo dieciocho años.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.twenty': "Veinte, mucho, más", // nieuw, nalezen // nagelezen AI 15 dec
    'w.negentien': "diecinueve (19)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.twintig': "veinte (20)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veel': "mucho, muchos", // nieuw, nalezen // nagelezen AI 15 dec
    'w.meerdan': "más que, más de", // nieuw, nalezen // nagelezen AI 15 dec
    's.twenty.1': "Veinte es más que diez.", // nieuw, nalezen // nagelezen AI 15 dec
    's.twenty.2': "Tengo muchas preguntas.", // nieuw, nalezen // nagelezen AI 15 dec
    's.twenty.3': "Tengo diecinueve años, no veinte.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.q': "¿Es mucho trabajo?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a': "Sí, mucho. Pero no es difícil.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};

export default lang;
