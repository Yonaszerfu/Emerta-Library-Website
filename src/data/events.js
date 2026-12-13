/* ==========================================================================
   EMERTA LIBRARY (እመርታ ቤተ መጽሐፍት) — NEWS & EVENTS (src/data/events.js)
   ==========================================================================
   NOTICE: All entries below are SAMPLE PLACEHOLDERS for demonstration.
   Replace with official announcements, workshops, and events from Emerta Library.

   HOW IT WORKS:
   - `type`: "event" | "news" | "workshop" | "reading club" | "book fair" | "exam prep"
   - `date` & optional `endDate`: ISO format "YYYY-MM-DD".
   - Events with dates earlier than today (Africa/Nairobi) automatically move
     into the "Past" tab; items with `type: "news"` appear in the "News" tab.
   - Set `featured: true` on one upcoming event to highlight it at the top.
   ========================================================================== */

export const EVENTS = [
  {
    id: "evt-exam-prep-2026",
    type: "exam prep",
    featured: true,
    date: "2026-12-26",
    endDate: "2026-12-27",
    time: "09:00 AM – 12:00 PM",
    image: "images/gallery-4.jpg",
    registrationUrl: "#contact",
    title: {
      en: "University & Grade 12 Study Focus Weekend",
      am: "የዩኒቨርሲቲ እና የ12ኛ ክፍል የጥናት ሳምንት መጨረሻ",
      om: "Qophii Qo'annoo Yuunivarsiitii fi Kutaa 12ffaa",
      so: "Dhammaadka Toddobaadka Diyaarinta Jaamacadda & Fasalka 12aad"
    },
    description: {
      en: "Dedicated quiet study tables on Floor 2, peer study groups, and reference desk guidance for students preparing for mid-semester and national exams.",
      am: "በ2ኛው ፎቅ ላይ ለዩኒቨርሲቲ እና ለብሔራዊ ፈተና ለሚዘጋጁ ተማሪዎች የተዘጋጁ ጸጥተኛ የጥናት ጠረጴዛዎች እና የማጣቀሻ መጻሕፍት ድጋፍ።",
      om: "Barattoota qormaataaf qophaa'aniif Fooqii 2ffaa irratti minjaalota qo'annoo tasgabbaa'aa fi deeggarsa kitaabota wabii.",
      so: "Miisas waxbarasho oo deggan oo ku yaal Dabaqa 2aad iyo tilmaanta tixraaca ee ardayda u diyaargaroobeysa imtixaannada."
    },
    location: {
      en: "Floor 2 Quiet Wing, Emerta Library",
      am: "2ኛ ፎቅ ጸጥተኛ ክፍል፣ እመርታ ቤተ መጽሐፍት",
      om: "Fooqii 2ffaa Kutaa Tasgabbaa'aa, Mana Kitaabaa Emerta",
      so: "Dabaqa 2aad Qeybta Deggan, Maktabadda Emerta"
    }
  },
  {
    id: "evt-reading-club-jan",
    type: "reading club",
    featured: false,
    date: "2027-01-09",
    time: "02:30 PM – 04:30 PM",
    image: "images/gallery-5.jpg",
    registrationUrl: "",
    title: {
      en: "Dire Dawa Multilingual Readers Circle",
      am: "የድሬዳዋ የብዙ ቋንቋ አንባቢዎች ክበብ",
      om: "Kilabii Dubbistoota Afaanota Garagaraa Dirree Dhawaa",
      so: "Goobta Akhristayaasha Luqadaha Badan ee Diridhaba"
    },
    description: {
      en: "Monthly community discussion exploring contemporary Ethiopian essays and poetry in Amharic, Afaan Oromoo, Somali, and English.",
      am: "በአማርኛ፣ በአፋን ኦሮሞ፣ በሶማሊኛ እና በእንግሊዝኛ የተጻፉ ወቅታዊ የኢትዮጵያ ድርሰቶችና ግጥሞች ላይ የሚደረግ ወርሃዊ የንባብ ውይይት።",
      om: "Marii hawaasaa ji'a ji'aan ogbarruu fi walaloo Itoophiyaa Afaan Amaaraa, Oromoo, Somaalee fi Ingiliffaan dhiyaatu.",
      so: "Dood billa ah oo bulshadu ku eegayso maqaallada iyo maansada casriga ah ee Axmaariga, Afaan Oromoo, Soomaaliga, iyo Ingiriisiga."
    },
    location: {
      en: "Ground Floor Reading Hall",
      am: "ምድር ቤት የንባብ አዳራሽ",
      om: "Galma Dubbisaa Fooqii Lafa Jalaa",
      so: "Hoolka Akhriska ee Dabaqa Hoose"
    }
  },
  {
    id: "evt-research-workshop",
    type: "workshop",
    featured: false,
    date: "2027-01-23",
    time: "10:00 AM – 12:00 PM",
    image: "images/gallery-4.jpg",
    registrationUrl: "#contact",
    title: {
      en: "Academic Citation & Reference Desk Workshop",
      am: "የጥናት ጽሑፍ ማጣቀሻ እና የምርምር ዘዴ ሥልጠና",
      om: "Leenjii Wabii Barnootaa fi Mala Qorannoo",
      so: "Aqoon-is-weydaarsiga Tixraaca Cilmi-baarista"
    },
    description: {
      en: "Practical orientation for undergraduate students on locating reference encyclopedias, organizing research notes, and navigating shelf codes.",
      am: "የዩኒቨርሲቲ ተማሪዎች የማጣቀሻ መጻሕፍትን እንዴት በፍጥነት ማግኘትና የምርምር ማስታወሻዎችን ማደራጀት እንደሚችሉ የሚያሳይ ሥልጠና።",
      om: "Barattoota yuunivarsiitiif kitaabota wabii argachuu fi yaadannoo qorannoo qindeessuu irratti leenjii qabatamaa.",
      so: "Tababar la taaban karo oo ardayda jaamacadda ka caawinaya helidda tixraacyada iyo habaynta qoraallada cilmi-baarista."
    },
    location: {
      en: "Reference Section, Floor 2",
      am: "የማጣቀሻ ክፍል፣ 2ኛ ፎቅ",
      om: "Kutaa Wabii, Fooqii 2ffaa",
      so: "Qeybta Tixraaca, Dabaqa 2aad"
    }
  },
  {
    id: "news-quiet-lighting",
    type: "news",
    featured: false,
    date: "2026-12-08",
    time: "",
    image: "images/gallery-7.jpg",
    registrationUrl: "",
    title: {
      en: "Extended Evening Reading Hours Until 6:00 PM",
      am: "የከሰዓት የንባብ ሰዓት እስከ 6:00 PM መራዘሙ",
      om: "Sa'aatiin Dubbisaa Waaree Boodaa Hanga 6:00 PM Dheerachuu",
      so: "Saacadaha Akhriska Galabta oo la Gaarsiiyey ilaa 6:00 PM"
    },
    description: {
      en: "To support university and high school learners, Emerta Library's afternoon reading sessions remain open until 6:00 PM Monday through Sunday.",
      am: "ተማሪዎችንና አንባቢዎችን ለመደገፍ እመርታ ቤተ መጽሐፍት ከሰኞ እስከ እሁድ ከሰዓት በኋላ እስከ ምሽቱ 12:00 (6:00 PM) ክፍት ሆኖ ያገለግላል።",
      om: "Barattoota deeggaruuf Wiixata hanga Dilbataa sagantaan waaree boodaa hanga galgala sa'aatii 6:00 PM banaa ta'ee itti fufa.",
      so: "Si loo taageero ardayda, kalfadhiyada galabta ee Maktabadda Emerta waxay furan yihiin ilaa 6:00 PM Isniin ilaa Axad."
    },
    location: {
      en: "Emerta Library, Sabiyan Road",
      am: "እመርታ ቤተ መጽሐፍት፣ ሳቢያን መንገድ",
      om: "Mana Kitaabaa Emerta, Daandii Saabiyaan",
      so: "Maktabadda Emerta, Waddada Sabiyan"
    }
  },
  {
    id: "news-book-drive",
    type: "news",
    featured: false,
    date: "2026-11-22",
    time: "",
    image: "images/gallery-1.jpg",
    registrationUrl: "#book-request",
    title: {
      en: "Community Book Suggestion Box Now Online",
      am: "የማኅበረሰብ መጻሕፍት መጠቆሚያ አገልግሎት ተጀመረ",
      om: "Tajaajilli Yaada Kitaabaa Hawaasaa Toora Interneetii Jalqabe",
      so: "Sanduuqa Soo Jeedinta Buugaagta oo Online Noqday"
    },
    description: {
      en: "Students and residents can now suggest textbooks, literature, and multilingual children's books directly through our online Book Request form.",
      am: "ተማሪዎች እና ነዋሪዎች የሚፈልጓቸውን የትምህርት፣ የሥነ-ጽሑፍ እና የልጆች መጻሕፍት በድረ-ገጻችን የመጠየቂያ ቅጽ መጠቆም ይችላሉ።",
      om: "Barattoonnii fi jiraattonni kitaabota barumsaa, ogbarruu fi daa'immanii unka gaaffii keenyaan yaada dhiheessuu danda'u.",
      so: "Ardayda iyo dadweynuhu hadda waxay si toos ah u soo jeedin karaan buugaagta waxbarashada iyo kuwa carruurta iyagoo adeegsanaya foomka online-ka."
    },
    location: {
      en: "Online & Reception Desk",
      am: "በድረ-ገጽ እና በመረጃ ጠረጴዛ",
      om: "Toora Interneetii fi Minjaala Simannaa",
      so: "Online & Miiska Soo Dhawaynta"
    }
  },
  {
    id: "evt-past-book-fair",
    type: "book fair",
    featured: false,
    date: "2026-10-18",
    time: "09:00 AM – 05:00 PM",
    image: "images/gallery-2.jpg",
    registrationUrl: "",
    title: {
      en: "Autumn Dire Dawa Community Book Exchange",
      am: "የድሬዳዋ የማኅበረሰብ መጻሕፍት አውደ ርዕይ",
      om: "Agarsiisa Kitaabaa Hawaasaa Dirree Dhawaa",
      so: "Is-weydaarsiga Buugaagta Bulshada Diridhaba"
    },
    description: {
      en: "Local educators, students, and book lovers gathered on the entrance plaza to showcase Ethiopian literature and donate children's books.",
      am: "የአካባቢው መምህራን፣ ተማሪዎች እና አንባቢዎች የኢትዮጵያን ሥነ-ጽሑፍ ለማስተዋወቅ እና የልጆች መጻሕፍትን ለመለገስ ተሰባስበው ነበር።",
      om: "Barsiisonni, barattoonnii fi jaallattoonni kitaabaa ogbarruu Itoophiyaa beeksisuuf addabaabayii mana kitaabaatti walitti qabamanii turan.",
      so: "Macallimiinta, ardayda, iyo jecelayaasha buugaagta ayaa isugu yimid barxadda si ay u soo bandhigaan suugaanta una deeqaan buugaagta carruurta."
    },
    location: {
      en: "Entrance Plaza, Emerta Library",
      am: "የመግቢያ አደባባይ፣ እመርታ ቤተ መጽሐፍት",
      om: "Addabaabayii Seensaa, Mana Kitaabaa Emerta",
      so: "Barxadda Gelitaanka, Maktabadda Emerta"
    }
  }
];
