'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ShieldCheck,
  Heart,
  MessageSquare,
  PhoneCall,
  Mic,
  Square,
  MapPin,
  CheckCircle2,
  Lock,
  LogOut,
  Home,
  BookOpen,
  Users,
  Globe,
  Hospital,
  Calendar,
  Send,
  UserCheck,
  Info,
  Volume2,
  FileText,
  X,
  PanelRightOpen,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import AuthModal from '../components/AuthModal';

const UI_TEXT = {
  en: {
    brand: 'መልሕቅ',
    brandSub: 'Melhik',
    navHome: 'Home',
    navLearn: 'Learn',
    navReport: 'Report',
    navSafeCircle: 'Safe Circle',
    navPolice: 'Police Portal',
    title: 'Confidential Assault and Violence Reporting & Support',
    subtitle:
      'You are in control of your safety, privacy, and next steps. Choose what feels right for you.',
    signedInAs: 'Signed in as',
    demoSession: 'Demo Reporter Session',
    signInTitle: 'Sign In to Access Reporting',
    signInDesc:
      'Your account helps you track report updates, receive in-app messages, and manage health or police preferences securely.',
    logInBtn: 'Log In',
    createAccountBtn: 'Create Account',
    demoModeBtn: 'Continue in Demo Mode',
    whoForLabel: 'Who is this report for?',
    forMe: 'For Me',
    forSomeoneElse: 'For Someone Else',
    forMeDesc: 'I am reporting an experience affecting me.',
    forSomeoneElseDesc: 'I am reporting on behalf of a friend, family member, or peer.',
    settingLabel: 'Where did this happen?',
    violenceLabel: 'Type of incident (select all that apply)',
    descLabel: 'What happened? (Optional)',
    descPlaceholder: 'Share as much or as little as you feel comfortable sharing...',
    voiceToTextBtn: 'Voice-to-Text (EN)',
    stopVoiceToTextBtn: 'Stop Voice-to-Text',
    recordVoiceBtn: 'Record Voice Note',
    stopVoiceBtn: 'Stop Voice',
    removeAudioBtn: 'Remove',
    listeningNote: 'Listening in English... speak clearly into your microphone.',
    recordingNote: 'Recording voice note... speak now, then click Stop Voice.',
    recordedNote: 'Voice note recorded! Click Submit Confidential Report to attach & share.',
    sttUnsupportedError:
      'Speech-to-Text works best in Chrome/Edge on localhost or HTTPS. You can still use Record Voice Note or type.',
    sttPermissionError:
      'Microphone permission was blocked. Allow microphone access in your browser address bar and try again.',
    sttGeneralError: 'Speech recognition notice',
    sttTryVoiceHint: 'Try Record Voice Note instead.',
    sttStartError: 'Unable to start speech recognition in this browser context.',
    recorderHttpsError: 'Microphone recording requires localhost or HTTPS in a supported browser.',
    recorderPermissionError:
      'Microphone permission denied. Click the lock/mic icon in your browser bar and allow Microphone.',
    recorderDeviceError: 'Could not access microphone on this device.',
    voiceAttachedPlaceholder: '[Voice note attached]',
    locationLabel: 'General Area / Sub-city',
    locationPlaceholder: 'e.g., Kolfe Keranio, Bole, Yeka, Kirkos, Arada...',
    preferencesHeading: 'Safety & Support Preferences',
    dangerCheck: 'Immediate danger right now (marks case as URGENT)',
    legalCheck:
      'Legal Interference — Share with Police Portal for official response (if unchecked, police do not see this report)',
    healthCheck:
      'Health / Hospital Assistance — Show nearby 24/7 hospitals & counseling slots right here',
    healthSectionTitle: 'Nearest 24/7 Health & Counseling Support',
    callBtn: 'Call',
    psychSlotsTitle: 'Reserve Confidential Counseling / Psychiatric Slot',
    reservedSlotPrefix: 'Reserved',
    contactLabel: 'How would you like to connect?',
    inAppOption: 'In-App Secure Messaging',
    browserCallOption: 'Browser Call / Live Dialer',
    phoneCallbackOption: 'Safe Phone Callback',
    callbackPlaceholder: 'Safe phone number for callback (optional)',
    browserCallBtn: 'Browser Call (991)',
    emergencyLineLabel: 'Emergency & Police Support',
    supportCallLabel: 'Support & Response Call',
    dialingStatus: 'Dialing...',
    connectedStatus: 'Connected (Live Demo)',
    openDialerBtn: 'Open Phone Dialer',
    endCallBtn: 'End Call',
    submitBtn: 'Submit Confidential Report',
    submittingBtn: 'Submitting...',
    submitErrorFallback: 'Unable to submit report. Please check your Supabase setup.',
    reportSavedTitle: 'Report Saved • Reference Code:',
    statusLabel: 'Status:',
    voiceAttachedLabel: 'Voice Note Attached:',
    visibleToPoliceLabel: 'Visible to Police Portal:',
    yesText: 'Yes',
    noText: 'No',
    noPrivateText: 'No (Private)',
    sharedText: 'Shared',
    privateText: 'Private',
    forLabel: 'For:',
    voiceLabel: 'Voice:',
    policeLabel: 'Police:',
    quickExit: 'Quick Exit',
    messagesTab: 'Messages',
    reportsTab: 'Recent Reports',
    closeAsideAria: 'Close aside',
    emptyMessagesHint:
      'Submit a report or select a report in the Recent Reports tab to view and send in-app messages.',
    responseDeskSender: 'Response Desk',
    youSender: 'You',
    messagePlaceholder: 'Write a safe in-app message...',
    sendMsgError: 'Could not send message.',
    noRecentReports: 'No recent reports found yet.',
    initialLogMe: 'Logged personal report',
    initialLogOther: 'Logged third-party report',
  },
  am: {
    brand: 'መልሕቅ',
    brandSub: 'Melhik',
    navHome: 'መነሻ',
    navLearn: 'ይማሩ',
    navReport: 'ሪፖርት ያድርጉ',
    navSafeCircle: 'ደህንነቱ የተጠበቀ ክበብ',
    navPolice: 'የፖሊስ ፖርታል',
    title: 'ሚስጥራዊ የጥቃት እና የብጥብጥ ሪፖርት ማድረጊያ እና የድጋፍ ማዕከል',
    subtitle:
      'የደህንነትዎ፣ የሚስጥራዊነትዎ እና የቀጣይ እርምጃዎ ባለቤት እርስዎ ነዎት። የሚመችዎትን ይምረጡ።',
    signedInAs: 'የገቡበት መለያ፡',
    demoSession: 'የሙከራ ሪፖርት አድራጊ ክፍለ ጊዜ',
    signInTitle: 'ሪፖርት ለማድረግ ይግቡ',
    signInDesc:
      'መለያዎ የሪፖርት ሁኔታን ለመከታተል፣ በመተግበሪያው ውስጥ መልዕክቶችን ለመቀበል እና የጤና ወይም የፖሊስ ምርጫዎችን በጥንቃቄ ለማስተዳደር ይረዳል።',
    logInBtn: 'ይግቡ',
    createAccountBtn: 'መለያ ይፍጠሩ',
    demoModeBtn: 'በሙከራ ሁነታ ይቀጥሉ',
    whoForLabel: 'ይህ ሪፖርት ለማን ነው?',
    forMe: 'ለራሴ',
    forSomeoneElse: 'ለሌላ ሰው',
    forMeDesc: 'በእኔ ላይ የደረሰን ጥቃት ሪፖርት እያደረግሁ ነው።',
    forSomeoneElseDesc: 'ለጓደኛ፣ ለቤተሰብ አባል ወይም ለሌላ ሰው ሪፖርት እያደረግሁ ነው።',
    settingLabel: 'ድርጊቱ የት ተፈጸመ?',
    violenceLabel: 'የጥቃቱ አይነት (የሚመለከቱትን ይምረጡ)',
    descLabel: 'ምን ተፈጠረ? (አማራጭ)',
    descPlaceholder: 'የሚመችዎትን ያህል ብቻ ያካፍሉ...',
    voiceToTextBtn: 'ድምጽ ወደ ጽሁፍ (EN)',
    stopVoiceToTextBtn: 'ድምጽ ወደ ጽሁፍ አቁም',
    recordVoiceBtn: 'የድምጽ ማስታወሻ ይቅረጹ',
    stopVoiceBtn: 'ቀረጻ አቁም',
    removeAudioBtn: 'አስወግድ',
    listeningNote: 'በእንግሊዝኛ በማዳመጥ ላይ... በማይክሮፎንዎ ግልጽ አድርገው ይናገሩ።',
    recordingNote: 'የድምጽ ማስታወሻ በመቅረጽ ላይ... አሁን ይናገሩ፣ ከዚያ "ቀረጻ አቁም" የሚለውን ይጫኑ።',
    recordedNote: 'የድምጽ ማስታወሻ ተቀርጿል! ለማያያዝ እና ለማጋራት "ሚስጥራዊ ሪፖርት ያስገቡ" የሚለውን ይጫኑ።',
    sttUnsupportedError:
      'ድምጽ ወደ ጽሁፍ በChrome/Edge (በlocalhost ወይም HTTPS) በተሻለ ይሰራል። የድምጽ ማስታወሻ መቅረጽ ወይም መጻፍ ይችላሉ።',
    sttPermissionError:
      'የማይክሮፎን ፈቃድ ተከልክሏል። በአሳሽዎ አድራሻ አሞሌ ላይ ማይክሮፎንን ፍቀድ እና እንደገና ይሞክሩ።',
    sttGeneralError: 'የድምጽ ማወቂያ ማሳሰቢያ',
    sttTryVoiceHint: 'በምትኩ የድምጽ ማስታወሻ ይቅረጹ።',
    sttStartError: 'በዚህ የአሳሽ አውድ ውስጥ የድምጽ ማወቂያን መጀመር አልተቻለም።',
    recorderHttpsError: 'ድምጽ መቅረጽ በሚደግፍ አሳሽ በlocalhost ወይም HTTPS ያስፈልገዋል።',
    recorderPermissionError:
      'የማይክሮፎን ፈቃድ አልተሰጠም። በአሳሽ አሞሌዎ ላይ ያለውን የመቆለፊያ/ማይክ ምልክት ተጭነው ማይክሮፎንን ይፍቀዱ።',
    recorderDeviceError: 'በዚህ መሳሪያ ላይ ማይክሮፎንን ማግኘት አልተቻለም።',
    voiceAttachedPlaceholder: '[የድምጽ ማስታወሻ ተያይዟል]',
    locationLabel: 'አጠቃላይ አካባቢ / ክፍለ ከተማ',
    locationPlaceholder: 'ለምሳሌ፡ ኮልፌ ቀራንዮ፣ ቦሌ፣ የካ፣ ቂርቆስ፣ አራዳ...',
    preferencesHeading: 'የደህንነት እና የድጋፍ ምርጫዎች',
    dangerCheck: 'አሁን አስቸኳይ አደጋ ላይ ነው (እንደ አስቸኳይ / URGENT ይመዘገባል)',
    legalCheck:
      'የህግ / የፖሊስ ጣልቃ ገብነት — ለፖሊስ ፖርታል ያጋሩ (ካልተመረጠ ፖሊስ አያየውም)',
    healthCheck:
      'የጤና / የሆስፒታል ድጋፍ — በአቅራቢያ ያሉ ሆስፒታሎችን እና የምክር አገልግሎት እዚህ ያሳዩ',
    healthSectionTitle: 'በአቅራቢያ ያሉ 24/7 የጤና እና የምክር ድጋፍ',
    callBtn: 'ይደውሉ',
    psychSlotsTitle: 'ሚስጥራዊ የምክር / የስነ-አእምሮ ቀጠሮ ይያዙ',
    reservedSlotPrefix: 'ተይዟል፡',
    contactLabel: 'እንዴት መገናኘት ይፈልጋሉ?',
    inAppOption: 'በመተግበሪያው ውስጥ ሚስጥራዊ መልዕክት',
    browserCallOption: 'በአሳሽ ጥሪ / ቀጥታ ስልክ',
    phoneCallbackOption: 'ደህንነቱ የተጠበቀ የስልክ ጥሪ መልስ',
    callbackPlaceholder: 'ለመልስ ጥሪ ደህንነቱ የተጠበቀ ስልክ ቁጥር (አማራጭ)',
    browserCallBtn: 'በአሳሽ ይደውሉ (991)',
    emergencyLineLabel: 'የአደጋ ጊዜ እና የፖሊስ ድጋፍ መስመር',
    supportCallLabel: 'የድጋፍ እና የምላሽ ጥሪ',
    dialingStatus: 'በመደወል ላይ...',
    connectedStatus: 'ተገናኝቷል (የቀጥታ ሙከራ)',
    openDialerBtn: 'የስልክ መደወያ ይክፈቱ',
    endCallBtn: 'ጥሪ ይጨርሱ',
    submitBtn: 'ሚስጥራዊ ሪፖርት ያስገቡ',
    submittingBtn: 'በማስገባት ላይ...',
    submitErrorFallback: 'ሪፖርቱን ማስገባት አልተቻለም። እባክዎ የSupabase ቅንብርዎን ያረጋግጡ።',
    reportSavedTitle: 'ሪፖርት ተቀምጧል • የማጣቀሻ ኮድ፡',
    statusLabel: 'ሁኔታ፡',
    voiceAttachedLabel: 'የድምጽ ማስታወሻ ተያይዟል፡',
    visibleToPoliceLabel: 'ለፖሊስ ፖርታል ይታያል፡',
    yesText: 'አዎ',
    noText: 'አይ',
    noPrivateText: 'አይ (የግል)',
    sharedText: 'ተጋርቷል',
    privateText: 'የግል',
    forLabel: 'ለ፡',
    voiceLabel: 'ድምጽ፡',
    policeLabel: 'ፖሊስ፡',
    quickExit: 'በፍጥነት ውጣ',
    messagesTab: 'መልዕክቶች',
    reportsTab: 'ሪፖርቶች',
    closeAsideAria: 'የጎን መስኮት ዝጋ',
    emptyMessagesHint:
      'በመተግበሪያው ውስጥ መልዕክቶችን ለማየት እና ለመላክ ሪፖርት ያስገቡ ወይም በሪፖርቶች ትር ውስጥ ሪፖርት ይምረጡ።',
    responseDeskSender: 'የምላሽ መስሪያ ቤት',
    youSender: 'እርስዎ',
    messagePlaceholder: 'ደህንነቱ የተጠበቀ መልዕክት ይጻፉ...',
    sendMsgError: 'መልዕክት መላክ አልተቻለም።',
    noRecentReports: 'እስካሁን የቅርብ ጊዜ ሪፖርቶች አልተገኙም።',
    initialLogMe: 'የግል ሪፖርት ተመዝግቧል',
    initialLogOther: 'የሶስተኛ ወገን ሪፖርት ተመዝግቧል',
  },
  om: {
    brand: 'መልሕቅ',
    brandSub: 'Melhik',
    navHome: 'Mana',
    navLearn: 'Baradhu',
    navReport: 'Gabaasi',
    navSafeCircle: 'Naannoo Nageenyaa',
    navPolice: 'Poortaalii Poolisii',
    title: 'Gabaasa Miidhaa Koorniyaa Iccitii fi Deeggarsa',
    subtitle:
      'Nageenyaa fi iccitii keetiif murteessaan si’i. Kan siif mijatu filadhu.',
    signedInAs: 'Akkaawuntii seentan:',
    demoSession: 'Kaka’umsa Gabaasaa Yaalii (Demo)',
    signInTitle: 'Gabaasuuf Akkaawuntiitti Seeni',
    signInDesc:
      'Akkaawuntiin kee haala gabaasaa hordofuuf, ergaa appii keessaa fudhachuuf, fi filannoo fayyaa ykn poolisii of eeggannoon qindeessuuf si gargaara.',
    logInBtn: 'Seeni',
    createAccountBtn: 'Akkaawuntii Uumi',
    demoModeBtn: 'Haala Yaaliitiin (Demo) Itti Fufi',
    whoForLabel: 'Gabaasni kun eenyuufi?',
    forMe: 'Anaaf',
    forSomeoneElse: 'Nama Biraaf',
    forMeDesc: 'Miidhaa ana irratti ga’e gabaasaa jira.',
    forSomeoneElseDesc: 'Maqaa hiriyyaa, maatii ykn nama biraatiin gabaasaa jira.',
    settingLabel: 'Kun eessatti raawwatame?',
    violenceLabel: 'Gosa miidhaa (kanneen ilaallatan hunda filadhu)',
    descLabel: 'Maaltu uumame? (Filannoo)',
    descPlaceholder: 'Hamma sitti tolu qofa barreessi...',
    voiceToTextBtn: 'Sagalee gara Barruutti (EN)',
    stopVoiceToTextBtn: 'Sagalee gara Barruutti Dhaabi',
    recordVoiceBtn: 'Yaadannoo Sagalee Waraabi',
    stopVoiceBtn: 'Waraabbii Dhaabi',
    removeAudioBtn: 'Haqi',
    listeningNote: 'Afaan Ingilizii dhaggeeffachaa jira... maayikiroofoonii keetti ifatti dubbadhu.',
    recordingNote: 'Yaadannoo sagalee waraabaa jira... amma dubbadhu, booda "Waraabbii Dhaabi" cuqaasi.',
    recordedNote: 'Yaadannoo sagalee waraabameera! Maxxansuuf "Gabaasa Iccitii Galchi" cuqaasi.',
    sttUnsupportedError:
      'Sagalee gara barruutti jijjiiruun Chrome/Edge (localhost ykn HTTPS irratti) gaarii hojjeta. Yaadannoo sagalee waraabuu ykn barreessuu dandeessa.',
    sttPermissionError:
      'Hayyamni maayikiroofoonii dhorkameera. Barreeffama teessoo browser keessaa maayikiroofoonii hayyamiitii irra deebi’i.',
    sttGeneralError: 'Hubachiisa beekamtii sagalee',
    sttTryVoiceHint: 'Isaa bakka Yaadannoo Sagalee Waraabi yaali.',
    sttStartError: 'Haala browser kana keessatti beekamtii sagalee jalqabuun hin danda’amne.',
    recorderHttpsError: 'Sagalee waraabuuf browser deeggaru irratti localhost ykn HTTPS barbaachisa.',
    recorderPermissionError:
      'Hayyamni maayikiroofoonii hin kennamne. Mallattoo quufaa/maayikii browser keetii cuqaasuun maayikiroofoonii hayyami.',
    recorderDeviceError: 'Meeshaa kana irratti maayikiroofoonii argachuun hin danda’amne.',
    voiceAttachedPlaceholder: '[Yaadannoo sagalee maxxanfameera]',
    locationLabel: 'Naannoo Waliigalaa / Kutaa Magaalaa',
    locationPlaceholder: 'Fkn: Boolee, Yaakkaa, Qirqos, Araada...',
    preferencesHeading: 'Filannoo Nageenyaa fi Deeggarsaa',
    dangerCheck: 'Amma balaa hatattamaa keessa jira (URGENT jedhamee galmaa’a)',
    legalCheck:
      'Gidduu Seensa Seeraa — Poolisiif qoodi (yoo hin filatamne poolisiin hin argu)',
    healthCheck:
      'Deeggarsa Fayyaa / Hospitaala — Hospitaalota dhiyoo jiranii fi gorsa asitti agarsiisi',
    healthSectionTitle: 'Deeggarsa Fayyaa fi Gorsaa 24/7 Dhiyoo Jiran',
    callBtn: 'Bilbili',
    psychSlotsTitle: 'Yeroo Gorsaa Iccitii / Xiinsammuu Qabi',
    reservedSlotPrefix: 'Qabameera:',
    contactLabel: 'Akkamitti wal quunnamuu barbaadda?',
    inAppOption: 'Ergaa Iccitii Appii Keessaa',
    browserCallOption: 'Bilbila Browser / Kallattiin Bilbiluu',
    phoneCallbackOption: 'Deebii Bilbila Nageenya Qabu',
    callbackPlaceholder: 'Lakkoofsa bilbila deebii itti argattu (filannoo)',
    browserCallBtn: 'Bilbila Browser (991)',
    emergencyLineLabel: 'Sarara Balaa Hatattamaa fi Deeggarsa Poolisii',
    supportCallLabel: 'Bilbila Deeggarsaa fi Deebii',
    dialingStatus: 'Bilbilaa jira...',
    connectedStatus: 'Wal qabateera (Yaalii Kallattii)',
    openDialerBtn: 'Bilbila Banadhu',
    endCallBtn: 'Bilbila Xumuri',
    submitBtn: 'Gabaasa Iccitii Galchi',
    submittingBtn: 'Galchaa jira...',
    submitErrorFallback: 'Gabaasa galchuun hin danda’amne. Maaloo qindaa’ina Supabase keetii ilaali.',
    reportSavedTitle: 'Gabaasni Galmaa’eera • Koodii Wabii:',
    statusLabel: 'Haala:',
    voiceAttachedLabel: 'Yaadannoo Sagalee Maxxanfameera:',
    visibleToPoliceLabel: 'Poortaalii Poolisiif Mul’ata:',
    yesText: 'Eeyyee',
    noText: 'Lakki',
    noPrivateText: 'Lakki (Dhuunfaa)',
    sharedText: 'Qoodameera',
    privateText: 'Dhuunfaa',
    forLabel: 'Eenyufi:',
    voiceLabel: 'Sagalee:',
    policeLabel: 'Poolisii:',
    quickExit: 'Ariitiin Bahi',
    messagesTab: 'Ergaawwan',
    reportsTab: 'Gabaasawwan',
    closeAsideAria: 'Cinaa cufi',
    emptyMessagesHint:
      'Ergaawwan appii keessaa arguuf fi erguuf gabaasa galchi ykn tab Gabaasawwan keessaa gabaasa filadhu.',
    responseDeskSender: 'Waajjira Deebii',
    youSender: 'Ati',
    messagePlaceholder: 'Ergaa iccitii appii keessaa barreessi...',
    sendMsgError: 'Ergaa erguun hin danda’amne.',
    noRecentReports: 'Gabaasawwan dhiyoo hin argamne.',
    initialLogMe: 'Gabaasa dhuunfaa galmaa’eera',
    initialLogOther: 'Gabaasa qaama sadaffaa galmaa’eera',
  },
  ti: {
    brand: 'መልሕቅ',
    brandSub: 'Melhik',
    navHome: 'መበገሲ',
    navLearn: 'ተምሃር',
    navReport: 'ጸብጽብ',
    navSafeCircle: 'ውሑስ ክበብ',
    navPolice: 'ፖርታል ፖሊስ',
    title: 'ምስጢራዊ ጸብጻብ መጥቃዕትን ብጥብጥን ደገፍን',
    subtitle:
      'ንደሕነትክን ምስጢራዊነትክን ባዕልኺ ኢኺ እትውስኒ። ዝጥዕመኪ ምረጺ።',
    signedInAs: 'ዝኣተኹምሉ ሕሳብ፡',
    demoSession: 'ናይ ፈተነ ጸብጻብ ክፍለ-ጊዜ (Demo)',
    signInTitle: 'ንምጽብጻብ እቶ',
    signInDesc:
      'ሕሳብኩም ኩነታት ጸብጻብ ንምክትታል፣ ኣብ ውሽጢ ኣፕ መልእኽትታት ንምቕባልን ናይ ጥዕና ወይ ፖሊስ ምርጫታት ብጥንቃቐ ንምሕደራን ይሕግዝ።',
    logInBtn: 'እቶ',
    createAccountBtn: 'ሕሳብ ፍጠር',
    demoModeBtn: 'ብናይ ፈተነ ኩነታት (Demo) ቀጽል',
    whoForLabel: 'እዚ ጸብጻብ ንመን እዩ?',
    forMe: 'ንዓይ',
    forSomeoneElse: 'ንኻልእ ሰብ',
    forMeDesc: 'ኣብ ልዕለይ ዝበጽሐ መጥቃዕቲ ሪፖርት እናገበርኩ እየ።',
    forSomeoneElseDesc: 'ብስም ዓርኪ፣ ስድራ ቤት ወይ ካልእ ሰብ ሪፖርት እናገበርኩ እየ።',
    settingLabel: 'እዚ ኣበይ እዩ ኣጋጢሙ?',
    violenceLabel: 'ዓይነት መጥቃዕቲ (ዝምልከቱ ምረጺ)',
    descLabel: 'እንታይ ተፈጺሙ? (ኣማራጺ)',
    descPlaceholder: 'ዝጥዕመኪ ጥራይ ጽሓፊ...',
    voiceToTextBtn: 'ድምጺ ናብ ጽሑፍ (EN)',
    stopVoiceToTextBtn: 'ድምጺ ናብ ጽሑፍ ደው ኣብል',
    recordVoiceBtn: 'መዘከሪ ድምጺ ቅዳሕ',
    stopVoiceBtn: 'ቀረጻ ደው ኣብል',
    removeAudioBtn: 'ኣወግድ',
    listeningNote: 'ብእንግሊዝኛ እናሰማዕኩ እየ... ኣብ ማይክሮፎንኩም ብንጹር ተዛረቡ።',
    recordingNote: 'መዘከሪ ድምጺ ይቕረጽ ኣሎ... ሕጂ ተዛረቡ፣ ድሕሪኡ "ቀረጻ ደው ኣብል" ጠውቑ።',
    recordedNote: 'መዘከሪ ድምጺ ተቐሪጹ ኣሎ! ንምልጋብን ምክፋልን "ምስጢራዊ ሪፖርት ኣቕርብ" ጠውቑ።',
    sttUnsupportedError:
      'ድምጺ ናብ ጽሑፍ ኣብ Chrome/Edge (ኣብ localhost ወይ HTTPS) ብዝሓሸ ይሰርሕ። መዘከሪ ድምጺ ምቕዳሕ ወይ ምጽሓፍ ትኽእሉ ኢኹም።',
    sttPermissionError:
      'ፍቓድ ማይክሮፎን ተኸልኪሉ ኣሎ። ኣብ ኣድራሻ መስመር ብራውዘርኩም ማይክሮፎን ፍቐዱ እሞ ደጊምኩም ፈትኑ።',
    sttGeneralError: 'ሓበሬታ ኣፍልጦ ድምጺ',
    sttTryVoiceHint: 'ኣብ ክንድኡ መዘከሪ ድምጺ ቅዳሕ ፈትኑ።',
    sttStartError: 'ኣብዚ ናይ ብራውዘር ኩነታት ኣፍልጦ ድምጺ ምጅማር ኣይተኻእለን።',
    recorderHttpsError: 'ድምጺ ንምቕዳሕ ኣብ ዝድግፍ ብራውዘር localhost ወይ HTTPS የድሊ።',
    recorderPermissionError:
      'ፍቓድ ማይክሮፎን ኣይተዋህበን። ኣብ ብራውዘርኩም ዘሎ ምልክት መቆለፊ/ማይክ ጠዊቕኩም ማይክሮፎን ፍቐዱ።',
    recorderDeviceError: 'ኣብዚ መሳርሒ ማይክሮፎን ምርካብ ኣይተኻእለን።',
    voiceAttachedPlaceholder: '[መዘከሪ ድምጺ ተጣቢቑ ኣሎ]',
    locationLabel: 'ሓፈሻዊ ከባቢ / ክፍለ ከተማ',
    locationPlaceholder: 'ንኣብነት፡ ቦሌ፣ የካ፣ ቂርቆስ፣ ኣራዳ...',
    preferencesHeading: 'ምርጫታት ደሕነትን ደገፍን',
    dangerCheck: 'ሕጂ ህጹጽ ሓደጋ ኣሎ (URGENT ተባሂሉ ይምዝገብ)',
    legalCheck:
      'ሕጋዊ / ናይ ፖሊስ ምትእትታው — ንፖሊስ ኣካፍል (እንተዘይተመሪጹ ፖሊስ ኣይርእዮን እዩ)',
    healthCheck:
      'ናይ ጥዕና / ሆስፒታል ሓገዝ — ኣብ ቀረባ ዘለዉ ሆስፒታላትን ናይ ምኽሪ ኣገልግሎትን ኣብዚ ኣርኢ',
    healthSectionTitle: 'ኣብ ቀረባ ዘለዉ 24/7 ናይ ጥዕናን ምኽርን ደገፍ',
    callBtn: 'ደውል',
    psychSlotsTitle: 'ምስጢራዊ ናይ ምኽሪ / ስነ-ኣእምሮ ቆጸራ ሓዝ',
    reservedSlotPrefix: 'ተታሒዙ ኣሎ፡',
    contactLabel: 'ከመይ ክትራኸቢ ትደሊ?',
    inAppOption: 'ኣብ ውሽጢ ኣፕ ምስጢራዊ መልእኽቲ',
    browserCallOption: 'ብብራውዘር ጻውዒት / ቀጥታ ስልኪ',
    phoneCallbackOption: 'ውሑስ ናይ ስልኪ ምልስ ጻውዒት',
    callbackPlaceholder: 'ንምልስ ጻውዒት ውሑስ ቁጽሪ ስልኪ (ኣማራጺ)',
    browserCallBtn: 'ብብራውዘር ደውል (991)',
    emergencyLineLabel: 'መስመር ህጹጽ ሓደጋን ደገፍ ፖሊስን',
    supportCallLabel: 'ናይ ደገፍን ምላሽን ጻውዒት',
    dialingStatus: 'ይድውል ኣሎ...',
    connectedStatus: 'ተራኺቡ ኣሎ (ቀጥታ ፈተነ)',
    openDialerBtn: 'መደወሊ ስልኪ ክፈት',
    endCallBtn: 'ጻውዒት ወድእ',
    submitBtn: 'ምስጢራዊ ሪፖርት ኣቕርብ',
    submittingBtn: 'የቕርብ ኣሎ...',
    submitErrorFallback: 'ጸብጻብ ምቕራብ ኣይተኻእለን። በጃኹም ቅጥዕታት Supabase ኣረጋግጹ።',
    reportSavedTitle: 'ጸብጻብ ተዓቂቡ ኣሎ • ኮድ መወከሲ፡',
    statusLabel: 'ኩነታት፡',
    voiceAttachedLabel: 'መዘከሪ ድምጺ ተጣቢቑ ኣሎ፡',
    visibleToPoliceLabel: 'ንፖርታል ፖሊስ ይርአ፡',
    yesText: 'እወ',
    noText: 'ኣይፋል',
    noPrivateText: 'ኣይፋል (ናይ ብሕቲ)',
    sharedText: 'ተካፊሉ ኣሎ',
    privateText: 'ናይ ብሕቲ',
    forLabel: 'ን፡',
    voiceLabel: 'ድምጺ፡',
    policeLabel: 'ፖሊስ፡',
    quickExit: 'ብቕልጡፍ ውጻእ',
    messagesTab: 'መልእኽትታት',
    reportsTab: 'ጸብጻባት',
    closeAsideAria: 'ጎኒ ዕጸው',
    emptyMessagesHint:
      'ኣብ ውሽጢ ኣፕ መልእኽትታት ንምርኣይን ምልኣኽን ጸብጻብ ኣቕርቡ ወይ ኣብ ትር ጸብጻባት ጸብጻብ ምረጹ።',
    responseDeskSender: 'ቤት ጽሕፈት ምላሽ',
    youSender: 'ንስኹም',
    messagePlaceholder: 'ውሑስ ናይ ውሽጢ ኣፕ መልእኽቲ ጽሓፉ...',
    sendMsgError: 'መልእኽቲ ምልኣኽ ኣይተኻእለን።',
    noRecentReports: 'ክሳብ ሕጂ ቀረባ ጸብጻባት ኣይተረኽቡን።',
    initialLogMe: 'ናይ ብሕቲ ጸብጻብ ተመዝጊቡ ኣሎ',
    initialLogOther: 'ናይ ሳልሳይ ወገን ጸብጻብ ተመዝጊቡ ኣሎ',
  },
};

