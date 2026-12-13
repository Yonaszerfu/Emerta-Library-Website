/* ==========================================================================
   EMERTA LIBRARY (እመርታ ቤተ መጽሐፍት) — EDITABLE SITE CONTENT (src/data/content.js)
   ==========================================================================
   STAFF GUIDE — Edit this file with any text editor (no coding needed):
   1. `announcements`: Add or edit top banner messages. Set `active: false` to hide.
      `type` can be "info", "warning", or "holiday".
   2. `holidays`: Confirm which official holidays Emerta Library observes.
      - Fixed Ethiopian/Gregorian holidays match automatically every year.
      - Movable holidays (Easter/Fasika, Good Friday, Eid al-Fitr, Eid al-Adha,
        Mawlid) use an explicit `dates` array of "YYYY-MM-DD" Gregorian strings.
        Update `dates` once per year after official calendar / moon-sighting news.
   3. `rules`: SAMPLE rules — replace with Emerta Library's official policy.
   4. `testimonials`: PLACEHOLDER quotes — replace with real, permitted quotes.
   5. `faqs`: PLACEHOLDER answers — verify against actual library operations.
   ========================================================================== */

export const CONTENT = {
  announcements: [
    {
      id: "new-books-2019",
      active: true,
      type: "info", // "info" | "warning" | "holiday"
      text: {
        en: "New academic reference books and multilingual collections have arrived on Floor 2.",
        am: "አዳዲስ የትምህርት ማጣቀሻ መጻሕፍት እና የብዙ ቋንቋ ስብስቦች በ2ኛው ፎቅ ላይ ደርሰዋል።",
        om: "Kitaabonni wabii barumsaa fi qophiileen afaanota garagaraa haaraan Fooqii 2ffaa irratti dabalaniiru.",
        so: "Buugaag cusub oo tixraac waxbarasho iyo luqado badan ah ayaa yimid Dabaqa 2aad."
      }
    },
    {
      id: "daily-hours-note",
      active: true,
      type: "warning",
      text: {
        en: "Daily lunch break is 12:00 PM – 2:00 PM. Afternoon study session runs 2:00 PM – 6:00 PM.",
        am: "በየቀኑ የምሳ እረፍት 12:00 PM – 2:00 PM ነው። የከሰዓት ክፍለ ጊዜ 2:00 PM – 6:00 PM ይቀጥላል።",
        om: "Boqonnaan laaqanaa guyyaa hundaa 12:00 PM – 2:00 PM dha. Sagantaan waaree boodaa 2:00 PM – 6:00 PM itti fufa.",
        so: "Nasashada qadada maalin kasta waa 12:00 PM – 2:00 PM. Waxbarashada galabta waa 2:00 PM – 6:00 PM."
      }
    },
    {
      id: "holiday-check",
      active: true,
      type: "holiday",
      text: {
        en: "Check the Opening Hours section for upcoming public holiday closures before your visit.",
        am: "ጉብኝትዎን ከማቀድዎ በፊት በሥራ ሰዓታት ክፍል ውስጥ የሚመጡ የበዓል ዝግ ቀናትን ይመልከቱ።",
        om: "Daawwannaa keessan osoo hin karoorfatin kutaan Sa'aatii Hojii keessatti cufiinsa ayyaanaa ilaalaa.",
        so: "Ka hubi qaybta Saacadaha Shaqada xiritaanada ciidaha soo socda ka hor booqashadaada."
      }
    }
  ],

  /* ------------------------------------------------------------------------
     HOLIDAYS (Confirm which holidays Emerta Library actually observes)
     ------------------------------------------------------------------------ */
  holidays: [
    // --- Fixed Ethiopian Calendar Holidays ---
    {
      id: "enkutatash",
      enabled: true,
      type: "fixed",
      calendar: "ethiopian",
      month: 1, // Meskerem / Fuulbana
      day: 1,
      name: {
        en: "Enkutatash (Ethiopian New Year)",
        am: "እንቁጣጣሽ (አዲስ ዓመት)",
        om: "Inquxaaxaash (Bara Haaraa Itoophiyaa)",
        so: "Enkutatash (Sanadka Cusub ee Itoobiya)"
      }
    },
    {
      id: "meskel",
      enabled: true,
      type: "fixed",
      calendar: "ethiopian",
      month: 1,
      day: 17,
      name: {
        en: "Meskel (Finding of the True Cross)",
        am: "መስቀል",
        om: "Masqala",
        so: "Meskel"
      }
    },
    {
      id: "genna",
      enabled: true,
      type: "fixed",
      calendar: "ethiopian",
      month: 4, // Tahsas / Muddee
      day: 29,
      name: {
        en: "Genna (Ethiopian Christmas)",
        am: "ገና (የልደት በዓል)",
        om: "Ayyaana Qillee (Gannaa)",
        so: "Genna (Ciidda Masiixiga Itoobiya)"
      }
    },
    {
      id: "timkat",
      enabled: true,
      type: "fixed",
      calendar: "ethiopian",
      month: 5, // Tir / Amajjii
      day: 11,
      name: {
        en: "Timkat (Ethiopian Epiphany)",
        am: "ጥምቀት",
        om: "Cuuphaa (Ximqat)",
        so: "Timkat"
      }
    },
    {
      id: "adwa",
      enabled: true,
      type: "fixed",
      calendar: "ethiopian",
      month: 6, // Yekatit / Guraandhala
      day: 23,
      name: {
        en: "Adwa Victory Day",
        am: "የዓድዋ ድል በዓል",
        om: "Guyyaa Injifannoo Adwaa",
        so: "Maalinta Guusha Adwa"
      }
    },
    {
      id: "patriots",
      enabled: true,
      type: "fixed",
      calendar: "ethiopian",
      month: 8, // Miazia / Ebla
      day: 27,
      name: {
        en: "Patriots' Victory Day",
        am: "የአርበኞች ቀን",
        om: "Guyyaa Goototaa",
        so: "Maalinta Geesiyaasha"
      }
    },
    {
      id: "ginbot-20",
      enabled: true,
      type: "fixed",
      calendar: "ethiopian",
      month: 9, // Ginbot / Caamsaa
      day: 20,
      name: {
        en: "Derg Downfall Day",
        am: "ግንቦት 20",
        om: "Guyyaa Kufaatii Dargii (Caamsaa 20)",
        so: "Maalinta Dhicitaankii Derg (Ginbot 20)"
      }
    },

    // --- Fixed Gregorian Holiday ---
    {
      id: "labour-day",
      enabled: true,
      type: "fixed",
      calendar: "gregorian",
      month: 5, // May
      day: 1,
      name: {
        en: "International Labour Day",
        am: "የዓለም የሠራተኞች ቀን (ሜይ 1)",
        om: "Guyyaa Hojjettoota Addunyaa (Caamsaa 1)",
        so: "Maalinta Shaqaalaha Adduunka (May 1)"
      }
    },

    // --- Movable Holidays (YEARLY UPDATE: Add confirmed "YYYY-MM-DD" dates) ---
    // Islamic dates depend on official moon sighting and should be verified annually.
    {
      id: "good-friday",
      enabled: true,
      type: "movable",
      calendar: "gregorian",
      dates: ["2025-04-18", "2026-04-10", "2027-04-30", "2028-04-14"],
      name: {
        en: "Ethiopian Good Friday (Siklet)",
        am: "ስቅለት",
        om: "Jimaata Fannoo (Siqlat)",
        so: "Jimcaha Wanaagsan (Siklet)"
      }
    },
    {
      id: "fasika",
      enabled: true,
      type: "movable",
      calendar: "gregorian",
      dates: ["2025-04-20", "2026-04-12", "2027-05-02", "2028-04-16"],
      name: {
        en: "Ethiopian Easter (Fasika)",
        am: "ፋሲካ (ትንሣኤ)",
        om: "Ayyaana Du'aa Ka'uu (Faasikaa)",
        so: "Ciidda Easter-ka Itoobiya (Fasika)"
      }
    },
    {
      id: "eid-al-fitr",
      enabled: true,
      type: "movable",
      calendar: "gregorian",
      dates: ["2025-03-30", "2026-03-20", "2027-03-09", "2028-02-26"],
      name: {
        en: "Eid al-Fitr",
        am: "ኢድ አል-ፈጥር",
        om: "Iid al-Fixrii",
        so: "Ciid al-Fitr"
      }
    },
    {
      id: "eid-al-adha",
      enabled: true,
      type: "movable",
      calendar: "gregorian",
      dates: ["2025-06-06", "2026-05-27", "2027-05-16", "2028-05-04"],
      name: {
        en: "Eid al-Adha (Arafa)",
        am: "ኢድ አል-አድሃ (አረፋ)",
        om: "Iid al-Adhaa (Arafaa)",
        so: "Ciid al-Adha (Arafa)"
      }
    },
    {
      id: "mawlid",
      enabled: true,
      type: "movable",
      calendar: "gregorian",
      dates: ["2025-09-04", "2026-08-25", "2027-08-14", "2028-08-03"],
      name: {
        en: "Mawlid al-Nabi",
        am: "መውሊድ",
        om: "Mawliida Nabiyyii",
        so: "Mowliidka Nabiga"
      }
    }
  ],

  /* ------------------------------------------------------------------------
     LIBRARY RULES & ETIQUETTE (SAMPLE TEXT — Replace with official rules)
     ------------------------------------------------------------------------ */
  rules: [
    {
      id: "keep-silence",
      category: "do",
      icon: "volume-off",
      title: {
        en: "Keep Silence in Reading Areas",
        am: "በንባብ ክፍሎች ውስጥ ጸጥታ ይጠብቁ",
        om: "Bakka Dubbisaatti Callisa Eegaa",
        so: "Ilaali Aamusnaanta Goobaha Akhriska"
      },
      desc: {
        en: "Maintain a quiet atmosphere in all study halls so everyone can focus.",
        am: "ሁሉም አንባቢዎች ትኩረት ማድረግ እንዲችሉ በጥናት አዳራሾች ውስጥ ጸጥታ ይጠብቁ።",
        om: "Namni hunduu xiyyeeffannaan akka qo'atu galma dubbisaa keessatti tasgabbii eegaa.",
        so: "Ku ilaali jawi deggan dhammaan hoolalka waxbarashada si qof walba diiradda u saaro."
      }
    },
    {
      id: "handle-care",
      category: "do",
      icon: "book",
      title: {
        en: "Handle Books With Care",
        am: "መጻሕፍትን በጥንቃቄ ይያዙ",
        om: "Kitaabota Of Eeggannoon Qabaa",
        so: "Buugaagta Si Taxaddar Leh U Qabo"
      },
      desc: {
        en: "Return books neatly to the shelves or return desk after reading.",
        am: "ካነበቡ በኋላ መጻሕፍትን በሥርዓት ወደ መደርደሪያው ወይም መመለሻ ጠረጴዛ ይመልሱ።",
        om: "Dubbistanii erga xumurtanii booda kitaabota gara sheelfii ykn minjaala deebisaatti deebisaa.",
        so: "U celi buugaagta si nidaamsan khaannadaha ama miiska celinta akhriska ka dib."
      }
    },
    {
      id: "keep-belongings",
      category: "do",
      icon: "bag",
      title: {
        en: "Keep Your Belongings With You",
        am: "የግል ንብረትዎን ከራስዎ ጋር ይያዙ",
        om: "Meeshaalee Dhuunfaa Keessan Eeggadhaa",
        so: "Alaabtaada Gaarka ah Ilaasho"
      },
      desc: {
        en: "Watch over personal laptops, bags, and valuables throughout your visit.",
        am: "በቆይታዎ ወቅት ላፕቶፕዎን፣ ቦርሳዎን እና የግል ዕቃዎችዎን ይጠብቁ።",
        om: "Yeroo turtii keessanii laaptooppii, boorsaa fi meeshaalee gatii qaban of biraa hin dhiisinaa.",
        so: "Ilaali laptop-kaaga, boorsadaada, iyo alaabtaada muhiimka ah inta aad joogto."
      }
    },
    {
      id: "respect-everyone",
      category: "do",
      icon: "users",
      title: {
        en: "Respect Other Readers & Staff",
        am: "ሌሎች አንባቢዎችንና ሠራተኞችን ያክብሩ",
        om: "Dubbistoota Biroo fi Hojjettoota Kabajaa",
        so: "Ixtiraam Akhristayaasha & Shaqaalaha"
      },
      desc: {
        en: "Share tables courteously and follow guidance from library staff.",
        am: "ጠረጴዛዎችን በአክብሮት ይጋሩ፤ የቤተ መጽሐፍቱን ሠራተኞች መመሪያ ያክብሩ።",
        om: "Minjaala kabajaan qooddadhaa; qajeelfama hojjettoota mana kitaabaa hordofaa.",
        so: "U wadaag miisaska si edeb leh oo raac tilmaanta shaqaalaha maktabadda."
      }
    },
    {
      id: "report-damage",
      category: "do",
      icon: "flag",
      title: {
        en: "Report Damaged Books or Issues",
        am: "የተጎዱ መጻሕፍትን ወይም ችግሮችን ያሳውቁ",
        om: "Kitaabota Miidhaman ykn Rakkoo Beeksisa",
        so: "Soo Sheeg Buugaagta Dhaawacmay"
      },
      desc: {
        en: "Inform staff promptly if you spot torn pages or facility issues.",
        am: "የተቀደዱ ገጾችን ወይም የመገልገያ ችግሮችን ሲያዩ ወዲያውኑ ለሠራተኞች ያሳውቁ።",
        om: "Fuulli tarsa'e ykn rakkoon tajaajilaa yoo jiraate dafaa hojjettootatti himaa.",
        so: "Si degdeg ah ugu sheeg shaqaalaha haddii aad aragto bogag jeexan ama cillad."
      }
    },
    {
      id: "keep-clean",
      category: "do",
      icon: "sparkle",
      title: {
        en: "Keep the Library Clean",
        am: "ቤተ መጽሐፍቱን በንጽሕና ይያዙ",
        om: "Mana Kitaabaa Qulqullina Isaa Eegaa",
        so: "Ilaali Nadaafadda Maktabadda"
      },
      desc: {
        en: "Leave desks tidy and place any waste in bins near the exits.",
        am: "የንባብ ጠረጴዛዎችን በንጽሕና ይተዉ፤ ቆሻሻን በመጣያ ቅርጫቶች ውስጥ ያስቀምጡ።",
        om: "Minjaala dubbisaa qulqulleessaa dhiisaa; balfaa baattuu balfaatti gataa.",
        so: "Ka tag miisaska iyagoo nadiif ah kuna rid qashinka haamaha albaabada agtooda."
      }
    },
    {
      id: "no-phone-noise",
      category: "dont",
      icon: "phone-off",
      title: {
        en: "Silence or Turn Off Phones",
        am: "ስልክ ድምፅ-አልባ ያድርጉ ወይም ያጥፉ",
        om: "Bilbila Sagalee Cufaa ykn Balleessaa",
        so: "Aamusi ama Dami Taleefannada"
      },
      desc: {
        en: "Do not allow ringtones or take voice calls inside reading rooms.",
        am: "በንባብ ክፍሎች ውስጥ የስልክ ጥሪ ድምፅ ማሰማት ወይም ማውራት አይፈቀድም።",
        om: "Kutaa dubbisaa keessatti sagaleen bilbilaa akka hin dhaga'amnee fi haasa'uun hin hayyamamu.",
        so: "Ha u oggolaan dhawaaqa taleefanka ama wicitaannada codka qolalka akhriska."
      }
    },
    {
      id: "no-food-drinks",
      category: "dont",
      icon: "no-food",
      title: {
        en: "No Food or Drinks Near Books",
        am: "በመጻሕፍት አቅራቢያ ምግብና መጠጥ ክልክል ነው",
        om: "Kitaabota Biratti Nyaataa fi Dhugaatii Hin Qabatinaa",
        so: "Cunto iyo Cabitaan Ha La Gelineyn Buugaagta"
      },
      desc: {
        en: "Do not bring snacks or open beverages into study and book areas.",
        am: "መጻሕፍትን ለመጠበቅ በንባብ አዳራሾች ውስጥ ምግብ ወይም ክፍት መጠጦችን አይያዙ።",
        om: "Kitaabota eeguuf jecha bakka dubbisaatti nyaataa fi dhugaatii hin fudhatinaa.",
        so: "Ha keenin cunto fudud ama cabitaanno furan goobaha waxbarashada iyo buugaagta."
      }
    }
  ],

  /* ------------------------------------------------------------------------
     TESTIMONIALS (PLACEHOLDER QUOTES — Replace with real, permitted quotes)
     ------------------------------------------------------------------------ */
  testimonials: [
    {
      id: "t1",
      initials: "AB",
      name: "Abebe Bekele",
      role: {
        en: "Dire Dawa University Student",
        am: "የድሬዳዋ ዩኒቨርሲቲ ተማሪ",
        om: "Barataa Yuunivarsiitii Dirree Dhawaa",
        so: "Ardayga Jaamacadda Diridhaba"
      },
      quote: {
        en: "Living near Sabiyan Road, Emerta Library is my daily sanctuary before exams. The quiet second-floor reading hall and natural daylight help me focus for hours.",
        am: "በሳቢያን መንገድ አቅራቢያ ስለሚገኝ ከፈተና በፊት የዘወትር የጥናት ቦታዬ እመርታ ቤተ መጽሐፍት ነው። ጸጥተኛው ሁለተኛ ፎቅ ለሰዓታት በትኩረት እንዳጠና ይረዳኛል።",
        om: "Daandii Saabiyaan bira waan jiruuf qormaata dura guyyaa hundaa Manni Kitaabaa Emerta bakka qo'annoo kooti. Fooqiin lammaffaa tasgabbaa'aan xiyyeeffannoof na gargaara.",
        so: "Maadaama aan u dhowahay Waddada Sabiyan, Maktabadda Emerta waa hoygayga maalinlaha ah ka hor imtixaannada. Hoolka deggan ee dabaqa labaad wuxuu iga caawiyaa inaan saacado badan diiradda saaro."
      }
    },
    {
      id: "t2",
      initials: "FH",
      name: "Fathiya Hassan",
      role: {
        en: "High School Senior, Dire Dawa",
        am: "የሁለተኛ ደረጃ ተማሪ፣ ድሬዳዋ",
        om: "Barattuu Mana Barumsaa Sadarkaa 2ffaa",
        so: "Arday Dugsi Sare, Diridhaba"
      },
      quote: {
        en: "Having access to reference textbooks across so many subjects has transformed how my classmates and I prepare for national examinations.",
        am: "በብዙ የትምህርት ዓይነቶች የማጣቀሻ መጻሕፍትን ማግኘታችን እኔ እና የክፍል ጓደኞቼ ለብሔራዊ ፈተና የምንዘጋጅበትን መንገድ ቀይሮታል።",
        om: "Gosa barumsaa baay'ee irratti kitaabota wabii argachuun koo ani fi hiriyoonni koo qormaata biyyaalessaaf akka qophoofnu nu gargaareera.",
        so: "Helitaanka buugaagta tixraaca ee maaddooyin badan ayaa wax ka beddelay sida aniga iyo ardayda aan isku fasalka nahay ugu diyaargarowno imtixaannada qaranka."
      }
    },
    {
      id: "t3",
      initials: "DT",
      name: "Dawit Tesfaye",
      role: {
        en: "Civil Engineering Researcher",
        am: "የሲቪል ምህንድስና ተመራማሪ",
        om: "Qorataa Injiineringii Siiviilii",
        so: "Cilmi-baare Injineernimada Madaniga"
      },
      quote: {
        en: "The architecture of the building itself inspires calm. With seating for hundreds of readers, you can always find a peaceful desk even on busy weekends.",
        am: "የሕንፃው አሠራር ራሱ መረጋጋትን ይፈጥራል። ለብዙ መቶ አንባቢዎች የሚበቃ መቀመጫ ስላለው በቅዳሜና እሁድ እንኳን ጸጥ ያለ ጠረጴዛ ማግኘት ይቻላል።",
        om: "Ijaarsi gamoo kanaa mataan isaa tasgabbii namaaf kenna. Teessoo baay'ee waan qabuuf dhuma torbanii illee minjaala nagaa argachuun ni danda'ama.",
        so: "Qaab-dhismeedka dhismaha laftiisa ayaa dhiirrigeliya degganaansho. Kuraasta boqollaal qof awgeed waxaad mar walba helaysaa miis xasilloon xitaa dhammaadka toddobaadka."
      }
    },
    {
      id: "t4",
      initials: "MZ",
      name: "Mekdes Zewdu",
      role: {
        en: "Literature Enthusiast",
        am: "የሥነ-ጽሑፍ አፍቃሪ",
        om: "Jaallattuu Ogbarruu",
        so: "Jecel Suugaanta"
      },
      quote: {
        en: "Emerta Library makes reading accessible to everyone in Dire Dawa. Every afternoon session feels welcoming, organized, and deeply respectful of learners.",
        am: "እመርታ ቤተ መጽሐፍት በድሬዳዋ ለሚገኙ ሁሉ ንባብን ተደራሽ አድርጓል። እያንዳንዱ የከሰዓት ክፍለ ጊዜ እንግዳ ተቀባይ እና የተደራጀ ነው።",
        om: "Manni Kitaabaa Emerta Dirree Dhawaa keessatti dubbisa hundaaf qaqqabamaa taasiseera. Sagantaan waaree boodaa hundi qindaa'aa fi simataadha.",
        so: "Maktabadda Emerta waxay akhriska u fududaysay qof walba oo ku nool Diridhaba. Kalfadhi kasta oo galab ah waa mid soo dhawayn leh oo habaysan."
      }
    },
    {
      id: "t5",
      initials: "YA",
      name: "Yusuf Ahmed",
      role: {
        en: "Medical Sciences Undergraduate",
        am: "የሕክምና ሳይንስ ተማሪ",
        om: "Barataa Saayinsii Fayyaa",
        so: "Arday Cilmiga Caafimaadka"
      },
      quote: {
        en: "Staying open seven days a week until 6:00 PM gives university students consistent study time outside lecture hours. It is a true gift to the city.",
        am: "በሳምንት ሰባት ቀናት እስከ 6:00 PM ክፍት መሆኑ ለዩኒቨርሲቲ ተማሪዎች ከትምህርት ሰዓት ውጭ ቋሚ የጥናት ጊዜ ይሰጣል። ለከተማዋ ትልቅ ስጦታ ነው።",
        om: "Torban keessatti guyyoota torba hanga 6:00 PM banaa ta'uun barattoota yuunivarsiitiif sa'aatii barnootaa alatti yeroo qo'annoo dhaabbataa kenna.",
        so: "Furnaanshaha toddoba maalmood toddobaadkii ilaa 6:00 PM wuxuu ardayda jaamacadda siiyaa waqti waxbarasho oo joogto ah. Waa hadiyad u timid magaalada."
      }
    },
    {
      id: "t6",
      initials: "ST",
      name: "Sara Tadesse",
      role: {
        en: "Local Teacher & Lifelong Reader",
        am: "መምህርት እና ቋሚ አንባቢ",
        om: "Barsiistuu fi Dubbistuu Yeroo Hundaa",
        so: "Macallimad & Akhriste Joogto ah"
      },
      quote: {
        en: "I love bringing my students to see a modern public library. Knowing it was built from the proceeds of Medemer makes its mission even more meaningful.",
        am: "ተማሪዎቼን አምጥቼ ዘመናዊ የሕዝብ ቤተ መጽሐፍት ማሳየት ያስደስተኛል። ከመደመር መጽሐፍ ገቢ መገንባቱም ዓላማውን የበለጠ ትርጉም ያለው ያደርገዋል።",
        om: "Barattoota koo fidee mana kitaabaa ammayyaa agarsiisuun na gammachiisa. Galii kitaaba Medemer irraa ijaaramuun isaa kaayyoo isaa daran hiika qabeessa taasisa.",
        so: "Waxaan jeclahay inaan ardaydayda keeno si ay u arkaan maktabad guud oo casri ah. Ogaanshaha in lagu dhisay dakhliga Medemer wuxuu u yeelaa macno qoto dheer."
      }
    }
  ],

  /* ------------------------------------------------------------------------
     FAQs (PLACEHOLDER ANSWERS — Verify with library administration)
     ------------------------------------------------------------------------ */
  faqs: [
    {
      id: "faq-free",
      question: {
        en: "Is the library free to use?",
        am: "ቤተ መጽሐፍቱን መጠቀም ነፃ ነው?",
        om: "Mana kitaabaa kana itti fayyadamuun bilisaa?",
        so: "Maktabadda ma bilaash baa lagu isticmaalaa?"
      },
      answer: {
        en: "Yes. As a public library serving Dire Dawa, Emerta Library provides free access to its reading halls and in-house book collections for students and residents.",
        am: "አዎን። ድሬዳዋን የሚያገለግል የሕዝብ ቤተ መጽሐፍት እንደመሆኑ መጠን ለተማሪዎች እና ለነዋሪዎች የንባብ አዳራሾችንና መጻሕፍትን በነፃ ያቀርባል።",
        om: "Eeyyee. Mana kitaabaa hawaasaa Dirree Dhawaa waan ta'eef, barattootaa fi jiraattotaaf galma dubbisaa fi kitaabota keessaa bilisaan kenna.",
        so: "Haa. Maadaama ay tahay maktabad guud oo u adeegta Diridhaba, Maktabadda Emerta waxay ardayda iyo dadweynaha siisaa gelitaan bilaash ah oo hoolalka akhriska iyo ururinta buugaagta ah."
      }
    },
    {
      id: "faq-id",
      question: {
        en: "Do I need a membership or ID?",
        am: "የአባልነት ካርድ ወይም መታወቂያ ያስፈልጋል?",
        om: "Miseensummaa ykn waraqaa eenyummaa barbaachisaa?",
        so: "Ma u baahanahay xubinimo ama aqoonsi?"
      },
      answer: {
        en: "Visitors are encouraged to carry a valid student ID or national/kebele ID for check-in at reception, especially when requesting reference materials.",
        am: "ጎብኚዎች በመግቢያው ላይ ለመመዝገብ እና የማጣቀሻ መጻሕፍትን ለመጠየቅ የታደሰ የተማሪ ወይም የቀበሌ/ብሔራዊ መታወቂያ እንዲይዙ ይመከራሉ።",
        om: "Daawwattoonni galmeeffamuu fi kitaabota wabii gaafachuuf waraqaa eenyummaa barataa ykn kan ganda/biyyaalessaa qabachuun ni gorfama.",
        so: "Booqdayaasha waxaa lagu dhiirrigelinayaa inay sitaan aqoonsi arday oo shaqeynaya ama aqoonsi qaran/qabalee si ay isaga diiwaangeliyaan soo dhaweynta, gaar ahaan marka ay codsanayaan agabka tixraaca."
      }
    },
    {
      id: "faq-borrow",
      question: {
        en: "Can I borrow books or only read them inside?",
        am: "መጻሕፍትን ወደ ቤት መዋስ ይቻላል ወይስ እዚያው ብቻ ነው የሚነበበው?",
        om: "Kitaabota ergifachuu ni danda'amaa moo keessatti qofa dubbifama?",
        so: "Ma amaahan karaa buugaagta mise gudaha oo keliya ayaa lagu akhriyaa?"
      },
      answer: {
        en: "Most titles are read inside the library's reading halls so all visitors can share collections, while select items may have borrowing policies. Check the catalog status or ask staff.",
        am: "አብዛኛዎቹ መጻሕፍት በንባብ አዳራሾች ውስጥ ብቻ የሚነበቡ ሲሆን አንዳንድ መጻሕፍት የውሰት መመሪያ ሊኖራቸው ይችላል። በካታሎጉ ውስጥ ሁኔታውን ይመልከቱ ወይም ሠራተኞችን ይጠይቁ።",
        om: "Kitaabonni baay'een galma dubbisaa keessatti qofa dubbifamu; gariin garuu qajeelfama ergisaa qabaachuu danda'u. Kaataalogii keessatti haala isaa ilaalaa ykn hojjettoota gaafadhaa.",
        so: "Buugaagta badankooda waxaa lagu akhriyaa hoolalka akhriska gudaha si dhammaan booqdayaashu u wadaagaan, halka buugaag gaar ah ay yeelan karaan xeer amaahasho. Ka eeg xaaladda kaatalooga ama weydii shaqaalaha."
      }
    },
    {
      id: "faq-hours",
      question: {
        en: "What are the opening hours and are you open on weekends and holidays?",
        am: "የሥራ ሰዓታቱ ስንት ናቸው? በቅዳሜና እሁድ እና በበዓላት ክፍት ነው?",
        om: "Sa'aatiin hojii maal fa'i? Sanbataa fi Dilbata akkasumas ayyaanota irratti banaadhaa?",
        so: "Waa maxay saacadaha furitaanka, ma furan tahay dhammaadka toddobaadka iyo maalmaha ciidda?"
      },
      answer: {
        en: "Emerta Library is open Monday to Sunday, {open} – {lunchStart} and {lunchEnd} – {close} (closed {lunchStart} – {lunchEnd} for lunch). It closes on observed public holidays listed in the Opening Hours section.",
        am: "እመርታ ቤተ መጽሐፍት ከሰኞ እስከ እሁድ ከ{open} – {lunchStart} እና ከ{lunchEnd} – {close} ክፍት ነው (ከ{lunchStart} – {lunchEnd} የምሳ እረፍት)። በሕዝባዊ በዓላት ዝግ ነው።",
        om: "Wiixata hanga Dilbataa {open} – {lunchStart} fi {lunchEnd} – {close} banaadha ({lunchStart} – {lunchEnd} laaqana). Ayyaanota uummataa kabajaman irratti cufaaha.",
        so: "Maktabadda Emerta waxay furan tahay Isniin ilaa Axad, {open} – {lunchStart} iyo {lunchEnd} – {close} ({lunchStart} – {lunchEnd} nasashada qadada). Waxay xidhan tahay maalmaha ciidaha guud ee ku qoran qaybta Saacadaha Shaqada."
      }
    },
    {
      id: "faq-laptop",
      question: {
        en: "Can I bring my own laptop or books to study?",
        am: "የራሴን ላፕቶፕ ወይም መጻሕፍት ይዤ ማጥናት እችላለሁ?",
        om: "Laaptooppii ykn kitaabota koo qabadhee qo'achuu nan danda'aa?",
        so: "Ma keeni karaa laabtoobkayga ama buugaagtayda si aan u barto?"
      },
      answer: {
        en: "Yes, you may bring personal notebooks, textbooks, and laptops into the study halls. Please keep devices muted and keep personal belongings with you.",
        am: "አዎን፣ የግል ደብተሮችን፣ መጻሕፍትን እና ላፕቶፖችን ይዘው ማጥናት ይችላሉ። እባክዎ የመሳሪያዎችን ድምፅ ይዝጉ እና ንብረትዎን ይጠብቁ።",
        om: "Eeyyee, kitaabota dhuunfaa fi laaptooppii fiduun ni danda'ama. Mee sagalee meeshaa cufaa fi qabeenya keessan eeggadhaa.",
        so: "Haa, waad la soo geli kartaa buugaagtaada qoraalka, buugaagta waxbarashada, iyo laabtoobyada. Fadlan ka dhig codka qalabka mid aamusan oo ilaali alaabtaada gaarka ah."
      }
    },
    {
      id: "faq-capacity",
      question: {
        en: "How many people can the library hold?",
        am: "ቤተ መጽሐፍቱ በአንድ ጊዜ ስንት ሰዎችን መያዝ ይችላል?",
        om: "Manni kitaabaa kun yeroo tokkotti namoota meeqa qabachuu danda'a?",
        so: "Immisa qof ayay maktabaddani qaadi kartaa?"
      },
      answer: {
        en: "The 2-story building accommodates up to 1,000 readers across its quiet study wings and reading rooms.",
        am: "ባለ 2 ፎቁ ሕንፃ በጸጥተኛ የጥናት ክፍሎቹ እስከ 1,000 አንባቢዎችን መያዝ ይችላል።",
        om: "Gamoon fooqii 2 kun kutaalee dubbisaa isaa keessatti dubbistoota hanga 1,000 qabachuu danda'a.",
        so: "Dhismaha 2-da dabaq ah wuxuu qaadaa ilaa 1,000 akhriste hoolalkiisa waxbarashada aamusan iyo qolalka akhriska."
      }
    },
    {
      id: "faq-location",
      question: {
        en: "Where exactly is the library?",
        am: "ቤተ መጽሐፍቱ በትክክል የት ይገኛል?",
        om: "Manni kitaabaa kun sirriitti eessatti argama?",
        so: "Xaggee si sax ah uga taallaa maktabaddu?"
      },
      answer: {
        en: "Emerta Library is located on Sabiyan Road in Dire Dawa, Ethiopia, near Dire Dawa University (Google Maps Plus Code: JR5Q+X6W, Dire Dawa).",
        am: "እመርታ ቤተ መጽሐፍት በድሬዳዋ ሳቢያን መንገድ ላይ ከድሬዳዋ ዩኒቨርሲቲ አቅራቢያ ይገኛል (Plus Code: JR5Q+X6W, Dire Dawa)።",
        om: "Dirree Dhawaa daandii Saabiyaan irra, Yuunivarsiitii Dirree Dhawaa biratti argama (Plus Code: JR5Q+X6W, Dire Dawa).",
        so: "Maktabadda Emerta waxay ku taallaa Waddada Sabiyan ee Diridhaba, Itoobiya, meel u dhow Jaamacadda Diridhaba (Google Maps Plus Code: JR5Q+X6W, Dire Dawa)."
      }
    },
    {
      id: "faq-contact",
      question: {
        en: "How do I contact the library or suggest a book?",
        am: "ቤተ መጽሐፍቱን እንዴት ማግኘት ወይም መጽሐፍ መጠቆም እችላለሁ?",
        om: "Mana kitaabaa akkamitti quunnamuu ykn kitaaba yaada dhiheessuu danda'a?",
        so: "Sideen ula xiriiri karaa maktabadda ama u soo jeedin karaa buug?"
      },
      linkTarget: "#book-request",
      answer: {
        en: "You can send general inquiries via the Contact form below, or submit a title directly through our Book Request & Suggestion form.",
        am: "አጠቃላይ ጥያቄዎችን ከታች ባለው የመገኛ ቅጽ መላክ ወይም በቀጥታ በመጽሐፍ መጠየቂያ ቅጻችን አዲስ መጽሐፍ መጠቆም ይችላሉ።",
        om: "Gaaffii waliigalaa unka quunnamsaa gadiitiin erguu ykn kallattiin Unka Gaaffii Kitaabaa keenyaan kitaaba yaada dhiheessuu dandeessu.",
        so: "Su'aalaha guud waxaad ku soo diri kartaa foomka Xiriirka ee hoose, ama si toos ah u soo gudbi cinwaan buug adigoo adeegsanaya Foomka Codsiga iyo Soo Jeedinta Buugga."
      }
    }
  ]
};
