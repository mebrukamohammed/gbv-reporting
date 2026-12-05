'use client';

import React, { useEffect, useRef, useState } from 'react';
import AuthGuard from '../components/AuthGuard';
import Link from 'next/link';
import {
  Home,
  BookOpen,
  AlertTriangle,
  Users,
  Globe,
  Heart,
  ShieldAlert,
  ShieldCheck,
  DollarSign,
  EyeOff,
  Smartphone,
  Hand,
  ArrowRight,
  ArrowLeft,
  LogOut,
  PhoneCall,
} from 'lucide-react';

const LEARN_CONTENT = {
  en: {
    brandName: 'መልሕቅ',
    brandSub: 'Melhik • Speak • Seek Support • Enjoy Your Rights',
    nav: {
      home: 'Home',
      learn: 'Learn',
      report: 'Report',
      circle: 'Safe Circle',
      police: 'Police Portal',
      quickExit: 'Quick Exit',
    },
    hero: {
      titleLine1: "It's Not",
      titleLine2: 'Your Fault',
      subtitle: 'You deserve respect, safety, and kindness — always.',
      reassurance:
        'Gender-based violence is never your fault, no matter what you were wearing, where you were, or what you did.',
      badge: 'You are not alone. ♡',
      stripTitle: 'Different choices. One goal: Safety and respect.',
      stripDesc:
        'Every girl and woman deserves to feel safe, be heard, and get support. Clothing, appearance, age, or background never justify violence.',
    },
    sixSection: {
      heading: 'Explore the Six Types of GBV',
      subheading:
        'Select a card to learn about each type, see examples, and find a next step.',
      examplesLabel: 'Examples',
      getHelpCta: 'Get Help',
      reportCta: 'Report GBV',
      types: [
        {
          id: 'physical',
          title: 'Physical Violence',
          summary: 'Using physical force to hurt, restrain, or injure someone.',
          examples: [
            'Slapping, hitting, or kicking.',
            'Pushing, choking, or restraining someone.',
            'Throwing objects at someone.',
            'Causing injuries intentionally.',
          ],
          supportNote:
            'Medical care and documentation can help keep you safe even if you are deciding what to do next.',
        },
        {
          id: 'emotional',
          title: 'Emotional & Psychological Abuse',
          summary: 'Words or behaviors that humiliate, intimidate, isolate, or erode self-worth.',
          examples: [
            'Constant insults, name-calling, or public humiliation.',
            'Threats toward you, your children, or people you care about.',
            'Isolating you from family, friends, or community support.',
            'Blaming you for someone else’s anger or mistreatment.',
          ],
          supportNote:
            'Emotional harm is real and valid. Speaking with a counselor or trusted peer can help you feel grounded.',
        },
        {
          id: 'sexual',
          title: 'Sexual Violence',
          summary: 'Any sexual act, attempt, or advance without free, informed, and ongoing consent.',
          examples: [
            'Unwanted touching, assault, or coercion.',
            'Sexual acts within marriage or a relationship without consent.',
            'Pressure or threats used to force sexual activity.',
            'Exploitation or abuse where someone cannot freely consent.',
          ],
          supportNote:
            'Timely medical and counseling support is confidential and centered on your comfort and choice.',
        },
        {
          id: 'economic',
          title: 'Economic Abuse',
          summary: 'Controlling money, work, or resources to create dependence or hardship.',
          examples: [
            'Taking away wages, savings, or financial allowance.',
            'Preventing someone from working, studying, or earning income.',
            'Denying basic needs like food, healthcare, or transport.',
            'Forcing someone into debt or hiding shared household funds.',
          ],
          supportNote:
            'Financial control can make leaving or getting help feel difficult—support services can help you plan safely.',
        },
        {
          id: 'harassment',
          title: 'Harassment & Controlling Behavior',
          summary: 'Repeated unwanted attention, stalking, or monitoring that restricts freedom.',
          examples: [
            'Following, stalking, or waiting outside home, school, or work.',
            'Demanding constant check-ins or location updates.',
            'Unwanted comments, gestures, or persistent pestering.',
            'Controlling who you speak to or where you go.',
          ],
          supportNote:
            'Saving messages or noting dates and places in a safe spot can help if you choose legal or safety support.',
        },
        {
          id: 'online',
          title: 'Online Violence',
          summary: 'Abuse, threats, or non-consensual sharing carried out through phones or the internet.',
          examples: [
            'Sharing private photos, videos, or personal details without consent.',
            'Sending abusive messages, threats, or coordinated harassment online.',
            'Hacking accounts or installing spyware/tracking apps.',
            'Impersonation or spreading harmful rumors digitally.',
          ],
          supportNote:
            'If safe to do so, taking screenshots and changing passwords can help protect your accounts.',
        },
      ],
    },
    footer: {
      callLabel: 'Call 1234',
      emergencyLabel: 'Emergency: 911 / 991',
      tagline: 'Speak • Seek Support • Enjoy your rights.',
    },
  },
  am: {
    brandName: 'መልሕቅ',
    brandSub: 'ተናገሪ • ድጋፍ አግኝ • መብትሽን አስጠብቂ',
    nav: {
      home: 'መነሻ',
      learn: 'ተማሪ',
      report: 'ሪፖርት አድርጊ',
      circle: 'የደህንነት ክበብ',
      police: 'የፖሊስ ፖርታል',
      quickExit: 'በፍጥነት ውጣ',
    },
    hero: {
      titleLine1: 'የአንቺ',
      titleLine2: 'ጥፋት አይደለም',
      subtitle: 'ሁልጊዜም መከበር፣ ደህንነት እና ደግነት ይገባሻል።',
      reassurance:
        'ጾታዊ ጥቃት በምንም መልኩ የአንቺ ጥፋት አይደለም — ምንም ልበሺ፣ የትም ሁኝ ወይም ምንም አድርጊ።',
      badge: 'ብቻሽን  አይደለሽም። ♡',
      stripTitle: 'የተለያዩ ምርጫዎች። አንድ ግብ፡ ደህንነት እና መከባበር።',
      stripDesc:
        'እያንዳንዷ ልጃገረድ እና ሴት ደህንነት እንዲሰማት፣ እንድትደመጥ እና ድጋፍ እንድታገኝ ይገባል። አለባበስ፣ እድሜ ወይም አመጣጥ ጥቃትን አያጸድቅም።',
    },
    sixSection: {
      heading: 'ስድስቱን የጾታዊ ጥቃት አይነቶች ይወቁ',
      subheading:
        'ስለ እያንዳንዱ አይነት ለማንበብ፣ ምሳሌዎችን ለማየት እና ቀጣይ እርምጃ ለማግኘት ካርድ ይምረጡ።',
      examplesLabel: 'ምሳሌዎች',
      getHelpCta: 'እርዳታ ያግኙ',
      reportCta: 'ጥቃት ሪፖርት ያድርጉ',
      types: [
        {
          id: 'physical',
          title: 'አካላዊ ጥቃት',
          summary: 'ሰውን ለመጉዳት፣ ለማሰር ወይም ጉዳት ለማድረስ አካላዊ ኃይል መጠቀም።',
          examples: [
            'መማታት፣ መደብደብ ወይም መርገጥ።',
            'መግፋት፣ ማነቅ ወይም በኃይል መያዝ።',
            'እቃዎችን መወርወር።',
            'ሆን ብሎ አካላዊ ጉዳት ማድረስ።',
          ],
          supportNote:
            'የህክምና እርዳታ እና መረጃ መያዝ ቀጣይ ውሳኔዎን እስኪወስኑ ደህንነትዎን ለመጠበቅ ይረዳል።',
        },
        {
          id: 'emotional',
          title: 'ስሜታዊ እና ስነ-ልቦናዊ ጥቃት',
          summary: 'በራስ መተማመንን የሚያዳክሙ፣ የሚያዋርዱ ወይም የሚያስፈራሩ ንግግሮች እና ድርጊቶች።',
          examples: [
            'የማያቋርጥ ስድብ፣ ማንቋሸሽ ወይም በሰው ፊት ማዋረድ።',
            'በእርስዎ፣ በልጆችዎ ወይም በሚወዷቸው ሰዎች ላይ ማስፈራራት።',
            'ከቤተሰብ፣ ከጓደኞች ወይም ከማህበረሰብ ድጋፍ ማግለል።',
            'ለሌላ ሰው ቁጣ ወይም ጥቃት እርስዎን ተጠያቂ ማድረግ።',
          ],
          supportNote:
            'ስሜታዊ ጉዳት እውነተኛ ነው። ከአማካሪ ወይም ከታመነ ሰው ጋር ማውራት እፎይታ ሊሰጥ ይችላል።',
        },
        {
          id: 'sexual',
          title: 'ጾታዊ ጥቃት',
          summary: 'ነጻ እና ግልጽ ፈቃድ ሳይኖር የሚፈጸም ማንኛውም ጾታዊ ድርጊት ወይም ሙከራ።',
          examples: [
            'ያለፈቃድ መንካት፣ ጥቃት ወይም ማስገደድ።',
            'በትዳር ወይም በግንኙነት ውስጥ ያለፈቃድ የሚፈጸም ጾታዊ ድርጊት።',
            'በዛቻ ወይም በማስገደድ ጾታዊ ድርጊት እንዲፈጸም ማድረግ።',
            'በነጻነት ፈቃድ መስጠት በማይቻልበት ሁኔታ የሚፈጸም ብዝበዛ።',
          ],
          supportNote:
            'የህክምና እና የስነ-ልቦና ድጋፍ ሚስጥራዊ ነው፤ ውሳኔውም በእርስዎ ምቾት ላይ የተመሰረተ ነው።',
        },
        {
          id: 'economic',
          title: 'ኢኮኖሚያዊ ጥቃት',
          summary: 'ጥገኝነት ወይም ችግር ለመፍጠር ገንዘብን፣ ስራን ወይም ሀብትን መቆጣጠር።',
          examples: [
            'ደመወዝን፣ ቁጠባን ወይም የገንዘብ ድጋፍን መውሰድ።',
            'እንዳይሰሩ፣ እንዳይማሩ ወይም ገቢ እንዳያገኙ መከልከል።',
            'እንደ ምግብ፣ ህክምና ወይም መጓጓዣ ያሉ መሰረታዊ ፍላጎቶችን መከልከል።',
            'በዕዳ ውስጥ ማስገባት ወይም የጋራ ገንዘብን መደበቅ።',
          ],
          supportNote:
            'የገንዘብ ቁጥጥር እርዳታ መጠየቅን አስቸጋሪ ሊያደርግ ይችላል፤ የድጋፍ አገልግሎቶች በደህና እንዲያቅዱ ያግዛሉ።',
        },
        {
          id: 'harassment',
          title: 'ትንኮሳ እና ተቆጣጣሪ ባህሪ',
          summary: 'ነጻነትን የሚገድብ ተደጋጋሚ ያልተፈለገ ክትትል ወይም ትንኮሳ።',
          examples: [
            'ከቤት፣ ከትምህርት ቤት ወይም ከስራ ቦታ መከታተል ወይም መጠበቅ።',
            'የማያቋርጥ የስልክ ጥሪ ወይም ያሉበትን ቦታ እንዲነግሩ ማስገደድ።',
            'ያልተፈለገ ቃላት፣ እንቅስቃሴ ወይም የማያቋርጥ መረበሽ።',
            'ከማን ጋር እንደሚያወሩ ወይም የት እንደሚሄዱ መቆጣጠር።',
          ],
          supportNote:
            'መልዕክቶችን ወይም ቀናትን በደህና ቦታ መመዝገብ ለህግ ወይም ለደህንነት ድጋፍ ጠቃሚ ሊሆን ይችላል።',
        },
        {
          id: 'online',
          title: 'ዲጂታል / የመስመር ላይ ጥቃት',
          summary: 'በስልክ ወይም በኢንተርኔት አማካኝነት የሚፈጸም ማስፈራራት፣ ትንኮሳ ወይም ያለፈቃድ መረጃ ማጋራት።',
          examples: [
            'የግል ፎቶዎችን፣ ቪዲዮዎችን ወይም መረጃዎችን ያለፈቃድ ማጋራት።',
            'በመስመር ላይ ስድብ፣ ማስፈራራት ወይም ቡድናዊ ትንኮሳ መላክ።',
            'መለያዎችን መጥለፍ ወይም የክትትል መተግበሪያዎችን መጫን።',
            'በሌላ ስም መጠቀም ወይም የውሸት ወሬ ማሰራጨት።',
          ],
          supportNote:
            'ደህንነትዎ ከተጠበቀ ስክሪንሾት ማንሳት እና የይለፍ ቃል መቀየር መለያዎን ለመጠበቅ ይረዳል።',
        },
      ],
    },
    footer: {
      callLabel: 'ይደውሉ 1234',
      emergencyLabel: 'አስቸኳይ: 911 / 991',
      tagline: 'ተናገሪ • ድጋፍ አገኝም • መብትሽን አስጠብቂ'
    },
  },
  om: {
    brandName: 'መልሕቅ',
    brandSub: 'Melhik • Dubbadhu • Deeggarsa Barbaadi • Fayyi',
    nav: {
      home: 'Mana',
      learn: 'Baradhu',
      report: 'Gabaasi',
      circle: 'Marsaa Nageenyaa',
      police: 'Poortaalii Poolisii',
      quickExit: 'Ariitiin Bahi',
    },
    hero: {
      titleLine1: 'Dogoggora',
      titleLine2: 'Keetii Miti',
      subtitle: 'Yeroo hunda kabaja, nageenyaa fi gaarummaan siif mala.',
      reassurance:
        'Miidhaan koorniyaa irratti hundaa’e gonkumaa dogoggora keetii miti — uffata kee, bakka jirtu ykn wanta gooteen wal hin qabatu.',
      badge: 'Kophaa kee miti. ♡',
      stripTitle: 'Filannoo adda addaa. Kaayyoo tokko: Nageenyaa fi kabaja.',
      stripDesc:
        'Intallii fi dubartiin hundi nagaa akka itti dhaga’amu, akka dhaggeeffatamuu fi deeggarsa akka argatu mirga qaba.',
    },
    sixSection: {
      heading: 'Gosa Miidhaa Koorniyaa Ja’an Qoradhu',
      subheading:
        'Gosa tokkoon tokkoo barachuuf, fakkeenya ilaaluuf fi tarkaanfii itti aanu fudhachuuf kaardii filadhu.',
      examplesLabel: 'Fakkeenyawwan',
      getHelpCta: 'Gargaarsa Argadhu',
      reportCta: 'Miidhaa Gabaasi',
      types: [
        {
          id: 'physical',
          title: 'Miidhaa Qaamaa',
          summary: 'Nama miidhuuf, qabuuf ykn madaa geessisuuf humna qaamaa fayyadamuu.',
          examples: [
            'Kabaluu, reebuu ykn dhiituu.',
            'Dhiibuu, hudhuu ykn humnaan qabuu.',
            'Wanta tokko nama irratti darbachuu.',
            'Jabeessanii madaa qaamaa geessisuu.',
          ],
          supportNote:
            'Yaala fayyaa fi galmee qabachuun murtoo itti aanu fudhachuuf si gargaara.',
        },
        {
          id: 'emotional',
          title: 'Miidhaa Miiraa fi Xiinsammuu',
          summary: 'Jecha ykn gocha nama salphisu, sodaachisu, adda baasuu fi ofitti amanamummaa miidhu.',
          examples: [
            'Arrabsoo walirraa hin cinne, maqaa dhahuu ykn nama duratti salphisuu.',
            'Si, ijoollee kee ykn namoota jaallattu irratti sodaachisuu.',
            'Maatii, hiriyoota ykn hawaasa irraa adda baasuu.',
            'Aarii ykn miidhaa nama biraatiif si komachuu.',
          ],
          supportNote:
            'Miidhaan xiinsammuu dhugaa dha. Gorsaa ykn nama amanamaa wajjin dubbachuun ni gargaara.',
        },
        {
          id: 'sexual',
          title: 'Miidhaa Saalaa',
          summary: 'Heyyama bilisaa fi ifa ta’e malee gocha saalaa kamiyyuu raawwachuu ykn yaaluu.',
          examples: [
            'Heyyama malee qaama tuquu, weeraruu ykn dirqisiisuu.',
            'Gaa’ela ykn walitti dhufeenya keessatti heyyama malee wal qunnamtii raawwachuu.',
            'Sodaachisuu ykn dirqisiisuun gocha saalaa raawwachiisuu.',
            'Nama bilisaan heyyama kennuu hin dandeenye irratti miidhaa geessisuu.',
          ],
          supportNote:
            'Deeggarsi fayyaa fi gorsaa iccitii dha, filannoo fi nagaa keetiif dursa kenna.',
        },
        {
          id: 'economic',
          title: 'Miidhaa Dinagdee',
          summary: 'Hirkattummaa uumuuf maallaqa, hojii ykn qabeenya to’achuu.',
          examples: [
            'Mindaa, qusannaa ykn deeggarsa maallaqaa fudhachuu.',
            'Akka hin hojjenne, hin baranne ykn galii hin arganne dhoowwuu.',
            'Nyaata, yaala ykn geejjiba dhoowwachuu.',
            'Idaa keessa galchuu ykn maallaqa waloo dhoksuu.',
          ],
          supportNote:
            'To’annaan maallaqaa deeggarsa gaafachuu ulfaachisuu danda’a; tajaajilli deeggarsaa akka karoorfattu si gargaara.',
        },
        {
          id: 'harassment',
          title: 'Dhiphinaa fi Gocha To’annoo',
          summary: 'Bilisa ta’uu kan dhorku hordoffii ykn dhiphina hin barbaadamne irra deddeebiin geessisuu.',
          examples: [
            'Mana, mana barumsaa ykn bakka hojii irraa hordofuu ykn eeggachuu.',
            'Yeroo hunda bilbiluu ykn bakka jirtu akka himtu dirqisiisuu.',
            'Jecha hin barbaadamne, sochii fi jeequmsa walirraa hin cinne.',
            'Eenyu wajjin akka dubbattu ykn eessa akka deemtu to’achuu.',
          ],
          supportNote:
            'Ergaa ykn guyyaa bakka nagaa qabutti galmeessuun deeggarsa seeraaf ni fayyada.',
        },
        {
          id: 'online',
          title: 'Miidhaa Interneetii / Dijitaalaa',
          summary: 'Bilbila ykn interneetii fayyadamuun sodaachisuu, arrabsuu ykn suuraa heyyama malee qooduu.',
          examples: [
            'Suuraa, viidiyoo ykn odeeffannoo dhuunfaa heyyama malee maxxansuu.',
            'Interneetii irratti ergaa arrabsoo, sodaachisaa ykn tuuta waloo erguu.',
            'Herrega cabsuu ykn appii hordoffii kaa’uu.',
            'Maqaa nama biraatiin fayyadamuu ykn oduu sobaa facaasuu.',
          ],
          supportNote:
            'Yoo nagaa ta’e, screenshot kaasuun fi password jijjiiruun herrega kee eeguuf gargaara.',
        },
      ],
    },
    footer: {
      callLabel: 'Bilbili 1234',
      emergencyLabel: 'Hatattamaa: 911 / 991',
      tagline: 'Dubbadhu • Deeggarsa Barbaadi • Fayyi',
    },
  },
  ti: {
    brandName: 'መልሕቅ',
    brandSub: 'ተዛረቢ • ደገፍ ድለዪ • ሕወዪ',
    nav: {
      home: 'መበገሲ',
      learn: 'ተምሃሪ',
      report: 'ሪፖርት ግበሪ',
      circle: 'ክቢ ድሕነት',
      police: 'ፖርታል ፖሊስ',
      quickExit: 'ብቕልጡፍ ውጻእ',
    },
    hero: {
      titleLine1: 'ናትኪ',
      titleLine2: 'ጌጋ ኣይኮነን',
      subtitle: 'ኩሉ ግዜ ክብሪ፣ ድሕነትን ርሕራሐን ይግብኣኪ እዩ።',
      reassurance:
        'ጾታዊ መጥቃዕቲ ብዝኾነ መንገዲ ናትኪ ጌጋ ኣይኮነን — እንታይ እውን እንተተኸደንኪ፣ ኣበይ እውን እንተሃለኺ ወይ እንታይ እውን እንተገበርኪ።',
      badge: 'በይንኺ ኣይኮንክን። ♡',
      stripTitle: 'ዝተፈላለዩ ምርጫታት። ሓደ ዕላማ፡ ድሕነትን ምክብባርን።',
      stripDesc:
        'ነፍሲ ወከፍ ጓልን ሰበይትን ድሕነት ክስምዓ፣ ክትስማዕን ደገፍ ክትረክብን ይግብኣ። ክዳን፣ ዕድመ ወይ መበቆል ንመጥቃዕቲ ኣየጽድቕን እዩ።',
    },
    sixSection: {
      heading: 'ሽዱሽተ ዓይነታት ጾታዊ መጥቃዕቲ ፈልጢ',
      subheading:
        'ብዛዕባ ነፍሲ ወከፍ ዓይነት ንምፍላጥ፣ ኣብነታት ንምርኣይን ቀጻሊ ስጉምቲ ንምውሳድን ካርድ ምረጺ።',
      examplesLabel: 'ኣብነታት',
      getHelpCta: 'ሓገዝ ርኸቢ',
      reportCta: 'መጥቃዕቲ ሪፖርት ግበሪ',
      types: [
        {
          id: 'physical',
          title: 'ኣካላዊ መጥቃዕቲ',
          summary: 'ንሰብ ንምጉዳእ፣ ንምእሳር ወይ ጉድኣት ንምብጻሕ ኣካላዊ ሓይሊ ምጥቃም።',
          examples: [
            'ምጽፋዕ፣ ምህራም ወይ ምርጋጽ።',
            'ምድፋእ፣ ምሕናቕ ወይ ብሓይሊ ምሓዝ።',
            'ኣቕሑት ምድርባይ።',
            'ብፍላጥ ኣካላዊ ጉድኣት ምብጻሕ።',
          ],
          supportNote:
            'ሕክምናዊ ሓገዝን ሓበሬታ ምሓዝን ቀጻሊ ውሳኔ ክሳብ ትውስኒ ድሕነትኪ ንምሕላው ይሕግዝ።',
        },
        {
          id: 'emotional',
          title: 'ስነ-ልቦናውን ስምዒታውን መጥቃዕቲ',
          summary: 'ርእሰ-ተኣማንነት ዘዳኽም፣ ዘዋርድ ወይ ዘፍርህ ቃላትን ተግባራትን።',
          examples: [
            'ዘየቋርጽ ጸርፊ፣ ምንዕዓቕ ወይ ኣብ ቅድሚ ሰብ ምውራድ።',
            'ኣብ ልዕሌኺ፣ ኣብ ደቅኺ ወይ ኣብ እተፍቅርዮም ሰባት ምፍርራህ።',
            'ካብ ስድራ ቤት፣ ኣዕሩኽ ወይ ማሕበረሰብ ምፍላይ።',
            'ንሓደ ካልእ ሰብ ቁጥዓ ወይ መጥቃዕቲ ንዓኺ ተሓታቲ ምግባር።',
          ],
          supportNote:
            'ስምዒታዊ ጉድኣት ሓቂ እዩ። ምስ ኣማኻሪ ወይ ዝእመን ሰብ ምዝርራብ ሓገዝ ይህብ።',
        },
        {
          id: 'sexual',
          title: 'ጾታዊ መጥቃዕቲ',
          summary: 'ነጻን ንጹርን ፍቓድ ብዘይብሉ ዝፍጸም ዝኾነ ጾታዊ ተግባር ወይ ፈተነ።',
          examples: [
            'ብዘይፍቓድ ምትንካፍ፣ መጥቃዕቲ ወይ ምግዳድ።',
            'ኣብ ሓዳር ወይ ርክብ ብዘይፍቓድ ዝፍጸም ጾታዊ ርክብ።',
            'ብምፍርራህ ወይ ምግዳድ ጾታዊ ተግባር ክፍጸም ምግባር።',
            'ብነጻነት ፍቓድ ምሃብ ኣብ ዘይከኣለሉ እዋን ዝፍጸም በደል።',
          ],
          supportNote:
            'ሕክምናውን ስነ-ልቦናውን ሓገዝ ምስጢራዊ እዩ፤ ውሳኔ ድማ ኣብ ምቾትኪ እዩ ዝምርኮስ።',
        },
        {
          id: 'economic',
          title: 'ቁጠባዊ መጥቃዕቲ',
          summary: 'ጥገኝነት ወይ ጸገም ንምፍጣር ገንዘብ፣ ስራሕ ወይ ንብረት ምቁጽጻር።',
          examples: [
            'ደሞዝ፣ ቁጠባ ወይ ናይ ገንዘብ ሓገዝ ምውሳድ።',
            'ከይትሰርሒ፣ ከይትምሃሪ ወይ ኣታዊ ከይትረኽቢ ምኽልካል።',
            'ከም መግቢ፣ ሕክምና ወይ መጓዓዝያ ዝኣመሰሉ መሰረታዊ ድሌታት ምኽልካል።',
            'ኣብ ዕዳ ምእታው ወይ ናይ ሓባር ገንዘብ ምሕባእ።',
          ],
          supportNote:
            'ናይ ገንዘብ ቁጽጽር ሓገዝ ምሕታት ኣጸጋሚ ክገብሮ ይኽእል፤ ናይ ደገፍ ኣገልግሎታት ብድሕነት ክትውጥኒ ይሕግዙ።',
        },
        {
          id: 'harassment',
          title: 'ምብድዳህን ተቆጻጻሪ ባህርይን',
          summary: 'ናጽነት ዝገድብ ተደጋጋሚ ዘይድለ ክትትል ወይ ምብድዳህ።',
          examples: [
            'ካብ ገዛ፣ ቤት ትምህርቲ ወይ ስራሕ ምክትታል ወይ ምጽባይ።',
            'ዘየቋርጽ ምድዋል ወይ ዘለኺዮ ቦታ ክትነግሪ ምግዳድ።',
            'ዘይድለ ቃላት፣ ምንቅስቓስ ወይ ዘየቋርጽ ምርባሽ።',
            'ምስ መን ከም እትዛረቢ ወይ ናበይ ከም እትኸዲ ምቁጽጻር።',
          ],
          supportNote:
            'መልእኽትታት ወይ ዕለታት ኣብ ውሑስ ቦታ ምምዝጋብ ንሕጋዊ ወይ ድሕነት ደገፍ ይጠቅም።',
        },
        {
          id: 'online',
          title: 'ኦንላይን / ዲጂታላዊ መጥቃዕቲ',
          summary: 'ብስልኪ ወይ ኢንተርነት ዝፍጸም ምፍርራህ፣ ጸርፊ ወይ ብዘይፍቓድ ስእሊ ምዝርጋሕ።',
          examples: [
            'ብሕታዊ ስእልታት፣ ቪድዮታት ወይ ሓበሬታ ብዘይፍቓድ ምዝርጋሕ።',
            'ኣብ ኦንላይን ጸርፊ፣ ምፍርራህ ወይ ጉጅለኣዊ መጥቃዕቲ ምስዳድ።',
            'ኣካውንት ምጥላፍ ወይ ናይ ክትትል ኣፕ ምጽዓን።',
            'ብስም ካልእ ምጥቃም ወይ ናይ ሓሶት ወረ ምዝርጋሕ።',
          ],
          supportNote:
            'ድሕነትኪ እንተተሓልዩ፣ ስክሪንሾት ምውሳድን ፓስዎርድ ምቕያርን ንኣካውንትኪ ንምሕላው ይሕግዝ።',
        },
      ],
    },
    footer: {
      callLabel: 'ደውሉ 1234',
      emergencyLabel: 'ህጹጽ: 911 / 991',
      tagline: 'ተዛረቢ • ደገፍ ድለዪ • ሕወዪ',
    },
  },
};