const SETTINGS_LIST = {
  en: [
    { id: 'home', label: 'Home' },
    { id: 'school', label: 'School / Campus' },
    { id: 'workplace', label: 'Workplace' },
    { id: 'transport', label: 'Transport' },
    { id: 'public_space', label: 'Public Space' },
  ],
  am: [
    { id: 'home', label: 'ቤት' },
    { id: 'school', label: 'ትምህርት ቤት / ግቢ' },
    { id: 'workplace', label: 'የስራ ቦታ' },
    { id: 'transport', label: 'ትራንስፖርት' },
    { id: 'public_space', label: 'የህዝብ ቦታ' },
  ],
  om: [
    { id: 'home', label: 'Mana' },
    { id: 'school', label: 'Mana Barumsaa / Kaampaasii' },
    { id: 'workplace', label: 'Iddoo Hojii' },
    { id: 'transport', label: 'Geejjiba' },
    { id: 'public_space', label: 'Bakka Uummataa' },
  ],
  ti: [
    { id: 'home', label: 'ገዛ' },
    { id: 'school', label: 'ቤት ትምህርቲ / ካምፓስ' },
    { id: 'workplace', label: 'ቦታ ስራሕ' },
    { id: 'transport', label: 'መጓዓዝያ' },
    { id: 'public_space', label: 'ህዝባዊ ቦታ' },
  ],
};

