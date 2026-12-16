import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'ከምዚ ይብልዎ',
    tagSaying: 'ምስላ',
    literally: 'ቃል ብቓሉ፡',
    itMeans: 'ትርጉሙ፡',
  },
  gloss: {
    'u.sayings': 'ምስላታትን ኣበሃህላታትን',
    'l.easy': 'ስራሕ ብጽቡቕ ክኸይድ ከሎ',
    'w.eitje': 'ኣዝዩ ቀሊል',
    'w.eitje.lit': 'ንእሽቶ እንቋቑሖ',
    'w.alseentrein': 'ኣዝዩ ጽቡቕ፡ ብዘይ ጸገም',
    'w.alseentrein.lit': 'ከም ባቡር',
    'w.mouwen': 'ብትግሃት ምስራሕ ምጅማር',
    'w.mouwen.lit': 'ኣእዳው ካብ ኢድ ክዳን ናብ ደገ',
    'w.handje': 'ቁሩብ ምሕጋዝ',
    'w.handje.lit': 'ብንእሽቶ ኢድ ምሕጋዝ',
    'w.knie': 'ብኸመይ ብጽቡቕ ከም ዝግበር ምፍላጥ',
    'w.knie.lit': 'ኣብ ትሕቲ ብርኪ ምሓዝ',
    'w.bakker': 'ተወዲኡ፡ ተሰሪዑ',
    'w.bakker.lit': 'ንሰራሒ ባኒ',
    's.easy.1': 'እዚ ንእሽቶ ስራሕ ኣዝዩ ቀሊል እዩ።',
    's.easy.2': 'እቲ ስራሕ ኣዝዩ ጽቡቕ ይኸይድ ኣሎ።',
    's.easy.3': 'ንዑ እሞ ንስራሕ።',
    'c.easy.q': { m: 'ንሓጺር ግዜ ክትሕግዘኒ ትኽእል ዶ?', f: 'ንሓጺር ግዜ ክትሕግዝኒ ትኽእሊ ዶ?', x: 'ንሓጺር ግዜ ክትሕግዙኒ ትኽእሉ ዶ?' }, // x: nieuw, nalezen // nagelezen AI 28 nov
    'c.easy.a': 'እወ፡ ብርግጽ፡ ሕጂ እመጽእ ኣለኹ።',
    'c.easy.a.why': '«Een handje helpen» ሓገዝ ምሕታት እዩ፡ «እወ» ምባልን ምምጻእን።',
    'l.plain': 'ከም ዘሎ ምዝራብ',
    'w.aandebel': 'ገለ ነገር ከም ዘይቅኑዕ ንኻልኦት ምጥንቃቕ',
    'w.aandebel.lit': 'ደወል ምስሓብ',
    'w.tandvlees': 'ኣዝዩ ምድካም',
    'w.tandvlees.lit': 'ብስጋ ስኒ ምኻድ',
    'w.deur': 'ብዘይ ነዊሕ መእተዊ ብቐጥታ ምዝራብ',
    'w.deur.lit': 'ምስ ማዕጾ ናብ ገዛ ምውዳቕ',
    'w.blad': 'ሓሳብ ብቕንዕና ምዝራብ',
    'w.blad.lit': 'ኣብ ቅድሚ ኣፍ ቆጽሊ ዘይምግባር',
    'w.pijpenstelen': 'ብጣዕሚ ብርቱዕ ዝናብ ይዘንብ ኣሎ',
    'w.pijpenstelen.lit': 'ዘንጊ ፒፓ ይዘንብ ኣሎ',
    'w.hart': 'ትብዓት ዝህብ ሕያዋይ ቃል',
    'w.hart.lit': 'ልቢ ኣብ ትሕቲ ቅናት',
    's.plain.1': { m: 'ውሑስ እንተ ዘይኮይኑ ተዛረብ።', f: 'ውሑስ እንተ ዘይኮይኑ ተዛረቢ።', x: 'ውሑስ እንተ ዘይኮይኑ ተዛረቡ።' },
    's.plain.2': 'ብሓቂ ኣዝየ ደኺመ ኣለኹ።',
    's.plain.3': 'ብቐጥታ ናብቲ ቀንዲ ነገር ክኣቱ እየ።',
    'c.plain.q': 'ብጣዕሚ ብርቱዕ ዝናብ ይዘንብ ኣሎ!',
    'c.plain.a': 'እሞ ሎሚ ብኣውቶቡስ ክኸይድ እየ።',
    'c.plain.a.why': { m: 'ብርቱዕ ዝናብ፡ ኣውቶቡስ ካብ ዝናብ ይሕልወካ።', f: 'ብርቱዕ ዝናብ፡ ኣውቶቡስ ካብ ዝናብ ይሕልወኪ።', x: 'ብርቱዕ ዝናብ፡ ኣውቶቡስ ካብ ዝናብ ይሕልወኩም።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'c.easy': 'ምስላታት፡ ትርጉሞም ካልእ እዩ',
    'c.easy.b': { m: 'ኣብዚ ሰባት መብዛሕትኡ ግዜ ምስላታት ይጥቀሙ፡ ኣብ ስራሕ እውን። እቶም ቃላት ሓደ ነገር ይብሉ፡ ትርጉሞም ግን ካልእ እዩ። «Een eitje» ንእሽቶ እንቋቑሖ እዩ፡ ትርጉሙ ግን፡ ኣዝዩ ቀሊል ማለት እዩ። ንስኻ ባዕልኻ ምስላታት ክትጥቀም ኣየድልየካን። ምስላ ኣይተረደኣካን? እሞ እንታይ ማለት ምዃኑ ጥራይ ሕተት።', f: 'ኣብዚ ሰባት መብዛሕትኡ ግዜ ምስላታት ይጥቀሙ፡ ኣብ ስራሕ እውን። እቶም ቃላት ሓደ ነገር ይብሉ፡ ትርጉሞም ግን ካልእ እዩ። «Een eitje» ንእሽቶ እንቋቑሖ እዩ፡ ትርጉሙ ግን፡ ኣዝዩ ቀሊል ማለት እዩ። ንስኺ ባዕልኺ ምስላታት ክትጥቀሚ ኣየድልየክን። ምስላ ኣይተረደኣክን? እሞ እንታይ ማለት ምዃኑ ጥራይ ሕተቲ።' }, // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'በዚ እንታይ ማለትካ እዩ?',
    'c.easy.s': { m: 'ብጻይ ስራሕካ ነቲ ሓድሽ ዕማም ርእዩ «Dat is een eitje!» ይብል። እንታይ ማለቱ እዩ?', f: 'ብጻይ ስራሕኪ ነቲ ሓድሽ ዕማም ርእዩ «Dat is een eitje!» ይብል። እንታይ ማለቱ እዩ?', x: 'ብጻይ ስራሕኩም ነቲ ሓድሽ ዕማም ርእዩ «Dat is een eitje!» ይብል። እንታይ ማለቱ እዩ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.o1': 'እቲ ዕማም ኣዝዩ ቀሊል እዩ።',
    'c.easy.o2': 'እንቋቑሖ ክበልዕ ይደሊ።',
    'c.easy.o3': 'እቲ ዕማም ኣዝዩ ከቢድ እዩ።',
    'c.easy.w': { m: '«Een eitje» ማለት፡ ኣዝዩ ቀሊል። ብጻይ ስራሕካ እቲ ዕማም ቀልጢፉ ክውዳእ እዩ ኢሉ ይሓስብ።', f: '«Een eitje» ማለት፡ ኣዝዩ ቀሊል። ብጻይ ስራሕኪ እቲ ዕማም ቀልጢፉ ክውዳእ እዩ ኢሉ ይሓስብ።', x: '«Een eitje» ማለት፡ ኣዝዩ ቀሊል። ብጻይ ስራሕኩም እቲ ዕማም ቀልጢፉ ክውዳእ እዩ ኢሉ ይሓስብ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'c.plain': 'ብቐጥታ ምዝራብ',
    'c.plain.b': { m: 'ሆላንዳውያን ብጾት ስራሕ መብዛሕትኡ ግዜ ዝሓስብዎ ብቐጥታ ይዛረቡ። ሓደ ሓደ ግዜ ብምስላ ይጅምሩ፡ «Ik neem geen blad voor de mond.» ይብሉ። እዚ ማለት፡ ዝሓስቦ ብቕንዕና ክዛረብ እየ። ንሰብ ንምጽራፍ ኢሎም ኣይኮኑን ዝብልዎ። ንስኻ እውን እትሓስቦ ብቕንዕናን ብህድኣትን ክትዛረብ ትኽእል ኢኻ።', f: 'ሆላንዳውያን ብጾት ስራሕ መብዛሕትኡ ግዜ ዝሓስብዎ ብቐጥታ ይዛረቡ። ሓደ ሓደ ግዜ ብምስላ ይጅምሩ፡ «Ik neem geen blad voor de mond.» ይብሉ። እዚ ማለት፡ ዝሓስቦ ብቕንዕና ክዛረብ እየ። ንሰብ ንምጽራፍ ኢሎም ኣይኮኑን ዝብልዎ። ንስኺ እውን እትሓስብዮ ብቕንዕናን ብህድኣትን ክትዛረቢ ትኽእሊ ኢኺ።' },
    'c.plain.p': 'ዝሓስቦ ብቕንዕና ክዛረብ ይፍቀደለይ ዶ?',
    'c.plain.s': { m: 'ተቖጻጻሪትካ «Ik neem geen blad voor de mond.» ትብል። እንታይ ማለታ እያ?', f: 'ተቖጻጻሪትኪ «Ik neem geen blad voor de mond.» ትብል። እንታይ ማለታ እያ?', x: 'ተቖጻጻሪትኩም «Ik neem geen blad voor de mond.» ትብል። እንታይ ማለታ እያ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.o1': 'እትሓስቦ ብቕንዕና ክትነግር እያ።',
    'c.plain.o2': 'ክትዛረብ ኣይትደልን እያ።',
    'c.plain.o3': 'ቆጽሊ ትበልዕ ኣላ።',
    'c.plain.w': { m: '«Geen blad voor de mond nemen» ማለት፡ እትሓስቦ ብቕንዕናን ብቐጥታን ምዝራብ። ብዙሓት ሆላንዳውያን ኣብ ስራሕ ከም ልሙድ ይርእይዎ።', f: '«Geen blad voor de mond nemen» ማለት፡ እትሓስብዮ ብቕንዕናን ብቐጥታን ምዝራብ። ብዙሓት ሆላንዳውያን ኣብ ስራሕ ከም ልሙድ ይርእይዎ።' },
    'zg.zeil.lit': { m: 'ኣብ ሸራ ንእሽቶ ዓይኒ ክትሕዝ ዲኻ?', f: 'ኣብ ሸራ ንእሽቶ ዓይኒ ክትሕዚ ዲኺ?', x: 'ኣብ ሸራ ንእሽቶ ዓይኒ ክትሕዙ ዲኹም?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.m': { m: 'ኩሉ ብጽቡቕን ብድሕንነትን ይኸይድ ከም ዘሎ ክትከታተል ዲኻ?', f: 'ኩሉ ብጽቡቕን ብድሕንነትን ይኸይድ ከም ዘሎ ክትከታተሊ ዲኺ?', x: 'ኩሉ ብጽቡቕን ብድሕንነትን ይኸይድ ከም ዘሎ ክትከታተሉ ዲኹም?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.s': { m: 'ተቖጻጻሪትካ ንሓጺር ግዜ ክትወጽእ ኣለዋ። «Hou je een oogje in het zeil?» ትብል። እንታይ ማለታ እያ?', f: 'ተቖጻጻሪትኪ ንሓጺር ግዜ ክትወጽእ ኣለዋ። «Hou je een oogje in het zeil?» ትብል። እንታይ ማለታ እያ?', x: 'ተቖጻጻሪትኩም ንሓጺር ግዜ ክትወጽእ ኣለዋ። «Hou je een oogje in het zeil?» ትብል። እንታይ ማለታ እያ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.o1': { m: 'ንሳ ኣብ ዘየላ ግዜ ሓለዋ ግበር።', f: 'ንሳ ኣብ ዘየላ ግዜ ሓለዋ ግበሪ።', x: 'ንሳ ኣብ ዘየላ ግዜ ሓለዋ ግበሩ።' }, // nagelezen (2e lezing) // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.o2': { m: 'ኪድ እሞ ጃልባ ርአ።', f: 'ኪዲ እሞ ጃልባ ርኣዪ።' },
    'zg.zeil.o3': { m: 'ንሓጺር ግዜ ኣዒንትኻ ዕመት።', f: 'ንሓጺር ግዜ ኣዒንትኺ ዕመቲ።', x: 'ንሓጺር ግዜ ኣዒንትኹም ዕመቱ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.w': { m: '«Een oogje in het zeil houden» ማለት፡ ኩሉ ብጽቡቕ ይኸይድ ከም ዘሎ ምክትታል። እንታይ ከም እትከታተል ኣይተረደኣካን? ቅድሚ ምኻዳ ሕተታ።', f: '«Een oogje in het zeil houden» ማለት፡ ኩሉ ብጽቡቕ ይኸይድ ከም ዘሎ ምክትታል። እንታይ ከም እትከታተሊ ኣይተረደኣክን? ቅድሚ ምኻዳ ሕተትያ።' },
    'zg.lekker.lit': 'ጥዑም ኣይስምዓንን።',
    'zg.lekker.m': 'ቁሩብ ሕማም ይስምዓኒ ኣሎ።',
    'zg.lekker.s': { m: 'ሓደ ብጻይ ስራሕ ንግሆ ይድውለልካ፡ «Ik voel me niet lekker.» ይብል። እንታይ ማለቱ እዩ?', f: 'ሓደ ብጻይ ስራሕ ንግሆ ይድውለልኪ፡ «Ik voel me niet lekker.» ይብል። እንታይ ማለቱ እዩ?', x: 'ሓደ ብጻይ ስራሕ ንግሆ ይድውለልኩም፡ «Ik voel me niet lekker.» ይብል። እንታይ ማለቱ እዩ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.o1': 'ሕማም ይስምዖ ኣሎ።',
    'zg.lekker.o2': 'ቁርሱ ኣይጥዐሞን።',
    'zg.lekker.o3': 'ኣዝዩ ሕጉስ እዩ።',
    'zg.lekker.w': { m: '«Lekker» ብዛዕባ መግቢ እውን እዩ፡ ኣብዚ ግን «niet lekker» ማለት፡ ቁሩብ ሕሙም። ሕማም ክትሕብር ከለኻ ንስኻ እውን ክትብሎ ትኽእል ኢኻ።', f: '«Lekker» ብዛዕባ መግቢ እውን እዩ፡ ኣብዚ ግን «niet lekker» ማለት፡ ቁሩብ ሕሙም። ሕማም ክትሕብሪ ከለኺ ንስኺ እውን ክትብልዮ ትኽእሊ ኢኺ።' },
    'zg.batterij.lit': 'ባተሪይ ቻርጅ ክገብር እየ።',
    'zg.batterij.m': 'ደጊመ ሓይሊ ምእንቲ ክህልወኒ ከዕርፍ እየ።',
    'zg.batterij.s': { m: 'ቅድሚ ናይ ዕረፍቲ መዓልታታ ብጸይቲ ስራሕካ «Ik ga even mijn batterij opladen.» ትብል። እንታይ ማለታ እያ?', f: 'ቅድሚ ናይ ዕረፍቲ መዓልታታ ብጸይቲ ስራሕኪ «Ik ga even mijn batterij opladen.» ትብል። እንታይ ማለታ እያ?', x: 'ቅድሚ ናይ ዕረፍቲ መዓልታታ ብጸይቲ ስራሕኩም «Ik ga even mijn batterij opladen.» ትብል። እንታይ ማለታ እያ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.o1': 'ከተዕርፍ እያ።',
    'zg.batterij.o2': 'ባተሪ ተሌፎና ተወዲኡ።',
    'zg.batterij.o3': 'ተወሳኺ ሰዓታት ክትሰርሕ እያ።',
    'zg.batterij.w': { m: 'ኣብዚ ምስላ ሰባት ከም ተሌፎን እዮም፡ ድሕሪ ዕረፍቲ ደጊምካ ሓይሊ ይህልወካ። ስለዚ እዩ ናይ ዕረፍቲ መዓልታት ዘለዋ።', f: 'ኣብዚ ምስላ ሰባት ከም ተሌፎን እዮም፡ ድሕሪ ዕረፍቲ ደጊምኪ ሓይሊ ይህልወኪ። ስለዚ እዩ ናይ ዕረፍቲ መዓልታት ዘለዋ።', x: 'ኣብዚ ምስላ ሰባት ከም ተሌፎን እዮም፡ ድሕሪ ዕረፍቲ ደጊምኩም ሓይሊ ይህልወኩም። ስለዚ እዩ ናይ ዕረፍቲ መዓልታት ዘለዋ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.lit': 'ገለ ነገር ልስሉስ ኣይኮነን።',
    'zg.pluis.m': 'ገለ ነገር ጌጋ እዩ፡ ወይ ዘይእመን እዩ።',
    'zg.pluis.s': { m: 'ንሓደ ዓርክኻ ብዛዕባ ሓደ ስራሕ ትነግሮ፡ ውዕል የብሉን፡ ክፍሊት ብጥረ ገንዘብ እዩ፡ ፓስፖርትካ ድማ ክትህብ ኣለካ። ዓርክኻ «Er is iets niet pluis.» ይብል። እንታይ ማለቱ እዩ?', f: 'ንሓደ ዓርክኺ ብዛዕባ ሓደ ስራሕ ትነግርዮ፡ ውዕል የብሉን፡ ክፍሊት ብጥረ ገንዘብ እዩ፡ ፓስፖርትኪ ድማ ክትህቢ ኣለኪ። ዓርክኺ «Er is iets niet pluis.» ይብል። እንታይ ማለቱ እዩ?' },
    'zg.pluis.o1': 'ኣብዚ ስራሕ ገለ ጌጋ ነገር ኣሎ።',
    'zg.pluis.o2': 'እቲ ስራሕ ልስሉስን ጽቡቕን እዩ።',
    'zg.pluis.o3': { m: 'ሓድሽ ክዳን ክትገዝእ ኣለካ።', f: 'ሓድሽ ክዳን ክትገዝኢ ኣለኪ።', x: 'ሓድሽ ክዳን ክትገዝኡ ኣለኩም።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.w': { m: '«Niet pluis» ማለት፡ ቅኑዕ ዘይኮነ፡ ዘይእመን። ውዕል ዘይምህላውን ፓስፖርትካ ምሃብን ምልክታት መጠንቀቕታ እዮም።', f: '«Niet pluis» ማለት፡ ቅኑዕ ዘይኮነ፡ ዘይእመን። ውዕል ዘይምህላውን ፓስፖርትኪ ምሃብን ምልክታት መጠንቀቕታ እዮም።', x: '«Niet pluis» ማለት፡ ቅኑዕ ዘይኮነ፡ ዘይእመን። ውዕል ዘይምህላውን ፓስፖርትኩም ምሃብን ምልክታት መጠንቀቕታ እዮም።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.lit': 'ልምምድ ስነ-ጥበብ ይወልድ።',
    'zg.oefening.m': { m: 'ብዙሕ እንተ ተለማመድካ፡ ብጽቡቕ ክትክእሎ ኢኻ።', f: 'ብዙሕ እንተ ተለማመድኪ፡ ብጽቡቕ ክትክእልዮ ኢኺ።' },
    'zg.oefening.s': { m: 'እቲ ኮርስ ይኸብደካ። መምህርትኻ «Oefening baart kunst.» ትብል። እንታይ ማለታ እያ?', f: 'እቲ ኮርስ ይኸብደኪ። መምህርትኺ «Oefening baart kunst.» ትብል። እንታይ ማለታ እያ?', x: 'እቲ ኮርስ ይኸብደኩም። መምህርትኹም «Oefening baart kunst.» ትብል። እንታይ ማለታ እያ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.o1': { m: 'ምልምማድ ቀጽል፡ ሽዑ ብጽቡቕ ክትክእሎ ኢኻ።', f: 'ምልምማድ ቀጽሊ፡ ሽዑ ብጽቡቕ ክትክእልዮ ኢኺ።' },
    'zg.oefening.o2': { m: 'ናብ ትምህርቲ ስነ-ጥበብ ክትከይድ ኣለካ።', f: 'ናብ ትምህርቲ ስነ-ጥበብ ክትከዲ ኣለኪ።' },
    'zg.oefening.o3': { m: 'ደው በል፡ ንዓኻ ኣዝዩ ከቢድ እዩ።', f: 'ደው በሊ፡ ንዓኺ ኣዝዩ ከቢድ እዩ።', x: 'ደው በሉ፡ ንዓኹም ኣዝዩ ከቢድ እዩ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.w': 'እዚ ምስላ እዩ፡ ብልምምድ ኩሉ ይመሓየሽ። ንምምሃር ሆላንድኛ እውን ሓቂ እዩ።',
    'zg.zwartwit.lit': { m: 'ብጸሊም ኣብ ጻዕዳ ክህልወካ ኣረጋግጽ።', f: 'ብጸሊም ኣብ ጻዕዳ ክህልወኪ ኣረጋግጺ።', x: 'ብጸሊም ኣብ ጻዕዳ ክህልወኩም ኣረጋግጹ።' }, // nagelezen (2e lezing) // x: nieuw, nalezen // nagelezen AI 28 nov
    'zg.zwartwit.m': { m: 'ኣብ ወረቐት፡ ብጽሑፍ ክህልወካ ኣረጋግጽ።', f: 'ኣብ ወረቐት፡ ብጽሑፍ ክህልወኪ ኣረጋግጺ።', x: 'ኣብ ወረቐት፡ ብጽሑፍ ክህልወኩም ኣረጋግጹ።' }, // nagelezen (2e lezing) // x: nieuw, nalezen // nagelezen AI 28 nov
    'zg.zwartwit.s': { m: 'ሓላፊኻ ዝያዳ ደሞዝ ክህበካ ቃል ይኣትወልካ። ብጸይቲ ስራሕካ «Zorg dat je het zwart op wit hebt.» ትብል። እንታይ ማለታ እያ?', f: 'ሓላፊኺ ዝያዳ ደሞዝ ክህበኪ ቃል ይኣትወልኪ። ብጸይቲ ስራሕኪ «Zorg dat je het zwart op wit hebt.» ትብል። እንታይ ማለታ እያ?', x: 'ሓላፊኹም ዝያዳ ደሞዝ ክህበኩም ቃል ይኣትወልኩም። ብጸይቲ ስራሕኩም «Zorg dat je het zwart op wit hebt.» ትብል። እንታይ ማለታ እያ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.o1': { m: 'እቲ ቃል ብጽሑፍ ሕተቶ።', f: 'እቲ ቃል ብጽሑፍ ሕተትዮ።' },
    'zg.zwartwit.o2': { m: 'ጸሊምን ጻዕዳን ወረቐት ሕተት።', f: 'ጸሊምን ጻዕዳን ወረቐት ሕተቲ።', x: 'ጸሊምን ጻዕዳን ወረቐት ሕተቱ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.o3': { m: 'ገለ ኣይትሕተት።', f: 'ገለ ኣይትሕተቲ።', x: 'ገለ ኣይትሕተቱ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.w': { m: 'ብጽሑፍ ዘሎ ነገር መረጋገጺ እዩ። ንደሞዝ፡ ሰዓታትን ውዕልካን «zwart op wit» ሕተት።', f: 'ብጽሑፍ ዘሎ ነገር መረጋገጺ እዩ። ንደሞዝ፡ ሰዓታትን ውዕልኪን «zwart op wit» ሕተቲ።' },
    'zg.temooi.lit': 'እዚ ሓቂ ክኸውን ኣዝዩ ጽቡቕ እዩ።',
    'zg.temooi.m': 'ኣዝዩ ጽቡቕ ስለ ዝመስል፡ ሓቂ ዘይኮነ ይመስል።',
    'zg.temooi.s': { m: '«1000 ዩሮ ተዓዊትኩም! ሓበሬታ ባንኪኹም ስደዱ።» ዝብል መልእኽቲ ይመጸካ። ጎረቤትካ «Dat is te mooi om waar te zijn.» ትብል። እንታይ ማለታ እያ?', f: '«1000 ዩሮ ተዓዊትኩም! ሓበሬታ ባንኪኹም ስደዱ።» ዝብል መልእኽቲ ይመጸኪ። ጎረቤትኪ «Dat is te mooi om waar te zijn.» ትብል። እንታይ ማለታ እያ?', x: '«1000 ዩሮ ተዓዊትኩም! ሓበሬታ ባንኪኹም ስደዱ።» ዝብል መልእኽቲ ይመጸኩም። ጎረቤትኩም «Dat is te mooi om waar te zijn.» ትብል። እንታይ ማለታ እያ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.temooi.o1': 'ምናልባት ምትላል እዩ።',
    'zg.temooi.o2': { m: 'ዕድለኛ ኢኻ፡ ቀልጢፍካ ስደዶ።', f: 'ዕድለኛ ኢኺ፡ ቀልጢፍኪ ስደድዮ።' },
    'zg.temooi.o3': 'እቲ መልእኽቲ ኣዝዩ ጽቡቕ እዩ።',
    'zg.temooi.w': { m: 'ኣዝዮም ጽቡቓት ዝመስሉ ዕድላት መብዛሕትኡ ግዜ ምትላል እዮም። ሓበሬታ ባንኪኻ ፈጺምካ ኣይትስደድ።', f: 'ኣዝዮም ጽቡቓት ዝመስሉ ዕድላት መብዛሕትኡ ግዜ ምትላል እዮም። ሓበሬታ ባንኪኺ ፈጺምኪ ኣይትስደዲ።', x: 'ኣዝዮም ጽቡቓት ዝመስሉ ዕድላት መብዛሕትኡ ግዜ ምትላል እዮም። ሓበሬታ ባንኪኹም ፈጺምኩም ኣይትስደዱ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.lit': 'ህጹጽ ቅልጣፈ ሳሕቲ እዩ ጽቡቕ ዝኸውን።',
    'zg.haast.m': 'ምቅልጣፍ መብዛሕትኡ ግዜ ናብ ጌጋ የብጽሕ።',
    'zg.haast.s': { m: 'ደንጒኻ ኢኻ፡ ብቐይሕ መብራህቲ ብብሽክለታ ክትሓልፍ ትደሊ። ብጻይ ስራሕካ «Haastige spoed is zelden goed.» ይብል። እንታይ ማለቱ እዩ?', f: 'ደንጒኺ ኢኺ፡ ብቐይሕ መብራህቲ ብብሽክለታ ክትሓልፊ ትደልዪ። ብጻይ ስራሕኪ «Haastige spoed is zelden goed.» ይብል። እንታይ ማለቱ እዩ?' },
    'zg.haast.o1': { m: 'ኣይትቀላጠፍ፡ ውሑስ ኣይኮነን።', f: 'ኣይትቀላጠፊ፡ ውሑስ ኣይኮነን።', x: 'ኣይትቀላጠፉ፡ ውሑስ ኣይኮነን።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.o2': { m: 'ብሽክለታ ብዝያዳ ቅልጣፈ ዘውር።', f: 'ብሽክለታ ብዝያዳ ቅልጣፈ ዘውሪ።', x: 'ብሽክለታ ብዝያዳ ቅልጣፈ ዘውሩ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.o3': { m: 'ዝመጽእ ግዜ ባቡር ውሰድ።', f: 'ዝመጽእ ግዜ ባቡር ውሰዲ።', x: 'ዝመጽእ ግዜ ባቡር ውሰዱ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.w': 'እዚ ምስላ ማለት፡ ምቅልጣፍ መብዛሕትኡ ግዜ ናብ ጌጋ የብጽሕ። ካብ ሓደጋ፡ ቁሩብ ደቓይቕ ምድንጓይ ይሓይሽ።',
    'zg.waagt.lit': 'ዘይደፈረ ኣይዕወትን።',
    'zg.waagt.m': { m: 'ክትፍትን ኣለካ፡ እንተዘይኮይኑ ፈጺምካ ክትዕወት ኣይትኽእልን ኢኻ።', f: 'ክትፍትኒ ኣለኪ፡ እንተዘይኮይኑ ፈጺምኪ ክትዕወቲ ኣይትኽእሊን ኢኺ።' },
    'zg.waagt.s': { m: 'ሓደ ስራሕ ትርኢ፡ ግን ሆላንድኛኻ እኹል ኣይኮነን ኢልካ ትሓስብ። ኣሰልጣኒትካ «Wie niet waagt, die niet wint.» ትብል። እንታይ ማለታ እያ?', f: 'ሓደ ስራሕ ትርእዪ፡ ግን ሆላንድኛኺ እኹል ኣይኮነን ኢልኪ ትሓስቢ። ኣሰልጣኒትኪ «Wie niet waagt, die niet wint.» ትብል። እንታይ ማለታ እያ?' },
    'zg.waagt.o1': { m: 'ጥራይ ኣመልክት፡ እንተ ፈቲንካ ጥራይ ኢኻ ክትረኽቦ ትኽእል።', f: 'ጥራይ ኣመልክቲ፡ እንተ ፈቲንኪ ጥራይ ኢኺ ክትረኽብዮ ትኽእሊ።' },
    'zg.waagt.o2': { m: 'ነዚ ስራሕ ኣይተመልክት።', f: 'ነዚ ስራሕ ኣይተመልክቲ።', x: 'ነዚ ስራሕ ኣይተመልክቱ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.o3': { m: 'ክትዕወት ጸወታ ክትጻወት ኣለካ።', f: 'ክትዕወቲ ጸወታ ክትጻወቲ ኣለኪ።', x: 'ክትዕወቱ ጸወታ ክትጻወቱ ኣለኩም።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.w': { m: 'እዚ ምስላ ክትፍትን ይነግረካ። ምምልካት ብዙሕ ኣየኽፍልን፡ ካብ ነፍሲ ወከፍ ፈተነ ድማ ገለ ትመሃር።', f: 'እዚ ምስላ ክትፍትኒ ይነግረኪ። ምምልካት ብዙሕ ኣየኽፍልን፡ ካብ ነፍሲ ወከፍ ፈተነ ድማ ገለ ትመሃሪ።', x: 'እዚ ምስላ ክትፍትኑ ይነግረኩም። ምምልካት ብዙሕ ኣየኽፍልን፡ ካብ ነፍሲ ወከፍ ፈተነ ድማ ገለ ትመሃሩ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.lit': 'ዓሚል ንጉስ እዩ።',
    'zg.koning.m': { m: 'ዓሚል ኣዝዩ ኣገዳሲ እዩ፡ ብጽቡቕን ብሕያውነትን ሓግዞ።', f: 'ዓሚል ኣዝዩ ኣገዳሲ እዩ፡ ብጽቡቕን ብሕያውነትን ሓግዝዮ።' },
    'zg.koning.s': { m: 'ሓደ ዓሚል ቁሩብ ሕያዋይ ኣይኮነን። ተቖጻጻሪኻ «De klant is koning.» ይብል። እንታይ ማለቱ እዩ?', f: 'ሓደ ዓሚል ቁሩብ ሕያዋይ ኣይኮነን። ተቖጻጻሪኺ «De klant is koning.» ይብል። እንታይ ማለቱ እዩ?', x: 'ሓደ ዓሚል ቁሩብ ሕያዋይ ኣይኮነን። ተቖጻጻሪኹም «De klant is koning.» ይብል። እንታይ ማለቱ እዩ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.o1': { m: 'ሕያዋይ ኩን፡ ንዓሚል ድማ ብጽቡቕ ሓግዞ።', f: 'ሕያወይቲ ኩኒ፡ ንዓሚል ድማ ብጽቡቕ ሓግዝዮ።' },
    'zg.koning.o2': 'እቲ ዓሚል ሓቀኛ ንጉስ እዩ።',
    'zg.koning.o3': { m: 'ነቲ ዓሚል ክኸይድ ሕተቶ።', f: 'ነቲ ዓሚል ክኸይድ ሕተትዮ።' },
    'zg.koning.w': { m: 'ኣብ ድኳን ዓሚል ቀዳምነት ኣለዎ፡ ስለዚ ብትሕትና ትዛረብ። ዓሚል ብዘይ ኣኽብሮት ይዛረብ ወይ የፈራርሕ ድዩ? እሞ ንተቖጻጻሪኻ ጸውዕ።', f: 'ኣብ ድኳን ዓሚል ቀዳምነት ኣለዎ፡ ስለዚ ብትሕትና ትዛረቢ። ዓሚል ብዘይ ኣኽብሮት ይዛረብ ወይ የፈራርሕ ድዩ? እሞ ንተቖጻጻሪኺ ጸውዒ።', x: 'ኣብ ድኳን ዓሚል ቀዳምነት ኣለዎ፡ ስለዚ ብትሕትና ትዛረቡ። ዓሚል ብዘይ ኣኽብሮት ይዛረብ ወይ የፈራርሕ ድዩ? እሞ ንተቖጻጻሪኹም ጸውዑ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.lit': 'ግዜ ገንዘብ እዩ።',
    'zg.tijdgeld.m': { m: 'ግዜ ክቡር እዩ፡ ኣይተባኽኖ።', f: 'ግዜ ክቡር እዩ፡ ኣይተባኽንዮ።' },
    'zg.tijdgeld.s': { m: 'ሓላፊኻ እቲ ካምዮን ቀልጢፉ ክጽዓን ይደሊ። «Tijd is geld.» ይብል። እንታይ ማለቱ እዩ?', f: 'ሓላፊኺ እቲ ካምዮን ቀልጢፉ ክጽዓን ይደሊ። «Tijd is geld.» ይብል። እንታይ ማለቱ እዩ?', x: 'ሓላፊኹም እቲ ካምዮን ቀልጢፉ ክጽዓን ይደሊ። «Tijd is geld.» ይብል። እንታይ ማለቱ እዩ?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.o1': { m: 'ቀልጢፍካ ስራሕ፡ ግዜ ኣይተባኽን።', f: 'ቀልጢፍኪ ስርሒ፡ ግዜ ኣይተባኽኒ።', x: 'ቀልጢፍኩም ስርሑ፡ ግዜ ኣይተባኽኑ።' }, // nagelezen (2e lezing) // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.o2': { m: 'ብምድንጓይካ ገንዘብ ትረኽብ።', f: 'ብምድንጓይኪ ገንዘብ ትረኽቢ።', x: 'ብምድንጓይኩም ገንዘብ ትረኽቡ።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.o3': 'እቲ ሰዓት ዋግኡ ኣዝዩ ክቡር እዩ።',
    'zg.tijdgeld.w': 'እዚ ምስላ ግዜ ክቡር ምዃኑ የርኢ። ግን ፈጺሙ ንዘይውሑስ ስራሕ ወይ ብዘይ ክፍሊት ንዝስራሕ ሰዓታት ምኽንያት ኣይኮነን።',
    'zg.eindjes.lit': 'ንኣሽቱ ጫፋት ምስ ሓድሕዶም ምእሳር ከቢድ እዩ።',
    'zg.eindjes.m': 'ብዘሎ ገንዘብ ኩሉ ምኽፋል ከቢድ እዩ።',
    'zg.eindjes.s': 'ሓንቲ ብጸይቲ ስራሕ «Het is moeilijk om de eindjes aan elkaar te knopen.» ትብል። እንታይ ማለታ እያ?',
    'zg.eindjes.o1': 'ንኹሉ ዝኣክል ገንዘብ የብላን።',
    'zg.eindjes.o2': 'ገመድ ጫማኣ ክትኣስር ኣይትኽእልን እያ።',
    'zg.eindjes.o3': 'ምስፋይ ትመሃር ኣላ።',
    'zg.eindjes.w': { m: 'ብዙሓት ሰባት እዚ ይፈልጥዎ። ጸገም ገንዘብ ኣለካ? ኣቐዲምካ ሓገዝ ሕተት፡ ንኣብነት ኣብ ምምሕዳር ከተማኻ (gemeente)።', f: 'ብዙሓት ሰባት እዚ ይፈልጥዎ። ጸገም ገንዘብ ኣለኪ? ኣቐዲምኪ ሓገዝ ሕተቲ፡ ንኣብነት ኣብ ምምሕዳር ከተማኺ (gemeente)።', x: 'ብዙሓት ሰባት እዚ ይፈልጥዎ። ጸገም ገንዘብ ኣለኩም? ኣቐዲምኩም ሓገዝ ሕተቱ፡ ንኣብነት ኣብ ምምሕዳር ከተማኹም (gemeente)።' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "ስራሕ ክበዝሕ ከሎ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "ቁሩብ ብቕልጡፍ ምስራሕ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "ንእሽቶ ስኒ (ናይ ጊር) ምውሳኽ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "ካብ ቁጽጽር ምውጻእ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "ካብ ኢድ ወጻኢ ምኻድ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "ምስ ሓድሽ ነገር ብቕልጡፍ ምልማድ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "ብቕልጡፍ ማርሻ ምቕያር", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "ብዘይ ጸገም ምኻድ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "ኣብ ንኣሽቱ መንኮርኮር ምኻድ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "ዝከኣል ውሑድ ስራሕ ምስራሕ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "ንኣሽቱ ወሰናቱ ምኻድ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "ምሉእ መዓልትን ምሉእ ለይትን ምስራሕ፡ ብዘይ ምቁራጽ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "ነቲ ሰዓት ዙርያ ምስራሕ", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "ቁሩብ ብቕልጡፍ ክንሰርሕ ኣሎና።", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "ካብ ቁጽጽር ይወጽእ ኣሎ። ሓገዝ የድልየኒ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "ብጽቡቕ ዕድል፡ ኩሉ እንደገና ብዘይ ጸገም ይኸይድ ኣሎ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': { m: "እቲ መደብ ተቐይሩ። ብቕልጡፍ ክትለማመዶ ትኽእል ዶ?", f: "እቲ መደብ ተቐይሩ። ብቕልጡፍ ክትለማመድዮ ትኽእሊ ዶ?", x: "እቲ መደብ ተቐይሩ። ብቕልጡፍ ክትለማመድዎ ትኽእሉ ዶ?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "እወ ብርግጽ። ሕጂ ቅድም እንታይ ክገብር ኣለኒ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "ስራሕ ክበዝሕ ከሎ ዝብሃሉ ምስላታት", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': { m: "ስራሕ ምስ ዝበዝሕ፡ ብዙሕ ግዜ ብዛዕባ ቅልጣፈ ምስላታት ትሰምዕ። «Een tandje bijzetten» ማለት፡ ቁሩብ ብቕልጡፍ ምስራሕ። «Het loopt uit de hand» ማለት፡ ካብ ቁጽጽር ይወጽእ ኣሎ። ኣዝዩ ይበዝሓካ ድዩ? ብግዜኡ ንገር። ብቕልጡፍ ምስራሕ ንስራሕ ፈጺሙ ውሕስነቱ ከጉድሎ የብሉን።", f: "ስራሕ ምስ ዝበዝሕ፡ ብዙሕ ግዜ ብዛዕባ ቅልጣፈ ምስላታት ትሰምዒ። «Een tandje bijzetten» ማለት፡ ቁሩብ ብቕልጡፍ ምስራሕ። «Het loopt uit de hand» ማለት፡ ካብ ቁጽጽር ይወጽእ ኣሎ። ኣዝዩ ይበዝሓኪ ድዩ? ብግዜኡ ንገሪ። ብቕልጡፍ ምስራሕ ንስራሕ ፈጺሙ ውሕስነቱ ከጉድሎ የብሉን።", x: "ስራሕ ምስ ዝበዝሕ፡ ብዙሕ ግዜ ብዛዕባ ቅልጣፈ ምስላታት ትሰምዑ። «Een tandje bijzetten» ማለት፡ ቁሩብ ብቕልጡፍ ምስራሕ። «Het loopt uit de hand» ማለት፡ ካብ ቁጽጽር ይወጽእ ኣሎ። ኣዝዩ ይበዝሓኩም ድዩ? ብግዜኡ ንገሩ። ብቕልጡፍ ምስራሕ ንስራሕ ፈጺሙ ውሕስነቱ ከጉድሎ የብሉን።" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "ኣዝዩ በዚሑ ኣሎ። ክትሕግዙኒ ትኽእሉ ዶ?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': { m: "ተቖጻጻሪትካ ከምዚ ትብል፡ «We moeten een tandje bijzetten.»። እንታይ ማለታ እያ?", f: "ተቖጻጻሪትኪ ከምዚ ትብል፡ «We moeten een tandje bijzetten.»። እንታይ ማለታ እያ?", x: "ተቖጻጻሪትኩም ከምዚ ትብል፡ «We moeten een tandje bijzetten.»። እንታይ ማለታ እያ?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "ቁሩብ ብቕልጡፍ ክንሰርሕ ኣሎና።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "ማሽን ክንጽግን ኣሎና።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "ኣቐዲምና ናብ ገዛ ክንከይድ ንኽእል።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "«Een tandje bijzetten» ምናልባት ካብ ጊር ማሽን ወይ ብሽክለታ ዝመጸ እዩ። ትርጉሙ፡ ቁሩብ ብቕልጡፍ ምኻድ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "ንምቕያር ድልውነት፡ እንታይ ቅድም ከም ዝመጽእ ድማ ምሕታት።", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "ገለ ነገር ክበላሾ ከሎ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "ንእሽቶ ጌጋ ምግባር", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "ንእሽቶ ስፍየት ምውዳቕ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "ንረስዖ፡ ይቕረ ተባሂሉ እዩ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "ሑጻ ኣብ ልዕሊኡ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "ምቕላዕ (ሓሶት ወይ ተንኮል)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "ብውሽጢ ዘንቢል ምውዳቕ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "መፍትሒ ንምርካብ ብሓባር ምዝራብ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "ርእስታት ኣብ ሓደ ምግባር", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "ካብ ዝተፈቕደ ንላዕሊ ምግባር", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "ካብ ንእሽቶ መጽሓፍ ወጻኢ ምኻድ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "ዝተበላሸወ ምጽጋን (መብዛሕትኡ ግዜ ካልእ ሰብ ዘበላሸዎ)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "ፍርስራስ ምጽራግ", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "ይቕሬታ፡ ንእሽቶ ጌጋ ገይረ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "መፍትሒ ንምርካብ ብሓባር ንዘራረብ።", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "እዚ ባዕለይ ኣይውስኖን እየ። እዚ ካብ ዝፍቀደለይ ንላዕሊ ምኾነ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "ጽቡቕ ኮይኑ ተወዲኡ። ንረስዖ!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "የቐንየለይ። ዝመጽእ ግዜ ዝያዳ ክጥንቀቕ እየ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "ድሕሪ ጌጋ፡ «zand erover»", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': { m: "ኩሉ ሰብ ኣብ ስራሕ ጌጋ ይገብር። ብቕጽበት ንገር፡ ይቕሬታ ድማ ሕተት። መብዛሕትኡ ግዜ እቲ መልሲ ምስላ እዩ፡ «Zand erover.»። እዚ ማለት፡ ይቕረ ተባሂሉ፡ ንረስዖ። «Een steekje laten vallen» ማለት፡ ንእሽቶ ጌጋ ምግባር። ኣብዚ ብጌጋ ክትሓፍር ኣየድልየካን። ምሕባኡ ዝኸፍአ እዩ።", f: "ኩሉ ሰብ ኣብ ስራሕ ጌጋ ይገብር። ብቕጽበት ንገሪ፡ ይቕሬታ ድማ ሕተቲ። መብዛሕትኡ ግዜ እቲ መልሲ ምስላ እዩ፡ «Zand erover.»። እዚ ማለት፡ ይቕረ ተባሂሉ፡ ንረስዖ። «Een steekje laten vallen» ማለት፡ ንእሽቶ ጌጋ ምግባር። ኣብዚ ብጌጋ ክትሓፍሪ ኣየድልየኪን። ምሕባኡ ዝኸፍአ እዩ።", x: "ኩሉ ሰብ ኣብ ስራሕ ጌጋ ይገብር። ብቕጽበት ንገሩ፡ ይቕሬታ ድማ ሕተቱ። መብዛሕትኡ ግዜ እቲ መልሲ ምስላ እዩ፡ «Zand erover.»። እዚ ማለት፡ ይቕረ ተባሂሉ፡ ንረስዖ። «Een steekje laten vallen» ማለት፡ ንእሽቶ ጌጋ ምግባር። ኣብዚ ብጌጋ ክትሓፍሩ ኣየድልየኩምን። ምሕባኡ ዝኸፍአ እዩ።" }, // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.oops.p': "ይቕሬታ፡ እዚ ናተይ ጌጋ ነይሩ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': { m: "ጌጋ ገይርካ ይቕሬታ ሓቲትካ። ተቖጻጻሪትካ ከምዚ ትብል፡ «Zand erover.»። እንታይ ማለታ እያ?", f: "ጌጋ ገይርኪ ይቕሬታ ሓቲትኪ። ተቖጻጻሪትኪ ከምዚ ትብል፡ «Zand erover.»። እንታይ ማለታ እያ?", x: "ጌጋ ገይርኩም ይቕሬታ ሓቲትኩም። ተቖጻጻሪትኩም ከምዚ ትብል፡ «Zand erover.»። እንታይ ማለታ እያ?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "ይቕረ ተባሂሉ፡ ንረስዖ።", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': { m: "መሬት ክትጸርግ ኣለካ።", f: "መሬት ክትጸርጊ ኣለኪ።", x: "መሬት ክትጸርጉ ኣለኩም።" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': { m: "ገና ኣብ ልዕሌኻ ሓሪቓ ኣላ።", f: "ገና ኣብ ልዕሌኺ ሓሪቓ ኣላ።", x: "ገና ኣብ ልዕሌኹም ሓሪቓ ኣላ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': { m: "«Zand erover» ማለት፡ ብዛዕባኡ ደጊምና ኣይንዛረብን። ጌጋኻ ይቕረ ተባሂሉ እዩ።", f: "«Zand erover» ማለት፡ ብዛዕባኡ ደጊምና ኣይንዛረብን። ጌጋኺ ይቕረ ተባሂሉ እዩ።", x: "«Zand erover» ማለት፡ ብዛዕባኡ ደጊምና ኣይንዛረብን። ጌጋኹም ይቕረ ተባሂሉ እዩ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "ምስጋና፡ ዝያዳ ንምጥንቃቕ ድማ ቃል ምእታው።", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