/* Extra UI strings used by the new features (kept separate from LEARN_CONTENT). */
const UI_EXTRA = {
  en: {
    startCta: 'Start learning',
    tapHint: 'Tap a card to see details and a picture.',
    prev: 'Previous',
    next: 'Next',
    exitHint: 'Tip: press Esc twice to leave this page quickly.',
    langLabel: 'Select language',
    resetLabel: 'Back to first type',
  },
  am: {
    startCta: 'መማር ይጀምሩ',
    tapHint: 'ዝርዝር እና ምስል ለማየት ካርድ ይንኩ።',
    prev: 'ቀዳሚ',
    next: 'ቀጣይ',
    exitHint: 'ምክር፡ በፍጥነት ለመውጣት Esc ሁለት ጊዜ ይጫኑ።',
    langLabel: 'ቋንቋ ይምረጡ',
    resetLabel: 'ወደ መጀመሪያው ተመለስ',
  },
  om: {
    startCta: 'Barachuu jalqabi',
    tapHint: 'Bal’ina fi suuraa ilaaluuf kaardii tuqi.',
    prev: 'Duraa',
    next: 'Itti aanu',
    exitHint: 'Gorsa: Ariitiin bahuuf Esc altokko lama tuqi.',
    langLabel: 'Afaan filadhu',
    resetLabel: 'Gara jalqabaatti deebi’i',
  },
  ti: {
    startCta: 'ምምሃር ጀምሪ',
    tapHint: 'ዝርዝርን ስእልን ንምርኣይ ካርድ ንኽዒ።',
    prev: 'ዝሓለፈ',
    next: 'ዝቕጽል',
    exitHint: 'ምኽሪ፡ ብቕልጡፍ ንምውጻእ Esc ክልተ ግዜ ጠውቒ።',
    langLabel: 'ቋንቋ ምረጺ',
    resetLabel: 'ናብ ቀዳማይ ተመለስ',
  },
};