const VIOLENCE_TYPES = {
  en: [
    'Domestic Violence',
    'Marital Rape',
    'Sexual Assault',
    'Physical Assault',
    'Workplace Discrimination',
    'Abduction',
    'FGM/Female Genital Mutilation',
    'Emotional / Digital Abuse',
    'Other',
  ],
  am: [
    'የቤት ውስጥ ጥቃት',
    'የትዳር አጋር አስገድዶ መድፈር',
    'ጾታዊ ጥቃት',
    'አካላዊ ጥቃት',
    'የስራ ቦታ መድሎ',
    'ጠለፋ',
    'የሴት ግርዛት (FGM)',
    'ስነ-ልቦናዊ / ዲጂታል ጥቃት',
    'ሌላ',
  ],
  om: [
    'Miidhaa Mana Keessaa',
    'Humnaan Gudeeduu Abbaa/Haadha Warraa',
    'Miidhaa Saalqunnamtii',
    'Miidhaa Qaamaa',
    'Loogii Iddoo Hojii',
    'Buttaa',
    'Kittaannaa Dubartootaa (FGM)',
    'Miidhaa Xiinsammuu / Diijitaalaa',
    'Kan Biro',
  ],
  ti: [
    'ናይ ውሽጢ ገዛ መጥቃዕቲ',
    'ብሓይሊ ምዕማጽ (ኣብ ሓዳር)',
    'ጾታዊ መጥቃዕቲ',
    'ኣካላዊ መጥቃዕቲ',
    'ኣድልዎ ኣብ ቦታ ስራሕ',
    'ምጥላፍ',
    'ምኽንሻብ ደቂ ኣንስትዮ (FGM)',
    'ስነ-ኣእምሮኣዊ / ዲጂታላዊ መጥቃዕቲ',
    'ካልእ',
  ],
};

