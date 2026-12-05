'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Home,
  BookOpen,
  AlertTriangle,
  Users,
  Globe,
  UserPlus,
  LogIn,
  ShieldCheck,
  Heart,
  ArrowRight,
  PhoneCall,
  Mail,
  ChevronLeft,
  ChevronRight,
  LogOut,
  X,
  Lock,
} from 'lucide-react';

// 1. Custom Melhik (መልሕቅ) SVG Logo matching your design (Roof + Anchor + Cradling Hands)
function MelhikLogo({ className = 'w-12 h-12' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Melhik Logo"
    >
      <defs>
        <linearGradient id="melhikGrad" x1="15" y1="10" x2="105" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="55%" stopColor="#6B21A8" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
      </defs>
      {/* Protective Outer Arc */}
      <path
        d="M22 68C16 44 33 20 60 20C87 20 104 44 98 68"
        stroke="url(#melhikGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Shelter Roof & Window */}
      <path
        d="M32 42L60 22L88 42H79L60 28.5L41 42H32Z"
        fill="url(#melhikGrad)"
      />
      <rect x="73" y="25" width="6" height="10" rx="1" fill="url(#melhikGrad)" />
      <rect x="55.5" y="34" width="3.5" height="3.5" fill="#7E22CE" />
      <rect x="61" y="34" width="3.5" height="3.5" fill="#7E22CE" />
      <rect x="55.5" y="39" width="3.5" height="3.5" fill="#7E22CE" />
      <rect x="61" y="39" width="3.5" height="3.5" fill="#7E22CE" />

      {/* Central Anchor / Vessel */}
      <path
        d="M42 52C42 47 78 47 78 52L73 76C69 83 51 83 47 76L42 52Z"
        fill="url(#melhikGrad)"
        fillOpacity="0.9"
      />
      <line x1="60" y1="50" x2="60" y2="85" stroke="#FAF5FF" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M48 77C50 84 70 84 72 77"
        stroke="#FAF5FF"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Cradling Hands */}
      <path
        d="M18 66C18 83 34 94 52 95C42 89 31 80 27 66H18Z"
        fill="url(#melhikGrad)"
      />
      <path
        d="M102 66C102 83 86 94 68 95C78 89 89 80 93 66H102Z"
        fill="url(#melhikGrad)"
      />

      {/* Gentle Waves */}
      <path
        d="M28 102C42 97 54 105 68 101C78 98 86 100 92 103"
        stroke="url(#melhikGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// 2. Multilingual Content Dictionary (EN, AM, OM, TI) including Translated Quotes
const CONTENT = {
  en: {
    brandName: 'መልሕቅ',
    brandSub: 'Melhik • Speak • Seek Support • Heal',
    nav: {
      home: 'Home',
      learn: 'Learn',
      report: 'Report',
      circle: 'Safe Circle',
      police: 'Police Portal',
      signup: 'Create Account',
      login: 'Log In',
      quickExit: 'Quick Exit',
    },
    hero: {
      title: 'Welcome',
      subtitleLine1: 'You deserve safety.',
      subtitleLine2: 'You deserve support.',
      description:
        'Report GBV, get help, and find the support you need — anytime, anywhere. Confidential, survivor-led, and available in your language.',
      ctaReport: 'Report GBV',
      ctaHelp: 'Get Help',
      imageCaption: 'Safe Girls. Strong Women. A Kinder Society.',
    },
    pillars: [
      { title: 'Be Safe', desc: 'Report GBV confidentially', href: '/report' },
      { title: 'Get Support', desc: 'Medical & counseling care', href: '/report' },
      { title: 'Learn More', desc: 'Your rights & safety guide', href: '/learn' },
      { title: 'Together', desc: 'Join the Safe Circle community', href: '/safe-circle' },
    ],
    quotesSection: {
      heading: 'Her Story, Her Strength',
      subheading: 'Women who turned courage into change. Every story matters. Every voice counts.',
      items: [
        {
          name: 'Bogaletch Gebre',
          role: "Ethiopian Women's Rights Activist",
          quote:
            'If I could save a single girl from a dreadful life ... I would have done my life’s mission.',
          image: '/images/quotes/bogaletch.jpg',
        },
        {
          name: 'Meaza Ashenafi',
          role: "Ethiopian Lawyer & Women's Rights Advocate",
          quote:
            'Justice should protect every woman, and every girl deserves to have her rights defended.',
          image: '/images/quotes/meaza.jpg',
        },
        {
          name: 'Nadia Murad',
          role: 'Human-Rights Activist & Nobel Laureate',
          quote: 'I want to be the last girl in the world with a story like mine.',
          image: '/images/quotes/nadia.jpg',
        },
        {
          name: 'Tarana Burke',
          role: '#MeToo Movement Founder',
          quote:
            'We owe future generations nothing less than a world free of sexual violence.',
          image: '/images/quotes/tarana.jpg',
        },
        {
          name: 'Malala Yousafzai',
          role: "Girls' Education Activist & Nobel Laureate",
          quote:
            'If you are serious about creating a safe, sustainable future for all children, then be serious about education.',
          image: '/images/quotes/malala.jpg',
        },
      ],
    },
    footer: {
      callLabel: 'Call 1234',
      emergencyLabel: 'Emergency: 911 / 991',
      contactBtn: 'Contact Us',
      tagline: 'Speak • Seek Support • Heal',
    },
  },
  am: {
    brandName: 'መልሕቅ',
    brandSub: 'ይናገሩ • ድጋፍ ይፈልጉ • ይዳኑ',
    nav: {
      home: 'መነሻ',
      learn: 'ይማሩ',
      report: 'ሪፖርት ያድርጉ',
      circle: 'የደህንነት ክበብ',
      police: 'የፖሊስ ፖርታል',
      signup: 'መለያ ይፍጠሩ',
      login: 'ይግቡ',
      quickExit: 'በፍጥነት ውጣ',
    },
    hero: {
      title: 'እንኳን ደህና መጡ',
      subtitleLine1: 'ደህንነት ይገባዎታል።',
      subtitleLine2: 'ድጋፍ ማግኘት ይገባዎታል።',
      description:
        'ጾታዊ ጥቃትን ሪፖርት ያድርጉ፣ እርዳታ ያግኙ እና የሚፈልጉትን ድጋፍ በማንኛውም ጊዜ እና ቦታ ያግኙ። ሚስጥራዊነቱ የተጠበቀ እና በራስዎ ቋንቋ የሚቀርብ።',
      ctaReport: 'ጥቃት ሪፖርት ያድርጉ',
      ctaHelp: 'እርዳታ ያግኙ',
      imageCaption: 'ደህንነታቸው የተጠበቀ ሴቶች፤ ጠንካራ ማህበረሰብ።',
    },
    pillars: [
      { title: 'ደህንነትዎን ይጠብቁ', desc: 'በሚስጥር ሪፖርት ያድርጉ', href: '/report' },
      { title: 'ድጋፍ ያግኙ', desc: 'የህክምና እና የስነ-ልቦና እርዳታ', href: '/report' },
      { title: 'ይወቁ', desc: 'መብትዎን እና መረጃዎችን ይወቁ', href: '/learn' },
      { title: 'በጋራ እንቁም', desc: 'የደህንነት ክበብን ይቀላቀሉ', href: '/safe-circle' },
    ],
    quotesSection: {
      heading: 'ታሪኳ፣ ጥንካሬዋ',
      subheading: 'ድፍረትን ወደ ለውጥ የቀየሩ ሴቶች። እያንዳንዱ ታሪክ ዋጋ አለው፤ እያንዳንዱ ድምጽ ይሰማል።',
      items: [
        {
          name: 'ቦጋለች ገብሬ',
          role: 'የኢትዮጵያ የሴቶች መብት ተሟጋች',
          quote:
            'አንዲትን ልጃገረድ እንኳ ከአስከፊ ህይወት ማዳን ከቻልኩ... የህይወት ተልዕኮዬን ተወጥቻለሁ።',
          image: '/images/quotes/bogaletch.jpg',
        },
        {
          name: 'መዓዛ አሸናፊ',
          role: 'የኢትዮጵያ የህግ ባለሙያ እና የሴቶች መብት ተሟጋች',
          quote:
            'ፍትህ እያንዳንዷን ሴት መጠበቅ አለበት፤ እያንዳንዷ ልጃገረድም መብቷ ሊከበርላት ይገባል።',
          image: '/images/quotes/meaza.jpg',
        },
        {
          name: 'ናዲያ ሙራድ',
          role: 'የሰብአዊ መብት ተሟጋች እና የኖቤል ተሸላሚ',
          quote: 'እንደ እኔ ያለ ታሪክ ያላት የመጨረሻዋ ልጃገረድ መሆን እፈልጋለሁ።',
          image: '/images/quotes/nadia.jpg',
        },
        {
          name: 'ታራና በርክ',
          role: 'የ #MeToo ንቅናቄ መስራች',
          quote:
            'ለመጪው ትውልድ ከጾታዊ ጥቃት የጸዳ ዓለም ከማስረከብ ያነሰ ዕዳ የለብንም።',
          image: '/images/quotes/tarana.jpg',
        },
        {
          name: 'ማላላ ዩሱፍዛይ',
          role: 'የሴቶች ትምህርት ተሟጋች እና የኖቤል ተሸላሚ',
          quote:
            'ለሁሉም ልጆች ደህንነቱ የተጠበቀ እና ዘላቂ የወደፊት ጊዜ ለመፍጠር ካሰባችሁ፣ ለትምህርት ትኩረት ስጡ።',
          image: '/images/quotes/malala.jpg',
        },
      ],
    },
    footer: {
      callLabel: 'ይደውሉ 1234',
      emergencyLabel: 'አስቸኳይ: 911 / 991',
      contactBtn: 'ያግኙን',
      tagline: 'ይናገሩ • ድጋፍ ይፈልጉ • ይዳኑ',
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
      signup: 'Herrega Banadhu',
      login: 'Seeni',
      quickExit: 'Ariitiin Bahi',
    },
    hero: {
      title: 'Baga Nagaan Dhuftan',
      subtitleLine1: 'Nageenyi siif mala.',
      subtitleLine2: 'Deeggarsi siif mala.',
      description:
        'Miidhaa koorniyaa irratti hundaa’e gabaasi, gargaarsa argadhu, akkasumas deeggarsa si barbaachisu yeroo fi bakka kamittuu argadhu.',
      ctaReport: 'Miidhaa Gabaasi',
      ctaHelp: 'Gargaarsa Argadhu',
      imageCaption: 'Shamarran Nagaa. Dubartoota Cimoo. Hawaasa Gaarii.',
    },
    pillars: [
      { title: 'Nageenya Qabaadhu', desc: 'Iccitiidhaan gabaasi', href: '/report' },
      { title: 'Deeggarsa Argadhu', desc: 'Tajaajila yaalaa fi gorsaa', href: '/report' },
      { title: 'Dabalataan Baradhu', desc: 'Mirga kee fi odeeffannoo', href: '/learn' },
      { title: 'Waliin Haa Dhaabbannu', desc: 'Hawaasa nageenyaa makami', href: '/safe-circle' },
    ],
    quotesSection: {
      heading: 'Seenaa Ishii, Cimina Ishii',
      subheading: 'Dubartoota jabina gara jijjiiramaatti geessan. Seenaan hundi gatii qaba.',
      items: [
        {
          name: 'Bogaletch Gebre',
          role: 'Falmituu Mirga Dubartootaa Itoophiyaa',
          quote:
            'Intala tokko qofa jireenya hamaa irraa oolchuu yoon danda’e... ergama jireenya koo raawwadheera.',
          image: '/images/quotes/bogaletch.jpg',
        },
        {
          name: 'Meaza Ashenafi',
          role: 'Abbaa Seeraa fi Falmituu Mirga Dubartootaa',
          quote:
            'Haqni dubartii hunda eeguu qaba, intalli hundis mirgi ishii kabajamuu qaba.',
          image: '/images/quotes/meaza.jpg',
        },
        {
          name: 'Nadia Murad',
          role: 'Falmituu Mirga Namoomaa fi Badhaafamtuu Noobel',
          quote: 'Addunyaa kana irratti intala seenaa akka koo qabdu ishee dhumaa ta’uun barbaada.',
          image: '/images/quotes/nadia.jpg',
        },
        {
          name: 'Tarana Burke',
          role: 'Hundeessituu Sochii #MeToo',
          quote:
            'Dhaloota dhufuuf addunyaa miidhaa saalaa irraa bilisa ta’e dhaalchisuun dirqama keenya.',
          image: '/images/quotes/tarana.jpg',
        },
        {
          name: 'Malala Yousafzai',
          role: 'Falmituu Barnoota Shamarranii fi Badhaafamtuu Noobel',
          quote:
            'Ijoollee hundaaf egeree nagaa uumuuf yoo yaaddan, barnootaaf xiyyeeffannoo kennaa.',
          image: '/images/quotes/malala.jpg',
        },
      ],
    },
    footer: {
      callLabel: 'Bilbili 1234',
      emergencyLabel: 'Hatattamaa: 911 / 991',
      contactBtn: 'Nu Quunnamaa',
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
      signup: 'ኣካውንት ክፈቲ',
      login: 'እተዊ',
      quickExit: 'ብቕልጡፍ ውጻእ',
    },
    hero: {
      title: 'እንቋዕ ብደሓን መጻእክን',
      subtitleLine1: 'ድሕነት ይግብኣኪ እዩ።',
      subtitleLine2: 'ደገፍ ምርካብ ይግብኣኪ እዩ።',
      description:
        'ጾታዊ መጥቃዕቲ ሪፖርት ግበሪ፣ ሓገዝ ርኸቢ፣ ከምኡ’ውን ዘድልየኪ ደገፍ ኣብ ዝኾነ እዋንን ቦታን ብምስጢር ርኸቢ።',
      ctaReport: 'መጥቃዕቲ ሪፖርት ግበሪ',
      ctaHelp: 'ሓገዝ ርኸቢ',
      imageCaption: 'ውሑሳት ኣዋልድ። ሓያላት ደቂ ኣንስትዮ። ርሕሩሕ ሕብረተሰብ።',
    },
    pillars: [
      { title: 'ድሕነትኪ ሓልዊ', desc: 'ብምስጢር ሪፖርት ግበሪ', href: '/report' },
      { title: 'ደገፍ ርኸቢ', desc: 'ሕክምናውን ስነ-ልቦናውን ሓገዝ', href: '/report' },
      { title: 'ተወሳኺ ፍለጢ', desc: 'መሰልክን መምርሒታትን', href: '/learn' },
      { title: 'ብሓባር ንቑም', desc: 'ናብ ክቢ ድሕነት ተጸንበሪ', href: '/safe-circle' },
    ],
    quotesSection: {
      heading: 'ታሪኻ፣ ጥንካሬኣ',
      subheading: 'ትብዓት ናብ ለውጢ ዝቐየራ ደቂ ኣንስትዮ። ነፍሲ ወከፍ ታሪኽ ዋጋ ኣለዎ።',
      items: [
        {
          name: 'ቦጋለች ገብሬ',
          role: 'ኢትዮጵያዊት ተጣባቒት መሰል ደቂ ኣንስትዮ',
          quote:
            'ንሓንቲ ጓል እኳ ካብ ሕማቕ ህይወት ከድሕን እንተኽኢለ... ናይ ህይወት ተልእኾይ ፈጺመ እየ።',
          image: '/images/quotes/bogaletch.jpg',
        },
        {
          name: 'መዓዛ ኣሸናፊ',
          role: 'ኢትዮጵያዊት በዓልቲ ሞያ ሕግን ተጣባቒት መሰል ደቂ ኣንስትዮን',
          quote:
            'ፍትሒ ንኹላ ሰበይቲ ክከላኸል ኣለዎ፤ ነፍሲ ወከፍ ጓል ድማ መሰላ ክኽበረላ ይግባእ።',
          image: '/images/quotes/meaza.jpg',
        },
        {
          name: 'ናድያ ሙራድ',
          role: 'ተጣባቒት ሰብኣዊ መሰላትን ተሸላሚት ኖቤልን',
          quote: 'ኣብዛ ዓለም ከም ናተይ ታሪኽ ዘለዋ ናይ መወዳእታ ጓል ክኸውን እደሊ።',
          image: '/images/quotes/nadia.jpg',
        },
        {
          name: 'ታራና በርክ',
          role: 'መስራቲት ምንቅስቓስ #MeToo',
          quote:
            'ንዝመጽእ ወለዶ ካብ ጾታዊ መጥቃዕቲ ናጻ ዝኾነት ዓለም ካብ ምርካብ ዝንእስ ዕዳ የብልናን።',
          image: '/images/quotes/tarana.jpg',
        },
        {
          name: 'ማላላ ዩሱፍዛይ',
          role: 'ተጣባቒት ትምህርቲ ኣዋልድን ተሸላሚት ኖቤልን',
          quote:
            'ንኹሎም ህጻናት ውሑስን ዘላቕን መጻኢ ክትፈጥሩ እንተደሊኹም፣ ንትምህርቲ ኣተኩሩ።',
          image: '/images/quotes/malala.jpg',
        },
      ],
    },
    footer: {
      callLabel: 'ደውሉ 1234',
      emergencyLabel: 'ህጹጽ: 911 / 991',
      contactBtn: 'ርኸቡና',
      tagline: 'ተዛረቢ • ደገፍ ድለዪ • ሕወዪ',
    },
  },
};

export default function HomePage() {
  const [lang, setLang] = useState('en');
  const [currentQuote, setCurrentQuote] = useState(0);
  const [authModal, setAuthModal] = useState(null); // 'login' | 'signup' | null
  const [heroImgError, setHeroImgError] = useState(false);

  const t = CONTENT[lang] || CONTENT.en;
  const quotes = t.quotesSection.items;

  // Auto-slide quotes every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quotes.length]);

  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  const prevQuote = () => {
    setCurrentQuote((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length);
  };

  const pillarIcons = [ShieldCheck, Users, BookOpen, Heart];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5EEFF] via-white to-[#F3E8FF] text-[#2E1065] selection:bg-purple-200">
      {/* ==================== TOP NAVIGATION BAR ==================== */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          {/* Left: Melhik Brand Logo + Amharic Title */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <MelhikLogo className="w-12 h-12 transition-transform group-hover:scale-105" />
            <div className="border-r border-purple-200 pr-4">
              <span className="block text-2xl font-extrabold tracking-tight text-[#4C1D95] leading-none">
                {t.brandName}
              </span>
              <span className="block text-[11px] font-medium text-purple-600 mt-1">
                {t.brandSub}
              </span>
            </div>
          </Link>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold">
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4C1D95] text-white shadow-sm"
            >
              <Home className="w-4 h-4" />
              {t.nav.home}
            </Link>
            <Link
              href="/learn"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[#3B0764] hover:bg-purple-100/80 transition"
            >
              <BookOpen className="w-4 h-4 text-purple-600" />
              {t.nav.learn}
            </Link>
            <Link
              href="/report"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[#3B0764] hover:bg-purple-100/80 transition"
            >
              <AlertTriangle className="w-4 h-4 text-purple-600" />
              {t.nav.report}
            </Link>
            <Link
              href="/safe-circle"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[#3B0764] hover:bg-purple-100/80 transition"
            >
              <Users className="w-4 h-4 text-purple-600" />
              {t.nav.circle}
            </Link>
            <Link
              href="/police"
              className="px-3 py-1.5 rounded-full text-xs font-medium text-purple-700 bg-purple-100/70 hover:bg-purple-200/70 transition ml-1"
            >
              {t.nav.police}
            </Link>
          </nav>

          {/* Right: Language Switcher, Create Account, Log In, Quick Exit */}
          <div className="flex items-center gap-2">
            {/* Language Dropdown */}
            <div className="relative flex items-center bg-purple-50 border border-purple-200 rounded-full px-2.5 py-1.5">
              <Globe className="w-4 h-4 text-purple-700 mr-1" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label="Select Language"
                className="bg-transparent text-xs sm:text-sm font-semibold text-[#3B0764] focus:outline-none cursor-pointer"
              >
                <option value="en">English</option>
                <option value="am">አማርኛ</option>
                <option value="om">Afaan Oromo</option>
                <option value="ti">ትግርኛ</option>
              </select>
            </div>

            {/* Create Account Button */}
            <button
              onClick={() => setAuthModal('signup')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-purple-300 bg-white text-[#4C1D95] text-xs font-semibold hover:bg-purple-50 transition"
            >
              <UserPlus className="w-3.5 h-3.5" />
              {t.nav.signup}
            </button>

            {/* Log In Button */}
            <button
              onClick={() => setAuthModal('login')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#5B21B6] text-white text-xs font-semibold hover:bg-[#4C1D95] shadow-sm transition"
            >
              <LogIn className="w-3.5 h-3.5" />
              {t.nav.login}
            </button>

            {/* Trauma-Informed Quick Exit */}
            <button
              onClick={handleQuickExit}
              title="Immediately leave this page"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 shadow-sm transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{t.nav.quickExit}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================== HERO SECTION (LEFT TEXT + RIGHT IMAGE BLOCK) ==================== */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-8 pb-12 lg:pt-12 lg:pb-16">
          {/* Soft ambient purple glow */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-12 right-0 w-[30rem] h-[30rem] bg-fuchsia-200/30 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Block: App Title, Reassuring Subtitle & Action Buttons */}
              <div className="lg:col-span-5 space-y-5 text-left">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#4C1D95] tracking-tight">
                  {t.hero.title}
                </h1>

                <div className="space-y-1">
                  <p className="text-2xl sm:text-3xl font-bold text-[#5B21B6] leading-snug">
                    {t.hero.subtitleLine1}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-[#5B21B6] leading-snug">
                    {t.hero.subtitleLine2}
                  </p>
                </div>

                <div className="w-24 h-1 bg-purple-400/60 rounded-full" />

                <p className="text-base sm:text-lg text-[#3B0764]/85 leading-relaxed max-w-md">
                  {t.hero.description}
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/report"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#4C1D95] text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-900/20 hover:bg-[#3B0764] transition"
                  >
                    {t.hero.ctaReport}
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/report?health=true"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#4C1D95] border-2 border-purple-300 font-bold text-sm sm:text-base hover:bg-purple-50 transition"
                  >
                    <Heart className="w-4 h-4 text-purple-600" />
                    {t.hero.ctaHelp}
                  </Link>
                </div>
              </div>

              {/* Right Block: Dedicated Image Container for Real Ethiopian Women Photo */}
              <div className="lg:col-span-7">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-purple-100 via-purple-50 to-white border-2 border-purple-200/80 shadow-xl shadow-purple-900/10 aspect-[16/10] flex items-center justify-center">
                  {!heroImgError ? (
                    <img
                      src="/hero.jpg"
                      alt="Diverse Ethiopian women standing together in solidarity"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    /* Clean Visual Placeholder until you drop your photo in public/images/hero-women.jpg */
                    <div className="text-center p-8 max-w-md">
                      <MelhikLogo className="w-20 h-20 mx-auto mb-3 opacity-90" />
                      <p className="text-lg font-bold text-[#4C1D95]">
                        {t.hero.imageCaption}
                      </p>
                      <p className="text-xs text-purple-600 mt-1">
                        Place your photo at <code className="bg-purple-100 px-1.5 py-0.5 rounded">public/images/hero-women.jpg</code>
                      </p>
                    </div>
                  )}

                  {/* Subtle Bottom Caption Pill */}
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-purple-200 shadow-sm">
                    <span className="text-xs font-bold text-[#4C1D95]">
                      {t.hero.imageCaption}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ==================== 4 FEATURE PILLAR CARDS ==================== */}
            <div className="mt-10 bg-white/85 backdrop-blur-md rounded-2xl border border-purple-200/80 shadow-lg shadow-purple-900/5 p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-purple-100">
                {t.pillars.map((pillar, idx) => {
                  const IconComponent = pillarIcons[idx];
                  return (
                    <Link
                      key={pillar.title}
                      href={pillar.href}
                      className="flex items-center gap-4 pt-3 sm:pt-0 sm:pl-4 first:pt-0 first:pl-0 group"
                    >
                      <div className="w-12 h-12 rounded-full bg-purple-100 text-[#5B21B6] flex items-center justify-center shrink-0 group-hover:bg-[#5B21B6] group-hover:text-white transition">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[#3B0764] group-hover:text-[#6B21A8] transition">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-purple-800/80 mt-0.5">{pillar.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SLIDING QUOTES SECTION (BEFORE FOOTER) ==================== */}
        <section className="py-12 lg:py-16 bg-gradient-to-b from-white to-[#F3E8FF] border-t border-purple-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Title */}
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4C1D95]">
                {t.quotesSection.heading}
              </h2>
              <p className="text-sm sm:text-base text-purple-800/80 mt-2 max-w-2xl mx-auto">
                {t.quotesSection.subheading}
              </p>
            </div>

            {/* Interactive Quote Card Slider */}
            <div className="relative bg-white rounded-3xl border-2 border-purple-200 shadow-xl shadow-purple-900/5 p-6 sm:p-10">
              <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                {/* Portrait Frame (Ready for real photos in public/images/quotes/) */}
                <div className="w-32 h-36 sm:w-40 sm:h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-200 to-purple-100 border-2 border-purple-300 shrink-0 flex flex-col items-center justify-center text-center p-2 shadow-md">
                  <img
                    src={quotes[currentQuote].image}
                    alt={quotes[currentQuote].name}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextSibling.style.display = 'flex';
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="hidden flex-col items-center justify-center w-full h-full text-[#4C1D95]">
                    <Heart className="w-8 h-8 mb-1 text-purple-600" />
                    <span className="text-xs font-bold leading-tight">
                      {quotes[currentQuote].name}
                    </span>
                  </div>
                </div>

                {/* Translated Quote Text */}
                <div className="flex-1 text-center md:text-left space-y-3">
                  <p className="text-lg sm:text-xl italic font-medium text-[#2E1065] leading-relaxed">
                    “{quotes[currentQuote].quote}”
                  </p>
                  <div className="pt-2 border-t border-purple-100">
                    <h4 className="text-base sm:text-lg font-extrabold text-[#4C1D95]">
                      {quotes[currentQuote].name}
                    </h4>
                    <p className="text-xs sm:text-sm font-medium text-purple-700">
                      {quotes[currentQuote].role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Slider Navigation Controls */}
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-purple-100">
                <button
                  onClick={prevQuote}
                  aria-label="Previous Quote"
                  className="p-2 rounded-full bg-purple-100 text-[#4C1D95] hover:bg-purple-200 transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {quotes.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentQuote(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        i === currentQuote ? 'w-8 bg-[#5B21B6]' : 'w-2.5 bg-purple-200'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextQuote}
                  aria-label="Next Quote"
                  className="p-2 rounded-full bg-purple-100 text-[#4C1D95] hover:bg-purple-200 transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== DEEP PURPLE FOOTER ==================== */}
      <footer className="bg-gradient-to-r from-[#3B0764] via-[#4C1D95] to-[#3B0764] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          {/* Emergency Numbers */}
          <div className="flex flex-wrap items-center justify-center gap-4 font-semibold">
            <a
              href="tel:1234"
              className="inline-flex items-center gap-1.5 hover:text-purple-200 transition"
            >
              <PhoneCall className="w-4 h-4 text-purple-300" />
              {t.footer.callLabel}
            </a>
            <span className="text-purple-400">|</span>
            <a
              href="tel:991"
              className="inline-flex items-center gap-1.5 text-amber-200 hover:text-white transition"
            >
              <AlertTriangle className="w-4 h-4" />
              {t.footer.emergencyLabel}
            </a>
          </div>

          {/* Center Contact Us Pill */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-300/60 bg-white/10 hover:bg-white/20 font-semibold transition"
          >
            <Mail className="w-4 h-4" />
            {t.footer.contactBtn}
          </Link>

          {/* Right Brand Tagline */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-purple-200 font-medium">
            <span>{t.footer.tagline}</span>
          </div>
        </div>
      </footer>

      {/* ==================== LOGIN / SIGNUP MODAL ==================== */}
      {authModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-purple-200 shadow-2xl relative">
            <button
              onClick={() => setAuthModal(null)}
              className="absolute top-4 right-4 text-purple-500 hover:text-purple-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <MelhikLogo className="w-10 h-10" />
              <div>
                <h3 className="text-xl font-extrabold text-[#4C1D95]">
                  {authModal === 'login' ? t.nav.login : t.nav.signup}
                </h3>
                <p className="text-xs text-purple-700">
                  Optional account to track reports & Safe Circle posts across devices
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthModal(null);
              }}
              className="space-y-3"
            >
              {authModal === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-[#3B0764] mb-1">
                    Nickname or Display Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Selam"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#3B0764] mb-1">
                  Email or Phone
                </label>
                <input
                  type="text"
                  required
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B0764] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#4C1D95] text-white font-bold text-sm hover:bg-[#3B0764] transition flex items-center justify-center gap-2 mt-2"
              >
                <Lock className="w-4 h-4" />
                {authModal === 'login' ? t.nav.login : t.nav.signup}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}