const TYPE_ICONS = {
  physical: Hand,
  emotional: Heart,
  sexual: ShieldAlert,
  economic: DollarSign,
  harassment: EyeOff,
  online: Smartphone,
};

/*
  Put your pictures in /public/images/gbv/ using these file names.
  Use calm, non-graphic illustrations (no depictions of injuries or violence).
  If a file is missing, a purple placeholder with the type's icon is shown instead.
*/
const TYPE_IMAGES = {
  physical: '/physical.webp',
  emotional: '/emotional.jpg',
  sexual: '/sexual.jpg',
  economic: '/economic.jpg',
  harassment: '/harassment.jpg',
  online: '/online.jpg',
};

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E22CE] focus-visible:ring-offset-2';

function quickExit() {
  window.location.replace('https://www.google.com');
}

/* Image with a friendly purple fallback if the file is missing or fails to load. */
function SafeImage({ src, alt, FallbackIcon, className = '', children }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  // Catches images that failed before React hydrated.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-gradient-to-br from-[#E9D5FF] via-[#F3E8FF] to-[#DCC8FF] ${className}`}
    >
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/70 flex items-center justify-center shadow-inner">
            <FallbackIcon className="w-12 h-12 sm:w-14 sm:h-14 text-[#6D28D9]" />
          </div>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt=""
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {children}
    </div>
  );
}