const VIOLENCE_KEYS = VIOLENCE_TYPES.en;

const NEARBY_HOSPITALS = [
  {
    name: 'Addis Hiwot General Hospital (24/7)',
    area: 'Haya Hulet / Bole',
    phone: '0116180449',
    distance: '1.8 km',
  },
  {
    name: 'Saint Gabriel General Hospital (24/7)',
    area: 'Bole Medhanialem',
    phone: '0116187345',
    distance: '2.4 km',
  },
  {
    name: 'Ease Mental Health & Counseling Center',
    area: 'Signal / Kolfe Area',
    phone: '0947418888',
    distance: '3.1 km',
  },
  {
    name: 'Yanet General Hospital (24/7)',
    area: 'Bole / Atlas',
    phone: '0903777755',
    distance: '3.6 km',
  },
];

const PSYCH_SLOTS = {
  en: [
    { id: 'slot-1', label: 'Today • 3:00 PM EAT', mode: 'Confidential Audio Session' },
    { id: 'slot-2', label: 'Today • 5:30 PM EAT', mode: 'Trauma Counselor Chat / Call' },
    { id: 'slot-3', label: 'Tomorrow • 10:00 AM EAT', mode: 'In-Person Clinic Referral' },
  ],
  am: [
    { id: 'slot-1', label: 'ዛሬ • 9:00 ሰዓት (3:00 PM EAT)', mode: 'ሚስጥራዊ የድምጽ ክፍለ ጊዜ' },
    { id: 'slot-2', label: 'ዛሬ • 11:30 ሰዓት (5:30 PM EAT)', mode: 'የስነ-ልቦና አማካሪ ቻት / ጥሪ' },
    { id: 'slot-3', label: 'ነገ • 4:00 ሰዓት (10:00 AM EAT)', mode: 'በአካል ወደ ክሊኒክ መላክ' },
  ],
  om: [
    { id: 'slot-1', label: 'Har’a • 3:00 PM EAT', mode: 'Kaffaltii Malee Sagalee Iccitii' },
    { id: 'slot-2', label: 'Har’a • 5:30 PM EAT', mode: 'Haasaa / Bilbila Gorsaa' },
    { id: 'slot-3', label: 'Boru • 10:00 AM EAT', mode: 'Ergama Kilinikaa Qaamaan' },
  ],
  ti: [
    { id: 'slot-1', label: 'ሎሚ • 3:00 PM EAT', mode: 'ምስጢራዊ ናይ ድምጺ ክፍለ-ጊዜ' },
    { id: 'slot-2', label: 'ሎሚ • 5:30 PM EAT', mode: 'ናይ ኣማኻሪ ቻት / ጻውዒት' },
    { id: 'slot-3', label: 'ጽባሕ • 10:00 AM EAT', mode: 'ብኣካል ናብ ክሊኒክ ምልኣኽ' },
  ],
};

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export default function ReportPage() {
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [demoGuestMode, setDemoGuestMode] = useState(false);
  const [authModal, setAuthModal] = useState(null);

  // Slide-over aside state: null | 'messages' | 'reports'
  const [asideTab, setAsideTab] = useState(null);

  // Form states
  const [reportingFor, setReportingFor] = useState('me');
  const [setting, setSetting] = useState('home');
  const [selectedViolence, setSelectedViolence] = useState([]);
  const [description, setDescription] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [locationArea, setLocationArea] = useState('');
  const [inDangerNow, setInDangerNow] = useState(false);
  const [legalInterference, setLegalInterference] = useState(false);
  const [healthInterference, setHealthInterference] = useState(false);
  const [contactMethods, setContactMethods] = useState(['in_app']);
  const [callbackPhone, setCallbackPhone] = useState('');

  // Inline health / psych slot selection state
  const [selectedPsychSlot, setSelectedPsychSlot] = useState('');
  const [bookedSlotNotice, setBookedSlotNotice] = useState('');

  // Live English STT + MediaRecorder audio state
  const [isListening, setIsListening] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrlPreview, setAudioUrlPreview] = useState('');
  const [micStatusNote, setMicStatusNote] = useState('');

  const recognitionRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recordTimerRef = useRef(null);

  // Browser Call Simulation state
  const [activeCall, setActiveCall] = useState(null);

  // Submission & Aside Data state
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [createdReport, setCreatedReport] = useState(null);
  const [recentReports, setRecentReports] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessageText, setNewMessageText] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);

  const t = UI_TEXT[lang] || UI_TEXT.en;
  const currentSettings = SETTINGS_LIST[lang] || SETTINGS_LIST.en;
  const currentPsychSlots = PSYCH_SLOTS[lang] || PSYCH_SLOTS.en;

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setAuthChecked(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthChecked(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    fetchReportsAndMessages();

    const reportsChannel = supabase
      .channel('public:reports')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, () => {
        fetchReportsAndMessages();
      })
      .subscribe();

    const messagesChannel = supabase
      .channel('public:report_messages')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'report_messages' }, () => {
        fetchReportsAndMessages();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(reportsChannel);
      supabase.removeChannel(messagesChannel);
    };
  }, [createdReport?.id]);

  useEffect(() => {
    return () => {
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
      recognitionRef.current?.stop();
    };
  }, []);

  const fetchReportsAndMessages = async () => {
    const { data: repData } = await supabase
      .from('reports')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(15);

    if (repData) {
      setRecentReports(repData);
      const targetReportId = createdReport?.id || repData[0]?.id;
      if (targetReportId) {
        const { data: msgData } = await supabase
          .from('report_messages')
          .select('*')
          .eq('report_id', targetReportId)
          .order('created_at', { ascending: true });
        if (msgData) setMessages(msgData);
      }
    }
  };

  const toggleViolence = (item) => {
    setSelectedViolence((prev) =>
      prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]
    );
  };

  const toggleContactMethod = (method) => {
    setContactMethods((prev) =>
      prev.includes(method) ? prev.filter((m) => m !== method) : [...prev, method]
    );
  };

  const toggleSpeechToText = () => {
    setSubmitError('');
    setMicStatusNote('');

    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      setSubmitError(t.sttUnsupportedError);
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setInterimTranscript('');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.continuous = true;

      recognition.onstart = () => {
        setIsListening(true);
        setMicStatusNote(t.listeningNote);
      };

      recognition.onresult = (event) => {
        let finalChunk = '';
        let interimChunk = '';

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcriptPart = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalChunk += `${transcriptPart} `;
          } else {
            interimChunk += transcriptPart;
          }
        }

        setInterimTranscript(interimChunk.trim());

        if (finalChunk.trim()) {
          setDescription((prev) =>
            `${prev ? `${prev.trim()} ` : ''}${finalChunk.trim()}`
          );
          setInterimTranscript('');
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        setInterimTranscript('');
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setSubmitError(t.sttPermissionError);
        } else {
          setSubmitError(`${t.sttGeneralError} (${event.error}). ${t.sttTryVoiceHint}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setSubmitError(t.sttStartError);
    }
  };

  const toggleAudioRecording = async () => {
    setSubmitError('');
    setMicStatusNote('');

    if (isRecording) {
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setSubmitError(t.recorderHttpsError);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
        },
      });

      const mimeOptions = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', ''];
      const chosenMime = mimeOptions.find(
        (m) =>
          !m ||
          (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(m))
      );

      const recorder = chosenMime
        ? new MediaRecorder(stream, { mimeType: chosenMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      setRecordingSeconds(0);

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        if (recordTimerRef.current) clearInterval(recordTimerRef.current);
        const typeToUse = recorder.mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: typeToUse });
        setAudioBlob(blob);
        setAudioUrlPreview(URL.createObjectURL(blob));
        setMicStatusNote(t.recordedNote);
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start(250);
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
      setMicStatusNote(t.recordingNote);

      recordTimerRef.current = setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);
    } catch (err) {
      setIsRecording(false);
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setSubmitError(t.recorderPermissionError);
      } else {
        setSubmitError(t.recorderDeviceError);
      }
    }
  };

  const startBrowserCall = (number = '991', label = t.emergencyLineLabel) => {
    setActiveCall({ number, label, status: t.dialingStatus });
    setTimeout(() => {
      setActiveCall((prev) => (prev ? { ...prev, status: t.connectedStatus } : null));
    }, 1400);
  };

  const endBrowserCall = () => {
    setActiveCall(null);
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);

    try {
      if (isListening) {
        recognitionRef.current?.stop();
        setIsListening(false);
      }
      if (isRecording) {
        if (recordTimerRef.current) clearInterval(recordTimerRef.current);
        mediaRecorderRef.current?.stop();
        setIsRecording(false);
      }

      const combinedDescription = [description.trim(), interimTranscript.trim()]
        .filter(Boolean)
        .join(' ')
        .trim();

      let finalAudioUrl = null;

      if (audioBlob && audioBlob.size > 0) {
        const ext = audioBlob.type.includes('ogg') ? 'ogg' : 'webm';
        const fileName = `voice-${Date.now()}.${ext}`;

        const { error: uploadErr } = await supabase.storage
          .from('voice-notes')
          .upload(fileName, audioBlob, { contentType: audioBlob.type || 'audio/webm' });

        if (!uploadErr) {
          const { data: pubUrl } = supabase.storage
            .from('voice-notes')
            .getPublicUrl(fileName);
          finalAudioUrl = pubUrl?.publicUrl || null;
        }

        if (!finalAudioUrl) {
          finalAudioUrl = await blobToBase64(audioBlob);
        }
      }

      const refCode = `MLK-${Math.floor(1000 + Math.random() * 9000)}`;
      const computedStatus = inDangerNow ? 'URGENT' : 'RECEIVED';

      const payload = {
        reference_code: refCode,
        reporting_for: reportingFor,
        language: lang,
        setting,
        violence_types: selectedViolence,
        description: combinedDescription || (finalAudioUrl ? t.voiceAttachedPlaceholder : null),
        audio_url: finalAudioUrl,
        location_area: locationArea.trim() || null,
        in_danger_now: inDangerNow,
        legal_interference: legalInterference,
        health_interference: healthInterference,
        contact_methods: contactMethods,
        contact_info: callbackPhone.trim() || user?.email || null,
        status: computedStatus,
      };

      const { data, error } = await supabase
        .from('reports')
        .insert([payload])
        .select()
        .single();

      if (error) throw error;

      const prefix = reportingFor === 'someone_else' ? t.initialLogOther : t.initialLogMe;
      const initialMsg = {
        report_id: data.id,
        sender: 'REPORTER',
        template_key: 'INITIAL_LOG',
        content: `${prefix} (${refCode}) • ${setting}${
          finalAudioUrl ? ` • ${t.voiceAttachedPlaceholder}` : ''
        }. ${t.healthCheck.split('—')[0].trim()}: ${
          healthInterference ? t.yesText : t.noText
        }. ${t.policeLabel} ${legalInterference ? t.yesText : t.noText}.`,
        include_health_card: healthInterference,
      };

      await supabase.from('report_messages').insert([initialMsg]);

      setCreatedReport(data);
      setDescription('');
      setInterimTranscript('');
      setAudioBlob(null);
      setAudioUrlPreview('');
      setRecordingSeconds(0);
      setMicStatusNote('');
      await fetchReportsAndMessages();
    } catch (err) {
      setSubmitError(err.message || t.submitErrorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const targetId = createdReport?.id || recentReports[0]?.id;
    if (!newMessageText.trim() || !targetId) return;

    setSendingMsg(true);
    try {
      const { error } = await supabase.from('report_messages').insert([
        {
          report_id: targetId,
          sender: 'REPORTER',
          template_key: 'IN_APP_UPDATE',
          content: newMessageText.trim(),
          include_health_card: false,
        },
      ]);
      if (error) throw error;
      setNewMessageText('');
      await fetchReportsAndMessages();
    } catch (err) {
      setSubmitError(err.message || t.sendMsgError);
    } finally {
      setSendingMsg(false);
    }
  };

  const canAccessReport = Boolean(user || demoGuestMode);
  const activeReportId = createdReport?.id || recentReports[0]?.id;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5EEFF] via-white to-[#F3E8FF] text-[#2E1065]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-3">
          <Link href="/home" className="text-xl sm:text-2xl font-extrabold text-[#4C1D95]">
            {t.brand} <span className="text-xs font-semibold text-purple-600">{t.brandSub}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-2 text-sm font-semibold">
            <Link
              href="/home"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100"
            >
              <Home className="w-4 h-4 text-purple-600" />
              {t.navHome}
            </Link>
            <Link
              href="/learn"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100"
            >
              <BookOpen className="w-4 h-4 text-purple-600" />
              {t.navLearn}
            </Link>
            <Link
              href="/report"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4C1D95] text-white"
            >
              <AlertTriangle className="w-4 h-4" />
              {t.navReport}
            </Link>
            <Link
              href="/safe-circle"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100"
            >
              <Users className="w-4 h-4 text-purple-600" />
              {t.navSafeCircle}
            </Link>
            <Link
              href="/police"
              className="px-3 py-1.5 rounded-full text-xs bg-purple-100 text-[#4C1D95] hover:bg-purple-200"
            >
              {t.navPolice}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-purple-50 border border-purple-200 rounded-full px-2.5 py-1">
              <Globe className="w-4 h-4 text-purple-700 mr-1" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent text-xs font-bold text-[#3B0764] focus:outline-none cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="am">አማርኛ</option>
                <option value="om">OM</option>
                <option value="ti">ትግርኛ</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => window.location.replace('https://www.google.com')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.quickExit}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {authChecked && !canAccessReport ? (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-purple-200 shadow-xl p-8 text-center space-y-5 my-8">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-[#5B21B6] flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#4C1D95]">{t.signInTitle}</h1>
            <p className="text-sm text-purple-800/80 leading-relaxed">{t.signInDesc}</p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAuthModal('login')}
                className="px-6 py-3 rounded-xl bg-[#4C1D95] text-white font-bold text-sm hover:bg-[#3B0764]"
              >
                {t.logInBtn}
              </button>
              <button
                type="button"
                onClick={() => setAuthModal('signup')}
                className="px-6 py-3 rounded-xl border border-purple-300 bg-purple-50 text-[#4C1D95] font-bold text-sm hover:bg-purple-100"
              >
                {t.createAccountBtn}
              </button>
              <button
                type="button"
                onClick={() => setDemoGuestMode(true)}
                className="px-4 py-3 rounded-xl text-xs font-semibold text-purple-700 underline"
              >
                {t.demoModeBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Full-Width Info & Controls Header */}
            <div className="bg-white rounded-3xl border border-purple-200 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#5B21B6] text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {user ? `${t.signedInAs} ${user.email}` : t.demoSession}
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#4C1D95]">{t.title}</h1>
                <p className="text-sm sm:text-base text-purple-800/80 max-w-3xl">{t.subtitle}</p>
              </div>

              {/* Aside Drawer Triggers (Messages & Recent Reports) + Browser Call */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setAsideTab(asideTab === 'messages' ? null : 'messages')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
                    asideTab === 'messages'
                      ? 'bg-[#4C1D95] text-white border-[#4C1D95]'
                      : 'bg-purple-50 text-[#4C1D95] border-purple-200 hover:bg-purple-100'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  {t.messagesTab}
                </button>

                <button
                  type="button"
                  onClick={() => setAsideTab(asideTab === 'reports' ? null : 'reports')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
                    asideTab === 'reports'
                      ? 'bg-[#4C1D95] text-white border-[#4C1D95]'
                      : 'bg-purple-50 text-[#4C1D95] border-purple-200 hover:bg-purple-100'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  {t.reportsTab} ({recentReports.length})
                </button>

                <button
                  type="button"
                  onClick={() => startBrowserCall('991', t.emergencyLineLabel)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B21B6] text-white text-xs sm:text-sm font-bold hover:bg-[#4C1D95] shadow"
                >
                  <PhoneCall className="w-4 h-4" />
                  {t.browserCallBtn}
                </button>
              </div>
            </div>

            {activeCall && (
              <div className="bg-[#3B0764] text-white rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-lg border border-purple-400/40">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <div>
                    <p className="text-sm font-extrabold">
                      {activeCall.label} — {activeCall.number}
                    </p>
                    <p className="text-xs text-purple-200">{activeCall.status}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${activeCall.number}`}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600"
                  >
                    {t.openDialerBtn}
                  </a>
                  <button
                    type="button"
                    onClick={endBrowserCall}
                    className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
                  >
                    {t.endCallBtn}
                  </button>
                </div>
              </div>
            )}

            {createdReport && (
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold text-emerald-950 text-base">
                      {t.reportSavedTitle} {createdReport.reference_code}
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-800 mt-0.5">
                      {t.statusLabel} <strong>{createdReport.status}</strong> •{' '}
                      {t.voiceAttachedLabel}{' '}
                      <strong>{createdReport.audio_url ? t.yesText : t.noText}</strong> •{' '}
                      {t.visibleToPoliceLabel}{' '}
                      <strong>
                        {createdReport.legal_interference ? t.yesText : t.noPrivateText}
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {submitError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl p-4 text-sm font-semibold">
                {submitError}
              </div>
            )}

            {/* FULL-WIDTH INFO GIVING & REPORTING FORM */}
            <form
              onSubmit={handleSubmitReport}
              className="w-full bg-white rounded-3xl border border-purple-200 shadow-lg p-6 sm:p-10 space-y-7"
            >
              {/* 1. Reporting For */}
              <div>
                <label className="block text-sm font-extrabold text-[#3B0764] mb-3">
                  {t.whoForLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setReportingFor('me')}
                    className={`p-4 rounded-2xl border-2 text-left transition ${
                      reportingFor === 'me'
                        ? 'border-[#5B21B6] bg-purple-50 shadow-sm'
                        : 'border-purple-100 bg-white hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-extrabold text-[#4C1D95]">
                      <UserCheck className="w-4 h-4" />
                      {t.forMe}
                    </div>
                    <p className="text-xs text-purple-800/80 mt-1">{t.forMeDesc}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReportingFor('someone_else')}
                    className={`p-4 rounded-2xl border-2 text-left transition ${
                      reportingFor === 'someone_else'
                        ? 'border-[#5B21B6] bg-purple-50 shadow-sm'
                        : 'border-purple-100 bg-white hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-extrabold text-[#4C1D95]">
                      <Heart className="w-4 h-4 text-purple-600" />
                      {t.forSomeoneElse}
                    </div>
                    <p className="text-xs text-purple-800/80 mt-1">{t.forSomeoneElseDesc}</p>
                  </button>
                </div>
              </div>

              {/* 2. Setting Selection */}
              <div>
                <label className="block text-sm font-extrabold text-[#3B0764] mb-2.5">
                  {t.settingLabel}
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {currentSettings.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSetting(s.id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition ${
                        setting === s.id
                          ? 'bg-[#4C1D95] text-white border-[#4C1D95]'
                          : 'bg-purple-50/60 text-[#3B0764] border-purple-200 hover:bg-purple-100'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Violence Type Checkboxes */}
              <div>
                <label className="block text-sm font-extrabold text-[#3B0764] mb-3">
                  {t.violenceLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {VIOLENCE_KEYS.map((key, idx) => {
                    const label = VIOLENCE_TYPES[lang]?.[idx] ?? key;
                    const checked = selectedViolence.includes(key);
                    return (
                      <label
                        key={key}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition text-sm ${
                          checked
                            ? 'bg-purple-50 border-[#6D28D9] font-bold text-[#3B0764]'
                            : 'bg-white border-purple-100 text-purple-900 hover:bg-purple-50/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleViolence(key)}
                          className="w-4 h-4 rounded text-[#6D28D9] focus:ring-purple-500"
                        />
                        <span>{label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 4. Description + Speech-to-Text + Voice Note Recording */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-sm font-extrabold text-[#3B0764]">{t.descLabel}</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleSpeechToText}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                        isListening
                          ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                          : 'bg-purple-50 text-[#4C1D95] border-purple-200 hover:bg-purple-100'
                      }`}
                    >
                      <Mic className="w-3.5 h-3.5" />
                      {isListening ? t.stopVoiceToTextBtn : t.voiceToTextBtn}
                    </button>

                    <button
                      type="button"
                      onClick={toggleAudioRecording}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                        isRecording
                          ? 'bg-amber-600 text-white border-amber-600 animate-pulse'
                          : 'bg-purple-50 text-[#4C1D95] border-purple-200 hover:bg-purple-100'
                      }`}
                    >
                      {isRecording ? (
                        <>
                          <Square className="w-3.5 h-3.5" />
                          {t.stopVoiceBtn} ({recordingSeconds}s)
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-purple-600" />
                          {t.recordVoiceBtn}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {micStatusNote && (
                  <p className="text-xs font-bold text-[#5B21B6] bg-purple-50 px-3.5 py-2 rounded-xl border border-purple-200">
                    {micStatusNote}
                  </p>
                )}

                <textarea
                  rows={4}
                  value={
                    interimTranscript
                      ? `${description}${description ? ' ' : ''}[${interimTranscript}]`
                      : description
                  }
                  onChange={(e) => {
                    setInterimTranscript('');
                    setDescription(e.target.value);
                  }}
                  placeholder={t.descPlaceholder}
                  className="w-full p-4 rounded-2xl bg-purple-50/40 border border-purple-200 text-sm text-[#2E1065] focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                />

                {audioUrlPreview && (
                  <div className="bg-purple-50 rounded-xl p-3 border border-purple-200 flex items-center justify-between gap-3">
                    <audio controls src={audioUrlPreview} className="h-9 max-w-full" />
                    <button
                      type="button"
                      onClick={() => {
                        setAudioBlob(null);
                        setAudioUrlPreview('');
                        setRecordingSeconds(0);
                      }}
                      className="text-xs font-bold text-rose-600 hover:underline"
                    >
                      {t.removeAudioBtn}
                    </button>
                  </div>
                )}
              </div>

              {/* 5. General Area */}
              <div>
                <label className="block text-sm font-extrabold text-[#3B0764] mb-1.5">
                  {t.locationLabel}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-purple-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={locationArea}
                    onChange={(e) => setLocationArea(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-purple-50/40 border border-purple-200 text-sm text-[#2E1065] focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                </div>
              </div>

              {/* 6. Safety & Routing Checkboxes */}
              <div className="space-y-3.5 bg-purple-50/70 p-5 sm:p-6 rounded-2xl border border-purple-200">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B21B6]">
                  {t.preferencesHeading}
                </p>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inDangerNow}
                    onChange={(e) => setInDangerNow(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                  />
                  <span className="text-sm font-bold text-rose-700">{t.dangerCheck}</span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={legalInterference}
                    onChange={(e) => setLegalInterference(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-[#6D28D9] focus:ring-purple-500"
                  />
                  <span className="text-sm font-semibold text-[#2E1065]">{t.legalCheck}</span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={healthInterference}
                    onChange={(e) => setHealthInterference(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-[#6D28D9] focus:ring-purple-500"
                  />
                  <span className="text-sm font-semibold text-[#2E1065]">{t.healthCheck}</span>
                </label>

                {healthInterference && (
                  <div className="mt-3 p-4 sm:p-5 rounded-2xl bg-white border border-purple-200 space-y-4">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-[#4C1D95]">
                      <Hospital className="w-4 h-4 text-purple-600" />
                      {t.healthSectionTitle}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {NEARBY_HOSPITALS.map((hosp) => (
                        <div
                          key={hosp.name}
                          className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-100 flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="text-xs font-bold text-[#3B0764]">{hosp.name}</p>
                            <p className="text-[11px] text-purple-700">
                              {hosp.area} • {hosp.distance}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => startBrowserCall(hosp.phone, hosp.name)}
                            className="px-3 py-1.5 rounded-lg bg-[#5B21B6] text-white text-xs font-bold hover:bg-[#4C1D95] shrink-0"
                          >
                            {t.callBtn}
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-purple-100 space-y-2.5">
                      <p className="text-xs font-extrabold text-[#4C1D95] flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-purple-600" />
                        {t.psychSlotsTitle}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {currentPsychSlots.map((slot) => (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => {
                              setSelectedPsychSlot(slot.id);
                              setBookedSlotNotice(
                                `${t.reservedSlotPrefix} ${slot.label} (${slot.mode}) — #PSY-${Math.floor(
                                  100 + Math.random() * 899
                                )}`
                              );
                            }}
                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                              selectedPsychSlot === slot.id
                                ? 'bg-[#4C1D95] text-white border-[#4C1D95]'
                                : 'bg-purple-50 text-[#3B0764] border-purple-200 hover:bg-purple-100'
                            }`}
                          >
                            {slot.label} • {slot.mode}
                          </button>
                        ))}
                      </div>
                      {bookedSlotNotice && (
                        <p className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200">
                          {bookedSlotNotice}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* 7. Contact Methods */}
              <div className="space-y-3">
                <label className="block text-sm font-extrabold text-[#3B0764]">
                  {t.contactLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="flex items-center gap-2.5 p-3.5 rounded-xl border border-purple-200 bg-white text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contactMethods.includes('in_app')}
                      onChange={() => toggleContactMethod('in_app')}
                      className="rounded text-[#6D28D9]"
                    />
                    <MessageSquare className="w-4 h-4 text-purple-600 shrink-0" />
                    <span>{t.inAppOption}</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      if (!contactMethods.includes('browser_call')) {
                        toggleContactMethod('browser_call');
                      }
                      startBrowserCall('991', t.supportCallLabel);
                    }}
                    className="flex items-center gap-2.5 p-3.5 rounded-xl border border-purple-200 bg-purple-50/70 hover:bg-purple-100 text-xs font-bold text-[#3B0764] text-left transition"
                  >
                    <PhoneCall className="w-4 h-4 text-[#5B21B6] shrink-0" />
                    <span>{t.browserCallOption}</span>
                  </button>

                  <label className="flex items-center gap-2.5 p-3.5 rounded-xl border border-purple-200 bg-white text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contactMethods.includes('phone_callback')}
                      onChange={() => toggleContactMethod('phone_callback')}
                      className="rounded text-[#6D28D9]"
                    />
                    <span>{t.phoneCallbackOption}</span>
                  </label>
                </div>

                {contactMethods.includes('phone_callback') && (
                  <input
                    type="tel"
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value)}
                    placeholder={t.callbackPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-50/40 border border-purple-200 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#4C1D95] to-[#7E22CE] hover:from-[#3B0764] hover:to-[#6B21A8] text-white font-extrabold text-base shadow-lg transition disabled:opacity-60"
              >
                {submitting ? t.submittingBtn : t.submitBtn}
              </button>
            </form>
          </div>
        )}
      </main>

      {/* ==================== RIGHT SLIDE-OVER ASIDE DRAWER ==================== */}
      {asideTab && (
        <div className="fixed inset-0 z-50 flex justify-end bg-purple-950/35 backdrop-blur-xs">
          <aside className="w-full max-w-md bg-white h-full shadow-2xl border-l border-purple-200 flex flex-col justify-between">
            <div className="p-5 border-b border-purple-100 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-extrabold text-[#4C1D95] text-base">
                  <PanelRightOpen className="w-5 h-5 text-[#6D28D9]" />
                  <span>{asideTab === 'messages' ? t.messagesTab : t.reportsTab}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAsideTab(null)}
                  aria-label={t.closeAsideAria}
                  className="p-1.5 rounded-lg text-purple-700 hover:bg-purple-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Switch between Messages and Recent Reports inside Aside */}
              <div className="grid grid-cols-2 gap-2 bg-purple-50 p-1 rounded-xl border border-purple-200">
                <button
                  type="button"
                  onClick={() => setAsideTab('messages')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition ${
                    asideTab === 'messages'
                      ? 'bg-[#4C1D95] text-white shadow-xs'
                      : 'text-[#3B0764] hover:bg-purple-100'
                  }`}
                >
                  {t.messagesTab}
                </button>
                <button
                  type="button"
                  onClick={() => setAsideTab('reports')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition ${
                    asideTab === 'reports'
                      ? 'bg-[#4C1D95] text-white shadow-xs'
                      : 'text-[#3B0764] hover:bg-purple-100'
                  }`}
                >
                  {t.reportsTab} ({recentReports.length})
                </button>
              </div>
            </div>

            {/* Aside Body */}
            {asideTab === 'messages' ? (
              <div className="flex-1 flex flex-col justify-between p-5 overflow-hidden">
                <div className="space-y-2.5 overflow-y-auto pr-1 flex-1">
                  {messages.length === 0 ? (
                    <div className="text-xs text-purple-700 bg-purple-50 p-4 rounded-2xl flex items-start gap-2">
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-purple-600" />
                      <span>{t.emptyMessagesHint}</span>
                    </div>
                  ) : (
                    messages.map((m) => (
                      <div
                        key={m.id}
                        className={`p-3.5 rounded-2xl text-xs sm:text-sm ${
                          m.sender === 'POLICE'
                            ? 'bg-purple-100 text-[#2E1065] border border-purple-200'
                            : 'bg-purple-50 text-[#3B0764]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-purple-700 mb-1">
                          <span>{m.sender === 'POLICE' ? t.responseDeskSender : t.youSender}</span>
                        </div>
                        <p className="leading-relaxed">{m.content}</p>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="flex items-center gap-2 pt-3 border-t border-purple-100 mt-3"
                >
                  <input
                    type="text"
                    value={newMessageText}
                    onChange={(e) => setNewMessageText(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                  />
                  <button
                    type="submit"
                    disabled={sendingMsg || !activeReportId}
                    className="p-2.5 rounded-xl bg-[#4C1D95] text-white hover:bg-[#3B0764] disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex-1 p-5 overflow-y-auto space-y-3">
                {recentReports.length === 0 ? (
                  <p className="text-xs text-purple-700 bg-purple-50 p-4 rounded-2xl">
                    {t.noRecentReports}
                  </p>
                ) : (
                  recentReports.map((rep) => {
                    const localizedSetting =
                      (SETTINGS_LIST[lang] || SETTINGS_LIST.en).find((item) => item.id === rep.setting)
                        ?.label || rep.setting;
                    return (
                      <div
                        key={rep.id}
                        onClick={() => {
                          setCreatedReport(rep);
                          fetchReportsAndMessages();
                          setAsideTab('messages');
                        }}
                        className="p-4 rounded-2xl border border-purple-200 hover:border-[#6D28D9] bg-purple-50/40 cursor-pointer transition space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#3B0764]">
                            {rep.reference_code} • {localizedSetting}
                          </span>
                          <span
                            className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                              rep.status === 'URGENT'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-purple-100 text-[#4C1D95]'
                            }`}
                          >
                            {rep.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-purple-800">
                          {t.forLabel} {rep.reporting_for === 'someone_else' ? t.forSomeoneElse : t.forMe} •{' '}
                          {t.voiceLabel} {rep.audio_url ? t.yesText : t.noText} • {t.policeLabel}{' '}
                          {rep.legal_interference ? t.sharedText : t.privateText}
                        </p>
                        {rep.description && (
                          <p className="text-xs text-[#2E1065]/90 line-clamp-2">{rep.description}</p>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </aside>
        </div>
      )}

      {authModal && (
        <AuthModal
          initialMode={authModal}
          onClose={() => setAuthModal(null)}
          onAuthSuccess={(loggedInUser) => {
            setUser(loggedInUser);
          }}
        />
      )}
    </div>
  );
}