import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Tigrinya (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'እቲ ዛንታ', // nieuw, nalezen
    'v.u.deel': 'ክፋል {n} ካብ {m}', // nieuw, nalezen
    'v.u.vorige': 'ኣብ ዝሓለፈ ግዜ', // nieuw, nalezen
    'v.u.morgen': 'ጽባሕ እቲ ዛንታ ይቕጽል።', // nieuw, nalezen
    'v.u.uit': 'እቲ ዛንታ ተወዲኡ። ጽቡቕ ሰሪሕኩም!', // nieuw, nalezen
    'v.u.schrijf': { m: 'እንታይ ትጽሕፍ?', f: 'እንታይ ትጽሕፊ?', x: 'እንታይ ትጽሕፉ?' }, // nieuw, nalezen
    'v.1.t': 'እታ ወረቐት', // nieuw, nalezen
    'v.1.1': 'ከመይ ሓዲርኩም! ናብ ጋንታና እንቋዕ ብደሓን መጻእኩም።', // nieuw, nalezen
    'v.1.2': { m: 'እዚ ከብሒኻ እዩ፡ ቁጽሪ ሸውዓተ።', f: 'እዚ ከብሒኺ እዩ፡ ቁጽሪ ሸውዓተ።', x: 'እዚ ከብሒኹም እዩ፡ ቁጽሪ ሸውዓተ።' }, // nieuw, nalezen
    'v.1.3': { m: 'እንቋዕ ብደሓን መጻእካ! ጽባሕ ኣብ ካንቲን ርአ።', f: 'እንቋዕ ብደሓን መጻእኪ! ጽባሕ ኣብ ካንቲን ርአዪ።', x: 'እንቋዕ ብደሓን መጻእኩም! ጽባሕ ኣብ ካንቲን ርኣዩ።' }, // nieuw, nalezen
    'v.1.4': 'ወረቐት? መን ጽሒፍዋ?', // nieuw, nalezen
    'v.1.a': 'ኣይፈልጥን እየ።', // nieuw, nalezen
    'v.1.b': 'ጽባሕ የራኽበና።', // nieuw, nalezen
    'v.1.c': 'ኣይፋል፡ የቐንየለይ።', // nieuw, nalezen
    'v.1.r': 'ዘገርም እዩ! ጽባሕ ኣብ ካንቲን ክንርኢ ኢና።', // nieuw, nalezen
    'v.2.t': 'እቲ ቡን', // nieuw, nalezen
    'v.2.1': { m: 'ርአ፡ ኣብ ጣውላ ኩባያ ኣሎ።', f: 'ርአዪ፡ ኣብ ጣውላ ኩባያ ኣሎ።', x: 'ርኣዩ፡ ኣብ ጣውላ ኩባያ ኣሎ።' }, // nieuw, nalezen
    'v.2.2': { m: 'እዚ ንዓኻ እዩ። ጽቡቕ መዓልቲ!', f: 'እዚ ንዓኺ እዩ። ጽቡቕ መዓልቲ!', x: 'እዚ ንዓኹም እዩ። ጽቡቕ መዓልቲ!' }, // nieuw, nalezen
    'v.2.3': { m: 'እዚ ቡን ንዓኻ ድዩ?', f: 'እዚ ቡን ንዓኺ ድዩ?', x: 'እዚ ቡን ንዓኹም ድዩ?' }, // nieuw, nalezen
    'v.2.a': 'ኣይፋል፡ ሎሚ ሰኑይ እዩ።', // nieuw, nalezen
    'v.2.b': 'እወ፡ እዚ ንዓይ እዩ።', // nieuw, nalezen
    'v.2.c': 'እወ፡ ጽባሕ ክመጽእ እየ።', // nieuw, nalezen
    'v.2.r': 'እቲ ቡን ገና ውዑይ እዩ። ሕጂ ኣብዚ መን ነይሩ?', // nieuw, nalezen
    'v.3.t': 'Bram ድዩ?', // nieuw, nalezen
    'v.3.1': 'Bram እዩ ኢለ እሓስብ።', // nieuw, nalezen
    'v.3.2': 'ኣነ? ኣይፋል፡ ኣነ ፈጺመ ወረቐት ኣይጽሕፍን እየ።', // nieuw, nalezen
    'v.3.3': { m: 'ርአ፡ ሓደ ሰብ ብሰማያዊ ፒሮ ይጽሕፍ።', f: 'ርአዪ፡ ሓደ ሰብ ብሰማያዊ ፒሮ ይጽሕፍ።', x: 'ርኣዩ፡ ሓደ ሰብ ብሰማያዊ ፒሮ ይጽሕፍ።' }, // nieuw, nalezen
    'v.3.4': { m: 'ሰማያዊ ፒሮ ኣለካ ዶ?', f: 'ሰማያዊ ፒሮ ኣለኪ ዶ?', x: 'ሰማያዊ ፒሮ ኣለኩም ዶ?' }, // nieuw, nalezen
    'v.3.a': 'ኣይፋል፡ ፒሮይ ጸሊም እዩ።', // nieuw, nalezen
    'v.3.b': 'ኣይፋል፡ ብኣውቶቡስ እየ ዝኸይድ።', // nieuw, nalezen
    'v.3.c': 'እወ፡ ክሳብ ሰዓት ሓሙሽተ።', // nieuw, nalezen
    'v.3.r': { m: 'ጽናሕ! ኣብኡ ሰማያዊ ፒሮ ኣሎ። ናይ መን እዩ?', f: 'ጽንሒ! ኣብኡ ሰማያዊ ፒሮ ኣሎ። ናይ መን እዩ?', x: 'ጽንሑ! ኣብኡ ሰማያዊ ፒሮ ኣሎ። ናይ መን እዩ?' }, // nieuw, nalezen
    'v.4.t': 'እቲ ሰማያዊ ፒሮ', // nieuw, nalezen
    'v.4.1': 'እዋእ፡ እዚ ፒሮይ እዩ!', // nieuw, nalezen
    'v.4.2': 'Amina፡ እተን ወረቓቕቲ ንስኺ ዲኺ ትጽሕፍየን?', // nieuw, nalezen
    'v.4.3': 'ኣይፋል። ሓደ ሰብ ፒሮይ ተለቂሑ።', // nieuw, nalezen
    'v.4.4': { m: 'ን Amina እንታይ ክትሓታ ትደሊ?', f: 'ን Amina እንታይ ክትሓትያ ትደልዪ?', x: 'ን Amina እንታይ ክትሓትዋ ትደልዩ?' }, // nieuw, nalezen
    'v.4.a': 'ዕረፍቲ ሰዓት ክንደይ እዩ?', // nieuw, nalezen
    'v.4.b': 'መውጽኢ ኣበይ ኣሎ?', // nieuw, nalezen
    'v.4.c': 'ፒሮኺ መን ተለቂሑ?', // nieuw, nalezen
    'v.4.r': 'Amina ትብል፡ መነጽር ዘለዎ ሰብ!', // nieuw, nalezen
    'v.5.t': 'መነጽር ዘለዎ ሰብ', // nieuw, nalezen
    'v.5.1': 'Jada፡ ንስኺ መነጽር ኣለኪ!', // nieuw, nalezen
    'v.5.2': 'እዚ ናይ ድሕነት መነጽር እዩ። ኣነ ኣይነበርኩን።', // nieuw, nalezen
    'v.5.3': { m: 'ጽባሕ ናብቲ ዓቢ ማዕጾ ምጻእ። ሰዓት ዓሰርተ።', f: 'ጽባሕ ናብቲ ዓቢ ማዕጾ ምጽኢ። ሰዓት ዓሰርተ።', x: 'ጽባሕ ናብቲ ዓቢ ማዕጾ ምጽኡ። ሰዓት ዓሰርተ።' }, // nieuw, nalezen
    'v.5.4': { m: 'ሰዓት ክንደይ ኣብኡ ክትከውን ኣለካ?', f: 'ሰዓት ክንደይ ኣብኡ ክትኮኒ ኣለኪ?', x: 'ሰዓት ክንደይ ኣብኡ ክትኮኑ ኣለኩም?' }, // nieuw, nalezen
    'v.5.a': 'ሰዓት ክልተ።', // nieuw, nalezen
    'v.5.b': 'ሰዓት ዓሰርተ።', // nieuw, nalezen
    'v.5.c': 'ሰዓት ዓሰርተ ክልተ።', // nieuw, nalezen
    'v.5.r': { m: 'ጽቡቕ። ስለዚ ምሳኻ ክኸይድ እየ።', f: 'ጽቡቕ። ስለዚ ምሳኺ ክኸይድ እየ።', x: 'ጽቡቕ። ስለዚ ምሳኹም ክኸይድ እየ።' }, // nieuw, nalezen
    'v.6.t': 'ኣብቲ ዓቢ ማዕጾ', // nieuw, nalezen
    'v.6.1': 'ሰዓት ዓሰርተ ኮይኑ። ዋላ ሓደ ኣይርእን ኣለኹ።', // nieuw, nalezen
    'v.6.2': 'ኣብዚ እንታይ ትገብሩ ኣለኹም?', // nieuw, nalezen
    'v.6.3': { m: 'ኣብዚ ሳጹን ኣሎ። ናትካ ድዩ?', f: 'ኣብዚ ሳጹን ኣሎ። ናትኪ ድዩ?', x: 'ኣብዚ ሳጹን ኣሎ። ናትኩም ድዩ?' }, // nieuw, nalezen
    'v.6.a': 'ኣይፈልጥን እየ። ሕጂ ክርኢ እየ።', // nieuw, nalezen
    'v.6.b': 'እወ፡ ጠምየ ኣለኹ።', // nieuw, nalezen
    'v.6.c': 'ኣይፋል፡ ኣብ ደገ ዝናብ ይዘንብ ኣሎ።', // nieuw, nalezen
    'v.6.r': { m: 'ርአ፡ ስምካ ኣብቲ ሳጹን ኣሎ!', f: 'ርአዪ፡ ስምኪ ኣብቲ ሳጹን ኣሎ!', x: 'ርኣዩ፡ ስምኩም ኣብቲ ሳጹን ኣሎ!' }, // nieuw, nalezen
    'v.7.t': 'እቲ ሳጹን', // nieuw, nalezen
    'v.7.1': { m: 'ነቲ ሳጹን ክፈቶ!', f: 'ነቲ ሳጹን ክፈትዮ!', x: 'ነቲ ሳጹን ክፈትዎ!' }, // nieuw, nalezen
    'v.7.2': 'ጓንቲ! ጽቡቕ እዩ።', // nieuw, nalezen
    'v.7.3': 'ብልክዕ ይኸውን ዶ?', // nieuw, nalezen
    'v.7.a': 'እወ፡ ጽባሕ ክመጽእ እዩ።', // nieuw, nalezen
    'v.7.b': 'ኣይፋል፡ ሎሚ ዓርቢ እዩ።', // nieuw, nalezen
    'v.7.c': 'እወ፡ ብጣዕሚ ጽቡቕ ይኸውን።', // nieuw, nalezen
    'v.7.r': { m: 'ልክዕ? ስለዚ ዓቐንካ መን ይፈልጥ?', f: 'ልክዕ? ስለዚ ዓቐንኪ መን ይፈልጥ?', x: 'ልክዕ? ስለዚ ዓቐንኩም መን ይፈልጥ?' }, // nieuw, nalezen
    'v.8.t': 'ዓቐነይ መን ይፈልጥ?', // nieuw, nalezen
    'v.8.1': 'Henk ናይ ኩሉ ዓቐን ዝርዝር ኣለዎ።', // nieuw, nalezen
    'v.8.2': 'Henk ድማ መነጽር ኣለዎ!', // nieuw, nalezen
    'v.8.3': { m: 'እንሆ ይመጽእ ኣሎ። ን Henk እንታይ ትሓቶ?', f: 'እንሆ ይመጽእ ኣሎ። ን Henk እንታይ ትሓትዮ?', x: 'እንሆ ይመጽእ ኣሎ። ን Henk እንታይ ትሓትዎ?' }, // nieuw, nalezen
    'v.8.a': 'Henk፡ ንስኻ እውን ሓድሽ ዲኻ?', // nieuw, nalezen
    'v.8.b': 'Henk፡ እተን ወረቓቕቲ ንስኻ ዲኻ ትጽሕፈን?', // nieuw, nalezen
    'v.8.c': 'Henk፡ እቲ ኣውቶቡስ ኣበይ ኣሎ?', // nieuw, nalezen
    'v.8.r': { m: 'ጽባሕ ኣንጊህካ ምጻእ። ሽዑ ኩሉ ክነግር እየ።', f: 'ጽባሕ ኣንጊህኪ ምጽኢ። ሽዑ ኩሉ ክነግር እየ።', x: 'ጽባሕ ኣንጊህኩም ምጽኡ። ሽዑ ኩሉ ክነግር እየ።' }, // nieuw, nalezen
    'v.9.t': 'ናይ Henk ዛንታ', // nieuw, nalezen
    'v.9.1': 'እወ፡ እተን ወረቓቕቲ ኣነ እየ ዝጽሕፈን።', // nieuw, nalezen
    'v.9.2': 'ቅድሚ ሰላሳ ዓመት ኣነ ኣብዚ ሓድሽ ነይረ።', // nieuw, nalezen
    'v.9.3': 'ዋላ ሓደ ምሳይ ኣይዛረብን ነይሩ። ከቢድ ነይሩ።', // nieuw, nalezen
    'v.9.4': 'ሽዑ ካብ መሳርሕተይ ወረቐት በጺሓትኒ።', // nieuw, nalezen
    'v.9.a': 'ክንደይ ጽቡቕ እዩ። የቐንየለይ Henk።', // nieuw, nalezen
    'v.9.b': 'ዘሕዝን እዩ። ግዜ የብለይን።', // nieuw, nalezen
    'v.9.c': 'ክቡር እዩ። ኣይፋል፡ የቐንየለይ።', // nieuw, nalezen
    'v.9.r': { m: 'ጽባሕ ሓድሽ ሰብ ክመጽእ እዩ። ክትሕግዘኒ ዲኻ?', f: 'ጽባሕ ሓድሽ ሰብ ክመጽእ እዩ። ክትሕግዝኒ ዲኺ?', x: 'ጽባሕ ሓድሽ ሰብ ክመጽእ እዩ። ክትሕግዙኒ ዲኹም?' }, // nieuw, nalezen
    'v.10.t': { m: 'ናትካ ወረቐት', f: 'ናትኪ ወረቐት', x: 'ናትኩም ወረቐት' }, // nieuw, nalezen
    'v.10.1': 'ሎሚ ሳራ ትጅምር። ንሳ ሓዳስ እያ።', // nieuw, nalezen
    'v.10.2': 'እቲ ሰማያዊ ፒሮ እንሆ።', // nieuw, nalezen
    'v.10.3': { m: 'ሎሚ እታ ወረቐት ንስኻ ዲኻ ትጽሕፋ?', f: 'ሎሚ እታ ወረቐት ንስኺ ዲኺ ትጽሕፍያ?', x: 'ሎሚ እታ ወረቐት ንስኹም ዲኹም ትጽሕፍዋ?' }, // nieuw, nalezen
    'v.10.a': 'ይቕሬታ! ጽባሕ ኣይክእልን እየ።', // nieuw, nalezen
    'v.10.b': { m: 'ተጠንቀቕ! እቲ ባይታ ርሑስ እዩ።', f: 'ተጠንቀቒ! እቲ ባይታ ርሑስ እዩ።', x: 'ተጠንቀቑ! እቲ ባይታ ርሑስ እዩ።' }, // nieuw, nalezen
    'v.10.c': { m: 'እንቋዕ ብደሓን መጻእካ! ጽባሕ ኣብ ካንቲን ርአ።', f: 'እንቋዕ ብደሓን መጻእኪ! ጽባሕ ኣብ ካንቲን ርአዪ።', x: 'እንቋዕ ብደሓን መጻእኩም! ጽባሕ ኣብ ካንቲን ርኣዩ።' }, // nieuw, nalezen
    'v.10.r': { m: 'ብጣዕሚ ጽቡቕ! ሕጂ እተን ወረቓቕቲ ንስኻ ትጽሕፈን።', f: 'ብጣዕሚ ጽቡቕ! ሕጂ እተን ወረቓቕቲ ንስኺ ትጽሕፍየን።', x: 'ብጣዕሚ ጽቡቕ! ሕጂ እተን ወረቓቕቲ ንስኹም ትጽሕፍወን።' }, // nieuw, nalezen
  },
};

export default t;