function NavPill({ href, label, Icon, active, compact = false }) {
  const base = compact ? 'px-3.5 py-2 text-xs shrink-0' : 'px-3.5 py-1.5 text-sm';
  const state = active
    ? 'bg-[#4C1D95] text-white shadow-sm'
    : 'text-[#3B0764] hover:bg-purple-100 transition';
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-1.5 rounded-full font-semibold ${base} ${state} ${FOCUS_RING}`}
    >
      <Icon className={`w-4 h-4 ${active ? '' : 'text-purple-600'}`} />
      {label}
    </Link>
  );
}

export default function LearnPage() {
  const [lang, setLang] = useState('en');
  const [selectedTypeId, setSelectedTypeId] = useState('physical');
  const panelRef = useRef(null);

  const t = LEARN_CONTENT[lang] || LEARN_CONTENT.en;
  const ui = UI_EXTRA[lang] || UI_EXTRA.en;
  const types = t.sixSection.types;
  const activeIndex = Math.max(
    0,
    types.findIndex((item) => item.id === selectedTypeId)
  );
  const activeType = types[activeIndex];
  const ActiveIcon = TYPE_ICONS[activeType.id] || Hand;

  const navItems = [
    { href: '/home', label: t.nav.home, Icon: Home },
    { href: '/learn', label: t.nav.learn, Icon: BookOpen, active: true },
    { href: '/report', label: t.nav.report, Icon: AlertTriangle },
    { href: '/safe-circle', label: t.nav.circle, Icon: Users },
    { href: '/police', label: t.nav.police, Icon: ShieldCheck },
  ];

  // Keep the <html lang> attribute in sync with the chosen language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Press Esc twice quickly to leave the page.
  useEffect(() => {
    let last = 0;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      const now = Date.now();
      if (now - last < 800) quickExit();
      last = now;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const selectType = (id) => {
    setSelectedTypeId(id);
    // On small screens the detail card sits below the cards, so bring it into view.
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({
          behavior: reduce ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  };

  const goPrev = () => selectType(types[(activeIndex - 1 + types.length) % types.length].id);
  const goNext = () => selectType(types[(activeIndex + 1) % types.length].id);

  return (
    <AuthGuard>
            <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#EDE2FF] via-[#F6EFFF] to-[#EFE3FF] text-[#2E1065]">
      <style>{`
        @keyframes melhikFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: none; }
        }
        .melhik-fade { animation: melhikFade .35s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .melhik-fade { animation: none; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* ==================== TOP BAR ==================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <Link href="/home" className={`flex items-center gap-2.5 rounded-lg ${FOCUS_RING}`}>
            <span className="text-xl sm:text-2xl font-extrabold text-[#4C1D95]">
              {t.brandName}
            </span>
            <span className="hidden sm:inline text-xs font-semibold text-purple-600 border-l border-purple-200 pl-2.5">
              {t.brandSub}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => (
              <NavPill key={item.href} {...item} />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-purple-50 border border-purple-200 rounded-full px-2.5 py-1 focus-within:ring-2 focus-within:ring-[#7E22CE]">
              <Globe className="w-4 h-4 text-purple-700 mr-1" aria-hidden="true" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label={ui.langLabel}
                className="bg-transparent text-xs font-bold text-[#3B0764] focus:outline-none cursor-pointer"
              >
                <option value="en">English</option>
                <option value="am">አማርኛ</option>
                <option value="om">Afaan Oromo</option>
                <option value="ti">ትግርኛ</option>
              </select>
            </div>

            <button
              type="button"
              onClick={quickExit}
              title={ui.exitHint}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition ${FOCUS_RING}`}
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.quickExit}</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation (scrolls sideways if it does not fit) */}
        <nav
          aria-label="Main"
          className="md:hidden border-t border-purple-100 px-3 py-2 flex items-center gap-1.5 overflow-x-auto"
        >
          {navItems.map((item) => (
            <NavPill key={item.href} {...item} compact />
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* ==================== HERO REASSURANCE BANNER ==================== */}
        <section className="rounded-3xl bg-gradient-to-br from-[#EFE4FF] via-[#F8F3FF] to-[#E9D8FF] border border-purple-200/90 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left reassurance copy */}
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1E103A] leading-[1.05] tracking-tight">
                {t.hero.titleLine1}
                <span className="block">{t.hero.titleLine2}</span>
              </h1>

              <p className="text-base sm:text-lg font-bold text-[#3B0764] max-w-md">
                {t.hero.subtitle}
              </p>

              <div className="rounded-2xl bg-[#6D28D9] text-white px-5 py-4 shadow-md flex items-start gap-3">
                <Heart
                  className="w-5 h-5 mt-0.5 shrink-0 text-purple-200 fill-purple-200"
                  aria-hidden="true"
                />
                <p className="text-sm sm:text-base font-semibold leading-relaxed">
                  {t.hero.reassurance}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#types"
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4C1D95] text-white text-sm font-extrabold shadow hover:bg-[#3B0764] transition ${FOCUS_RING}`}
                >
                  {ui.startCta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              
              </div>
            </div>

            {/* Right solidarity visual */}
            <div className="lg:col-span-6 relative">
              <SafeImage
                src="/fault.jpg"
                alt="Diverse women together in safety and solidarity"
                FallbackIcon={Heart}
                className="rounded-[2rem] border-2 border-purple-300/80 shadow-lg aspect-[16/10]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E1065]/35 via-transparent to-transparent pointer-events-none" />
              </SafeImage>

              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-3 sm:right-4 inline-block bg-white text-[#4C1D95] font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full border border-purple-200 shadow-md">
                {t.hero.badge}
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="mt-8 bg-white rounded-2xl border border-purple-200/80 px-5 py-4 shadow-sm flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-purple-100 text-[#5B21B6] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-[#1E103A]">
                {t.hero.stripTitle}
              </p>
              <p className="text-xs sm:text-sm text-purple-900/80 mt-0.5">{t.hero.stripDesc}</p>
            </div>
          </div>
        </section>

        {/* ==================== SIX TYPES OF GBV INTERACTIVE EXPLORER ==================== */}
        
{/* ==================== SIX TYPES OF GBV ==================== */}

{/* ==================== SIX TYPES OF GBV ==================== */}
<section id="types" className="space-y-7 scroll-mt-28">

  {/* Section heading */}
  <div className="flex items-start gap-3">
    <div className="w-10 h-10 rounded-xl bg-[#6D28D9] text-white flex items-center justify-center shrink-0">
      <BookOpen className="w-5 h-5" aria-hidden="true" />
    </div>

    <div>
      <h2 className="text-2xl sm:text-3xl font-black text-[#1E103A]">
        {t.sixSection.heading}
      </h2>

      <p className="text-xs sm:text-sm text-purple-900/80 mt-0.5">
        {t.sixSection.subheading}
      </p>
    </div>
  </div>

  {/* All six types */}
  <div className="space-y-7">
    {types.map((item, index) => {
      const IconComp = TYPE_ICONS[item.id] || Hand;
      const imageOnRight = index % 2 !== 0;

      return (
        <article
          key={item.id}
          className="bg-white rounded-3xl border border-purple-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
        >
          <div
            className={`flex flex-col ${
              imageOnRight ? "lg:flex-row-reverse" : "lg:flex-row"
            }`}
          >

            {/* Image side */}
            <div className="w-full lg:w-[43%] shrink-0">
              <SafeImage
                src={TYPE_IMAGES[item.id]}
                alt={item.title}
                FallbackIcon={IconComp}
                className="w-full h-full min-h-[250px] sm:min-h-[320px] lg:min-h-[430px]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E1065]/75 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-white text-[#5B21B6] flex items-center justify-center shadow-md shrink-0">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <span className="text-white text-lg sm:text-xl font-black drop-shadow-md">
                    {item.title}
                  </span>
                </div>
              </SafeImage>
            </div>

            {/* Text side */}
            <div className="flex-1 min-w-0 p-5 sm:p-7 lg:p-8 flex flex-col justify-center gap-5">

              {/* Number and title */}
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-purple-100 text-[#5B21B6] flex items-center justify-center font-black text-sm shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1E103A] leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-purple-900/85 mt-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Examples */}
              <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-[#EAD8FF] text-[#5B21B6] flex items-center justify-center">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <h4 className="text-sm font-extrabold text-[#2E1065]">
                    {t.sixSection.examplesLabel}
                  </h4>
                </div>

                <ul className="space-y-2.5">
                  {item.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-start gap-2.5 text-sm text-[#3B0764] leading-relaxed"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6] mt-1.5 shrink-0" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support note */}
              <div className="flex items-start gap-3 rounded-2xl bg-purple-50/70 border border-purple-100 p-4">
                <Heart
                  className="w-5 h-5 mt-0.5 shrink-0 text-[#7E22CE] fill-[#7E22CE]"
                  aria-hidden="true"
                />

                <p className="text-sm text-[#3B0764] leading-relaxed">
                  {item.supportNote}
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/report"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-purple-300 bg-purple-50 text-[#4C1D95] text-xs sm:text-sm font-bold hover:bg-purple-100 transition ${FOCUS_RING}`}
                >
                  {t.sixSection.reportCta}
                </Link>

               
              </div>

            </div>
          </div>
        </article>
      );
    })}
  </div>
</section>


      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-gradient-to-r from-[#3B0764] via-[#4C1D95] to-[#3B0764] text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-4 font-semibold">
            <a
              href="tel:1234"
              className="inline-flex items-center gap-1.5 hover:text-purple-200 focus-visible:outline-none focus-visible:underline"
            >
              <PhoneCall className="w-4 h-4 text-purple-300" aria-hidden="true" />
              {t.footer.callLabel}
            </a>
            <span className="text-purple-400" aria-hidden="true">
              |
            </span>
            <a
              href="tel:991"
              className="inline-flex items-center gap-1.5 text-amber-200 hover:text-white focus-visible:outline-none focus-visible:underline"
            >
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              {t.footer.emergencyLabel}
            </a>
          </div>
          <div className="text-center sm:text-right space-y-0.5">
            <p className="text-purple-100 font-semibold">{t.footer.tagline}</p>
            <p className="text-purple-300 text-[11px]">{ui.exitHint}</p>
          </div>
        </div>
      </footer>
    </div>

    </AuthGuard>

  );
}