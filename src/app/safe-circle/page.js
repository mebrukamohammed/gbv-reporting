'use client';

import React, { useState, useEffect } from 'react';
import AuthGuard from '../components/AuthGuard';
import Link from 'next/link';
import {
  Home,
  BookOpen,
  AlertTriangle,
  Users,
  Globe,
  Megaphone,
  Lightbulb,
  Heart,
  Calendar,
  MapPin,
  Plus,
  Send,
  LogOut,
  ShieldCheck,
  PhoneCall,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const CIRCLE_TEXT = {
  en: {
    brandName: 'መልሕቅ',
    brandSub: 'Melhik • Speak • Seek Support • Heal',
    selectLangAria: 'Select Language',
    communityBadge: 'Respectful Community Space',
    nav: {
      home: 'Home',
      learn: 'Learn',
      report: 'Report',
      circle: 'Safe Circle',
      police: 'Police Portal',
      quickExit: 'Quick Exit',
    },
    headerTitle: 'Safe Circle Community',
    headerSubtitle:
      'A respectful, uplifting space for safety announcements, shared healing ideas, and mutual encouragement.',
    tabAnnouncements: 'Announcements',
    tabIdeas: 'Ideas Sharing',
    postIdeaTitle: 'Share a Safety or Healing Idea',
    postAnnouncementTitle: 'Post a Community Announcement',
    submitBtn: 'Publish to Safe Circle',
    publishingBtn: 'Publishing...',
    getHelpBtn: 'Need Private Help?',
    supportBtnPrefix: 'Support',
    announcementPublished: 'Announcement published.',
    announcementAddedLocal: 'Announcement added to Safe Circle view.',
    ideaShared: 'Your idea has been shared with the Safe Circle.',
    ideaAddedLocal: 'Your idea has been added to Safe Circle.',
    defaultAnnouncementCategory: 'Announcement',
    defaultEventDate: 'Upcoming Session',
    defaultLocation: 'Community Space',
    defaultAuthor: 'Anonymous Ally',
    annFields: {
      titleLabel: 'Title',
      titlePlaceholder: 'e.g., Free Counseling Clinic Open Day',
      dateLabel: 'Date / Schedule',
      datePlaceholder: 'e.g., Friday • 2:00 PM',
      typeLabel: 'Type',
      types: {
        announcement: 'Announcement',
        workshop: 'Workshop',
        supportSession: 'Support Session',
      },
      locationLabel: 'Location / Mode',
      locationPlaceholder: 'e.g., Kolfe / Online',
      descLabel: 'Details',
      descPlaceholder: 'Share key details clearly and respectfully...',
    },
    ideaFields: {
      authorLabel: 'Name / Alias (Optional)',
      authorPlaceholder: 'Anonymous Ally',
      topicLabel: 'Topic',
      titleLabel: 'Idea Title',
      titlePlaceholder: 'e.g., Peer check-in circles on campus',
      bodyLabel: 'Your Idea or Encouragement',
      bodyPlaceholder: 'Share constructive ideas, safety habits, or words of encouragement...',
    },
    footer: {
      callLabel: 'Call 1234',
      emergencyLabel: 'Emergency: 911 / 991',
      tagline: 'Speak • Seek Support • Heal',
    },
  },
  am: {
    brandName: 'መልሕቅ',
    brandSub: 'ይናገሩ • ድጋፍ ይፈልጉ • ይዳኑ',
    selectLangAria: 'ቋንቋ ይምረጡ',
    communityBadge: 'አክብሮት የተሞላበት የማህበረሰብ ስፍራ',
    nav: {
      home: 'መነሻ',
      learn: 'ይማሩ',
      report: 'ሪፖርት ያድርጉ',
      circle: 'የደህንነት ክበብ',
      police: 'የፖሊስ ፖርታል',
      quickExit: 'በፍጥነት ውጣ',
    },
    headerTitle: 'የደህንነት ክበብ ማህበረሰብ',
    headerSubtitle:
      'ለደህንነት ማስታወቂያዎች፣ ለጋራ ሀሳቦች እና ለመደጋገፍ የተዘጋጀ አክብሮት የተሞላበት ስፍራ።',
    tabAnnouncements: 'ማስታወቂያዎች',
    tabIdeas: 'ሀሳብ መለዋወጫ',
    postIdeaTitle: 'የደህንነት ወይም የማገገሚያ ሀሳብ ያካፍሉ',
    postAnnouncementTitle: 'የማህበረሰብ ማስታወቂያ ይለጥፉ',
    submitBtn: 'ወደ ክበቡ ይልቀቁ',
    publishingBtn: 'በመልቀቅ ላይ...',
    getHelpBtn: 'የግል እርዳታ ይፈልጋሉ?',
    supportBtnPrefix: 'ድጋፍ',
    announcementPublished: 'ማስታወቂያው ተለጥፏል።',
    announcementAddedLocal: 'ማስታወቂያው በደህንነት ክበብ እይታ ላይ ተጨምሯል።',
    ideaShared: 'ሀሳብዎ ከደህንነት ክበብ ጋር ተጋርቷል።',
    ideaAddedLocal: 'ሀሳብዎ ወደ ደህንነት ክበብ ተጨምሯል።',
    defaultAnnouncementCategory: 'ማስታወቂያ',
    defaultEventDate: 'የሚመጣ ክፍለ ጊዜ',
    defaultLocation: 'የማህበረሰብ ስፍራ',
    defaultAuthor: 'ስም ያልተገለጸ ደጋፊ',
    annFields: {
      titleLabel: 'ርዕስ',
      titlePlaceholder: 'ለምሳሌ፡ ነጻ የምክር ክሊኒክ ክፍት ቀን',
      dateLabel: 'ቀን / መርሃ ግብር',
      datePlaceholder: 'ለምሳሌ፡ አርብ • 8:00 ሰዓት',
      typeLabel: 'አይነት',
      types: {
        announcement: 'ማስታወቂያ',
        workshop: 'አውደ ጥናት',
        supportSession: 'የድጋፍ ክፍለ ጊዜ',
      },
      locationLabel: 'ቦታ / ሁኔታ',
      locationPlaceholder: 'ለምሳሌ፡ ኮልፌ / በመስመር ላይ',
      descLabel: 'ዝርዝር',
      descPlaceholder: 'ዋና ዝርዝሮችን በግልጽ እና በአክብሮት ያካፍሉ...',
    },
    ideaFields: {
      authorLabel: 'ስም / ቅጽል ስም (አማራጭ)',
      authorPlaceholder: 'ስም ያልተገለጸ ደጋፊ',
      topicLabel: 'ርዕሰ ጉዳይ',
      titleLabel: 'የሀሳብ ርዕስ',
      titlePlaceholder: 'ለምሳሌ፡ በግቢ ውስጥ የእኩዮች የደህንነት መደጋገፍ',
      bodyLabel: 'የእርስዎ ሀሳብ ወይም ማበረታቻ',
      bodyPlaceholder: 'ገንቢ ሀሳቦችን፣ የደህንነት ልምዶችን ወይም የማበረታቻ ቃላትን ያካፍሉ...',
    },
    footer: {
      callLabel: 'ይደውሉ 1234',
      emergencyLabel: 'አስቸኳይ: 911 / 991',
      tagline: 'ይናገሩ • ድጋፍ ይፈልጉ • ይዳኑ',
    },
  },
  om: {
    brandName: 'መልሕቅ',
    brandSub: 'Melhik • Dubbadhu • Deeggarsa Barbaadi • Fayyi',
    selectLangAria: 'Afaan Filadhu',
    communityBadge: 'Bakka Hawaasaa Kabaja Qabu',
    nav: {
      home: 'Mana',
      learn: 'Baradhu',
      report: 'Gabaasi',
      circle: 'Marsaa Nageenyaa',
      police: 'Poortaalii Poolisii',
      quickExit: 'Ariitiin Bahi',
    },
    headerTitle: 'Hawaasa Marsaa Nageenyaa',
    headerSubtitle:
      'Bakka beeksisa nageenyaa, yaada jajjabinaa fi wal-deeggarsa itti qooddatan.',
    tabAnnouncements: 'Beeksisawwan',
    tabIdeas: 'Qooddachuu Yaadaa',
    postIdeaTitle: 'Yaada Nageenyaa ykn Fayyinaa Qoodi',
    postAnnouncementTitle: 'Beeksisa Hawaasaa Maxxansi',
    submitBtn: 'Marsaa Keessatti Maxxansi',
    publishingBtn: 'Maxxansaa jira...',
    getHelpBtn: 'Gargaarsa Dhuunfaa Barbaadda?',
    supportBtnPrefix: 'Deeggarsa',
    announcementPublished: 'Beeksisi maxxanfameera.',
    announcementAddedLocal: 'Beeksisi gara mul’ata Marsaa Nageenyaatti dabalamera.',
    ideaShared: 'Yaadni kee Marsaa Nageenyaa wajjin qooddameera.',
    ideaAddedLocal: 'Yaadni kee gara Marsaa Nageenyaatti dabalamera.',
    defaultAnnouncementCategory: 'Beeksisa',
    defaultEventDate: 'Sagantaa Dhufu',
    defaultLocation: 'Bakka Hawaasaa',
    defaultAuthor: 'Deeggaraa Maqaan Hin Dhahamne',
    annFields: {
      titleLabel: 'Mata Duree',
      titlePlaceholder: 'Fkn: Guyyaa Banaa Kilinika Gorsaa Bilisaa',
      dateLabel: 'Guyyaa / Sagantaa',
      datePlaceholder: 'Fkn: Jimaata • 2:00 PM',
      typeLabel: 'Gosa',
      types: {
        announcement: 'Beeksisa',
        workshop: 'Leenjii / Workshop',
        supportSession: 'Sagantaa Deeggarsaa',
      },
      locationLabel: 'Bakka / Haala',
      locationPlaceholder: 'Fkn: Qolfee / Interneetii Irratti',
      descLabel: 'Bal’ina',
      descPlaceholder: 'Odeeffannoo ijoo ifatti fi kabajaan qoodi...',
    },
    ideaFields: {
      authorLabel: 'Maqaa / Maqaa Masoo (Filannoo)',
      authorPlaceholder: 'Deeggaraa Maqaan Hin Dhahamne',
      topicLabel: 'Mata Duree Yaadaa',
      titleLabel: 'Mata Duree Yaadaa',
      titlePlaceholder: 'Fkn: Marsaa wal-gaafannaa hiriyaa kaampaasii keessatti',
      bodyLabel: 'Yaada Keessan ykn Jajjabina',
      bodyPlaceholder: 'Yaada ijaaraa, aadaa nageenyaa ykn jechoota jajjabinaa qoodi...',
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
    selectLangAria: 'ቋንቋ ምረጽ',
    communityBadge: 'ክብሪ ዝመልኦ ማሕበረሰባዊ ቦታ',
    nav: {
      home: 'መበገሲ',
      learn: 'ተምሃሪ',
      report: 'ሪፖርት ግበሪ',
      circle: 'ክቢ ድሕነት',
      police: 'ፖርታል ፖሊስ',
      quickExit: 'ብቕልጡፍ ውጻእ',
    },
    headerTitle: 'ማሕበረሰብ ክቢ ድሕነት',
    headerSubtitle:
      'ንምልክታታት ድሕነት፣ ሓሳባት ምትሕልላፍን ንምትሕግጋዝን ዝተዳለወ ውሑስ ቦታ።',
    tabAnnouncements: 'ምልክታታት',
    tabIdeas: 'ምክፋል ሓሳባት',
    postIdeaTitle: 'ናይ ድሕነት ወይ ሕውየት ሓሳብ ኣካፍል',
    postAnnouncementTitle: 'ናይ ማሕበረሰብ ምልክታ ለጥፍ',
    submitBtn: 'ኣብ ክቢ ድሕነት ለጥፍ',
    publishingBtn: 'የለጥፍ ኣሎ...',
    getHelpBtn: 'ብሕታዊ ሓገዝ ትደሊ ዲኺ?',
    supportBtnPrefix: 'ደገፍ',
    announcementPublished: 'ምልክታ ተለጢፉ ኣሎ።',
    announcementAddedLocal: 'ምልክታ ኣብ ርእይቶ ክቢ ድሕነት ተወሲኹ ኣሎ።',
    ideaShared: 'ሓሳብኩም ምስ ክቢ ድሕነት ተካፊሉ ኣሎ።',
    ideaAddedLocal: 'ሓሳብኩም ኣብ ክቢ ድሕነት ተወሲኹ ኣሎ።',
    defaultAnnouncementCategory: 'ምልክታ',
    defaultEventDate: 'ዝመጽእ ክፍለ-ጊዜ',
    defaultLocation: 'ማሕበረሰባዊ ቦታ',
    defaultAuthor: 'ስሙ ዘይተገልጸ ደጋፊ',
    annFields: {
      titleLabel: 'ኣርእስቲ',
      titlePlaceholder: 'ንኣብነት፡ ነጻ ክሊኒክ ምኽሪ ክፉት መዓልቲ',
      dateLabel: 'ዕለት / መደብ',
      datePlaceholder: 'ንኣብነት፡ ዓርቢ • 2:00 PM',
      typeLabel: 'ዓይነት',
      types: {
        announcement: 'ምልክታ',
        workshop: 'ዎርክሾፕ',
        supportSession: 'ክፍለ-ጊዜ ደገፍ',
      },
      locationLabel: 'ቦታ / ኩነታት',
      locationPlaceholder: 'ንኣብነት፡ ኮልፈ / ኦንላይን',
      descLabel: 'ዝርዝር',
      descPlaceholder: 'ቀንዲ ሓበሬታታት ብንጹርን ብኽብርን ኣካፍሉ...',
    },
    ideaFields: {
      authorLabel: 'ስም / ቅጽል ስም (ኣማራጺ)',
      authorPlaceholder: 'ስሙ ዘይተገልጸ ደጋፊ',
      topicLabel: 'ኣርእስቲ',
      titleLabel: 'ኣርእስቲ ሓሳብ',
      titlePlaceholder: 'ንኣብነት፡ ኣብ ካምፓስ ናይ መዛኑ ምክትታል ክበብ',
      bodyLabel: 'ሓሳብኩም ወይ መተባብዒ',
      bodyPlaceholder: 'ሃናጺ ሓሳባት፣ ልምድታት ድሕነት ወይ ቃላት መተባብዒ ኣካፍሉ...',
    },
    footer: {
      callLabel: 'ደውሉ 1234',
      emergencyLabel: 'ህጹጽ: 911 / 991',
      tagline: 'ተዛረቢ • ደገፍ ድለዪ • ሕወዪ',
    },
  },
};

const STARTER_ANNOUNCEMENTS = {
  en: [
    {
      id: 'starter-ann-1',
      title: '24/7 Confidential Helpline & Safe Shelter Orientation',
      event_date: 'Every Thursday • 4:00 PM EAT',
      location: 'Addis Ababa & Online Session',
      category: 'Announcement',
      description:
        'Learn how free legal aid, medical care, and trauma counseling work in plain language—open to students, parents, and community allies.',
    },
    {
      id: 'starter-ann-2',
      title: 'Digital Safety & Privacy Workshop for Young Women',
      event_date: 'Saturday • 2:00 PM EAT',
      location: 'Community Hub & Live Stream',
      category: 'Workshop',
      description:
        'Practical steps to secure social accounts, protect location privacy, and respond calmly if someone faces online harassment.',
    },
  ],
  am: [
    {
      id: 'starter-ann-1',
      title: 'የ24/7 ሚስጥራዊ የድጋፍ መስመር እና የመጠለያ መግቢያ ስልጠና',
      event_date: 'ዘወትር ሐሙስ • 10:00 ሰዓት (4:00 PM EAT)',
      location: 'አዲስ አበባ እና በመስመር ላይ',
      category: 'ማስታወቂያ',
      description:
        'ነጻ የህግ እርዳታ፣ የህክምና እንክብካቤ እና የስነ-ልቦና ምክር እንዴት እንደሚሰሩ በግልጽ ይወቁ — ለተማሪዎች፣ ለወላጆች እና ለማህበረሰብ አጋሮች ክፍት ነው።',
    },
    {
      id: 'starter-ann-2',
      title: 'ለወጣት ሴቶች የዲጂታል ደህንነት እና የግላዊነት አውደ ጥናት',
      event_date: 'ቅዳሜ • 8:00 ሰዓት (2:00 PM EAT)',
      location: 'የማህበረሰብ ማዕከል እና የቀጥታ ስርጭት',
      category: 'አውደ ጥናት',
      description:
        'የማህበራዊ ሚዲያ መለያዎችን ለመጠበቅ፣ የቦታ መረጃን ለመደበቅ እና በመስመር ላይ ትንኮሳ ሲያጋጥም በተረጋጋ ሁኔታ ምላሽ ለመስጠት የሚረዱ ተግባራዊ እርምጃዎች።',
    },
  ],
  om: [
    {
      id: 'starter-ann-1',
      title: 'Sarara Gargaarsa Iccitii 24/7 fi Wal-Barsuu Bakka Nageenyaa',
      event_date: 'Kamisa Hundaa • 4:00 PM EAT',
      location: 'Finfinnee fi Sagantaa Interneetii',
      category: 'Beeksisa',
      description:
        'Gargaarsi seeraa bilisaa, yaalli fayyaa fi gorsi xiinsammuu akkamitti akka hojjetan afaan ifa ta’een baradhu — barattoota, maatii fi deeggartoota hawaasaaf banaa dha.',
    },
    {
      id: 'starter-ann-2',
      title: 'Leenjii Nageenya Dijitaalaa fi Iccitii Shamarraniif',
      event_date: 'Sanbata • 2:00 PM EAT',
      location: 'Wiirtuu Hawaasaa fi Tamsaasa Kallattii',
      category: 'Leenjii / Workshop',
      description:
        'Herregawwan miidiyaa hawaasaa eeguuf, iccitii iddoo jireenyaa tiksuuf fi yeroo dhiphinni interneetii mudatu tasgabbiin deebii kennuuf tarkaanfiiwwan qabatamaa.',
    },
  ],
  ti: [
    {
      id: 'starter-ann-1',
      title: '24/7 ምስጢራዊ መስመር ሓገዝን ናይ መዕቆቢ ቦታ መላለዪን',
      event_date: 'ኩሉ ሓሙስ • 4:00 PM EAT',
      location: 'ኣዲስ ኣበባን ኦንላይንን',
      category: 'ምልክታ',
      description:
        'ነጻ ሕጋዊ ሓገዝ፣ ሕክምናዊ ክንክንን ስነ-ልቦናዊ ምኽርን ብኸመይ ከም ዝሰርሑ ብንጹር ፍለጡ — ንተምሃሮ፣ ወለድን ደገፍቲ ማሕበረሰብን ክፉት እዩ።',
    },
    {
      id: 'starter-ann-2',
      title: 'ናይ ዲጂታላዊ ድሕነትን ብሕታዊነትን ዎርክሾፕ ንመንእሰያት ደቂ ኣንስትዮ',
      event_date: 'ቀዳም • 2:00 PM EAT',
      location: 'ማእከል ማሕበረሰብን ቀጥታ ፈነወን',
      category: 'ዎርክሾፕ',
      description:
        'ኣካውንትታት ማሕበራዊ ሚድያ ንምሕላው፣ ሓበሬታ ቦታ ንምዕቃብን ኣብ ኦንላይን ምብድዳህ ምስ ዘጋጥም ብህድኣት ምላሽ ንምሃብን ዝሕግዙ ተግባራዊ ስጉምትታት።',
    },
  ],
};

const STARTER_IDEAS = {
  en: [
    {
      id: 'starter-idea-1',
      author_name: 'Selam • Peer Mentor',
      category: 'Safety Tip',
      title: 'Agree on a Simple Code Word With a Trusted Friend',
      body: 'Pick an everyday word or phrase you can text or say on a call when you feel uncomfortable or need a quiet exit without explaining details right away.',
      hearts: 24,
    },
    {
      id: 'starter-idea-2',
      author_name: 'Hanna • Community Voice',
      category: 'Healing & Hope',
      title: 'Small Steps Count When Healing From Stress',
      body: 'You do not have to solve everything in one day. Drinking water, resting, talking to someone safe, and taking one gentle step at a time is real progress.',
      hearts: 31,
    },
    {
      id: 'starter-idea-3',
      author_name: 'Tigist • Campus Advocate',
      category: 'Community Idea',
      title: 'Well-Lit Walk Buddies After Evening Classes',
      body: 'Forming small walking pairs along main routes after late study hours helps everyone feel calmer and more supported.',
      hearts: 18,
    },
  ],
  am: [
    {
      id: 'starter-idea-1',
      author_name: 'ሰላም • የእኩዮች አማካሪ',
      category: 'የደህንነት ምክር',
      title: 'ከታመነ ጓደኛ ጋር ቀላል የምስጢር ቃል ይስማሙ',
      body: 'ምቾት ሲሰማዎት ወይም ዝርዝር ሳይሰጡ በጸጥታ መውጣት ሲፈልጉ በመልዕክት ወይም በስልክ የሚጠቀሙበትን የዕለት ተዕለት ቃል ወይም ሀረግ ይምረጡ።',
      hearts: 24,
    },
    {
      id: 'starter-idea-2',
      author_name: 'ሃና • የማህበረሰብ ድምጽ',
      category: 'ፈውስ እና ተስፋ',
      title: 'ከጭንቀት ሲያገግሙ ትናንሽ እርምጃዎች ዋጋ አላቸው',
      body: 'ሁሉንም ነገር በአንድ ቀን መፍታት የለብዎትም። ውሃ መጠጣት፣ ማረፍ፣ ደህንነት ከሚሰማው ሰው ጋር ማውራት እና በቀስታ አንድ እርምጃ መራመድ እውነተኛ እድገት ነው።',
      hearts: 31,
    },
    {
      id: 'starter-idea-3',
      author_name: 'ትዕግስት • የግቢ ተሟጋች',
      category: 'የማህበረሰብ ሀሳብ',
      title: 'ከምሽት ትምህርት በኋላ ብርሃን ባለው መንገድ አብሮ መጓዝ',
      body: 'ከምሽት የጥናት ሰዓት በኋላ በዋና መንገዶች በጥንድ ሆኖ መጓዝ ሁሉም ሰው የበለጠ እንዲረጋጋ እና እንዲደገፍ ይረዳል።',
      hearts: 18,
    },
  ],
  om: [
    {
      id: 'starter-idea-1',
      author_name: 'Salaam • Gorsituu Hiriyaa',
      category: 'Gorsa Nageenyaa',
      title: 'Hiriyyaa Amanamaa Wajjin Jecha Koodii Salphaa Walii Gala',
      body: 'Yeroo sitti hin tolle ykn battalumatti ibsa osoo hin kennin callumaan bahuu barbaaddu ergaa ykn bilbilaan kan jettu jecha ykn gaalee guyyaa guyyaa filadhu.',
      hearts: 24,
    },
    {
      id: 'starter-idea-2',
      author_name: 'Haannaa • Sagalee Hawaasaa',
      category: 'Fayyina fi Abdii',
      title: 'Yeroo Dhiphina Irraa Fayyitu Tarkaanfiin Xiqqaan Gatii Qaba',
      body: 'Wanta hunda guyyaa tokkotti furuu hin qabdu. Bishaan dhuguu, boqochuu, nama nageenya qabu wajjin haasa’uu fi suuta jedhanii tarkaanfii tokko fudhachuun guddina dhugaa dha.',
      hearts: 31,
    },
    {
      id: 'starter-idea-3',
      author_name: 'Tigiistii • Falmituu Kaampaasii',
      category: 'Yaada Hawaasaa',
      title: 'Baraansa Barnoota Galgalaa Booda Wal-Wajjin Deemuu',
      body: 'Sa’aatii qo’annoo galgalaa booda karaa ifaa qabu irratti lama lamaan deemuu namni hundi akka tasgabbaa’u fi deeggarsi akka itti dhaga’amu gargaara.',
      hearts: 18,
    },
  ],
  ti: [
    {
      id: 'starter-idea-1',
      author_name: 'ሰላም • ኣማኻሪት መዛኑ',
      category: 'ምኽሪ ድሕነት',
      title: 'ምስ ዝእመን ዓርኪ ቀሊል ቃል ኮድ ተሰማምዑ',
      body: 'ምቾት ምስ ዝስእን ወይ ዝርዝር ከይሃብኩም ብህድኣት ምውጻእ ምስ እትደልዩ ብመልእኽቲ ወይ ብስልኪ እትጥቀሙሉ ናይ ዕለት ቃል ወይ ሓረግ ምረጹ።',
      hearts: 24,
    },
    {
      id: 'starter-idea-2',
      author_name: 'ሃና • ድምጺ ማሕበረሰብ',
      category: 'ሕውየትን ተስፋን',
      title: 'ካብ ጭንቀት ክትሓውዩ ከለኹም ንኣሽቱ ስጉምትታት ዋጋ ኣለዎም',
      body: 'ኩሉ ነገር ኣብ ሓደ መዓልቲ ምፍታሕ ኣየድልን እዩ። ማይ ምስታይ፣ ምዕራፍ፣ ምስ ውሑስ ሰብ ምዝርራብን ብህድኣት ሓደ ስጉምቲ ምውሳድን ናይ ብሓቂ ምዕባለ እዩ።',
      hearts: 31,
    },
    {
      id: 'starter-idea-3',
      author_name: 'ትዕግስቲ • ተጣባቒት ካምፓስ',
      category: 'ሓሳብ ማሕበረሰብ',
      title: 'ድሕሪ ምሸታዊ ትምህርቲ ብብርሃን ዘለዎ መንገዲ ብሓባር ምኻድ',
      body: 'ድሕሪ ምሸታዊ ሰዓታት መጽናዕቲ ኣብ ቀንዲ መንገድታት ብጽምዲ ኮይንካ ምኻድ ኩሉ ሰብ ዝያዳ ክሃድእን ክድገፍን ይሕግዝ።',
      hearts: 18,
    },
  ],
};

const IDEA_CATEGORIES = {
  en: ['Safety Tip', 'Healing & Hope', 'Community Idea', 'Know Your Rights'],
  am: ['የደህንነት ምክር', 'ፈውስ እና ተስፋ', 'የማህበረሰብ ሀሳብ', 'መብትዎትን ይወቁ'],
  om: ['Gorsa Nageenyaa', 'Fayyina fi Abdii', 'Yaada Hawaasaa', 'Mirga Keessan Baraa'],
  ti: ['ምኽሪ ድሕነት', 'ሕውየትን ተስፋን', 'ሓሳብ ማሕበረሰብ', 'መሰልኩም ፍለጡ'],
};

export default function SafeCirclePage() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('announcements'); // 'announcements' | 'ideas'

  // Announcements state
  const [announcements, setAnnouncements] = useState(STARTER_ANNOUNCEMENTS.en);
  const [hasDbAnnouncements, setHasDbAnnouncements] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annDate, setAnnDate] = useState('');
  const [annLocation, setAnnLocation] = useState('');
  const [annCategory, setAnnCategory] = useState('announcement');
  const [annDesc, setAnnDesc] = useState('');
  const [postingAnn, setPostingAnn] = useState(false);

  // Ideas sharing state
  const [ideas, setIdeas] = useState(STARTER_IDEAS.en);
  const [hasDbIdeas, setHasDbIdeas] = useState(false);
  const [ideaAuthor, setIdeaAuthor] = useState('');
  const [ideaCategory, setIdeaCategory] = useState('');
  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaBody, setIdeaBody] = useState('');
  const [postingIdea, setPostingIdea] = useState(false);

  const [statusNote, setStatusNote] = useState('');

  const t = CIRCLE_TEXT[lang] || CIRCLE_TEXT.en;
  const currentIdeaCategories = IDEA_CATEGORIES[lang] || IDEA_CATEGORIES.en;

  useEffect(() => {
    setIdeaCategory(currentIdeaCategories[0]);
    if (!hasDbAnnouncements) {
      setAnnouncements(STARTER_ANNOUNCEMENTS[lang] || STARTER_ANNOUNCEMENTS.en);
    }
    if (!hasDbIdeas) {
      setIdeas(STARTER_IDEAS[lang] || STARTER_IDEAS.en);
    }
  }, [lang, hasDbAnnouncements, hasDbIdeas]);

  const loadCircleData = async () => {
    const [{ data: evData }, { data: postData }] = await Promise.all([
      supabase.from('circle_events').select('*').order('created_at', { ascending: false }),
      supabase.from('circle_posts').select('*').order('created_at', { ascending: false }),
    ]);

    if (evData && evData.length > 0) {
      setAnnouncements(evData);
      setHasDbAnnouncements(true);
    }
    if (postData && postData.length > 0) {
      setIdeas(postData);
      setHasDbIdeas(true);
    }
  };

  useEffect(() => {
    loadCircleData();

    const evChannel = supabase
      .channel('circle:events')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'circle_events' }, () => {
        loadCircleData();
      })
      .subscribe();

    const postChannel = supabase
      .channel('circle:posts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'circle_posts' }, () => {
        loadCircleData();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(evChannel);
      supabase.removeChannel(postChannel);
    };
  }, []);

  const getLocalizedAnnCategory = (catKeyOrLabel) => {
    const map = {
      announcement: t.annFields.types.announcement,
      workshop: t.annFields.types.workshop,
      supportSession: t.annFields.types.supportSession,
      Announcement: t.annFields.types.announcement,
      Workshop: t.annFields.types.workshop,
      'Support Session': t.annFields.types.supportSession,
    };
    return map[catKeyOrLabel] || catKeyOrLabel || t.defaultAnnouncementCategory;
  };

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    if (!annTitle.trim() || !annDesc.trim()) return;
    setPostingAnn(true);
    setStatusNote('');

    const newItem = {
      title: annTitle.trim(),
      event_date: annDate.trim() || t.defaultEventDate,
      location: annLocation.trim() || t.defaultLocation,
      category: t.annFields.types[annCategory] || annCategory,
      description: annDesc.trim(),
    };

    try {
      const { data, error } = await supabase
        .from('circle_events')
        .insert([newItem])
        .select()
        .single();

      if (!error && data) {
        setAnnouncements((prev) => [data, ...prev]);
        setHasDbAnnouncements(true);
        setStatusNote(t.announcementPublished);
      } else {
        setAnnouncements((prev) => [{ id: `local-${Date.now()}`, ...newItem }, ...prev]);
        setStatusNote(t.announcementAddedLocal);
      }

      setAnnTitle('');
      setAnnDate('');
      setAnnLocation('');
      setAnnDesc('');
    } finally {
      setPostingAnn(false);
    }
  };

  const handleAddIdea = async (e) => {
    e.preventDefault();
    if (!ideaTitle.trim() || !ideaBody.trim()) return;
    setPostingIdea(true);
    setStatusNote('');

    const newPost = {
      author_name: ideaAuthor.trim() || t.defaultAuthor,
      category: ideaCategory || currentIdeaCategories[0],
      title: ideaTitle.trim(),
      body: ideaBody.trim(),
      hearts: 1,
    };

    try {
      const { data, error } = await supabase
        .from('circle_posts')
        .insert([newPost])
        .select()
        .single();

      if (!error && data) {
        setIdeas((prev) => [data, ...prev]);
        setHasDbIdeas(true);
        setStatusNote(t.ideaShared);
      } else {
        setIdeas((prev) => [{ id: `local-${Date.now()}`, ...newPost }, ...prev]);
        setStatusNote(t.ideaAddedLocal);
      }

      setIdeaAuthor('');
      setIdeaTitle('');
      setIdeaBody('');
    } finally {
      setPostingIdea(false);
    }
  };

  const handleHeartIdea = async (item) => {
    const nextHearts = (item.hearts || 0) + 1;
    setIdeas((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, hearts: nextHearts } : p))
    );

    if (!String(item.id).startsWith('starter-') && !String(item.id).startsWith('local-')) {
      await supabase.from('circle_posts').update({ hearts: nextHearts }).eq('id', item.id);
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5EEFF] via-white to-[#F3E8FF] text-[#2E1065]">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
            <Link href="/home" className="flex items-center gap-2.5">
              <span className="text-xl sm:text-2xl font-extrabold text-[#4C1D95]">
                {t.brandName}
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-purple-600 border-l border-purple-200 pl-2.5">
                {t.brandSub}
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1.5 text-sm font-semibold">
              <Link
                href="/home"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100 transition"
              >
                <Home className="w-4 h-4 text-purple-600" />
                {t.nav.home}
              </Link>
              <Link
                href="/learn"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100 transition"
              >
                <BookOpen className="w-4 h-4 text-purple-600" />
                {t.nav.learn}
              </Link>
              <Link
                href="/report"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100 transition"
              >
                <AlertTriangle className="w-4 h-4 text-purple-600" />
                {t.nav.report}
              </Link>
              <Link
                href="/safe-circle"
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#4C1D95] text-white shadow-sm"
              >
                <Users className="w-4 h-4" />
                {t.nav.circle}
              </Link>
              <Link
                href="/police"
                className="px-3 py-1.5 rounded-full text-xs bg-purple-100 text-[#4C1D95] hover:bg-purple-200 transition"
              >
                {t.nav.police}
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-purple-50 border border-purple-200 rounded-full px-2.5 py-1">
                <Globe className="w-4 h-4 text-purple-700 mr-1" />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  aria-label={t.selectLangAria}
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
                onClick={() => window.location.replace('https://www.google.com')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.nav.quickExit}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Banner + Two Primary Tabs */}
          <section className="bg-white rounded-3xl border border-purple-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#5B21B6] text-xs font-bold mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t.communityBadge}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#4C1D95]">
                  {t.headerTitle}
                </h1>
                <p className="text-sm sm:text-base text-purple-800/80 mt-1 max-w-2xl">
                  {t.headerSubtitle}
                </p>
              </div>

              <Link
                href="/report?health=true"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-purple-50 border border-purple-300 text-[#4C1D95] text-xs sm:text-sm font-extrabold hover:bg-purple-100 transition self-start md:self-auto"
              >
                <Heart className="w-4 h-4 text-[#6D28D9]" />
                {t.getHelpBtn}
              </Link>
            </div>

            {/* Two Tabs: Announcements & Ideas Sharing */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-purple-100">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('announcements');
                  setStatusNote('');
                }}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold transition ${
                  activeTab === 'announcements'
                    ? 'bg-[#4C1D95] text-white shadow-md'
                    : 'bg-purple-50 text-[#3B0764] border border-purple-200 hover:bg-purple-100'
                }`}
              >
                <Megaphone className="w-4 h-4" />
                {t.tabAnnouncements} ({announcements.length})
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('ideas');
                  setStatusNote('');
                }}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold transition ${
                  activeTab === 'ideas'
                    ? 'bg-[#4C1D95] text-white shadow-md'
                    : 'bg-purple-50 text-[#3B0764] border border-purple-200 hover:bg-purple-100'
                }`}
              >
                <Lightbulb className="w-4 h-4" />
                {t.tabIdeas} ({ideas.length})
              </button>
            </div>
          </section>

          {statusNote && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold">
              {statusNote}
            </div>
          )}

          {/* ==================== TAB 1: ANNOUNCEMENTS ==================== */}
          {activeTab === 'announcements' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Announcements Feed (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                {announcements.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white rounded-3xl border border-purple-200 p-6 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-purple-100 text-[#5B21B6] text-xs font-extrabold">
                        {getLocalizedAnnCategory(item.category)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.event_date}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold text-[#2E1065]">{item.title}</h2>
                    <p className="text-sm text-purple-900/85 leading-relaxed">{item.description}</p>

                    {item.location && (
                      <div className="pt-2 border-t border-purple-100 flex items-center gap-1.5 text-xs font-bold text-purple-700">
                        <MapPin className="w-3.5 h-3.5 text-purple-600" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {/* Post Announcement Form (5 cols) */}
              <form
                onSubmit={handleAddAnnouncement}
                className="lg:col-span-5 bg-white rounded-3xl border border-purple-200 p-6 shadow-md space-y-4"
              >
                <h2 className="text-lg font-extrabold text-[#4C1D95] flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#6D28D9]" />
                  {t.postAnnouncementTitle}
                </h2>

                <div>
                  <label className="block text-xs font-bold text-[#3B0764] mb-1">
                    {t.annFields.titleLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    placeholder={t.annFields.titlePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#3B0764] mb-1">
                      {t.annFields.dateLabel}
                    </label>
                    <input
                      type="text"
                      value={annDate}
                      onChange={(e) => setAnnDate(e.target.value)}
                      placeholder={t.annFields.datePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#3B0764] mb-1">
                      {t.annFields.typeLabel}
                    </label>
                    <select
                      value={annCategory}
                      onChange={(e) => setAnnCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                    >
                      <option value="announcement">{t.annFields.types.announcement}</option>
                      <option value="workshop">{t.annFields.types.workshop}</option>
                      <option value="supportSession">{t.annFields.types.supportSession}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B0764] mb-1">
                    {t.annFields.locationLabel}
                  </label>
                  <input
                    type="text"
                    value={annLocation}
                    onChange={(e) => setAnnLocation(e.target.value)}
                    placeholder={t.annFields.locationPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B0764] mb-1">
                    {t.annFields.descLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={annDesc}
                    onChange={(e) => setAnnDesc(e.target.value)}
                    placeholder={t.annFields.descPlaceholder}
                    className="w-full p-3.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={postingAnn}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#4C1D95] to-[#7E22CE] text-white font-extrabold text-sm shadow hover:opacity-95 transition disabled:opacity-60"
                >
                  {postingAnn ? t.publishingBtn : t.submitBtn}
                </button>
              </form>
            </div>
          )}

          {/* ==================== TAB 2: IDEAS SHARING ==================== */}
          {activeTab === 'ideas' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Ideas Cards Grid (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                {ideas.map((idea) => (
                  <article
                    key={idea.id}
                    className="bg-white rounded-3xl border border-purple-200 p-6 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-purple-100 text-[#5B21B6] text-xs font-extrabold">
                        {idea.category}
                      </span>
                      <span className="text-xs font-semibold text-purple-700">
                        {idea.author_name || t.defaultAuthor}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-extrabold text-[#2E1065]">{idea.title}</h2>
                    <p className="text-sm text-purple-900/85 leading-relaxed">{idea.body}</p>

                    <div className="pt-2 border-t border-purple-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleHeartIdea(idea)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-50 hover:bg-purple-100 text-[#5B21B6] text-xs font-extrabold transition"
                      >
                        <Heart className="w-4 h-4 fill-[#7E22CE] text-[#7E22CE]" />
                        <span>
                          {t.supportBtnPrefix} ({idea.hearts || 0})
                        </span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Share Idea Form (5 cols) */}
              <form
                onSubmit={handleAddIdea}
                className="lg:col-span-5 bg-white rounded-3xl border border-purple-200 p-6 shadow-md space-y-4"
              >
                <h2 className="text-lg font-extrabold text-[#4C1D95] flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#6D28D9]" />
                  {t.postIdeaTitle}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#3B0764] mb-1">
                      {t.ideaFields.authorLabel}
                    </label>
                    <input
                      type="text"
                      value={ideaAuthor}
                      onChange={(e) => setIdeaAuthor(e.target.value)}
                      placeholder={t.ideaFields.authorPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3B0764] mb-1">
                      {t.ideaFields.topicLabel}
                    </label>
                    <select
                      value={ideaCategory}
                      onChange={(e) => setIdeaCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                    >
                      {currentIdeaCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B0764] mb-1">
                    {t.ideaFields.titleLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={ideaTitle}
                    onChange={(e) => setIdeaTitle(e.target.value)}
                    placeholder={t.ideaFields.titlePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B0764] mb-1">
                    {t.ideaFields.bodyLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={ideaBody}
                    onChange={(e) => setIdeaBody(e.target.value)}
                    placeholder={t.ideaFields.bodyPlaceholder}
                    className="w-full p-3.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={postingIdea}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#4C1D95] to-[#7E22CE] text-white font-extrabold text-sm shadow hover:opacity-95 transition flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {postingIdea ? t.publishingBtn : t.submitBtn}
                </button>
              </form>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-[#3B0764] via-[#4C1D95] to-[#3B0764] text-white mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-4 font-semibold">
              <a href="tel:1234" className="inline-flex items-center gap-1.5 hover:text-purple-200">
                <PhoneCall className="w-4 h-4 text-purple-300" />
                {t.footer.callLabel}
              </a>
              <span className="text-purple-400">|</span>
              <a href="tel:991" className="inline-flex items-center gap-1.5 text-amber-200 hover:text-white">
                <AlertTriangle className="w-4 h-4" />
                {t.footer.emergencyLabel}
              </a>
            </div>
            <span className="text-purple-200 font-medium">{t.footer.tagline}</span>
          </div>
        </footer>
      </div>
    </AuthGuard>
  );
}