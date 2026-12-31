import type { CultureTranslation } from '../culture/types';

/** Learning mechanics (G4 r1): speaking without a microphone, picture choice, build feedback, and why a chat reply fits (src/content/chatWhy.ts). */
const t: CultureTranslation = {
  ui: {
    sayAloud: { m: "ማይክሮፎን ኣየድልን። ብዓው ኢልካ በሎ፡ ድሕሪኡ ቀጽል።", f: "ማይክሮፎን ኣየድልን። ብዓው ኢልኪ በልዮ፡ ድሕሪኡ ቀጽሊ።" },
    micRetry: { m: "ማይክሮፎን ደጊምካ ፈትን", f: "ማይክሮፎን ደጊምኪ ፈትኒ", x: 'ማይክሮፎን ደጊምኩም ፈትኑ' }, // x: nieuw, nalezen // nagelezen AI 28 nov
    micFailed: { m: "ማይክሮፎን ኣይሰርሐን። ብዓው ኢልካ በሎ፡ ድሕሪኡ ቀጽል።", f: "ማይክሮፎን ኣይሰርሐን። ብዓው ኢልኪ በልዮ፡ ድሕሪኡ ቀጽሊ።" },
    micRefused: { m: "እታ ኣፕ ማይክሮፎንካ ክትጥቀም ኣይተፈቕደላን። ክትከፍቶ ትኽእል ኢኻ።", f: "እታ ኣፕ ማይክሮፎንኪ ክትጥቀም ኣይተፈቕደላን። ክትከፍትዮ ትኽእሊ ኢኺ።", x: "እታ ኣፕ ማይክሮፎንኩም ክትጥቀም ኣይተፈቕደላን። ክትከፍትዎ ትኽእሉ ኢኹም።" }, // nieuw, nalezen // nagelezen AI 28 nov
    micTurnOn: { m: "ማይክሮፎን ክፈት", f: "ማይክሮፎን ክፈቲ", x: "ማይክሮፎን ክፈቱ" }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIos: { m: "ኣብ መስመር ኣድራሻ “•••” ወይ “aA” ጠውቕ › “Website Settings” › “Microphone” › “Allow”። ወይ: “Settings” › “Apps” › “Safari” › “Microphone”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቕ።", f: "ኣብ መስመር ኣድራሻ “•••” ወይ “aA” ጠውቒ › “Website Settings” › “Microphone” › “Allow”። ወይ: “Settings” › “Apps” › “Safari” › “Microphone”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቒ።", x: "ኣብ መስመር ኣድራሻ “•••” ወይ “aA” ጠውቑ › “Website Settings” › “Microphone” › “Allow”። ወይ: “Settings” › “Apps” › “Safari” › “Microphone”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቑ።" }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIosOther: { m: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቕ › “Permissions” › “Microphone” › “Allow”። ወይ: “Settings” › “Apps” › “{app}” › “Microphone”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቕ።", f: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቒ › “Permissions” › “Microphone” › “Allow”። ወይ: “Settings” › “Apps” › “{app}” › “Microphone”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቒ።", x: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቑ › “Permissions” › “Microphone” › “Allow”። ወይ: “Settings” › “Apps” › “{app}” › “Microphone”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቑ።" }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroid: { m: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቕ › “Permissions” › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቕ።", f: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቒ › “Permissions” › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቒ።", x: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቑ › “Permissions” › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቑ።" }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroidApp: { m: "ምልክት Vloertaal ኣብ ቀንዲ ስክሪን ጠዊቕካ ሓዝ › “App info” › “Permissions” › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቕ።", f: "ምልክት Vloertaal ኣብ ቀንዲ ስክሪን ጠዊቕኪ ሓዝዮ › “App info” › “Permissions” › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቒ።", x: "ምልክት Vloertaal ኣብ ቀንዲ ስክሪን ጠዊቕኩም ሓዙ › “App info” › “Permissions” › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቑ።" }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsDesktop: { m: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቕ › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቕ።", f: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቒ › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቒ።", x: "ኣብ ጸጋም እቲ ኣድራሻ ዘሎ ምልክት ጠውቑ › “Microphone” › “Allow”። ድሕሪኡ ኣብ ታሕቲ ዘሎ መልጎም ጠውቑ።" }, // nieuw, nalezen // nagelezen AI 28 nov
    whichPicture: "ኣየናይ ስእሊ እዩ?",
    sayAloudInstead: { m: "ኣብ ክንድኡ ብዓው ኢልካ በሎ", f: "ኣብ ክንድኡ ብዓው ኢልኪ በልዮ" },
    wordsPractised: "ዝተደገሙ ቃላት",
    reviewComplete: "ድግግም ተወዲኡ!",
    // "Meer Nederlands, buiten de app" (src/content/moreDutch.ts), 14 December 2026.
    moreDutch: "ተወሳኺ ሆላንድኛ፡ ካብ ኣፕ ወጻኢ", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchHint: { m: "መዓልታዊ ቁሩብ ተለማመድ፡ ካብ ኣፕ ወጻኢ እውን።", f: "መዓልታዊ ቁሩብ ተለማመዲ፡ ካብ ኣፕ ወጻኢ እውን።", x: "መዓልታዊ ቁሩብ ተለማመዱ፡ ካብ ኣፕ ወጻኢ እውን።" }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLibrary: { m: "ቤተ-መጻሕፍቲ፡ ብዛዕባ ካፈ ቋንቋ ሕተት። ኣብኡ ምስ ካልኦት ሰባት ሆላንድኛ ትዛረብ። ወይ ናይ ቋንቋ መሓዛ ሕተት፡ ምሳኻ ዝለማመድ ሰብ።", f: "ቤተ-መጻሕፍቲ፡ ብዛዕባ ካፈ ቋንቋ ሕተቲ። ኣብኡ ምስ ካልኦት ሰባት ሆላንድኛ ትዛረቢ። ወይ ናይ ቋንቋ መሓዛ ሕተቲ፡ ምሳኺ ዝለማመድ ሰብ።", x: "ቤተ-መጻሕፍቲ፡ ብዛዕባ ካፈ ቋንቋ ሕተቱ። ኣብኡ ምስ ካልኦት ሰባት ሆላንድኛ ትዛረቡ። ወይ ናይ ቋንቋ መሓዛ ሕተቱ፡ ምሳኹም ዝለማመድ ሰብ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchIkdoemee: { m: "ኣብዚ ወብሳይት ኣብ ፍላንደርስ ዝካየዱ ንጥፈታት ትረኽብ። ብሓባር ትዛወሩ፡ ትኸሽኑ ወይ ትዛረቡ። ከምኡ ጌርካ ሆላንድኛ ትለማመድ።", f: "ኣብዚ ወብሳይት ኣብ ፍላንደርስ ዝካየዱ ንጥፈታት ትረኽቢ። ብሓባር ትዛወሩ፡ ትኸሽኑ ወይ ትዛረቡ። ከምኡ ጌርኪ ሆላንድኛ ትለማመዲ።", x: "ኣብዚ ወብሳይት ኣብ ፍላንደርስ ዝካየዱ ንጥፈታት ትረኽቡ። ብሓባር ትዛወሩ፡ ትኸሽኑ ወይ ትዛረቡ። ከምኡ ጌርኩም ሆላንድኛ ትለማመዱ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchMusic: { m: "ሙዚቃ፡ ብሆላንድኛ ዝተዘመሩ ደርፍታት ስማዕ። ኩሉ እንተዘይተረድኣካ እውን ምስኦም ደርፍ።", f: "ሙዚቃ፡ ብሆላንድኛ ዝተዘመሩ ደርፍታት ስምዒ። ኩሉ እንተዘይተረድኣኪ እውን ምስኦም ደርፊ።", x: "ሙዚቃ፡ ብሆላንድኛ ዝተዘመሩ ደርፍታት ስምዑ። ኩሉ እንተዘይተረድኣኩም እውን ምስኦም ደርፉ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchFilms: { m: "ፊልምን ተኸታታሊ ፊልምን፡ ናይ ሆላንድኛ ጽሑፍ ኣብ ታሕቲ ስክሪን ወልዕ። ሽዑ ነቶም ቃላት ብሓንሳብ ትሰምዖምን ተንብቦምን።", f: "ፊልምን ተኸታታሊ ፊልምን፡ ናይ ሆላንድኛ ጽሑፍ ኣብ ታሕቲ ስክሪን ወልዒ። ሽዑ ነቶም ቃላት ብሓንሳብ ትሰምዕዮምን ተንብብዮምን።", x: "ፊልምን ተኸታታሊ ፊልምን፡ ናይ ሆላንድኛ ጽሑፍ ኣብ ታሕቲ ስክሪን ወልዑ። ሽዑ ነቶም ቃላት ብሓንሳብ ትሰምዕዎምን ተንብብዎምን።" }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchBooks: { m: "መጻሕፍቲ ቆልዑ፡ ንቖልዑ ዝተጻሕፈ መጽሓፍ ኣንብብ። እቶም ሓረጋት ሓጸርቲ፡ እቶም ቃላት ድማ ቀለልቲ እዮም።", f: "መጻሕፍቲ ቆልዑ፡ ንቖልዑ ዝተጻሕፈ መጽሓፍ ኣንብቢ። እቶም ሓረጋት ሓጸርቲ፡ እቶም ቃላት ድማ ቀለልቲ እዮም።", x: "መጻሕፍቲ ቆልዑ፡ ንቖልዑ ዝተጻሕፈ መጽሓፍ ኣንብቡ። እቶም ሓረጋት ሓጸርቲ፡ እቶም ቃላት ድማ ቀለልቲ እዮም።" }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLetters: { m: "ንኸበድቲ ደብዳቤታት ብናጻ ዝኸውን ኣፕ። ናይቲ ደብዳቤ ስእሊ ተልዕል። እቲ ኣፕ ኣብቲ ደብዳቤ ዘሎ ብቐሊል ቃላት ይነግረካ። ቅድሚኡ ስምካን ኣድራሻኻን ሸፍን።", f: "ንኸበድቲ ደብዳቤታት ብናጻ ዝኸውን ኣፕ። ናይቲ ደብዳቤ ስእሊ ተልዕሊ። እቲ ኣፕ ኣብቲ ደብዳቤ ዘሎ ብቐሊል ቃላት ይነግረኪ። ቅድሚኡ ስምኪን ኣድራሻኺን ሸፍኒ።", x: "ንኸበድቲ ደብዳቤታት ብናጻ ዝኸውን ኣፕ። ናይቲ ደብዳቤ ስእሊ ተልዕሉ። እቲ ኣፕ ኣብቲ ደብዳቤ ዘሎ ብቐሊል ቃላት ይነግረኩም። ቅድሚኡ ስምኩምን ኣድራሻኹምን ሸፍኑ።" }, // nieuw, nalezen (AI-correctie 15 dec 2026)
  },
  gloss: {
    'c.hello.a.why': "ሰላምታ ምፍልላይ ብሰላምታ ምፍልላይ ይምለስ።", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.people.a.why': "ሕቶ ብዛዕባ ስም እዩ። እዚ መልሲ ስም ይህብ።",
    'c.arrive.a.why': "እቲ ሕቶ ንምንታይ ከም ዝመጸ እዩ፡ እዚ መልሲ ሓድሽ ምዃኑን ሎሚ ከም ዝጅምርን ይነግር።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.understand.a.why': "ዘይተረድአ ነገር? ክድገም ምሕታት ንቡር እዩ።",
    'c.translate.a.why': "እታ ወረቐት ገና ንጹር ስለ ዘይኮነት፡ ቅድም ትትርጎም።",
    'c.understood.a.why': "ዕማም ምድጋም፡ እቲ ትእዛዝ ንጹር ምዃኑ የረጋግጽ።",
    'c.keeplearning.a.why': "ሆላንድኛ ምሕታት ጸገም የብሉን፡ ልምምድ ይሕግዝ።",
    'c.gear.a.why': "ሕቶ ብዛዕባ ሄልመት እዩ፡ እወ፡ ኣብ ርእሲ ኣሎ።",
    'c.danger.a.why': "ኣብ ሓደጋ፡ ቅድም ናብ 112 ይድወል።",
    'c.alarm.a.why': "ሕቶ ኩሉ ሰብ ወጺኡ ድዩ ዝብል እዩ፡ እዚ መልሲ መን ገና ከም ዘይመጸ ይነግር።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.accident.a.why': "ሕቶ ብዛዕባ ዝኣጋጠመ እዩ፡ እዚ መልሲ እንታይ ከም ዘጋጠመን ከመይ ከም ዘሎን ይነግር።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.notyet.a.why': "«ፈትን ጥራይ» ምስ ተባህለ፡ ቅድም ገይሩ ከርኢ ምሕታት እቲ ውሑስ መልሲ እዩ።", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.things.a.why': "ሕቶ «ናበይ» እዩ። እዚ መልሲ ቦታ ይጠቅስ።",
    'c.directions.a.why': "ጸጋም ወይስ የማን? እዚ መልሲ ሓደ መሪጹ ኣበይ ምዃኑ ይብል።",
    'c.shift.a.why': "ፈረቓ መዓስ ይጅምር? እዚ መልሲ መዓልትን ሰዓትን ይነግር።",
    'c.sick.a.why': "ሕማም ማለት ኣብ ገዛ ምጽናሕን ምሕባርን እዩ።",
    'd.speakup.a.why': "ገለ ነገር ኣሎ ድዩ ምስ ዝሕተት፡ ቅኑዕ «እወ» ጽቡቕ እዩ።",
    'd.agree.a.why': "ኣይፋል ምባል ይፍቀድ። ካልእ መዓልቲ ምሕባር ይሕግዝ።",
    'd.task.a.why': "ተወዲኡ ድዩ ተባሂሉ ምስ ዝሕተት፡ እዚ መልሲ «ዳርጋ» ይብል፡ ክንደይ ከም ዝተረፈ ድማ ይነግር።",
    'd.clear.a.why': "ንጹር ድዩ ምስ ዝሕተት፡ ቅድም «እወ»፡ ድሕሪኡ እታ ሓንቲ ሕቶ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.a.why': "መወከሲ ብዛዕባ ስራሕ ክዛረብ ዝኽእል ናይ ቀደም ሓላፊ እዩ።",
    'c.interview.a.why': "ኣብ ቃለ-መሕትት ስራሕ፡ ተመኩሮ ስራሕ እዩ ዘገድስ።",
    'c.findwork.a.why': "ሕቶ ብዛዕባ ዓይነት ስራሕ እዩ። እዚ መልሲ ይጠቅሶ።",
    'c.contract.a.why': "«እወ» ምስ ሕቶ ሰዓት ንጹርን ድሉውነት ዘርኢን እዩ።",
    'c.agency.a.why': "ሕቶ ብዛዕባ ሰዓታት እዩ፡ እዚ መልሲ «እወ» ይብል፡ መዓስን ብኸመይን ድማ ይነግር።",
    'c.bsn.a.why': "ኣስራሒ መንነት ወረቐት ከም ፓስፖርት ክርኢ ክሓትት ይኽእል።",
    'c.housing.a.why': "ካብ ደሞዝ ዝቑረጽ ገንዘብ ብጽሑፍ ስምምዕ ክህልዎ ኣለዎ።",
    'c.payslip.a.why': "ኣብ ወረቐት ደሞዝ ዝጎደሉ ሰዓታት ክሕበሩ ኣለዎም።",
    'c.extra.a.why': "ተወሳኺ ሰዓታት ኣብ ወረቐት ደሞዝ ክረጋገጹ ምእንቲ ይጽሓፉ።",
    'c.phone.a.why': "ኣብ ጥቓ ማሽን ተሌፎን የለን፡ መልእኽትታት ንዕረፍቲ ይጽበዩ።",
    'c.smoking.a.why': "ዕረፍቲ ኣብ ዝተወሰነ ሰዓት እዩ፡ ቅድሚኡ ኣይኮነን።",
    'c.clock.a.why': "ኣብ ክንዲ ካልእ ሰብ ምምዝጋብ ኣይፍቀድን።",
    'c.hygiene.a.why': "መርበብ ጸጉሪ ኣብ ርእሲ፡ ስልማት ተወጺኡ፡ ሕግታት ጽሩይ መግቢ።",
    'c.smalltalk.a.why': "ሕቶ ብዛዕባ ቀዳምን ሰንበትን እዩ፡ ሓደ ነገር ይኣክል።",
    'c.mistakes.a.why': "ንናእዳ ብምስጋና ይምለስ።",
    'c.respect.a.why': "ምጽቃጥ ክንገር ኣለዎ፡ ሓደ ሰብ ክሕግዝ ምእንቲ።",
    'c.gossip.a.why': "ኣብ ሕሜት ዘይምስታፍ ኣብ ጉጅለ እምነት ይሕሉ።",
    'c.boundaries.a.why': "ዝጎድእ ዋዛ ብንጹር ክቋረጽ ይኽእል።",
    'c.health.a.why': "ዕረፍቲ ጥዕና ይሕሉ፡ ስለዚ ይውሰድ።",
    'c.rights.a.why': "ካብ ስራሕ ምስጓግ ፈጺሙ ብቕጽበት ኣይፍረምን። ቅድም ምኽሪ ይሕተት።",
    'c.mustmay.a.why': "ብድሌት ማለት ምርጫ ኣሎ፡ ቀዳም ምስራሕ ኣየድልን እዩ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.leave.a.why': "መዓስ? እዚ መልሲ ወርሕን ንክንደይ ግዜን ይህብ።",
    'c.illness.a.why': "ሕክምናዊ ዝርዝራት ንሓኪም ትካል እዩ፡ ንሓላፊ ኣይኮነን።",
    'c.warning.a.why': "ኣስራሒ ቅዳሕ ፓስፖርት ክወስድ ይኽእል፡ ፓስፖርት ግን ክሕዞ ኣይኽእልን።",
    'c.gethelp.a.why': "እንታይ ከም ዘይቅኑዕ ብንጹር ምንጋር ክሕግዙ የኽእሎም።",
    'c.callin.a.why': "መዓስ ምምላስ? እዚ መልሲ መዓልቲ ይህብ።",
    'c.texting.a.why': "ኣብ ኣፕ ቅልጡፍ መልሲ ንመደብ ይሕግዝ።",
    'c.certs.a.why': "ቅኑዕ «ኣይፋል» ምስ ድሌት ምምሃር፡ ጽቡቕ መልሲ።",
    'c.diploma.a.why': "ንስልጠና «እወ» ምባልን መን ከም ዝኸፍል ምሕታትን ንቡር እዩ።",
    'c.doctor.a.why': "ግልጋሎት ሓኪም (huisartsenpost) መን ከም ዝሓመመን እንታይ ከም ዘለዎን ክፈልጥ ኣለዎ።",
    'c.insurance.a.why': "ስም ትካል መድሕን ኣብ ካርድ መድሕን ጥዕና ተጻሒፉ ኣሎ።",
    'c.letters.a.why': "ጸብጻብ ግብሪ ክሳብ 1 ግንቦት ይወሃብ።",
    'c.scams.a.why': "ባንኪ ፈጺሙ PIN ኣይሓትትን። ተሌፎን ምዕጻው ቅኑዕ እዩ።",
    'c.bike.a.why': "ብኸመይ? እዚ መልሲ መጓዓዝያን ግዜን ይህብ።",
    'c.transit.a.why': "ባቡር ኣይኮነን፡ እዚ መልሲ ኣውቶቡስ ይጠቅስ።",
    'c.ww.a.why': "ሓገዝ ስራሕ ኣልቦነት (WW) ብቕጽበት ክሕተት ኣለዎ።",
    'c.newjob.a.why': "ቁጽሪ ተሌፎን ተመሊሶም ክድውሉ የኽእሎም።",
    'c.tools.a.why': "ኣበይ? እዚ መልሲ ቦታ ይህብ፡ ኣብቲ መኪና።",
    'c.site.a.why': "ኣብ ናሕሲ፡ መከላኸሊ ውድቀት ኩሉ ግዜ ቀዳማይ እዩ።",
    'c.line.a.why': "ከመይ ይኸይድ ኣሎ? እዚ መልሲ ከመይ ምዃኑ ይብልን ጸገም ይጠቅስን።",
    'c.quality.a.why': "ስለምንታይ ተፈሊዩ? እዚ መልሲ ጉድለት ይህብ።",
    'c.client.a.why': "ተገልጋሊ ሓገዝ ይሓትት፡ ብትሕትና «እወ»፡ ምስ «u»።",
    'c.privacy.a.why': 'መድሃኒት ንዝሰልጠኑ ሰራሕተኛታት እዩ፡ ነርሳት እዮም ዝህብዎ።',
    'c.kitchen.a.why': "ኣለርጂ ከቢድ እዩ፡ ሸፍ ክፈልጥ ኣለዎ።",
    'c.service.a.why': "ሕሳብ ተሓቲቱ፡ ሓጺር «እወ» ከምኡ ድማ ምኻድ።",
    'c.cleaning.a.why': "ተወዲኡ ድዩ? እዚ መልሲ ዳርጋ ይብል፡ ክንደይ ከም ዝተረፈ ድማ።",
    'c.cleansafe.a.why': "ዝጠለለ መሬት ዘንሸራትት እዩ፡ መጠንቀቕታ ይሕግዝ።",
    'c.shelves.a.why': "እቲ ሕቶ «ኣበይ» እዩ፡ እዚ መልሲ ነቲ መተላለዪ ይጠቅስ፡ ሓገዝ ድማ የቕርብ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkout.a.why': "ብካርድ ምኽፋል ይከኣል ድዩ ተባሂሉ፡ ሓጺር ፍሽሕው «እወ»።",
    'c.counting.a.why': "ሕቶ ብዛዕባ ብዝሒ እዩ፡ እዚ መልሲ ነቲ ቁጽሪ ይህብ፡ ኣሃዝ ብኣሃዝ ድማ የረጋግጾ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.hours.a.why': "እቲ ሕቶ ብዛዕባ ሰዓት እዩ፡ እዚ መልሲ ሰዓት ይህብ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.measures.a.why': "እቲ ሕቶ ብዛዕባ ንውሓት እዩ፡ እዚ መልሲ ንውሓት ይህብ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.aihelp.a.why': "መን ከም ዝጸሓፎ ተሓቲቱ፡ ነቲ ሓገዝ ዝጠቅስ ቅኑዕ «እወ»።",
    'c.aiprivate.a.why': "ኣስማት ኣብ ቻትቦት ከተእቱ ተሓቲቱ፡ እዚ መልሲ «ኣይፋል» ይብል፡ ምኽንያቱ ድማ ይገልጽ።",
    'c.aifake.a.why': "ሓድሽ ቁጽሪ ገንዘብ ይሓትት፡ እዚ መልሲ ቅድም የረጋግጽ።",
    'c.aiplan.a.why': "መደብ ስራሕ ብኣፕ ተዳልዩ፡ እዚ መልሲ ሰብ ይሓትት።",
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'c.harvest.a.why': 'ክንደይ መስርዕ ተሓቲቱ፡ እዚ መልሲ ቁጽሪ ይህብ፡ ዝተረፈ እውን ይነግር።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.a.why': 'ሕጂ ተነስኒሱ፡ እዚ መልሲ «ገና» ይብል፡ ምኽንያቱ ድማ ይገልጽ።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    // nagelezen (2e lezing): why the chat replies of the new lessons fit (30 October 2026).
    'c.details.a.why': 'ስም ስድራ ተሓቲቱ፡ እዚ መልሲ ነቲ ስም ይህብ፡ ብፊደል ክብሎ ድማ ይሓትት።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.dates.a.why': 'ዕለት ተሓቲቱ፡ እዚ መልሲ መዓልትን ዕለትን ይህብ።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.permit.a.why': '«ኣይፋል» ምስ ምኽንያት ጸገም የብሉን። ካልእ መዓልቲ ምቕራብ ይሕግዝ።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.kids.a.why': 'ስለምንታይ ተሓቲቱ፡ እዚ መልሲ ምኽንያቱ ይህብ፡ መውዓሊ ህጻናት ደዊሎም።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.body.a.why': 'ኣበይ ከም ዘቐንዝው ተሓቲቱ፡ እዚ መልሲ ቦታን ምኽንያትን ይጠቕስ።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.jobends.a.why': 'እቲ ገዛ ምስቲ ስራሕ ዝተኣሳሰረ እዩ፡ እዚ መልሲ ብዛዕባ ግዜ ቅድመ-ምሕባር ይሓትት።', // nagelezen (2e lezing) // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026), why the chat replies fit: nieuw, nalezen.
    'c.workorder.a.why': "ዘይንጹር ቃል: ቅድሚ ምጅማር ምሕታት ቅኑዕ መልሲ እዩ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.a.why': "ኩሉ ተወዲኡ ዶ ተባሂሉ: እዚ መልሲ እንታይ ከምዘይተወድአን ስለምንታይን ይነግር።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.a.why': "ስለምንታይ ተባሂሉ: እዚ መልሲ ምኽንያት ይህብ፡ ዓይኒ ሓለዋ የድልዮ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.a.why': "ስራሕ ኣብ መብራህቲ: እዚ መልሲ ቅድም ኤሌክትሪክ ተቋሪጹ ዶ ይሓትት።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.a.why': "ጎማ ክቕየር ተሓቲቱ: እወ፡ ጎማታት ኣበይ ከም ዘለዉ ሕቶ እውን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.a.why': "ተወሳኺ ስራሕ: ዓሚል ቅድም ክሰማማዕ ኣለዎ፡ ስለዚ እዚ መልሲ ንሓላፊ ይሓትት።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.a.why': "መዓስ ተባሂሉ: እዚ መልሲ መዓልቲ ይህብ፡ ውዕል ድማ ቅድም ይመጽእ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.a.why': "ርእይቶ ገና ንጹር ኣይኮነን: ከርእዩ ምሕታት ጽቡቕ መልሲ እዩ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.a.why': "ብዛዕባ ድምጺ ምሃብ: እወ፡ ክውሰዱ ዘለዎም ክልተ ነገራት እውን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.a.why': "ፖሊስ መንነት ወረቐት ይሓትት: ምርኣይን እንታይ ከም ዘጋጠመ ምሕታትን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.a.why': "ምእታው ይሰርሕ ዶ ተባሂሉ: እዚ መልሲ ኣይፋል ይብል፡ ስለምንታይ እውን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.a.why': "ብዛዕባ ሊንክ: ብቕንዕና «እወ»፡ ናብ ክፍሊ IT ምድዋል እውን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.a.why': "ብዛዕባ ሓያል ጎድኒ ተሓቲቱ: እዚ መልሲ ሓደ ብኣብነት ይጠቕስ።", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.nextstep.a.why': "ብዛዕባ መደብ ተሓቲቱ: እዚ መልሲ bblን ትርጉሙን ይጠቕስ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.a.why': "ተላኢኹ ዶ ተባሂሉ: ገና፡ ቅድም ይፍተሽ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.a.why': "«ጸኒሕካ ክፈል» ቀሪቡ: ትሑት ኣይፋል፡ ምስ ምኽንያት።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.a.why': "ከኒና ቀሪቡ: ትሑት ኣይፋል፡ ምስ ምኽንያት።", // nieuw, nalezen // nagelezen AI 22 nov
    // 5 nov 2026
    'd.newcolleague.a.why': "«ይመስለኒ» ገና ርግጸኛ ኣይኮነን: ኣርእየኒ ምባል ይሰርሕ እንተ ኾይኑ የረጋግጽ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.a.why': "ስለምንታይ እቲ መስመር ይጸሪ ተሓቲቱ: ዝቕጽል ፍርያት ለውዝ የብሉን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.a.why': "እቲ ጥቕሊል ናቱ ድዩ ተሓቲቱ: እወ፡ ድሕሪኡ ፊርማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.a.why': "ሓደ ተወሳኺ ዙረት ተሓቲቱ: ኣይፋል፡ ቅድም ዕረፍቲ ስለ ዝመጽእ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.a.why': "ስፍሓቱ ክንደይ ተሓቲቱ: ቁጽሪ ምስ መዐቀኒኡ፡ ተጻሒፉ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.a.why': "እቲ ዕንጨይቲ ናበይ ተሓቲቱ: ቦታ፡ ኣበይ ምዃኑ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.a.why': "እንታይ ኣጋጢሙ ተሓቲቱ: እወ፡ እንታይ፡ ንኽንደይ ግዜ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.a.why': "ከመይ ከም ዘሎ ተሓቲቱ: እቲ ዝርአ፡ ሓድሽ ምዃኑ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.a.why': "ሰብ ምልዓል ተሓቲቱ: በይኑ ኣይኮነን፡ ቅድም እታ መልዓሊት ማሽን ትመጽእ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.a.why': "ጽሩይ ብርጭቆታት ተሓቲቱ: እወ፡ መዓስ ከም ዝመጹ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.a.why': "ትእዛዝ ካብ ሸፍ: ተደጊሙ፡ ከም ዝተሰምዐ ክፈልጥ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.a.why': "እቲ ቤት ጽሕፈት ተገይሩ ድዩ ተሓቲቱ: ኣይፋል፡ ምስ ምኽንያት።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.a.why': "ብዛዕባ ጨርቂ ተሓቲቱ: ኣይፋል፡ ቀይሕ ንሽቓቕ ስለ ዝኾነ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.a.why': "ጸባ ተሓቲቱ: «ኣይፋል» ዘይኮነ፡ ኣብ መኽዘን ምርኣይ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.a.why': "ዝሓረቐ ዓሚል: ህዱእ ቃላት፡ ብጻይ ስራሕ ድማ ይመጽእ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.a.why': "ኣየኖት ክቕንጠባ ተሓቲቱ: እቲ ሕብሪ ዝበሰለ ኣየናይ ምዃኑ ይነግር።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.a.why': "ነጎዳ ይመጽእ ኣሎ: ደው ምባልን ናብ ውሽጢ ምእታውን ውሑስ ምርጫ እዩ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.a.why': "ብልክዕ ይኣቱ ድዩ ተሓቲቱ: ኣይፋል፡ ቅድሚ ሓይሊ ምጥቃም ድማ እንደገና ምዕቃን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.a.why': "ምልዓል ተሓቲቱ: ገና፡ ውዑይ ሓጺን ክዝሕል ኣለዎ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.a.why': "እንታይ ከም ዝስማዕ ተሓቲቱ: ኣየናይ ኣካል፡ እንታይ ከም ዝገብር ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.a.why': "ስራሕ ምጅማር ተሓቲቱ: ገና፡ እታ መኪና ናይ ኤሌክትሪክ ስለ ዝኾነት።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a.why': "ብዛዕባ ጥዕና ተሓቲቱ: ሓጺር «እወ»፡ ቀስ ብቐስ ምኻድ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a.why': "ብዛዕባ ኩነታት ተሓቲቱ: ሓቀኛ «ብዙሕ ጽቡቕ ኣይኮነን» ጸገም የብሉን።", // nieuw, nalezen // nagelezen AI 22 nov
    // Goed communiceren en Feedback en overleg (5 nov 2026)
    'd.explain.a.why': "እንታይ ጸገም ከም ዘሎ ተሓቲቱ: እዚ መልሲ እንታይ ምዃኑን እንታይ ከም ዘድሊን ይብል።", // nieuw, nalezen // nagelezen AI 22 nov
    'd.listen.a.why': "ቀልዲ ምዃኑ ርግጸኛ ዘይምዃን: ምሕታት ካብ ምግማት ይሓይሽ።", // nieuw, nalezen // nagelezen AI 22 nov
    'd.bodylang.a.why': "ሕቶ ብዛዕባ ሕርቃን: ኣይፋል ምባልን፡ እቲ ጽኑዕ ገጽ እንታይ ማለት ምዃኑ ምግላጽን።", // nieuw, nalezen // nagelezen AI 15 dec
    'd.handsigns.a.why': "ሕቶ ብዛዕባ ምልክታት: ሕጂ እቲ ዝኣገደሰ፡ እቲ ዝተረፈ ደሓር።", // nieuw, nalezen // nagelezen AI 15 dec
    'd.calm.a.why': "ስለምንታይ ከም ዘይተወድአ ተሓቲቱ: ህዱእ ምኽንያት፡ እንታይ ቅድም ከም ዝመጽእ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'd.talkintime.a.why': "ሓደ ሰብ ቁሩብ ግዜ ይሓትት: «እወ»፡ ክነግር ምእንቲ ድማ ሕቶ።", // nieuw, nalezen // nagelezen AI 22 nov
    'd.reachable.a.why': "ድሕሪ ዘይተመለሰ ጻውዒት ምምላስ ጻውዒት: ሰላምታ፡ ምኽንያት ናይቲ ጻውዒት ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'd.getfeedback.a.why': "ርእይቶ ቀሪቡ: «እወ»፡ ብጽቡቕ ክግበር ከም ዝድለ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'd.givefeedback.a.why': "ብዛዕባ ስራሕ ተሓቲቱ: ቅድም እቲ ጽቡቕ፡ ድሕሪኡ እቲ ክመሓየሽ ዝኽእል።", // nieuw, nalezen // nagelezen AI 22 nov
    'd.meeting.a.why': "ሕቶታት ተሓቲቱ: እዚ መልሲ ብዛዕባ መደብ ስራሕ ሓደ ሕቶ ይሓትት።", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'c.picking.a.why': "ኣየናይ ቦታ ምዃኑ ተሓቲቱ: እቲ ኮሪደርን እቲ ክፍልን።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.loading.a.why': "እቲ ፓለት ተዳልዩ ድዩ ተሓቲቱ: ኣይፋል፡ ገና እንታይ ከም ዘድልዮ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.a.why': "እታ ቫን ደሓን እንተ ኾነት ተሓቲቱ: ኣይፋል፡ እንታይ ከም ዝተሰብረ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.a.why': "ኣበይ ምህላው ተሓቲቱ: እቲ ቦታ፡ ክንደይ ምድንጓይ ከም ዘሎ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'c.howto.a.why': "ብኸመይ ከም ዝግበር ይፍለጥ ድዩ ምስ ዝሕተት፡ እዚ መልሲ ብቕንዕና «ኣይፋል፡ ገና» ይብል።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mayask.a.why': "ሕቶ ኣሎ ድዩ ምስ ዝሕተት፡ እዚ መልሲ «እወ» ይብል፡ ቅድም ድማ ግዜ እንተሎ ይሓትት።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.whereis.a.why': "ክርከብ ይከኣል ድዩ ምስ ዝሕተት፡ እዚ መልሲ «ኣይፋል» ይብል፡ ክምልከት ድማ ይሓትት።", // nieuw, nalezen // nagelezen AI 22 nov
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'c.putdown.a.why': "ገለ ነገር ምሓዝ ተሓቲቱ: እወ፡ ኣበይ ከም ዝቕመጥ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.a.why': "እቲ ማዕጾ ተዓጽዩ ድዩ ተሓቲቱ: ኣይፋል፡ ሕጂ ምዕጻዉ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.a.why': "ድሮ መሊኡ ድዩ ተሓቲቱ: እወ፡ ባዶ ምግባሩ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.a.why': "ሕጂ ክግበር ተሓቲቱ: እወ፡ ድሕሪኡ እንታይ ከም ዝመጽእ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    // "Tegels, stuc en verf", a new sector unit of Bouw (u.afbouw, 20 November 2026).
    'c.tiletools.a.why': "ሚክሰር ኣበይ ከም ዘሎ ተሓቲቱ: ቦታ፡ ኣብ ጥቓኡ እንታይ ከም ዘሎ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.a.why': "ካበይ ከም ዝጅመር ተሓቲቱ: ኣብ ማእከል፡ ኣብቲ ማእከላይ መስመር።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.a.why': "እቲ መንደቕ ነቒጹ እንተ ኾይኑ ተሓቲቱ: ኣይፋል፡ ክንደይ ክጽበ ከም ዘለዎ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint, l.prep, "Metselen, hout en vastmaken", three lessons of Rekenen and "Machines en gereedschap" (20-21 November 2026).
    'c.shapes.a.why': "ርቡዕ እንተ ኾይኑ ተሓቲቱ: ኣይፋል፡ ነዊሕ ርቡዕ፡ ስለምንታይ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.a.why': "ክንደይ ዲግሪ ተሓቲቱ: እቲ ቁጽሪ፡ ፈረቓ እንታይ ምዃኑ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.a.why': "እቲ መሬት ክንደይ ዓቢ ምዃኑ ተሓቲቱ: እቲ ሕሳብ፡ እቲ መልሲ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.a.why': "ኣየናይ ብርሽ ተሓቲቱ: ገፊሕ ንመንደቕ፡ ንእሽቶ ድማ ንኩርናዓት።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.a.why': "ክቕባእ ይከኣል እንተ ኾይኑ ተሓቲቱ: ኣይፋል፡ ቅድም እንታይ ከም ዝመጽእ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.a.why': "ክንደይ ጡብ ከም ዝተረፈ ተሓቲቱ: ሓደ ፓለት፡ ከም ዝኣክል ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.a.why': "እቲ መስርዕ ክንደይ ብራኸ ክኸውን ከም ዘለዎ ተሓቲቱ: ኣበይ ክርአ ከም ዝከኣል።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.a.why': "ኣየናይ መጋዝ ተሓቲቱ: እቲ ንእሽቶ መጋዝ፡ ስለምንታይ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.a.why': "እቲ ኩርናዕ ቀጥታዊ እንተ ኾይኑ ተሓቲቱ: እወ፡ ብኸመይ ከም ዝፍለጥ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.a.why': "እቲ መሰርሒ ኣበይ ከም ዘሎ ተሓቲቱ: ቦታ፡ ዳርጋ ከም ዝመልአ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.a.why': "እቲ መደርደሪ ብኸመይ ከም ዝትከል ተሓቲቱ: ብእንታይ፡ ክንደይ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.a.why': "ስለምንታይ ደው ከም ዝብል ተሓቲቱ: እቲ ሰንሰር፡ እንታይ ከም ዘይርኢ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.a.why': "ክንደይ ግዜ ተሓቲቱ: ኣብ ሰዓት ሓደ ግዜ፡ ኣበይ ከም ዝጽሓፍ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.a.why': "ኣብ ሓደ ሳጹን ክንደይ ተሓቲቱ: እቲ ቁጽሪ፡ ኣበይ ከም ዝተጻሕፈ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.a.why': "መዓስ ተሓቲቱ: መዓልቲ ሰሙን፡ ኣብታ መዓልቲ እቲ ህሞት ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'c.wiring.a.why': "ኣየናይ ሽቦ ናበይ ከም ዝኸይድ ተሓቲቱ: ተመሳሳሊ ሕብሪ ምስ ተመሳሳሊ ሕብሪ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.a.why': "ክኽፈት ይፍቀድ ድዩ ተሓቲቱ: ኣይፋል፡ መን ከም ዝገብሮ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.a.why': "ገና የፍስስ ድዩ ተሓቲቱ: ቁሩብ፡ እንታይ ከም ዝግበረሉ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.a.why': "ስለምንታይ በሊሕ ከም ዝኾነ ተሓቲቱ: ገና በሊሕ ተረፍ ኣለዎ።", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'c.assembly.a.why': "ኣየናይ ደረጃ ተሓቲቱ: እቲ ቁጽሪ፡ ኣበይ ከም ዝርአ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.a.why': "ክሳብ ክንደይ ክጸንዕ ተሓቲቱ: ክሳብ እቲ መፍትሕ ቲክ ዝብል።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.a.why': "ኣብኡ ደው ምባል ይፍቀድ ድዩ ተሓቲቱ: ኣይፋል፡ ፈጺሙ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.a.why': "ጽቡቕ ድዩ ተሓቲቱ: ኣይፋል፡ እንታይ ጌጋ ከም ዘለዎ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'c.sowing.a.why': "ክሳብ ክንደይ ክዓሙቕ ተሓቲቱ: እቲ ዕምቈት፡ ካብኡ ከይዓመቐ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.a.why': "በሲላ ድያ ተሓቲቱ: ኣይፋል፡ ገና ቀጠልያ፡ እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.a.why': "ስለምንታይ ውዑይ ምዃኑ ተሓቲቱ: መጋረጃን መሳኹትን ዕጹዋት እዮም።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.a.why': "ክቕተል ይፍቀድ ድዩ ተሓቲቱ: ኣይፋል፡ ስለምንታይ ከም ዝሕግዝ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.a.why': "ክወጹ ኣለዎም ድዩ ተሓቲቱ: እወ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.a.why': "ክንደይ ተሓቲቱ: እቲ ሊትሮ፡ ብኸመይ ከም ዝፍተሽ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.a.why': "ሓድሽ ክኸውን ኣለዎ ድዩ ተሓቲቱ: እወ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.a.why': "እንታይ ክግበር ከም ዘለዎ ተሓቲቱ: ኣብቲ ትእዛዝ ስራሕ ምርኣይ።", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
    'c.mowing.a.why': "ክወስዶ ይፍቀድ ድዩ ተሓቲቱ: እወ፡ ቅድም እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a.why': "ኣየኖት ጨናፍር ተሓቲቱ: እቶም ዝነቐጹ ጥራይ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a.why': "ክሳዕ ክንደይ ቁመት ተሓቲቱ: ክሳዕ እቲ ገመድ፡ ካብኡ ዝሓጸረ ኣይኮነን።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a.why': "ይፍቀድ ድዩ ተሓቲቱ: ገና ኣይኮነን፡ ቅድም እንታይ ከም ዝመጽእ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a.why': "ዘይድለ ሳዕሪ ድዩ ተሓቲቱ: ኣይፋል፡ እንታይ ከም ዝግበረሉ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a.why': "ናበይ ከም ዝኸይድ ተሓቲቱ: ኣብቲ ቦታ ዕምባባ ዘሎ ቦታኡ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a.why': "ክሰግር ይኽእል ድዩ ተሓቲቱ: ኣይፋል፡ ምጽባይ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a.why': "ነባሪ መዓስ ኢሉ ይሓትት: ኣይፍለጥን፡ መን ከም ዝፈልጥ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.a.why': "በጻሒ ቆጸራ ኣለዎ: ሓንሳእ፡ ጻውዒት ይግበር።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.a.why': "ጃኬት ናበይ ከም ዝኸይድ ተሓቲቱ: እቲ ቦታ፡ ኣበይ ከም ዘሎ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a.why': "ንመን ምዃኑ ተሓቲቱ: እቲ ክፍሊ፡ እቲ ደርቢ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a.why': "ሰዓት ክንደይ ተሓቲቱ: እቲ ሰዓት፡ እንታይ ክግበር ከም ዘለዎ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a.why': "ስለምንታይ ዝሑል ምዃኑ ተሓቲቱ: እንታይ ከም ዝተበላሸወ፡ ሓገዝ መዓስ ከም ዝመጽእ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.a.why': "ቢፕ ይብል ድዩ ተሓቲቱ: እወ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a.why': "ናበይ ከም ዝኸይድ ተሓቲቱ: እቲ ክፍሊ፡ ኣበይ ከም ዝርአ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a.why': "ኣብ ውሽጢ ሰብ ኣሎ ድዩ ተሓቲቱ: ኣይፋል፡ ሕጂ እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.a.why': "ገለ ነገር ተራእዩ ድዩ ተሓቲቱ: እወ፡ እንታይን ኣበይን።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.a.why': "ብዘይ ካርድ ክኣቱ ተሓቲቱ: ይቕሬታ፡ ብዘይ ካርድ ኣይከኣልን።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a.why': "እንታይ ከም ዝርአ ተሓቲቱ: መን፡ ኣበይ፡ እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.a.why': "ኣብ ጸብጻብ እንታይ ከም ዝኣቱ ተሓቲቱ: እንታይ፡ ኣበይን መዓስን።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a.why': "ኩሉ ኣብ ደገ ድዩ ተሓቲቱ: ኣይፋል፡ ክንደይ ከም ዝጎድሉ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a.why': "AED ኣበይ ከም ዘሎ ተሓቲቱ: እቲ ቦታ፡ ኣብ ጎኑ እንታይ ከም ዘሎ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a.why': "ቦርሳ ክፍተሽ ይፍቀድ ድዩ ተሓቲቱ: ኣይፋል፡ መን ከም ዝገብሮ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a.why': "ስለምንታይ ዘይፍቀድ ተሓቲቱ: እቲ ምኽንያት፡ ብህድኣት ዝተባህለ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a.why': "ብዛዕባ ሰዓት ኢድ ተሓቲቱ: ኣይፋል፡ እቲ ሕጊ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a.why': "ብሓባር ክኸይድ ይኽእል ድዩ ተሓቲቱ: ኣይፋል፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a.why': "ስለምንታይ ቢፕ ከም ዝብል ተሓቲቱ: እቲ ምኽንያት፡ እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a.why': "እንታይ ከም ዝግበር ተሓቲቱ: ንመን ክርአ ከም ዘለዎ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a.why': "ክንደይ ተሓቲቱ: እቲ ክብደት፡ ኣበይ ከም ዝርአ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a.why': "ኣየናይ ዕለት ተሓቲቱ: መዓስ፡ ኣበይ ከም ዝርአ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a.why': "ጽሩይ ድዩ ተሓቲቱ: ገና፡ እንታይ ከም ዝተረፈ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a.why': "ስለምንታይ ተሓቲቱ: እቲ መግቢ ውሑስ ምዃኑ ንምፍላጥ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a.why': "ኣብ ድሕሪት ክጓዓዝ ይፍቀድ ድዩ ተሓቲቱ: ኣይፋል፡ ኣበይ ከም ዝጓዓዝ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a.why': "ሓገዝ ተሓቲቱ: እወ፡ ኣበይ ደው ከም ዝበለ፡ እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.a.why': "ናበይ ከም ዝኸይድ ተሓቲቱ: እቲ መጕሓፊ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a.why': "ድሕሪ ምቑራጽ እንታይ ከም ዝግበር ተሓቲቱ: ምሕጻብ፡ ምንጋር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a.why': "ናበይ ከም ዝኸይድ ተሓቲቱ: እቲ ኮንተይነር፡ ኣበይ ከም ዘሎ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a.why': "ኣብ ውሽጢ እንታይ ከም ዘሎ ተሓቲቱ: ኣይፍለጥን፡ ስለዚ ኣብ ጎኒ ይቕመጥ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.a.why': "ክርአ ይፍቀድ ድዩ ተሓቲቱ: ኣይፋል፡ ቅድም እንታይ ከም ዝመጽእ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a.why': "ክሓልፍ ይፍቀድ ድዩ ተሓቲቱ: እቲ መራሒ ምስ ዝርኢ ጥራይ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.a.why': "መዓስ ተሓቲቱ: እቲ ሰዓት፡ ኣበይ ከም ዝተጻሕፈ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a.why': "ክወስድ ይፍቀደሉ ድዩ ተሓቲቱ: ኣይፋል፡ ምኽንያቱ፡ ኣበይ ከም ዝርአ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a.why': "ደቂሳ ድያ ተሓቲቱ: እወ፡ ካብ መዓስ፡ ከም ብሓድሽ ከም እትፍተሽ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.a.why': "ቈልዓ ክጻወት ይፍቀድ ድዩ ተሓቲቱ: እወ፡ ኣበይ፡ ድሕሪኡ እንታይ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a.why': "መን ከም ዝወስድ ተሓቲቱ: እቲ ሰብ፡ ኣብቲ ዝርዝር ከም ዘላ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a.why': "ወዲቓ ድያ ተሓቲቱ: እወ፡ እንታይ ከም ዘለዋ፡ መን ከም ዝድወለሉ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.a.why': "ከመይ ኣሎ ተሓቲቱ: እንታይ ከም ዝርአ፡ እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.a.why': "በይኑ ምኻድ ይፍቀድ ድዩ ተሓቲቱ: እወ፡ ግን ቅድም ንብጻይ ስራሕ ምንጋር።", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and the uitzendbureau (23 November 2026).
    'c.sanitary.a.why': "ተወዲኡ ድዩ ተሓቲቱ: ገና፡ ስለምንታይ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a.why': "ክንደይ ተሪፉ ተሓቲቱ: እቲ ቁጽሪ፡ መዓስ ከም ዝውዳእ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.a.why': "ዝያዳ ክጥቀም ተባሂሉ: ኣይፋልን፡ ብዙሕ ዝሓሸ ኣይኮነን፡ እንታይ ከም ዝጥቀም ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.a.why': "በይኑ ድዩ ዝሰርሕ ተሓቲቱ: እወ፡ መልእኽቲ ከም ዝሰድድ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.a.why': "ክቖርጽ ተሓቲቱ: እወ ሸፍ፡ ብኸመይ ዝብል ሕቶ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.a.why': "ብዘይ ግሉተን ድዩ ተሓቲቱ: ርግጸኛ ዘይምዃን፡ ስለዚ ነቲ ዝርዝር ምርኣይ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pass.a.why': "መግቢ ኣበይ ኣሎ ተሓቲቱ: ኣብ ፓስ፡ ሕጂ ድማ ምምጻኡ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.bill.a.why': "በበይኖም ክኸፍሉ ተሓቲቱ: እወ፡ ማሽን ካርድ ድማ ምምጻእ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.washing.a.why': "ተገልጋሊ ኣይፋልን ይብል: ጽቡቕ፡ ካልእ ነገር ድማ ምቕራብ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.observing.a.why': "ፍሉይ ነገር ኣሎ ድዩ ተሓቲቱ: እወ፡ እንታይ ምዃኑ ብልክዕ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a.why': "መን ኢዩ ተሓቲቱ: ሰላምታ፡ መን ምዃኑ፡ ክኣቱ ይኽእል ዶ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.a.why': "በይኑ ክገብሮ ተሓቲቱ: እወ፡ ብመሸርተቲ ኣንሶላ፡ ከምጽኦ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.a.why': "ክመልሶ ተሓቲቱ: እወ፡ ብዛዕባ ቅብሊት ሕቶ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a.why': "ወዲኡ ድዩ ተሓቲቱ: ዳርጋ፡ እንታይ ከም ዝተረፈ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.a.why': "ቦርሳ ክርአ ተሓቲቱ: እወ፡ ቅብሊት ድማ ምርኣይ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.shopclose.a.why': "ክኣቱ ተሓቲቱ: ይቕሬታ፡ ተዓጽዩ፡ መዓስ ከም ዝኽፈት ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.a.why': "ኣብ ሓድሽ ቦታ ክጅምር ተሓቲቱ: እወ፡ ብዛዕባ ሰዓት ሕቶ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.a.why': "ስራሕ ከም ዝውዳእ ተነጊሩ: ሕራይ፡ ካልእ ስራሕ ድማ ምሕታት።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.deductions.a.why': "ብዛዕባ ቁርጸት ተነጊሩ: ይፍቀድ ድዩ ምሕታት፡ ምርግጋጽ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.breaking.a.why': "እንታይ ከም ዘጋጠመ ይሕተት: እንታይ ከም ዝወደቐን ከም ዝተሰብረን ብቕንዕና ምዝራብ።", // nieuw, nalezen
    'c.agencyhome.a.why': "ቀልጢፉ ክወጽእ ተነጊሩ: እዚ ሓጺር እዩ፡ ቅድም ድማ ምኽሪ ምድላይ።", // nieuw, nalezen // nagelezen AI 15 dec
    // The basis units at four lessons (23 November 2026).
    'c.roster.a.why': "መደብ ስራሕ ከም ዝተቐየረ ተነጊሩ: ሕራይ፡ ኣየናይ መዓልቲ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a.why': "ብዛዕባ ዕረፍቲ ምሳሕ ተሓቲቱ: ሰዓቱ፡ ክንደይ ከም ዝወስድ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a.why': "ክወድቕ ቀሪቡ: ይደቅስ፡ ሓገዝ ድማ ምምጻእ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.callhelp.a.why': "ይምልስ ድዩ ተሓቲቱ: ኣይፋል፡ ኣይምልስን።", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'c.lift.a.why': "ብሓባር ንልዓል ተባሂሉ: እወ፡ ብሓንሳብ ንምልዓል ድማ ምቑጻር።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a.why': "ዝተጎድአ ሰብ ኣሎ ዶ ተባሂሉ: የለን፡ ግን ቁሩብ ተሪፉዎ ነይሩ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vacancy.a.why': "ስለምንታይ ከም ዝድውል ተሓቲቱ: እቲ ክፉት ቦታ ስራሕ፡ ገና ክፉት ድዩ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.a.why': "ኣይፋል ተባሂሉ: ህዱእ መልሲ፡ ምኽንያቱ ድማ ምሕታት።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.residence.a.why': "ፍቓድ ግዜኡ ክሓልፍ ከም ዝቐረበ ተነጊሩ: ብቕጽበት ሓድሽ ምሕታት።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.newhome.a.why': "ኣበይ ከም ዝነብር ተሓቲቱ: ሓድሽ ገዛ፡ ሓድሽ ኣድራሻ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.a.why': "ቁጽሪ ሰራሕተኛ ተሓቲቱ: ኣብ ወረቐት ደሞዝ ኣበይ ከም ዘሎ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a.why': "ገንዘብ ደሓር ከም ዝመጽእ ተነጊሩ: ብጽሑፍ ክወሃብ ምሕታት።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.holiday.a.why': "ኣብ ግንቦት ክኸይድ ተሓቲቱ: ሓምለ ይሓይሽ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.a.why': "ብዛዕባ ፍቓድ ሕርሲ ተሓቲቱ: እወ፡ መዓስ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a.why': "ደሓን ድዩ ተሓቲቱ: ኣይፋል፡ ናብ ገዛ ክኸይድ ይኽእል ድዩ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.a.why': "ቃል ተሓቲቱ: እወ፡ ቅዳሕ ድማ ምሕታት።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.debt.a.why': "ክሳብ ዕዳ ዝኽፈል ክጸንሕ ተነጊሩ: ኣይፍቀድን፡ ሓገዝ ምድላይ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.inspection.a.why': "ክዛረብ ተሓቲቱ: እወ፡ ግን ሓላፊ ኣብ ዘይሰምዓሉ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.a.why': "መን ከም ዝዝውር ተሓቲቱ: ኣነ፡ ሰዓት ምውሳድ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.train.a.why': "ስለምንታይ ከም ዝደንጎየ ተሓቲቱ: ባቡር፡ መልእኽቲ ድማ ተሰዲዱ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checklist.a.why': "ዝረስዖ ነገር እንተ ሃልዩ ተሓቲቱ: ሓንሳእ ደጊሙ ነቲ ዝርዝር ምርኣይ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.leavesite.a.why': "ናይ መወዳእታ ይወጽእ ድዩ ተሓቲቱ: እወ፡ ኩሉ ጠፊኡ ማዕጾ ድማ ተዓጽዩ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.a.why': "ስለምንታይ ከም ዘይመጸ ተሓቲቱ: ሕማም፡ ንኽልቲኦም ድማ ምድዋል።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stageend.a.why': "ብዛዕባ መደባት ተሓቲቱ: ቅድም ዲፕሎማ፡ ድሕሪኡ ስራሕ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.neighbours.a.why': "ሓዳስ ጎረቤት ሰላም ትብል: ብምፍላጣ ሕጉስ፡ ስም ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.join.a.why': "ክመጽእ ተሓቲቱ: እወ፡ ምስ መምህር ምዝራብ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.workphotos.a.why': "ንኢንተርነት ስእሊ ተሓቲቱ: ብትሕትና ኣይፋል።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a.why': "ብዛዕባ ሓድሽ ኣፕ ተሓቲቱ: ቅድም ንክፍሊ IT ምሕታት።", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'c.safetysigns.a.why': "ሰሌዳ እንታይ ማለት ምዃኑ ተሓቲቱ: ጥንቃቐ፡ እንታይ ሓደጋ ምዃኑ፡ እንታይ ከም ዘይግበር ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a.why': "መርዛም ምዃኑ ተሓቲቱ: ምግማት ዘይኮነ፡ ምርኣይ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.a.why': "ሓዊ ከም ዘሎ ተነጊሩ: ንእሽቶ እዩ፡ ስለዚ መጥፍኢ ሓዊ ምምጻእ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.a.why': "መን ኣብ ደገ ከም ዝጸንሕ ተሓቲቱ: ኣነ፡ ዕማመይ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'c.height.a.why': "መሳልል ክሕዝ ተሓቲቱ: እወ፡ ክሳብ መዓስ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vog.a.why': "ብዛዕባ VOG ተሓቲቱ: ገና ኣይኮነን፡ እንታይ ይጽበ ከም ዘሎ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    // "Operator in de procesindustrie" (23 November 2026).
    'c.plantround.a.why': "ብዛዕባ እቲ ኣላርም ተሓቲቱ: እንታይ ካብ ዓቐኑ ንላዕሊ ምዃኑ፡ ኣበይ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a.why': "ክብገስ ይኽእል እንተ ኾይኑ ተሓቲቱ: ኣይፋል፡ ገና ቁልፊ ኣብኡ ኣሎ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a.why': "እንታይ ከም ዘጋጠመ ተሓቲቱ: እቲ ብልሽት፡ ኣበይ ከም ዝተጻሕፈ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a.why': "ብዛዕባ ተሌፎን ተሓቲቱ: ኣይፋል፡ ብሰንኪ ኣብዚ ዘሎ ሓደጋ።", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'c.debthelp.a.why': "እቲ ሕሳብ ከም ዘይተኸፍለ ተነጊሩ: እወ፡ ውጥን ክፍሊት ድማ ይሕተት።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.a.why': "ሰማያዊ ፖስታ ከም ዘሎ ተነጊሩ: የቐንየለይ፡ ብቕጽበት ድማ ምኽፋቱ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.a.why': "ደሓን ምዃኑ ተሓቲቱ: ኣይፋል፡ ክሕበር ድማ እዩ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.a.why': "ስለምንታይ ኣባል ምዃኑ ተሓቲቱ: ይጣበቑ እዮም።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.a.why': "ስባራት ብኢድ ምእካብ ተሓቲቱ: ኣይፋል፡ መጥረግን መእከቢ ጎሓፍን።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a.why': "እቲ ባች ጸዲቑ እንተ ኾይኑ ተሓቲቱ: ገና፡ እቲ ላብ ይፍትኖ ኣሎ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a.why': "ብዛዕባ ዙረት ምልላይ ተሓቲቱ: ዳርጋ ኩሉ፡ ሓደ ሕቶ ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a.why': "ሪች ትራክ ክዝውር ተሓቲቱ: ኣይፋል፡ ስልጠና የለን።", // nieuw, nalezen // nagelezen AI 28 nov
    // four new lessons (27 November 2026).
    'd.appraisal.a.why': "ብዛዕባ ዕላማ ተሓቲቱ: ክመሃር ዝድለ ሓደ ንጹር ነገር።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.a.why': "ብዛዕባ እቲ ቅጥዒ ተሓቲቱ: ዳርጋ፡ ኣበይ ከም ዝፍረም ድማ።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.a.why': "ስምን ቁጽርን ተሓቲቱ: ስም፡ ተመሊሱ ክድወል ድማ ይሕተት።", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.a.why': "ብዛዕባ ናይ መወዳእታ ምብጻሕ ተሓቲቱ: መዓስ፡ ፍተሻ ድማ ይሕተት።", // nieuw, nalezen // nagelezen AI 28 nov
    // "Zeg dat het klaar is" (src/content/patterns.ts PAST_LINES): the course lines said as done.
    's.handover.1.past': "ቦታ ስራሐይ ኣጽሪየዮ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.handover.3.past': "ስራሐይ ከም ዝወዳእኩ ንሓላፊ ሓቢረዮ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.checklist.1.past': "ኣብ ዝርዝር ምርግጋጽ ንኹሉ ምልክት ገይረሉ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.workorder.3.past': "ነቲ ኣቑሑ ኣዳልየዮ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.parcel.1.past': "ነፍሲ ወከፍ ጥቕሊል ስካን ገይረ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.faults.1.past': "ነቲ ብልሽት ሓቢረ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.report.1.past': "ናይቲ ፍጻመ ጸብጻብ ጽሒፈ።", // nieuw, nalezen (AI-correctie 15 dec 2026)
    's.observing.3.past': "ኣብ ፋይል ክንክን ጽሒፈዮ።", // nieuw, nalezen (AI-correctie 15 dec 2026)
    's.privacy.2.past': "ናብ ነርስ ኣሕሊፈዮ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.sick.3.past': "ናብ ሓኪም ደዊለ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.illness.1.past': { m: "ሕሙም ምዃነይ ሓቢረ።", f: "ሕምምቲ ምዃነይ ሓቢረ።", x: "ሕማመይ ሓቢረ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    's.service.3.past': "ነቲ ጣውላ ኣጽሪየዮ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.rounds.3.past': "ሳሙና መሊአ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.plantround.3.past': "ነቲ ቁጽሪ ጽሒፈዮ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.2.past': "ሎሚ ሸሞንተ ሰዓት ሰሪሐ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.bike.1.past': "ብብሽክለታ ናብ ስራሐይ ከይደ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.carpool.3.past': "ኣብ መደበር ወሪደ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.1.past': "ኣብ ሰዓት 7:30 ጀሚረ።", // nieuw, nalezen // nagelezen AI 15 dec
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'c.donetoday.a.why': "መሬት ተወዲኡ ድዩ ተሓቲቱ: እወ፡ ካልእ እንታይ ከም ዝተገብረ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a.why': "መን ከም ዝረኣዮ ተሓቲቱ: ባዕሉ ርእዩ፡ ብቕጽበት ድማ ተሓቢሩ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a.why': "ኣበይ ከም ዝነበረ ተሓቲቱ: ሓሚሙ ነይሩ፡ ኣብ ሰዓት ሸውዓተ ድማ ተደዊሉ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a.why': "ከመይ ከም ዝነበረ ተሓቲቱ: ጽቡቕ፡ እንታይ ከም ዝተሰርሐ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'c.because.a.why': "ስለምንታይ ከም ዝደወለ ተሓቲቱ: ከም ዝድንጒ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a.why': "ስለምንታይ እቲ ማዕጾ ዕጹው ከም ዝኾነ ተሓቲቱ: እቲ ጥሉል መሬት።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a.why': "ስለምንታይ ኮሪደር ከም ዝተዓጽወ ተሓቲቱ: ማይ፡ ስለዚ ብካልእ መንገዲ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a.why': "ስለምንታይ ጃኬት ከም ዝለብሱ ተሓቲቱ: እቲ መራሕ መኪና ምእንቲ ክርእዮም።", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'c.lastday.a.why': "ኣብ መወዳእታ መዓልቲ ስራሕ ሙቁር ምፍናው።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a.why': "እንታይ ከም ዝተበላሸወ፡ ብቓል ተነጊሩ፡ ብስእሊ ድማ ተራእዩ።", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'c.greetvisitor.a.why': "መገዲ ተሓቲቱ: እቲ ደርብን ኣበይ ከም ዝጥወ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a.why': "ርግጸኛ ኣይኮነን: ቃል የለን፡ ግን ንተቖጻጻሪ ምሕታት።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a.why': "ዝሓረቐ ዓሚል: ሕያዋይ ቃልን ተቖጻጻሪን።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.a.why': "ክንደይ ከም ዝወስድ ተሓቲቱ: ኣስታት ሓደ ሰዓት፡ ጽፉፍ መወዳእታ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'c.feeding.a.why': "ተመጊቦም እንተኾይኖም ተሓቲቱ: እወ፡ ገናዲ ድማ ተረጋጊጾም።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a.why': "ማዕጾታት ስለምንታይ ክፉታት ምዃኖም ተሓቲቱ: ምሕዋስ ጋዝ የውጽእ፡ ስለዚ ኣብ ደገ ምጽናሕ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a.why': "ኣየነይቲ ላም ተሓቲቱ: ቁጽራ፡ ጸባኣ ድማ ካብ ታንኪ ይርሕቕ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a.why': "ዓርኪ ክርኢ ይኽእል እንተኾይኑ ተሓቲቱ: ኣይፋል፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.a.why': "ኣየናይ ከልቢ ተሓቲቱ: ስሙ፡ ኣየናይ ገመድ ከም ዝውሰድ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a.why': "ክድረዝ ይኽእል እንተኾይኑ ተሓቲቱ: ዘይምግባሩ ይሓይሽ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a.why': "እንታይ ከም ዝኾነ ተሓቲቱ: ዝተራእየ ነገር፡ ተጻሒፉ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a.why': "ከመይ ከም ዝነበረ ተሓቲቱ: በሊዓ ተጻዊታ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'c.buffet.a.why': "ቡን ተሓቲቱ: እወ፡ ብቕጽበት ሓድሽ ጀበና ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a.why': "ስለምንታይ ተሓቲቱ: ርስሓት፡ እዚ ድማ ንጋሻ ኣይኮነን።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a.why': "ደሓር ምምጻእ ተሓቲቱ: ብርግጽ፡ ኣብ ክንደይ ሰዓት ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a.why': "ብዛዕባ ቻርጀር ተሓቲቱ: ኣየናይ ክፍሊ፡ ይረከብ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.a.why': "ብዛዕባ ጓሓፍ ተሓቲቱ: ኣበይ፡ ምስኡ ምኻድ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.a.why': "ሕጊ ክልወጥ ተሓቲቱ: ሕያዋይ ኣይፋል፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.a.why': "ብዘየገድስ ምእታው ተሓቲቱ: ውሳኔ ሰራሕተኛ ኣይኮነን፡ ናበይ ከም ዝኸይድ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a.why': "ዝተሻቐለ ወላዲ: ህድኣት፡ ሕቶ፡ ጸብጻብ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    // "Basis" (u.basis, 5 December 2026).
    'c.pronouns.a.why': "ሓደስቲ ድዮም ተባሂሉ: እወ፡ ንሕና ንሕግዞም።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a.why': "ቁሩብ ግዜ ተሓቲቱ: ሕጂ ኣይኮነን፡ ብትሕትና።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a.why': "ሰለስተ ዲኹም ተባሂሉ: ኣይፋል፡ እቲ ቅኑዕ ቁጽሪ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a.why': "ሓገዝ ተሓቲቱ: እወ፡ እንታይ ክግበር ከም ዘለዎ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.a.why': "ክንደይ ተባሂሉ: ቁጽሪ፡ መን ምዃኖም ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a.why': "ሰዓት ዓሰርተ ትጅምሩ ዶ ተባሂሉ: ኣይፋል፡ እቲ ቅኑዕ ሰዓት ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a.why': "ዕድሜ ተሓቲቱ: እዚ መልሲ ቁጽሪ ይህብ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a.why': "ብዙሕ ስራሕ ድዩ ተባሂሉ: እወ፡ ግን ከቢድ ኣይኮነን።", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'c.housecall.a.why': "እንታይ ከም ዝግበር ሕቶ: ቀዳማይ ስጉምቲ፡ ገለጻ ከም ዝስዕብ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a.why': "ቦይለር ክኽፈት ተሓቲቱ: ኣይፋል፡ እዚ ቴክኒሻን ይገብሮ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a.why': "ብዛዕባ ቀይሕ መብራህቲ ሕቶ: ብልሽት፡ ንመን ከም እትድውል ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a.why': "ሓደ ሰብ በይኑ ክድይብ ይደሊ: ኣይፋል፡ ፈጺሙ፡ ቅድም ድማ ሃርነስ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a.why': "ብርቱኳናዊ ገመድ ክፍታሕ ተሓቲቱ: ኣይፋል፡ ፍቓድ የለን።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a.why': "ሓሊፋ ዶ ተባሂሉ: ኣይፋል፡ ስለምንታይ ከም ዝወደቐት ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.a.why': "መኪና ተዳልያ ዶ ተባሂሉ: ተቓሪባ፡ እንታይ ከም ዝተረፈ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.a.why': "ጎማ ክልጠፍ ተሓቲቱ: እወ፡ ቀዳሞት ስጉምትታት ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'c.goodsin.a.why': "ብዛዕባ ውዑይ ጽዕነት ሕቶ: ኣይፋል፡ ይምለስ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a.why': "ጻሕሊ ክውሰድ ሕቶ: ኣይፋል፡ ውዑይ እዩ፡ ምኽንያቱ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a.why': "መጽሓኒ ስጋ ከም ዝተጸግዐ ዜና: ቅድም ምጥፋእ፡ ፈጺሙ ኢድ ኣይእቶን።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.a.why': "ቅድም ኣየናይ ካርቶን ሕቶ: እቲ ዝኣረገ፡ ኣበይ ከም ዘሎ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a.why': "ብዛዕባ ዝተጠቐመሎም ሳእኒ ሕቶ: ናብ ክዝና ኣይምለሱን፡ መን ከም ዝውስን ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a.why': "ክንደይ ሕቶ: እቲ ቁጽሪ፡ ምስቲ ዝርዝር ዘሎ ፍልልይ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a.why': "ስለምንታይ እቲ ትእዛዝ ክፉት ከም ዘሎ ሕቶ: እንታይ ከም ዝሓለፈ፡ ስለምንታይ ድማ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a.why': "ብዛዕባ ምንጣብ ዜና: ኣይትንከፍን፡ ብቕጽበት ድማ ይሕበር።", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'c.heatwork.a.why': "ደሓን ምዃን ሕቶ: ርእሲ ምዝዋር፡ ስለዚ ኣብ ጽላል ምዝሓል።", // nieuw, nalezen
    'c.coldwork.a.why': "ስለምንታይ ብቕስታ ሕቶ: ዘንሸራትት እዩ፡ ስለምንታይ ኣገዳሲ ምዃኑ ድማ።", // nieuw, nalezen
    'c.windrain.a.why': "ስራሕ ይቕጽል ድዩ ሕቶ: ኣይፋል፡ ክሳብ ዝሓልፍ መዕቆቢ።", // nieuw, nalezen
    'c.weatheralert.a.why': "ስራሕ ይካየድ ድዩ ሕቶ: ኣይፋል፡ ተሰሪዙ፡ ስለምንታይ ድማ።", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'c.goingto.a.why': "ሕጂ እንታይ ይግበር ሕቶ: ቅድም ዕረፍቲ፡ ድሕሪኡ እቲ ዝቕጽል ዕማም።", // nieuw, nalezen
    'c.nextweek.a.why': "ዝመጽእ ሰሙን ስራሕ ድዩ ሕቶ: እወ፡ ኣየኖት መዓልታት ድማ።", // nieuw, nalezen
    'c.compare.a.why': "ኣየናይ መሳልል ሕቶ: እቲ ዓቢ፡ ስለምንታይ ድማ።", // nieuw, nalezen
    'c.prefer.a.why': "ኣየናይ ፈረቓ ሕቶ: እቲ ዝምረጽ፡ ስለምንታይ ድማ።", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'c.fruitpick.a.why': "ከመይ ከም ዝቕጠፍ ሕቶ: ቀስ ብቐስ፡ ምጥዋይ፡ ዘይምስሓብ።", // nieuw, nalezen
    'c.vegetables.a.why': "ክንደይ ሕቶ: እቲ ቁጽሪ፡ ስለምንታይ ብቐስታ ከም ዝኸይድ ድማ።", // nieuw, nalezen
    'c.fieldbody.a.why': "ብተራ ምስራሕ ሕቶ: እወ፡ ስለምንታይ ከም ዝሕግዝ ድማ።", // nieuw, nalezen
    'c.season.a.why': "ከመይ ከም ዝብጻሕ ሕቶ: እቲ ሚኒባስ፡ እቲ ሰዓትን እቲ ቦታን።", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'c.truckload.a.why': "ምብጋስ ሕቶ: ገና፡ ቅድም እቶም ቀበቶታት።", // nieuw, nalezen
    'c.drivetimes.a.why': "ተወሳኺ ጉዕዞ ሕቶ: ኣይፋል፡ ግዜ ምዝዋር ተወዲኡ።", // nieuw, nalezen
    'c.timeslot.a.why': "ምድንጓይ: ይቕሬታ፡ እቲ ምኽንያት፡ ሕቶ ድማ።", // nieuw, nalezen
    'c.breakdown.a.why': "ቦታ ሕቶ: እቲ ልክዕ ቦታ፡ እቲ መብራህቲ ሓደጋ ድማ።", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'c.callschool.a.why': "እንታይ ከም ዘሕመሞ ይሕተት፡ እዚ መልሲ ረስኒ ከም ዘለዎን ምስ ሓወየ ከም ዝድወልን ይነግር።", // nieuw, nalezen
    'c.schoolapp.a.why': "ስለምንታይ ተሌፎን ይርአ ከም ዘሎ ይሕተት፡ እዚ መልሲ ካብ ቤት ትምህርቲ መልእኽቲ ከም ዘሎን እንታይ ከም ዝብልን ይነግር።", // nieuw, nalezen
    'c.teachertalk.a.why': "ሕቶ እንተ ኣሎ ይሕተት፡ እዚ መልሲ «እወ» ይብል፡ ኣብ ገዛ ከመይ ከም ዝሕገዝ ድማ ይሓትት።", // nieuw, nalezen
    'c.schooltimes.a.why': "ኣቐዲሙ ክጅመር ይሕተት፡ እዚ መልሲ ገና ርግጸኛ ከም ዘይኮነን ቅድም ክንክን ቆልዑ ከዳሉ ከም ዘለዎን ይነግር።", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'c.feastdays.a.why': "ብበዓል ዶ ይስራሕ ይሕተት፡ እዚ መልሲ እወ ይብል፡ ንጽባሒቱ ግን ናጻ ከም ዝኾነ ይነግር።", // nieuw, nalezen
    'c.ownfeast.a.why': "ስለምንታይ ከም ዘይብላዕ ይሕተት፡ እዚ መልሲ ጾም ከም ዘሎን ድሕሪ ምዕራብ ጸሓይ ከም ዝብላዕን ይነግር።", // nieuw, nalezen
    'c.faithwork.a.why': "ሰዓት ሓደ ክጅመር ይሕተት፡ እዚ መልሲ ድሕሪ መስጊድ ብፈረቓ ከም ዝሓይሽ ይነግር።", // nieuw, nalezen
    'c.colleagueparty.a.why': "ናብ ቦረል ይዕደም፡ እዚ መልሲ እወ ይብል፡ ንቑሩብ ግዜን ብዘይ ኣልኮልን።", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'c.citytalk.a.why': { m: "ስለምንታይ ከም ዘይነበርካ ተሓቲቱ፡ ሓሚምካ ኔርካ፡ ነቲ ቆጸራ ድማ ሰሪዝካዮ።", f: "ስለምንታይ ከም ዘይነበርኪ ተሓቲቱ፡ ሓሚምኪ ኔርኪ፡ ነቲ ቆጸራ ድማ ሰሪዝክዮ።", x: "ስለምንታይ ከም ዘይነበርኩም ተሓቲቱ፡ ሓሚምኩም ኔርኩም፡ ነቲ ቆጸራ ድማ ሰሪዝኩምዎ።" }, // nieuw, nalezen
    'c.langroute.a.why': "ትምህርቲ ከመይ ከም ዝኸይድ ተሓቲቱ፡ ጽቡቕ ዝኸይድ ነገር፡ ከቢድ ዝኾነ ነገር ድማ።", // nieuw, nalezen
    'c.towork.a.why': "ኣብ ኣየናይ ዓውዲ ተሓቲቱ፡ ቴክኒካዊ ስራሕ፡ ቅድሚ ሕጂ ዝነበረ ሞያ ድማ።", // nieuw, nalezen
    'c.passon.a.why': "ዝተቐየረ ነገር ከም ዘሎ ተሓቲቱ፡ እወ፡ ሕጂ ስራሕ ኣሎ፡ ክንደይ ሰዓት ድማ።", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'c.aboutme.a.why': "ሕቶ ብዛዕባ መበቆል፡ እታ ሃገርን ሕጂ ዝንበረሉ ቦታን።", // nieuw, nalezen
    'c.myfamily.a.why': "ሕቶ ብዛዕባ ኣሕዋት፡ እወ፡ ክንደይ ምዃኖም ድማ።", // nieuw, nalezen
    'c.together.a.why': "ሕቶ ብዛዕባ ቀዳመ ሰንበት፡ ናብ መን ምብጻሕ፡ ሓድሽ ወረ ድማ።", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'c.foodday.a.why': "ሕቶ ብዛዕባ ምግቢ፡ መልሲ፡ ድሕሪኡ ተመሳሳሊ ሕቶ።", // nieuw, nalezen
    'c.supermarket.a.why': "ሕቶ ብዛዕባ ቅብሊት፡ እወ፡ ፌስታል እውን ምሕታት።", // nieuw, nalezen
    'c.clothes.a.why': "ሕቶ ብዛዕባ ሓገዝ፡ እወ፡ እንታይ ከም ዝድለ ድማ።", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'c.clocktime.a.why': "ሕቶ ብዛዕባ መጀመርታ ሰዓት፡ እቲ ሰዓትን ብኸመይ ምምጻእን።", // nieuw, nalezen
    'c.months1.a.why': "ሕቶ ብዛዕባ ዕለተ ልደት፡ እቲ ወርሒ፡ ድሕሪኡ ተመሳሳሊ ሕቶ።", // nieuw, nalezen
    'c.months2.a.why': "ሕቶ ብዛዕባ ዕረፍቲ፡ እቲ ወርሒን ክንደይ ግዜን።", // nieuw, nalezen
    'c.bignumbers.a.why': "ሕቶ ብዛዕባ ብዝሒ፡ እቲ ቁጽሪ፡ ከም እተረጋገጸ ድማ።", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'c.peoplearound.a.why': { m: "መን ምዃና ይሕተት፦ እንታይካ ምዃናን ስማን።", f: "መን ምዃና ይሕተት፦ እንታይኪ ምዃናን ስማን።", x: "መን ምዃና ይሕተት፦ እንታይኩም ምዃናን ስማን።" }, // nieuw, nalezen
    'c.feelings.a.why': "ስለምንታይ ከም እትስሕቁ ይሕተት፦ ምኽንያት ይንገር።", // nieuw, nalezen
    'c.headtotoe.a.why': "ተሰይሩ ድዩ ይሕተት፦ ኣይፋል፡ ግን ከም ዝሕምም ይንገር።", // nieuw, nalezen
    'c.howitlooks.a.why': "እኹል ረጒድ ድዩ ይሕተት፦ ኣይፋል፡ ስለምንታይ እውን ይንገር።", // nieuw, nalezen
    'c.whatcolour.a.why': "ብዛዕባ ሕብሪ ይሕተት፦ እቲ ሕብሪ ይንገር።", // nieuw, nalezen
    'c.daynight.a.why': "ብዛዕባ ለይቲ ይሕተት፦ ኣይፋል፡ መዓስ ከም ዝስራሕ እውን ይንገር።", // nieuw, nalezen
    'c.seasons.a.why': "ብዛዕባ ክረምቲ ይሕተት፦ እወ፡ ቁሩብ ተወሳኺ እውን ይንገር።", // nieuw, nalezen
    'c.intown.a.why': "ኣበይ ይሕተት፦ እቲ ቦታ ይንገር።", // nieuw, nalezen
    'c.lunchtime.a.why': "ሽኮር ይሕተት፦ ኣይፋል፡ ብትሕትና።", // nieuw, nalezen
    'c.freetime.a.why': "ብዛዕባ ስፖርት ይሕተት፦ እቲ ስፖርት ይንገር፡ ሓደ ነገር እውን ይውሰኽ።", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'c.symptoms.a.why': "ሕቶ ካብ መዓስ፡ ክንደይ መዓልቲ፡ ይገድድ ከም ዘሎ ድማ።", // nieuw, nalezen
    'c.gpvisit.a.why': "ሕቶ ብዛዕባ መድሃኒት፡ እወ፡ ክንደይን መዓስን።", // nieuw, nalezen
    'c.pregnancy.a.why': "ሕቶ እቲ ህጻን መዓስ ከም ዝውለድ፡ እቲ ወርሒ፡ ቀዳማይ ምዃኑ ድማ።", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'c.homesearch.a.why': "ሕቶ ብዛዕባ እቲ ዝርዝር፡ እወ፡ ካብ መዓስ ድማ።", // nieuw, nalezen
    'c.rentproblem.a.why': "ሕቶ ብዛዕባ እቲ ጸገም፡ እንታይ ከም ዝርአን ኣበይን፡ ምስ ስእልታት።", // nieuw, nalezen
    'c.energybill.a.why': "ሕቶ ስለምንታይ እቲ ሕሳብ ብዙሕ ከም ዝኾነ፡ ምኽንያቱ ምንጋር።", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'c.digidlogin.a.why': "ሕቶ ብዛዕባ DigiD፡ ኣይፋል፡ ምኽንያቱ ናይ ገዛእ ርእሲ ጥራይ እዩ።", // nieuw, nalezen
    'c.childmoney.a.why': "ሕቶ ብዛዕባ እቶት፡ ብልክዕ ስለ ዘይፍለጥ ይግመት።", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'c.homesafe.a.why': "ሕቶ ብዛዕባ ኩነታት ገዛ፡ ጽቡቕ ኣይኮነን፡ ምዝራብ ድማ ይድለ።", // nieuw, nalezen
    'c.safehelp.a.why': "ሕቶ ሓደ ሰብ ክኸይድ፡ እወ፡ ብዘይ ሰብ ምኻድ ኣይድለን።", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'c.nlalert.a.why': "ሕቶ እቲ ድምጺ እንታይ ምዃኑ፡ መጠንቀቕታ፡ ሕጂ እንታይ ከም ዝግበር ድማ።", // nieuw, nalezen
    'c.emergencykit.a.why': "ሕቶ ብዛዕባ ናይ ህጹጽ ግዜ ኣቕሑ፡ እወ፡ እንታይ ከም ዘለዎ ድማ።", // nieuw, nalezen
  },
};

export default t;
