/* ==========================================================================
   EMERTA LIBRARY (እመርታ ቤተ መጽሐፍት) — TRANSLATIONS (src/i18n/translations.js)
   ==========================================================================
   NOTICE FOR LAUNCH:
   All Amharic ("am"), Afaan Oromoo ("om"), and Somali ("so") translations
   below are initial drafts prepared for development and MUST be reviewed by
   native speakers before public launch.

   HOW IT WORKS:
   - Missing keys in "am", "om", or "so" automatically fall back to English ("en").
   - Placeholders such as {count} or {name} are replaced by t(key, vars).
   ========================================================================== */

export const TRANSLATIONS = {
  en: {
    metaTitle: "Emerta Library (እመርታ ቤተ መጽሐፍት) — Dire Dawa, Ethiopia",
    metaDescription:
      "Emerta Library (እመርታ ቤተ መጽሐፍት) is a modern 2-story public library on Sabiyan Road in Dire Dawa, Ethiopia, offering quiet study spaces, over 1 million books, and capacity for 1,000 readers.",
    skipLink: "Skip to main content",

    // Brand & Navigation
    brandTitle: "Emerta Library",
    navAbout: "About",
    navServices: "Services",
    navCatalog: "Catalog",
    navHours: "Hours",
    navEvents: "Events",
    navMore: "More",
    navRequest: "Request Book",
    navAddress: "Location",
    navHistory: "History",
    navRules: "Rules",
    navTestimonials: "Stories",
    navFaq: "FAQ",
    navGallery: "Gallery",
    navPartners: "Partners",
    navContact: "Contact",
    langMenuLabel: "Change language",

    // Announcement Banner
    bannerNotice: "Notice",
    bannerWarning: "Reminder",
    bannerHoliday: "Holiday Info",
    bannerDismiss: "Dismiss announcement",

    // Hero
    heroLocation: "Dire Dawa, Ethiopia",
    heroTitle: "Emerta Library",
    heroSubtitle: "Yemedemer Tewled Library",
    heroTagline: "A Center of Knowledge and Learning",
    heroTaglineBefore: "A Center of ",
    heroTaglineWord1: "Knowledge",
    heroTaglineWord2: "Discovery",
    heroTaglineWord3: "Community",
    heroTaglineWord4: "Growth",
    heroTaglineAfter: " and Learning",
    ctaVisit: "Visit Us",
    ctaLearn: "Learn More",
    ctaSearchBooks: "Search Books",

    // About
    aboutKicker: "Architecture & Purpose",
    aboutHeading: "About Emerta Library",
    aboutCaption: "Sabiyan Road, near Dire Dawa University",
    aboutLead:
      "Emerta Library is a landmark public library in Dire Dawa, completed in 2017 to serve students, researchers, and lifelong readers across the city.",
    aboutBody1:
      "Designed as a spacious 2-story building with clean geometry and abundant natural daylight, the library comfortably accommodates hundreds of users at a time and serves up to 1,000 readers across its quiet reading halls and study wings.",
    aboutBody2:
      "Conveniently situated on Sabiyan Road near Dire Dawa University, it stands as an accessible civic hub where the community gathers to study, explore, and grow.",
    statCompleted: "Completed",
    statFloors: "Floors",
    statCapacity: "Capacity",

    // Services
    servicesKicker: "What We Offer",
    servicesHeading: "Services & Facilities",
    servicesSubtitle:
      "Thoughtfully structured spaces and collections built for focused study and discovery.",
    service1Title: "Reading Space for Students",
    service1Desc:
      "Dedicated desks, wide reading tables, and bright study zones tailored for university and high school students preparing for exams and research.",
    service2Title: "Over 1 Million Books",
    service2Desc:
      "Extensive access to more than 1,000,000 volumes spanning academic textbooks, literature, reference works, and multilingual publications.",
    service3Title: "Quiet Study Environment",
    service3Desc:
      "Acoustically calm reading rooms across two floors designed to minimize distractions and support deep concentration throughout the day.",
    service4Title: "Serves Up to 1,000 People",
    service4Desc:
      "Generous two-level floor plan capable of hosting up to 1,000 visitors, welcoming scholars, professionals, and residents every day of the week.",

    // Catalog Search
    catalogKicker: "Sample Collection",
    catalogHeading: "Book Catalog Search",
    catalogSubtitle:
      "Search sample titles by title, author, or category. Click any book for shelf details or to request it.",
    catalogSearchPlaceholder: "Search by title, author, or category...",
    catalogSearchLabel: "Search books",
    catalogClearSearch: "Clear search",
    catalogVoiceBtn: "Search by voice",
    catalogVoiceListening: "Listening... Speak a book title or author.",
    catalogVoiceOmNotice:
      "Voice recognition for Afaan Oromoo is not supported by browsers yet; recognizing in English.",
    catalogVoiceSoUnsupported:
      "Voice recognition for Somali is not supported by your browser. Please type your search.",
    catalogVoiceNoSpeech: "No speech was detected. Please try again.",
    catalogVoiceDenied: "Microphone permission was denied.",
    catalogVoiceNetwork: "Voice search requires an internet connection.",
    catalogVoiceError: "Voice search could not start. Please type your query.",
    catalogCategoryAll: "All Categories",
    catalogLangLabel: "Language",
    catalogLangAll: "All Languages",
    catalogStatusLabel: "Availability",
    catalogStatusAll: "All Statuses",
    catalogSortLabel: "Sort by",
    catalogSortTitle: "Title (A–Z)",
    catalogSortAuthor: "Author (A–Z)",
    catalogSortYearDesc: "Year (Newest)",
    catalogSortYearAsc: "Year (Oldest)",
    catalogResultCount: "Showing {shown} of {total} books",
    catalogResultSingle: "Showing 1 of 1 book",
    catalogEmptyTitle: "No matching books found",
    catalogEmptyDesc:
      "Try clearing a filter or suggest this title so our librarians can consider adding it.",
    catalogSuggestBtn: "Suggest this book",
    catalogLoadMore: "Load More Books",
    catalogShelf: "Shelf",
    catalogStatusAvailable: "Available",
    catalogStatusBorrowed: "Borrowed",
    catalogStatusReference: "Reference Only",
    catalogViewDetails: "View details",
    catalogModalRequest: "Request this book",
    catalogModalClose: "Close book details",

    // Categories
    catFiction: "Fiction",
    catHistory: "History",
    catScience: "Science",
    catTechnology: "Technology",
    catEducation: "Education and Exam Prep",
    catChildren: "Children",
    catReligion: "Religion",
    catReference: "Reference",
    catPolitics: "Politics and Economics",

    // Book Languages
    langAmharic: "Amharic",
    langOromoo: "Afaan Oromoo",
    langSomali: "Somali",
    langTigrinya: "Tigrinya",
    langEnglish: "English",

    // Book Request / Suggestion Form
    requestKicker: "Catalog Requests",
    requestHeading: "Suggest or Request a Book",
    requestSubtitle:
      "Looking for a title not yet in our shelves or want to reserve a book for in-library reading? Send us a request.",
    reqNameLabel: "Your Name",
    reqNamePlaceholder: "Full name",
    reqContactLabel: "Email or Phone Number",
    reqContactPlaceholder: "email@example.com or +251 9...",
    reqTypeLabel: "Request Type",
    reqTypeSuggest: "Suggest a new book",
    reqTypeRequest: "Request an existing book",
    reqTitleLabel: "Book Title",
    reqTitlePlaceholder: "Enter book title",
    reqAuthorLabel: "Author (optional)",
    reqAuthorPlaceholder: "Author name",
    reqLangLabel: "Book Language",
    reqCatLabel: "Category",
    reqNotesLabel: "Reason or Notes (optional)",
    reqNotesPlaceholder: "Edition, course, or why this book would help readers...",
    reqConsentLabel: "I agree to be contacted by Emerta Library staff regarding this request.",
    reqSubmitBtn: "Submit Book Request",
    reqSendingBtn: "Sending...",
    reqSuccess:
      "Request submitted! Reference #{ref}. Our staff received your request and will contact you.",
    errReqSubmit:
      "Could not send your request right now. Your details have been saved locally so nothing is lost—please try again in a moment.",
    errReqName: "Please enter your name (at least 2 characters).",
    errReqContact: "Please enter a valid email address or phone number.",
    errReqTitle: "Please enter the book title.",
    errReqConsent: "Please confirm we may contact you about this request.",
    errSpamBlocked: "Submission blocked by spam check. Please wait a moment and try again.",

    // Opening Hours & Holidays
    hoursKicker: "Plan Your Visit",
    hoursHeading: "Opening Hours",
    hoursIntro:
      "Open Monday through Sunday with morning ({open} – {lunchStart}) and afternoon ({lunchEnd} – {close}) sessions. Lunch break is {lunchStart} – {lunchEnd} daily.",
    statusOpenNow: "Open Now",
    statusClosed: "Closed",
    statusClosedHoliday: "Closed Today: {holiday}",
    detailMorningOpen: "Morning session · Closes at {lunchStart}",
    detailAfternoonOpen: "Afternoon session · Closes at {close}",
    detailBeforeOpen: "Opens today at {open}",
    detailLunchBreak: "Lunch break ({lunchStart} – {lunchEnd}) · Reopens at {lunchEnd}",
    detailAfterClose: "Closed for today · Opens tomorrow at {open}",
    detailHoliday: "Observed public holiday · Opens tomorrow at {open}",
    upcomingHolidayBanner: "Upcoming closure: {name}, {greg} ({eth})",
    upcomingClosuresTitle: "Upcoming Closures",
    holidayConfirmNote:
      "Please confirm which public holidays the library observes with Emerta Library staff.",
    hoursEveryDay: "Open every day, Monday to Sunday",
    hoursOpeningLabel: "Opening time",
    hoursLunchLabel: "Lunch break",
    hoursClosingLabel: "Closing time",
    hoursSessionsNote:
      "Morning session {morningStart} – {morningEnd}, afternoon session {afternoonStart} – {afternoonEnd}",
    footerHoursLabel:
      "Open daily (Mon–Sun): {morningStart} – {morningEnd} & {afternoonStart} – {afternoonEnd}",
    contactHoursValue:
      "Mon – Sun: {morningStart} – {morningEnd} & {afternoonStart} – {afternoonEnd}",

    // News & Events
    eventsKicker: "Community Calendar",
    eventsHeading: "News & Events",
    eventsSubtitle:
      "Workshops, reading clubs, exam prep sessions, and announcements from Emerta Library.",
    tabUpcoming: "Upcoming",
    tabPast: "Past",
    tabNews: "News",
    featuredBadge: "Featured",
    eventAddCalendar: "Add to Calendar (.ics)",
    eventShare: "Share",
    eventCopied: "Link copied!",
    eventRegister: "Learn More / Register",
    eventsEmpty: "No upcoming events right now. Check back soon.",
    eventTypeEvent: "Event",
    eventTypeNews: "News",
    eventTypeWorkshop: "Workshop",
    eventTypeClub: "Reading Club",
    eventTypeFair: "Book Fair",
    eventTypeExam: "Exam Prep",

    // Address
    addressKicker: "Find Us",
    addressHeading: "Location & Directions",
    addressLead:
      "Located along Sabiyan Road in Dire Dawa, just minutes from Dire Dawa University. Use the Plus Code below for precise navigation.",
    labelPlusCode: "Plus Code",
    labelStreet: "Street & Landmark",
    valueStreet: "Sabiyan Road, near Dire Dawa University",
    labelCity: "City & Country",
    valueCity: "Dire Dawa, Ethiopia",
    getDirections: "Get Directions",
    openInMaps: "Open in Google Maps",
    mapUnavailable: "Map unavailable. Plus Code: JR5Q+X6W, Dire Dawa",

    // History
    historyKicker: "Our Story",
    historyHeading: "Origin & Legacy",
    history1Title: "Funded by “Medemer”",
    history1Desc:
      "Emerta Library was built using funds collected from the sale of the book “Medemer”, written by Prime Minister Dr. Abiy Ahmed, turning the proceeds of a national work into a lasting civic investment in education.",
    history2Title: "Completed in 2017",
    history2Desc:
      "Constructed on Sabiyan Road near Dire Dawa University, the two-story facility was thoughtfully engineered to house over one million books and provide quiet, well-lit study rooms.",
    history3Title: "A Center for Dire Dawa",
    history3Desc:
      "Today, Emerta Library welcomes up to 1,000 readers at a time—empowering students, researchers, and citizens across Dire Dawa with free, open access to knowledge.",
    historyQuote:
      "Built from the proceeds of Prime Minister Dr. Abiy Ahmed's book Medemer, Emerta Library transforms the power of a single book into a sanctuary of learning for generations in Dire Dawa.",

    // Rules
    rulesKicker: "Etiquette & Care",
    rulesHeading: "Library Rules & Etiquette",
    rulesSubtitle:
      "Simple guidelines that keep Emerta Library quiet, clean, and welcoming for up to 1,000 readers each day.",
    rulesDoTitle: "Do — Recommended Habits",
    rulesDontTitle: "Don't — Please Avoid",
    ruleDoBadge: "Do",
    ruleDontBadge: "Don't",

    // Testimonials
    testimonialsKicker: "Community Voices",
    testimonialsHeading: "What Readers Say",
    testimonialsSubtitle:
      "Students, researchers, and lifelong readers sharing their experience inside Emerta Library.",
    prevTestimonial: "Previous testimonial",
    nextTestimonial: "Next testimonial",

    // FAQ
    faqKicker: "Visitor Guide",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle:
      "Quick answers on access, opening hours, study materials, and visiting Emerta Library.",
    faqOpenRequestForm: "Open the Book Request Form",

    // Gallery
    galleryKicker: "Inside & Out",
    galleryHeading: "Architectural Gallery",
    gallerySubtitle:
      "Explore the exterior architecture, reading halls, and study spaces of Emerta Library.",

    // Contact
    contactKicker: "Get In Touch",
    contactHeading: "Contact Us",
    contactLead:
      "Have a question about study rooms, book donations, school visits, or library memberships? Send us a message and our team will respond promptly.",
    contactLocLabel: "Location",
    contactHoursLabel: "Hours",
    formNameLabel: "Name",
    formNamePlaceholder: "Your full name",
    formEmailLabel: "Email",
    formEmailPlaceholder: "you@example.com",
    formMessageLabel: "Message",
    formMessagePlaceholder: "Write your inquiry or message...",
    sendMessage: "Send Message",
    errContactName: "Please enter your name (at least 2 characters).",
    errContactEmail: "Please enter a valid email address.",
    errContactMessage: "Message should be at least 10 characters.",
    errContactSubmit: "Could not send your message right now. Please try again in a moment.",
    contactSuccess: "Thank you, {name}! Your message has been received.",

    // Partners
    partnersKicker: "Community & Support",
    partnersHeading: "Partners & Supporters",
    partnersSubtitle:
      "Academic, civic, and educational institutions collaborating to strengthen reading culture in Dire Dawa.",
    partnersCtaTitle: "Become a Partner",
    partnersCtaDesc: "Collaborate with Emerta Library on book drives or student programs.",

    // Footer
    footerDesc: "A Center of Knowledge and Learning on Sabiyan Road, Dire Dawa, Ethiopia.",
    footerLinksTitle: "Quick Links",
    footerPrivacyNote:
      "We use privacy-friendly analytics that do not use cookies or track you personally.",
    footerTodayLabel: "Today in Dire Dawa: {date}",
    backToTop: "Back to top",
    introLiveWelcome: "Welcome to Emerta Library",

    // AI Assistant Chatbot
    chatOpenLabel: "Open Emerta Library AI assistant",
    chatCloseLabel: "Close chat",
    chatClearLabel: "Clear chat",
    chatTitle: "Emerta Library Assistant",
    chatSubtitle: "Ask me anything",
    chatGreeting:
      "Hello! I'm the Emerta Library assistant. Ask me anything: study help, homework, general questions, or library hours, directions and rules.",
    chatInputPlaceholder: "Ask me anything...",
    chatSendLabel: "Send message",
    chatTypingLabel: "Assistant is typing...",
    chatDisclaimer: "AI can make mistakes. Please verify important information, and confirm library details with staff.",
    chatErrorGeneric: "Sorry, I could not get a reply right now. Please try again or use the Contact section below.",
    chatErrorTooLong: "Please keep your message under 500 characters.",
    chatErrorRateLimit: "Too many messages right now. Please wait a moment and try again.",
    chatErrorNotConfigured:
      "The assistant is temporarily unavailable because the server is not configured. Please use the Contact section below.",
    chatErrorNetwork: "Network error — could not reach the assistant. Please check your connection and try again.",
    chatChipHours: "What are your opening hours?",
    chatChipFind: "How do I find the library?",
    chatChipHomework: "Help me with my homework",
    chatChipExplain: "Explain something simply",
    chatChipRecommend: "Recommend books to read",
    chatChipStudyPlan: "Give me a study plan",
    chatStarterHomework: "Help me with my homework on: ",
    chatStarterExplain: "Explain this simply: ",
    chatStarterStudyPlan: "Give me a study plan for: "
  },

  am: {
    metaTitle: "እመርታ ቤተ መጽሐፍት (Emerta Library) — ድሬዳዋ፣ ኢትዮጵያ",
    metaDescription:
      "እመርታ ቤተ መጽሐፍት በድሬዳዋ ሳቢያን መንገድ ላይ የሚገኝ ባለ 2 ፎቅ የሕዝብ ቤተ መጽሐፍት ሲሆን ጸጥተኛ የጥናት ቦታ፣ ከ1 ሚሊዮን በላይ መጻሕፍት እና እስከ 1,000 አንባቢዎችን የመያዝ አቅም አለው።",
    skipLink: "ወደ ዋናው ይዘት ይለፉ",

    brandTitle: "እመርታ ቤተ መጽሐፍት",
    navAbout: "ስለ እኛ",
    navServices: "አገልግሎቶች",
    navCatalog: "መጻሕፍት",
    navHours: "የሥራ ሰዓት",
    navEvents: "ዝግጅቶች",
    navMore: "ተጨማሪ",
    navRequest: "መጽሐፍ ይጠይቁ",
    navAddress: "አድራሻ",
    navHistory: "ታሪክ",
    navRules: "ደንቦች",
    navTestimonials: "አስተያየቶች",
    navFaq: "ጥያቄዎች",
    navGallery: "ማዕከለ-ስዕላት",
    navPartners: "አጋሮች",
    navContact: "ያግኙን",
    langMenuLabel: "ቋንቋ ይቀይሩ",

    bannerNotice: "ማስታወቂያ",
    bannerWarning: "ማሳሰቢያ",
    bannerHoliday: "የበዓል መረጃ",
    bannerDismiss: "ማስታወቂያውን ዝጋ",

    heroLocation: "ድሬዳዋ፣ ኢትዮጵያ",
    heroTitle: "እመርታ ቤተ መጽሐፍት",
    heroSubtitle: "የመደመር ትውልድ ቤተ መጻሕፍት",
    heroTagline: "የእውቀት እና የትምህርት ማዕከል",
    heroTaglineBefore: "",
    heroTaglineWord1: "የእውቀት",
    heroTaglineWord2: "የግኝት",
    heroTaglineWord3: "የማኅበረሰብ",
    heroTaglineWord4: "የዕድገት",
    heroTaglineAfter: " እና የትምህርት ማዕከል",
    ctaVisit: "ይጎብኙን",
    ctaLearn: "ተጨማሪ ይወቁ",
    ctaSearchBooks: "መጻሕፍትን ይፈልጉ",

    aboutKicker: "ሕንፃ እና ዓላማ",
    aboutHeading: "ስለ እመርታ ቤተ መጽሐፍት",
    aboutCaption: "ሳቢያን መንገድ፣ ከድሬዳዋ ዩኒቨርሲቲ አቅራቢያ",
    aboutLead:
      "እመርታ ቤተ መጽሐፍት በ2017 የተጠናቀቀ ሲሆን በድሬዳዋ ለሚገኙ ተማሪዎች፣ ተመራማሪዎች እና አንባቢዎች አገልግሎት የሚሰጥ ዘመናዊ የሕዝብ ቤተ መጽሐፍት ነው።",
    aboutBody1:
      "ባለ 2 ፎቅ ዘመናዊ ሕንፃ ሆኖ የተገነባው ቤተ መጽሐፍቱ በአንድ ጊዜ በመቶዎች የሚቆጠሩ ተጠቃሚዎችን የሚያስተናግድ ሲሆን እስከ 1,000 አንባቢዎችን መያዝ ይችላል።",
    aboutBody2:
      "በሳቢያን መንገድ ከድሬዳዋ ዩኒቨርሲቲ አቅራቢያ የሚገኘው ይህ ቤተ መጽሐፍት ማኅበረሰቡ ለማጥናትና ለመመራመር የሚሰባሰብበት ማዕከል ነው።",
    statCompleted: "የተጠናቀቀበት",
    statFloors: "ፎቆች",
    statCapacity: "አቅም",

    servicesKicker: "የምንሰጣቸው አገልግሎቶች",
    servicesHeading: "አገልግሎቶች እና መገልገያዎች",
    servicesSubtitle:
      "ለተረጋጋ ጥናት እና ምርምር በጥንቃቄ የተዘጋጁ የንባብ ክፍሎች እና የመጻሕፍት ስብስቦች።",
    service1Title: "ለተማሪዎች የንባብ ቦታ",
    service1Desc:
      "ለዩኒቨርሲቲ እና ለሁለተኛ ደረጃ ተማሪዎች ለፈተናና ለምርምር ዝግጅት የተመቹ የጥናት ጠረጴዛዎች እና ብሩህ ክፍሎች።",
    service2Title: "ከ1 ሚሊዮን በላይ መጻሕፍት",
    service2Desc:
      "የትምህርት መጻሕፍትን፣ ሥነ-ጽሑፍን፣ የማጣቀሻ መጻሕፍትን እና በተለያዩ ቋንቋዎች የተዘጋጁ ሕትመቶችን ጨምሮ ከ1,000,000 በላይ መጻሕፍት።",
    service3Title: "ጸጥተኛ የጥናት አካባቢ",
    service3Desc:
      "በሁለቱም ፎቆች ላይ ትኩረትን የሚከፋፍሉ ድምፆችን በመቀነስ ለጥልቅ ጥናት የተዘጋጁ ጸጥተኛ የንባብ አዳራሾች።",
    service4Title: "እስከ 1,000 ሰዎችን ያስተናግዳል",
    service4Desc:
      "በሳምንቱ ሁሉም ቀናት ተማሪዎችን፣ ባለሙያዎችን እና የከተማዋን ነዋሪዎች እስከ 1,000 ሰው የሚያስተናግድ ሰፊ ሕንፃ።",

    catalogKicker: "የናሙና ስብስብ",
    catalogHeading: "የመጻሕፍት ካታሎግ ፍለጋ",
    catalogSubtitle:
      "በርዕስ፣ በደራሲ ወይም በዘርፍ መጻሕፍትን ይፈልጉ። የመደርደሪያ ዝርዝር ለማየት ወይም ለመጠየቅ ማንኛውንም መጽሐፍ ይጫኑ።",
    catalogSearchPlaceholder: "በርዕስ፣ በደራሲ ወይም በዘርፍ ይፈልጉ...",
    catalogSearchLabel: "መጻሕፍትን ይፈልጉ",
    catalogClearSearch: "ፍለጋውን አጽዳ",
    catalogVoiceBtn: "በድምፅ ይፈልጉ",
    catalogVoiceListening: "በማዳመጥ ላይ... የመጽሐፍ ርዕስ ወይም ደራሲ ይናገሩ።",
    catalogVoiceOmNotice:
      "አሳሾች ለአፋን ኦሮሞ ድምፅ መለየት ስለማይደግፉ በእንግሊዝኛ በመፈለግ ላይ ነው።",
    catalogVoiceSoUnsupported:
      "አሳሽዎ የሶማሊኛ ድምፅ ፍለጋን አይደግፍም። እባክዎ በጽሑፍ ይፈልጉ።",
    catalogVoiceNoSpeech: "ምንም ድምፅ አልተሰማም። እባክዎ እንደገና ይሞክሩ።",
    catalogVoiceDenied: "የማይክሮፎን ፈቃድ ተከልክሏል።",
    catalogVoiceNetwork: "የድምፅ ፍለጋ የኢንተርኔት ግንኙነት ይፈልጋል።",
    catalogVoiceError: "የድምፅ ፍለጋ መጀመር አልተቻለም። እባክዎ በጽሑፍ ይፈልጉ።",
    catalogCategoryAll: "ሁሉም ዘርፎች",
    catalogLangLabel: "ቋንቋ",
    catalogLangAll: "ሁሉም ቋንቋዎች",
    catalogStatusLabel: "ሁኔታ",
    catalogStatusAll: "ሁሉም ሁኔታዎች",
    catalogSortLabel: "ቅደም ተከተል",
    catalogSortTitle: "ርዕስ (ሀ–ፐ / A–Z)",
    catalogSortAuthor: "ደራሲ",
    catalogSortYearDesc: "ዓመት (አዲስ)",
    catalogSortYearAsc: "ዓመት (ቀደምት)",
    catalogResultCount: "ከ{total} መጻሕፍት {shown} ታይተዋል",
    catalogResultSingle: "1 መጽሐፍ ተገኝቷል",
    catalogEmptyTitle: "ተዛማጅ መጻሕፍት አልተገኙም",
    catalogEmptyDesc:
      "ማጣሪያዎቹን ይቀንሱ ወይም ቤተ መጽሐፍቱ እንዲያካትተው ይህን መጽሐፍ ይጠቁሙ።",
    catalogSuggestBtn: "ይህን መጽሐፍ ይጠቁሙ",
    catalogLoadMore: "ተጨማሪ መጻሕፍት አሳይ",
    catalogShelf: "መደርደሪያ",
    catalogStatusAvailable: "ይገኛል",
    catalogStatusBorrowed: "ተውሷል",
    catalogStatusReference: "ለውስጥ ንባብ ብቻ",
    catalogViewDetails: "ዝርዝር ይመልከቱ",
    catalogModalRequest: "ይህን መጽሐፍ ይጠይቁ",
    catalogModalClose: "ዝርዝሩን ዝጋ",

    catFiction: "ልቦለድ",
    catHistory: "ታሪክ",
    catScience: "ሳይንስ",
    catTechnology: "ቴክኖሎጂ",
    catEducation: "ትምህርት እና የፈተና ዝግጅት",
    catChildren: "የልጆች መጻሕፍት",
    catReligion: "ሃይማኖት",
    catReference: "ማጣቀሻ",
    catPolitics: "ፖለቲካ እና ኢኮኖሚክስ",

    langAmharic: "አማርኛ",
    langOromoo: "አፋን ኦሮሞ",
    langSomali: "ሶማሊኛ",
    langTigrinya: "ትግርኛ",
    langEnglish: "እንግሊዝኛ",

    requestKicker: "የመጽሐፍ ጥያቄ",
    requestHeading: "መጽሐፍ ይጠይቁ ወይም ይጠቁሙ",
    requestSubtitle:
      "በመደርደሪያዎቻችን ያልተካተተ መጽሐፍ ለመጠቆም ወይም በቤተ መጽሐፍቱ ውስጥ ለማንበብ ለመጠየቅ ይህን ቅጽ ይሙሉ።",
    reqNameLabel: "ስምዎ",
    reqNamePlaceholder: "ሙሉ ስም",
    reqContactLabel: "ኢሜይል ወይም ስልክ ቁጥር",
    reqContactPlaceholder: "email@example.com ወይም +251 9...",
    reqTypeLabel: "የጥያቄ ዓይነት",
    reqTypeSuggest: "አዲስ መጽሐፍ ይጠቁሙ",
    reqTypeRequest: "ያለ መጽሐፍ ይጠይቁ",
    reqTitleLabel: "የመጽሐፉ ርዕስ",
    reqTitlePlaceholder: "የመጽሐፉን ርዕስ ያስገቡ",
    reqAuthorLabel: "ደራሲ (አማራጭ)",
    reqAuthorPlaceholder: "የደራሲ ስም",
    reqLangLabel: "የመጽሐፉ ቋንቋ",
    reqCatLabel: "ዘርፍ",
    reqNotesLabel: "ምክንያት ወይም ማስታወሻ (አማራጭ)",
    reqNotesPlaceholder: "እትም፣ የትምህርት ዓይነት ወይም መጽሐፉ ለምን እንደሚያስፈልግ...",
    reqConsentLabel: "ስለዚህ ጥያቄ የእመርታ ቤተ መጽሐፍት ሠራተኞች እንዲያገኙኝ እስማማለሁ።",
    reqSubmitBtn: "ጥያቄውን ላክ",
    reqSendingBtn: "በመላክ ላይ...",
    reqSuccess: "ጥያቄዎ ተልኳል! መለያ ቁጥር #{ref}። ሠራተኞቻችን ጥያቄዎን ተቀብለዋል፤ በቅርቡ ያገኙዎታል።",
    errReqSubmit: "ጥያቄዎን አሁን መላክ አልተቻለም። መረጃዎ እንዳይጠፋ በዚህ መሣሪያ ላይ ተቀምጧል—እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።",
    errReqName: "እባክዎ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።",
    errReqContact: "እባክዎ ትክክለኛ ኢሜይል ወይም ስልክ ቁጥር ያስገቡ።",
    errReqTitle: "እባክዎ የመጽሐፉን ርዕስ ያስገቡ።",
    errReqConsent: "እባክዎ ለመገናኘት ፈቃደኛ መሆንዎን ያረጋግጡ።",
    errSpamBlocked: "ጥያቄው በጸረ-አይፈለጌ መልዕክት ተከልክሏል። ትንሽ ቆይተው ይሞክሩ።",

    hoursKicker: "ጉብኝትዎን ያቅዱ",
    hoursHeading: "የሥራ ሰዓታት",
    hoursIntro:
      "ከሰኞ እስከ እሁድ ከ{open} – {lunchStart} እና {lunchEnd} – {close} ክፍት ነው፤ የምሳ እረፍት {lunchStart} – {lunchEnd} ነው።",
    statusOpenNow: "አሁን ክፍት ነው",
    statusClosed: "ዝግ ነው",
    statusClosedHoliday: "ዛሬ ዝግ ነው፡ {holiday}",
    detailMorningOpen: "የጠዋት ክፍለ ጊዜ · በ{lunchStart} ይዘጋል",
    detailAfternoonOpen: "የከሰዓት ክፍለ ጊዜ · በ{close} ይዘጋል",
    detailBeforeOpen: "ዛሬ በ{open} ይከፈታል",
    detailLunchBreak: "የምሳ እረፍት ({lunchStart} – {lunchEnd}) · በ{lunchEnd} ይከፈታል",
    detailAfterClose: "ለዛሬ ተዘግቷል · ነገ በ{open} ይከፈታል",
    detailHoliday: "የሕዝብ በዓል · ነገ በ{open} ይከፈታል",
    upcomingHolidayBanner: "የሚመጣ ዝግ ቀን፡ {name}፣ {eth} ({greg})",
    upcomingClosuresTitle: "የሚመጡ ዝግ ቀናት",
    holidayConfirmNote:
      "ቤተ መጽሐፍቱ የሚዘጋባቸውን በዓላት ከሠራተኞች ጋር ያረጋግጡ።",
    hoursEveryDay: "ከሰኞ እስከ እሁድ በየቀኑ ክፍት ነው",
    hoursOpeningLabel: "የመክፈቻ ሰዓት",
    hoursLunchLabel: "የምሳ እረፍት",
    hoursClosingLabel: "የመዝጊያ ሰዓት",
    hoursSessionsNote:
      "የጠዋት ክፍለ ጊዜ {morningStart} – {morningEnd}፣ የከሰዓት ክፍለ ጊዜ {afternoonStart} – {afternoonEnd}",
    footerHoursLabel:
      "በየቀኑ ክፍት (ሰኞ–እሁድ)፡ {morningStart} – {morningEnd} እና {afternoonStart} – {afternoonEnd}",
    contactHoursValue:
      "ሰኞ – እሁድ፡ {morningStart} – {morningEnd} እና {afternoonStart} – {afternoonEnd}",

    eventsKicker: "የማኅበረሰብ መርሐግብር",
    eventsHeading: "ዜናዎች እና ዝግጅቶች",
    eventsSubtitle:
      "ከእመርታ ቤተ መጽሐፍት የሚዘጋጁ ሥልጠናዎች፣ የንባብ ክበባት፣ የፈተና ዝግጅቶች እና ማስታወቂያዎች።",
    tabUpcoming: "የሚመጡ",
    tabPast: "ያለፉ",
    tabNews: "ዜናዎች",
    featuredBadge: "ተመራጭ",
    eventAddCalendar: "ወደ ቀን መቁጠሪያ ጨምር (.ics)",
    eventShare: "አጋራ",
    eventCopied: "አድራሻው ተቀድቷል!",
    eventRegister: "ተጨማሪ / ይመዝገቡ",
    eventsEmpty: "በአሁኑ ጊዜ የታቀዱ ዝግጅቶች የሉም። በቅርቡ ይመለሱ።",
    eventTypeEvent: "ዝግጅት",
    eventTypeNews: "ዜና",
    eventTypeWorkshop: "ሥልጠና",
    eventTypeClub: "የንባብ ክበብ",
    eventTypeFair: "የመጻሕፍት አውደ ርዕይ",
    eventTypeExam: "የፈተና ዝግጅት",

    addressKicker: "ያግኙን",
    addressHeading: "አድራሻ እና አቅጣጫ",
    addressLead:
      "በድሬዳዋ ሳቢያን መንገድ ላይ ከድሬዳዋ ዩኒቨርሲቲ አቅራቢያ ይገኛል። ትክክለኛውን አቅጣጫ ለማግኘት ከታች ያለውን Plus Code ይጠቀሙ።",
    labelPlusCode: "Plus Code",
    labelStreet: "መንገድ እና መለያ",
    valueStreet: "ሳቢያን መንገድ፣ ከድሬዳዋ ዩኒቨርሲቲ አቅራቢያ",
    labelCity: "ከተማ እና ሀገር",
    valueCity: "ድሬዳዋ፣ ኢትዮጵያ",
    getDirections: "አቅጣጫ ያግኙ",
    openInMaps: "በGoogle Maps ክፈት",
    mapUnavailable: "ካርታው አልተገኘም። Plus Code: JR5Q+X6W, Dire Dawa",

    historyKicker: "ታሪካችን",
    historyHeading: "መነሻ እና ቅርስ",
    history1Title: "በ“መደመር” መጽሐፍ ገቢ የተገነባ",
    history1Desc:
      "እመርታ ቤተ መጽሐፍት በጠቅላይ ሚኒስትር ዶ/ር ዐቢይ አሕመድ ከተጻፈው “መደመር” መጽሐፍ ሽያጭ በተሰበሰበ ገቢ የተገነባ ሲሆን ለትምህርት ዘላቂ የሕዝብ ሀብት ሆኗል።",
    history2Title: "በ2017 የተጠናቀቀ",
    history2Desc:
      "በሳቢያን መንገድ ከድሬዳዋ ዩኒቨርሲቲ አቅራቢያ የተገነባው ባለ 2 ፎቅ ሕንፃ ከ1 ሚሊዮን በላይ መጻሕፍትን እና ጸጥተኛ የጥናት ክፍሎችን እንዲይዝ ተደርጎ ተሠርቷል።",
    history3Title: "የድሬዳዋ የእውቀት ማዕከል",
    history3Desc:
      "ዛሬ እመርታ ቤተ መጽሐፍት በአንድ ጊዜ እስከ 1,000 አንባቢዎችን በመቀበል ለተማሪዎችና ለተመራማሪዎች ነፃ የእውቀት በር ከፍቷል።",
    historyQuote:
      "ከጠቅላይ ሚኒስትር ዶ/ር ዐቢይ አሕመድ “መደመር” መጽሐፍ ገቢ የተገነባው እመርታ ቤተ መጽሐፍት የአንድን መጽሐፍ ኃይል ለድሬዳዋ ትውልዶች የትምህርት መቅደስ አድርጎታል።",

    rulesKicker: "ሥነ-ምግባር እና ጥንቃቄ",
    rulesHeading: "የቤተ መጽሐፍት ደንቦች",
    rulesSubtitle:
      "በየቀኑ እስከ 1,000 አንባቢዎች በሰላም እንዲጠቀሙ የሚያግዙ ቀላል መመሪያዎች።",
    rulesDoTitle: "ያድርጉ — የሚመከሩ ልምዶች",
    rulesDontTitle: "አያድርጉ — የተከለከሉ",
    ruleDoBadge: "ያድርጉ",
    ruleDontBadge: "አያድርጉ",

    testimonialsKicker: "የአንባቢዎች ድምፅ",
    testimonialsHeading: "ተጠቃሚዎች ምን ይላሉ?",
    testimonialsSubtitle:
      "ተማሪዎች፣ ተመራማሪዎች እና ቋሚ አንባቢዎች ስለ እመርታ ቤተ መጽሐፍት ያላቸውን ልምድ ያካፍላሉ።",
    prevTestimonial: "ቀዳሚ አስተያየት",
    nextTestimonial: "ቀጣይ አስተያየት",

    faqKicker: "የጎብኚዎች መመሪያ",
    faqHeading: "ተደጋጋሚ ጥያቄዎች",
    faqSubtitle:
      "ስለ መግቢያ፣ የሥራ ሰዓታት፣ የጥናት ዕቃዎች እና ቤተ መጽሐፍቱን ስለመጎብኘት ፈጣን መልሶች።",
    faqOpenRequestForm: "የመጽሐፍ መጠየቂያ ቅጹን ይክፈቱ",

    galleryKicker: "ውስጥ እና ውጭ",
    galleryHeading: "የቤተ መጽሐፍቱ ስዕሎች",
    gallerySubtitle:
      "የእመርታ ቤተ መጽሐፍትን ሕንፃ እና የንባብ አዳራሾች ይመልከቱ።",

    contactKicker: "መልዕክት ይላኩ",
    contactHeading: "ያግኙን",
    contactLead:
      "ስለ ጥናት ክፍሎች፣ መጻሕፍት ልገሳ ወይም የትምህርት ቤት ጉብኝት ጥያቄ አለዎት? መልዕክት ይላኩልን።",
    contactLocLabel: "አድራሻ",
    contactHoursLabel: "የሥራ ሰዓት",
    formNameLabel: "ስም",
    formNamePlaceholder: "ሙሉ ስምዎ",
    formEmailLabel: "ኢሜይል",
    formEmailPlaceholder: "you@example.com",
    formMessageLabel: "መልዕክት",
    formMessagePlaceholder: "መልዕክትዎን እዚህ ይጻፉ...",
    sendMessage: "መልዕክት ላክ",
    errContactName: "እባክዎ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።",
    errContactEmail: "እባክዎ ትክክለኛ ኢሜይል ያስገቡ።",
    errContactMessage: "መልዕክቱ ቢያንስ 10 ፊደላት መሆን አለበት።",
    errContactSubmit: "መልዕክትዎን አሁን መላክ አልተቻለም። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።",
    contactSuccess: "እናመሰግናለን {name}! መልዕክትዎ ደርሷል።",

    partnersKicker: "ማኅበረሰብ እና ድጋፍ",
    partnersHeading: "አጋሮች እና ደጋፊዎች",
    partnersSubtitle:
      "በድሬዳዋ የንባብ ባህልን ለማጠናከር ከእመርታ ቤተ መጽሐፍት ጋር የሚተባበሩ ተቋማት።",
    partnersCtaTitle: "አጋር ይሁኑ",
    partnersCtaDesc: "በመጻሕፍት ልገሳ ወይም በተማሪዎች ፕሮግራም ከእኛ ጋር ይተባበሩ።",

    footerDesc: "በሳቢያን መንገድ፣ ድሬዳዋ፣ ኢትዮጵያ የሚገኝ የእውቀት እና የትምህርት ማዕከል",
    footerLinksTitle: "ፈጣን ማገናኛዎች",
    footerPrivacyNote: "ኩኪ የማይጠቀም እና የግል መረጃ የማይከታተል የግላዊነት ጥበቃ ትንታኔ እንጠቀማለን።",
    footerTodayLabel: "ዛሬ በድሬዳዋ፡ {date}",
    backToTop: "ወደ ላይ ተመለስ",
    introLiveWelcome: "እንኳን ወደ እመርታ ቤተ መጽሐፍት በደህና መጡ",

    chatOpenLabel: "የእመርታ ቤተ መጽሐፍት ረዳትን ይክፈቱ",
    chatCloseLabel: "ውይይቱን ዝጋ",
    chatClearLabel: "ውይይቱን አጽዳ",
    chatTitle: "የእመርታ ቤተ መጽሐፍት ረዳት",
    chatSubtitle: "ማንኛውንም ነገር ይጠይቁኝ",
    chatGreeting:
      "ሰላም! የእመርታ ቤተ መጽሐፍት ረዳት ነኝ። ማንኛውንም ነገር ይጠይቁኝ፦ የጥናት እገዛ፣ የቤት ሥራ፣ አጠቃላይ ጥያቄዎች ወይም የቤተ መጽሐፍቱ ሰዓታት፣ አድራሻ እና ደንቦች።",
    chatInputPlaceholder: "ማንኛውንም ነገር ይጠይቁ...",
    chatSendLabel: "መልዕክት ላክ",
    chatTypingLabel: "ረዳቱ እየጻፈ ነው...",
    chatDisclaimer: "AI ስህተት ሊሠራ ይችላል። እባክዎ አስፈላጊ መረጃዎችን ያረጋግጡ፤ የቤተ መጽሐፍቱን ዝርዝሮችም ከሠራተኞች ጋር ያረጋግጡ።",
    chatErrorGeneric: "ይቅርታ፣ አሁን መልስ ማግኘት አልተቻለም። እባክዎ እንደገና ይሞክሩ ወይም ከታች ያለውን የመገኛ ክፍል ይጠቀሙ።",
    chatErrorTooLong: "እባክዎ መልዕክትዎን ከ500 ፊደላት በታች ያድርጉ።",
    chatErrorRateLimit: "በጣም ብዙ መልዕክቶች ተልከዋል። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።",
    chatErrorNotConfigured:
      "አገልጋዩ ገና ስላልተዋቀረ ረዳቱ ለጊዜው አይገኝም። እባክዎ ከታች ያለውን የመገኛ ክፍል ይጠቀሙ።",
    chatErrorNetwork: "የኔትወርክ ችግር — ከረዳቱ ጋር መገናኘት አልተቻለም። እባክዎ ግንኙነትዎን ያረጋግጡና እንደገና ይሞክሩ።",
    chatChipHours: "የሥራ ሰዓታት ስንት ናቸው?",
    chatChipFind: "ቤተ መጽሐፍቱ የት ይገኛል?",
    chatChipHomework: "በቤት ሥራዬ እርዳኝ",
    chatChipExplain: "አንድን ነገር በቀላሉ አስረዳኝ",
    chatChipRecommend: "የሚነበቡ መጻሕፍትን ጠቁመኝ",
    chatChipStudyPlan: "የጥናት ዕቅድ አውጣልኝ",
    chatStarterHomework: "በዚህ የቤት ሥራ እርዳኝ፦ ",
    chatStarterExplain: "ይህን በቀላሉ አስረዳኝ፦ ",
    chatStarterStudyPlan: "ለዚህ የጥናት ዕቅድ አውጣልኝ፦ "
  },

  om: {
    metaTitle: "Mana Kitaabaa Emerta (እመርታ ቤተ መጽሐፍት) — Dirree Dhawaa, Itoophiyaa",
    metaDescription:
      "Manni Kitaabaa Emerta magaalaa Dirree Dhawaa daandii Saabiyaan irra kan argamu mana kitaabaa hawaasaa abbaa fooqii 2 yoo ta'u, iddoo qo'annoo tasgabbaa'aa, kitaabota miliyoona 1 ol fi namoota 1,000 keessummeessu qaba.",
    skipLink: "Gara qabiyyee ijoo darbi",

    brandTitle: "Mana Kitaabaa Emerta",
    navAbout: "Waa'ee Keenya",
    navServices: "Tajaajiloota",
    navCatalog: "Kitaabota",
    navHours: "Sa'aatii",
    navEvents: "Sagantaalee",
    navMore: "Dabalata",
    navRequest: "Kitaaba Gaafadhu",
    navAddress: "Teessoo",
    navHistory: "Seenaa",
    navRules: "Seerota",
    navTestimonials: "Yaada",
    navFaq: "Gaaffilee",
    navGallery: "Suuraalee",
    navPartners: "Michoota",
    navContact: "Nu Quunnamaa",
    langMenuLabel: "Afaan jijjiiri",

    bannerNotice: "Beeksisa",
    bannerWarning: "Yaadachiisa",
    bannerHoliday: "Odeeffannoo Ayyaanaa",
    bannerDismiss: "Beeksisa cufi",

    heroLocation: "Dirree Dhawaa, Itoophiyaa",
    heroTitle: "Mana Kitaabaa Emerta",
    heroSubtitle: "Mana Kitaabaa Dhaloota 'Medemer'",
    heroTagline: "Wiirtuu Beekumsaa fi Barumsaa",
    heroTaglineBefore: "Wiirtuu ",
    heroTaglineWord1: "Beekumsaa",
    heroTaglineWord2: "Argannoo",
    heroTaglineWord3: "Hawaasaa",
    heroTaglineWord4: "Guddinaa",
    heroTaglineAfter: " fi Barumsaa",
    ctaVisit: "Nu Daawwadhaa",
    ctaLearn: "Dabalata Baradhaa",
    ctaSearchBooks: "Kitaabota Barbaadi",

    aboutKicker: "Ijaarsa & Kaayyoo",
    aboutHeading: "Waa'ee Mana Kitaabaa Emerta",
    aboutCaption: "Daandii Saabiyaan, naannoo Yuunivarsiitii Dirree Dhawaa",
    aboutLead:
      "Manni Kitaabaa Emerta mana kitaabaa hawaasaa ammayyaa Dirree Dhawaatti bara 2017 xumurame yoo ta'u, barattoota, qorattootaa fi dubbistootaaf tajaajila kenna.",
    aboutBody1:
      "Gamoo fooqii 2 bal'aa ifa uumamaa gahaa qabuun kan ijaarame yoo ta'u, yeroo tokkotti namoota dhibbaan lakkaa'aman, walumaagalatti hanga dubbistoota 1,000 keessummeessa.",
    aboutBody2:
      "Daandii Saabiyaan irra naannoo Yuunivarsiitii Dirree Dhawaatti waan argamuuf hawaasni barumsaa fi qorannoof salphaatti itti fayyadama.",
    statCompleted: "Xumurame",
    statFloors: "Fooqii",
    statCapacity: "Dandeettii",

    servicesKicker: "Waan Nuti Kenninu",
    servicesHeading: "Tajaajilootaa fi Haalawwan",
    servicesSubtitle:
      "Iddoowwan dubbisaa fi kuusaa kitaabotaa xiyyeeffannoo barumsaa fi qorannoof qophaa'an.",
    service1Title: "Iddoo Dubbisaa Barattootaa",
    service1Desc:
      "Minjaalota dubbisaa bal'aa fi kutaalee qo'annoo barattoota yuunivarsiitii fi sadarkaa lammaffaaf mijatan.",
    service2Title: "Kitaabota Miliyoona 1 Ol",
    service2Desc:
      "Kitaabota barumsaa, ogbarruu, kitaabota wabii fi maxxansoota afaanota garagaraa miliyoona 1 ol argachuu.",
    service3Title: "Naannoo Qo'annoo Tasgabbaa'aa",
    service3Desc:
      "Kutaalee dubbisaa sagalee irraa bilisa ta'an fooqii lamaan irra jiranii fi xiyyeeffannoof mijatan.",
    service4Title: "Namoota Hanga 1,000 Keessummeessa",
    service4Desc:
      "Pilaanii fooqii lamaa bal'aa guyyaa hundaa dubbistoota, qorattootaa fi jiraattota magaalaa hanga 1,000 simachuu danda'u.",

    catalogKicker: "Kuusaa Fakkeenyaa",
    catalogHeading: "Barbaacha Kaataalogii Kitaabotaa",
    catalogSubtitle:
      "Mataduree, barreessaa ykn gosaan kitaabota barbaadi. Bakka sheelfii ilaaluuf ykn gaafachuuf kitaaba kamiyyuu tuqi.",
    catalogSearchPlaceholder: "Mataduree, barreessaa ykn gosaan barbaadi...",
    catalogSearchLabel: "Kitaabota barbaadi",
    catalogClearSearch: "Barbaacha haqi",
    catalogVoiceBtn: "Sagaleedhaan barbaadi",
    catalogVoiceListening: "Dhaggeeffachaa jira... Mataduree ykn barreessaa dubbadhu.",
    catalogVoiceOmNotice:
      "Weebsaayitoonni ammaaf sagalee Afaan Oromoo waan hin deeggarreef Afaan Ingiliffaan barbaadaa jira.",
    catalogVoiceSoUnsupported:
      "Weebsaayitiin keessan sagalee Afaan Somaalee hin deeggaru. Mee barreessaa barbaadaa.",
    catalogVoiceNoSpeech: "Sagaleen hin dhaga'amne. Mee irra deebi'ii yaali.",
    catalogVoiceDenied: "Hayyamni maayikroofoonii dhorkameera.",
    catalogVoiceNetwork: "Barbaachi sagalee interneetii barbaada.",
    catalogVoiceError: "Barbaachi sagalee jalqabuu hin dandeenye. Mee barreessii barbaadi.",
    catalogCategoryAll: "Gosoota Hundaa",
    catalogLangLabel: "Afaan",
    catalogLangAll: "Afaanota Hundaa",
    catalogStatusLabel: "Haala",
    catalogStatusAll: "Haalawwan Hundaa",
    catalogSortLabel: "Tartiibessi",
    catalogSortTitle: "Mataduree (A–Z)",
    catalogSortAuthor: "Barreessaa (A–Z)",
    catalogSortYearDesc: "Bara (Haaraa)",
    catalogSortYearAsc: "Bara (Moofaa)",
    catalogResultCount: "Kitaabota {total} keessaa {shown} agarsiisaa jira",
    catalogResultSingle: "Kitaabni 1 argameera",
    catalogEmptyTitle: "Kitaabni walsimu hin argamne",
    catalogEmptyDesc:
      "Calaltuu haqi ykn kitaaba kana akka dabalnuuf yaada dhiheessi.",
    catalogSuggestBtn: "Kitaaba kana yaada dhiheessi",
    catalogLoadMore: "Kitaabota Dabalataa Agarsiisi",
    catalogShelf: "Sheelfii",
    catalogStatusAvailable: "Ni Argama",
    catalogStatusBorrowed: "Ergifameera",
    catalogStatusReference: "Keessatti Dubbisuuf Qofa",
    catalogViewDetails: "Bal'inaan ilaali",
    catalogModalRequest: "Kitaaba kana gaafadhu",
    catalogModalClose: "Bal'ina cufi",

    catFiction: "Asoosama",
    catHistory: "Seenaa",
    catScience: "Saayinsii",
    catTechnology: "Teeknolojii",
    catEducation: "Barumsaa fi Qophii Qormaataa",
    catChildren: "Daa'immanii",
    catReligion: "Amantii",
    catReference: "Wabii",
    catPolitics: "Siyaasaa fi Dinagdee",

    langAmharic: "Amaariffa",
    langOromoo: "Afaan Oromoo",
    langSomali: "Afaan Somaalee",
    langTigrinya: "Tigriffa",
    langEnglish: "Ingiliffa",

    requestKicker: "Gaaffii Kitaabaa",
    requestHeading: "Kitaaba Gaafadhu ykn Yaada Dhiheessi",
    requestSubtitle:
      "Kitaaba haaraa akka dabalnu barbaadda ykn kitaaba jiru mana kitaabaa keessatti dubbisuuf qabachuu barbaadda? Unka kana guuti.",
    reqNameLabel: "Maqaa Keessan",
    reqNamePlaceholder: "Maqaa guutuu",
    reqContactLabel: "Imeelii ykn Lakkoofsa Bilbilaa",
    reqContactPlaceholder: "email@example.com ykn +251 9...",
    reqTypeLabel: "Gosa Gaaffii",
    reqTypeSuggest: "Kitaaba haaraa yaada dhiheessi",
    reqTypeRequest: "Kitaaba jiru gaafadhu",
    reqTitleLabel: "Mataduree Kitaabaa",
    reqTitlePlaceholder: "Mataduree kitaabaa galchi",
    reqAuthorLabel: "Barreessaa (dirqama miti)",
    reqAuthorPlaceholder: "Maqaa barreessaa",
    reqLangLabel: "Afaan Kitaabaa",
    reqCatLabel: "Gosa",
    reqNotesLabel: "Sababa ykn Yaada (dirqama miti)",
    reqNotesPlaceholder: "Maxxansa, gosa barumsaa ykn faayidaa isaa...",
    reqConsentLabel: "Gaaffii kana irratti hojjettoonni Mana Kitaabaa Emerta akka na quunnaman nan hayyama.",
    reqSubmitBtn: "Gaaffii Kitaabaa Ergi",
    reqSendingBtn: "Ergaa jira...",
    reqSuccess: "Gaaffiin ergameera! Lakkoofsa wabii #{ref}. Hojjettoonni keenya gaaffii keessan fudhataniiru; isin quunnamu.",
    errReqSubmit: "Amma gaaffii keessan erguun hin danda'amne. Odeeffannoon keessan akka hin banne meeshaa kana irratti kuufameera—mee yeroo muraasa booda irra deebi'ii yaali.",
    errReqName: "Mee maqaa keessan galchaa (yoo xiqqaate qubee 2).",
    errReqContact: "Mee imeelii ykn lakkoofsa bilbilaa sirrii galchaa.",
    errReqTitle: "Mee mataduree kitaabaa galchaa.",
    errReqConsent: "Mee akka isin quunnamnu mirkaneessaa.",
    errSpamBlocked: "Ergaan kun ittisa ispaamiitiin dhorkameera. Yeroo muraasa booda yaalaa.",

    hoursKicker: "Daawwannaa Karoorfadhaa",
    hoursHeading: "Sa'aatii Hojii",
    hoursIntro:
      "Wiixata hanga Dilbataa ganama ({open} – {lunchStart}) fi waaree booda ({lunchEnd} – {close}) banaadha. Boqonnaan laaqanaa guyyaa hundaa {lunchStart} – {lunchEnd} dha.",
    statusOpenNow: "Amma Banaadha",
    statusClosed: "Cufaaha",
    statusClosedHoliday: "Har'a Cufaaha: {holiday}",
    detailMorningOpen: "Sagantaa ganamaa · {lunchStart} irratti cufama",
    detailAfternoonOpen: "Sagantaa waaree boodaa · {close} irratti cufama",
    detailBeforeOpen: "Har'a {open} irratti banama",
    detailLunchBreak: "Boqonnaa laaqanaa ({lunchStart} – {lunchEnd}) · {lunchEnd} irratti deebi'ee banama",
    detailAfterClose: "Har'aaf cufameera · Boru {open} irratti banama",
    detailHoliday: "Ayyaana uummataa · Boru {open} irratti banama",
    upcomingHolidayBanner: "Cufiinsa dhufu: {name}, {greg} ({eth})",
    upcomingClosuresTitle: "Cufiinsa Ayyaanaa Dhufan",
    holidayConfirmNote:
      "Ayyaanota manni kitaabaa itti cufamu hojjettoota Mana Kitaabaa Emerta waliin mirkaneeffadhaa.",
    hoursEveryDay: "Guyyaa hundaa, Wiixata hanga Dilbataa banaadha",
    hoursOpeningLabel: "Sa'aatii banamuu",
    hoursLunchLabel: "Boqonnaa laaqanaa",
    hoursClosingLabel: "Sa'aatii cufamuu",
    hoursSessionsNote:
      "Sagantaa ganamaa {morningStart} – {morningEnd}, sagantaa waaree boodaa {afternoonStart} – {afternoonEnd}",
    footerHoursLabel:
      "Guyyaa hundaa banaa (Wiixata–Dilbata): {morningStart} – {morningEnd} fi {afternoonStart} – {afternoonEnd}",
    contactHoursValue:
      "Wiixata – Dilbata: {morningStart} – {morningEnd} fi {afternoonStart} – {afternoonEnd}",

    eventsKicker: "Kaaleendara Hawaasaa",
    eventsHeading: "Oduu fi Sagantaalee",
    eventsSubtitle:
      "Leenjiiwwan, kilaboota dubbisaa, qophii qormaataa fi beeksisoota Mana Kitaabaa Emerta.",
    tabUpcoming: "Dhufan",
    tabPast: "Darban",
    tabNews: "Oduu",
    featuredBadge: "Filatamaa",
    eventAddCalendar: "Kaaleendaratti Dabali (.ics)",
    eventShare: "Qoodi",
    eventCopied: "Liinkiin waraabameera!",
    eventRegister: "Dabalata / Galmaa'i",
    eventsEmpty: "Yeroo ammaa sagantaan dhufu hin jiru. Yeroo dhiyootti deebi'aa ilaalaa.",
    eventTypeEvent: "Sagantaa",
    eventTypeNews: "Oduu",
    eventTypeWorkshop: "Leenjii",
    eventTypeClub: "Kilabii Dubbisaa",
    eventTypeFair: "Agarsiisa Kitaabaa",
    eventTypeExam: "Qophii Qormaataa",

    addressKicker: "Nu Argadhaa",
    addressHeading: "Teessoo fi Kallattii",
    addressLead:
      "Dirree Dhawaa daandii Saabiyaan irra, Yuunivarsiitii Dirree Dhawaa bira argama. Kallattii sirriif Plus Code armaan gadii fayyadamaa.",
    labelPlusCode: "Plus Code",
    labelStreet: "Daandii fi Mallattoo",
    valueStreet: "Daandii Saabiyaan, naannoo Yuunivarsiitii Dirree Dhawaa",
    labelCity: "Magaalaa fi Biyya",
    valueCity: "Dirree Dhawaa, Itoophiyaa",
    getDirections: "Kallattii Argadhaa",
    openInMaps: "Google Maps irratti bani",
    mapUnavailable: "Kaartaan hin argamne. Plus Code: JR5Q+X6W, Dire Dawa",

    historyKicker: "Seenaa Keenya",
    historyHeading: "Bu'uuraa fi Dhaala",
    history1Title: "Galii Kitaaba “Medemer” tiin Ijaarame",
    history1Desc:
      "Manni Kitaabaa Emerta galii gurgurtaa kitaaba “Medemer” Muummee Ministiraa Dr. Abiy Ahimadiin barraa'e irraa argameen kan ijaarame yoo ta'u, barumsaaf dhaala hawaasaa ta'eera.",
    history2Title: "Bara 2017 Xumurame",
    history2Desc:
      "Daandii Saabiyaan irra Yuunivarsiitii Dirree Dhawaa biratti kan ijaarame gamoon fooqii 2 kitaabota miliyoona 1 ol fi kutaalee qo'annoo tasgabbaa'aa qabata.",
    history3Title: "Wiirtuu Beekumsaa Dirree Dhawaa",
    history3Desc:
      "Har'a Manni Kitaabaa Emerta yeroo tokkotti dubbistoota hanga 1,000 simachuun barattootaa fi qorattootaaf carraa beekumsaa bilisaa kenna.",
    historyQuote:
      "Galii kitaaba Muummee Ministiraa Dr. Abiy Ahimad ‘Medemer’ irraa ijaarame Manni Kitaabaa Emerta humna kitaaba tokkoo dhaloota Dirree Dhawaatiif wiirtuu barumsaa taasise.",

    rulesKicker: "Naamusaa fi Eegumsa",
    rulesHeading: "Seerota Mana Kitaabaa",
    rulesSubtitle:
      "Qajeelfamoota salphaa guyyaa hundaa dubbistoota hanga 1,000f nagaafi qulqullina eegan.",
    rulesDoTitle: "Godhi — Amala Gaarii",
    rulesDontTitle: "Hin Godhin — Waan Dhorkame",
    ruleDoBadge: "Godhi",
    ruleDontBadge: "Hin Godhin",

    testimonialsKicker: "Sagalee Hawaasaa",
    testimonialsHeading: "Dubbistoonni Maal Jedhu?",
    testimonialsSubtitle:
      "Barattoonni, qorattoonni fi dubbistoonni muuxannoo Mana Kitaabaa Emerta keessatti qaban qoodu.",
    prevTestimonial: "Yaada duraa",
    nextTestimonial: "Yaada itti aanu",

    faqKicker: "Qajeelfama Daawwattootaa",
    faqHeading: "Gaaffilee Yeroo Baay'ee Gaafataman",
    faqSubtitle:
      "Deebiiwwan ariifachiisaa waa'ee seensaa, sa'aatii hojii fi itti fayyadama mana kitaabaa.",
    faqOpenRequestForm: "Unka Gaaffii Kitaabaa Bani",

    galleryKicker: "Keessaa fi Alaa",
    galleryHeading: "Suuraalee Mana Kitaabaa",
    gallerySubtitle:
      "Ijaarsa alaa, galma dubbisaa fi bakka qo'annoo Mana Kitaabaa Emerta ilaalaa.",

    contactKicker: "Nu Quunnamaa",
    contactHeading: "Nu Quunnamaa",
    contactLead:
      "Waa'ee kutaalee qo'annoo, arjooma kitaabaa ykn daawwannaa mana barumsaa gaaffii qabduu? Ergaa nuuf ergaa.",
    contactLocLabel: "Teessoo",
    contactHoursLabel: "Sa'aatii Hojii",
    formNameLabel: "Maqaa",
    formNamePlaceholder: "Maqaa keessan guutuu",
    formEmailLabel: "Imeelii",
    formEmailPlaceholder: "you@example.com",
    formMessageLabel: "Ergaa",
    formMessagePlaceholder: "Gaaffii ykn ergaa keessan barreessaa...",
    sendMessage: "Ergaa Ergi",
    errContactName: "Mee maqaa keessan galchaa (yoo xiqqaate qubee 2).",
    errContactEmail: "Mee imeelii sirrii galchaa.",
    errContactMessage: "Ergaan yoo xiqqaate qubee 10 ta'uu qaba.",
    errContactSubmit: "Amma ergaa keessan erguun hin danda'amne. Mee yeroo muraasa booda irra deebi'ii yaali.",
    contactSuccess: "Galatoomaa {name}! Ergaan keessan nu gaheera.",

    partnersKicker: "Hawaasaa fi Deeggarsa",
    partnersHeading: "Michootaa fi Deeggartoota",
    partnersSubtitle:
      "Dhaabbilee barumsaa fi hawaasaa Dirree Dhawaa keessatti aadaa dubbisaa cimsuuf waliin hojjetan.",
    partnersCtaTitle: "Michuu Ta'aa",
    partnersCtaDesc: "Sagantaa kitaabaa ykn barattootaa irratti Mana Kitaabaa Emerta waliin hojjedhaa.",

    footerDesc: "Wiirtuu Beekumsaa fi Barumsaa Daandii Saabiyaan, Dirree Dhawaa, Itoophiyaa.",
    footerLinksTitle: "Geessituu Ariifachiisaa",
    footerPrivacyNote:
      "Xiinxala iccitii eegu kan kuukiis hin fayyadamnee fi dhuunfaan isin hin hordofne fayyadamna.",
    footerTodayLabel: "Har'a Dirree Dhawaatti: {date}",
    backToTop: "Gara oliitti deebi'i",
    introLiveWelcome: "Gara Mana Kitaabaa Emertatti baga nagaan dhuftan",

    chatOpenLabel: "Gargaaraa AI Mana Kitaabaa Emerta bani",
    chatCloseLabel: "Haasaa cufi",
    chatClearLabel: "Haasaa haqi",
    chatTitle: "Gargaaraa Mana Kitaabaa Emerta",
    chatSubtitle: "Waan barbaaddan na gaafadhaa",
    chatGreeting:
      "Akkam! Ani gargaaraa Mana Kitaabaa Emertati. Waan barbaaddan na gaafadhaa: gargaarsa qo'annoo, hojii manaa, gaaffii waliigalaa ykn sa'aatii, teessoo fi seerota mana kitaabaa.",
    chatInputPlaceholder: "Waan barbaaddan gaafadhaa...",
    chatSendLabel: "Ergaa ergi",
    chatTypingLabel: "Gargaaraan barreessaa jira...",
    chatDisclaimer: "AI dogoggora uumuu danda'a. Mee odeeffannoo barbaachisaa mirkaneessaa, akkasumas tarreeffama mana kitaabaa hojjettoota waliin mirkaneessaa.",
    chatErrorGeneric: "Dhiifama, amma deebii argachuun hin danda'amne. Mee irra deebi'ii yaali ykn kutaa Nu Quunnamaa gadii fayyadami.",
    chatErrorTooLong: "Mee ergaa keessan qubee 500 gadi taasisaa.",
    chatErrorRateLimit: "Yeroo ammaa ergaan baay'ateera. Mee yeroo muraasa eegaa irra deebi'ii yaali.",
    chatErrorNotConfigured:
      "Tajaajilli kun yeroof hin hojjetu (qindaa'inni sarvarii hin guutamne). Mee kutaa Nu Quunnamaa gadii fayyadamaa.",
    chatErrorNetwork: "Rakkoo neetwoorkii — gargaaraa quunnamuun hin danda'amne. Mee interneetii keessan mirkaneessaa irra deebi'ii yaalaa.",
    chatChipHours: "Sa'aatiin hojii maal fa'i?",
    chatChipFind: "Mana kitaabaa akkamitti argadha?",
    chatChipHomework: "Hojii manaa koo na gargaari",
    chatChipExplain: "Waan tokko salphaatti naaf ibsi",
    chatChipRecommend: "Kitaabota dubbifaman naaf yaadi",
    chatChipStudyPlan: "Karoora qo'annoo naaf qopheessi",
    chatStarterHomework: "Hojii manaa kana irratti na gargaari: ",
    chatStarterExplain: "Kana salphaatti naaf ibsi: ",
    chatStarterStudyPlan: "Karoora qo'annoo kanaaf naaf qopheessi: "
  },

  so: {
    metaTitle: "Maktabadda Emerta (እመርታ ቤተ መጽሐፍት) — Diridhaba, Itoobiya",
    metaDescription:
      "Maktabadda Emerta waa maktabad guud oo casri ah oo ku taal Waddada Sabiyan ee Diridhaba, Itoobiya, lehna goob waxbarasho oo deggan, in ka badan 1 milyan oo buug, iyo qaad ilaa 1,000 akhriste.",
    skipLink: "U gudub nuxurka ugu muhiimsan",

    brandTitle: "Maktabadda Emerta",
    navAbout: "Nagu Saabsan",
    navServices: "Adeegyada",
    navCatalog: "Buugaagta",
    navHours: "Saacadaha",
    navEvents: "Dhacdooyinka",
    navMore: "Wax Kale",
    navRequest: "Codso Buug",
    navAddress: "Cinwaanka",
    navHistory: "Taariikhda",
    navRules: "Shuruucda",
    navTestimonials: "Aragtiyaha",
    navFaq: "Su'aalaha",
    navGallery: "Sawirrada",
    navPartners: "Bahwadaagta",
    navContact: "Nala Soo Xiriir",
    langMenuLabel: "Beddel luqadda",

    bannerNotice: "Ogeysiis",
    bannerWarning: "Xusuusin",
    bannerHoliday: "Xogta Ciidaha",
    bannerDismiss: "Xir ogeysiiska",

    heroLocation: "Diridhaba, Itoobiya",
    heroTitle: "Maktabadda Emerta",
    heroSubtitle: "Maktabadda Jiilka 'Medemer'",
    heroTagline: "Xarunta Aqoonta iyo Waxbarashada",
    heroTaglineBefore: "Xarunta ",
    heroTaglineWord1: "Aqoonta",
    heroTaglineWord2: "Daahfurka",
    heroTaglineWord3: "Bulshada",
    heroTaglineWord4: "Koboca",
    heroTaglineAfter: " iyo Waxbarashada",
    ctaVisit: "Na Soo Booqo",
    ctaLearn: "Wax Badan Baro",
    ctaSearchBooks: "Raadi Buugaag",

    aboutKicker: "Dhismaha & Ujeedada",
    aboutHeading: "Ku Saabsan Maktabadda Emerta",
    aboutCaption: "Waddada Sabiyan, agagaarka Jaamacadda Diridhaba",
    aboutLead:
      "Maktabadda Emerta waa maktabad guud oo caan ah oo ku taal Diridhaba, lana dhammeeyey sanadkii 2017 si ay ugu adeegto ardayda, cilmi-baarayaasha, iyo akhristayaasha magaalada.",
    aboutBody1:
      "Iyadoo loo qaabeeyey dhisme laba dabaq ah oo leh qaab-dhismeed nadiif ah iyo iftiin dabiici ah, maktabaddu waxay si raaxo leh u qaaddaa boqollaal qof markiiba, waxayna u adeegtaa ilaa 1,000 akhriste.",
    aboutBody2:
      "Waxay ku taal Waddada Sabiyan agagaarka Jaamacadda Diridhaba, iyadoo u ah xarun bulshadu ku kulanto si ay wax u barato, wax u baarto, una horumarto.",
    statCompleted: "La Dhammeeyey",
    statFloors: "Dabaqyo",
    statCapacity: "Qaadka",

    servicesKicker: "Waxyaabaha Aan Bixino",
    servicesHeading: "Adeegyada & Tas-hiilaadka",
    servicesSubtitle:
      "Goobo iyo ururinno si taxaddar leh loogu dhisay waxbarasho diiradda la saaray iyo cilmi-baaris.",
    service1Title: "Goob Wax-akhris oo Ardayda ah",
    service1Desc:
      "Miisas gaar ah iyo goobo waxbarasho oo iftiin leh oo loogu talagalay ardayda jaamacadaha iyo dugsiyada sare.",
    service2Title: "In ka badan 1 Milyan oo Buug",
    service2Desc:
      "Helitaanka in ka badan 1,000,000 buug oo isugu jira buugaag waxbarasho, suugaan, tixraacyo, iyo daabacaado luqado badan ah.",
    service3Title: "Deegaan Waxbarasho oo Deggan",
    service3Desc:
      "Qolal akhris oo deggan oo ku yaal labada dabaq, looguna talagalay in la yareeyo buuqa si diiradda loo saaro akhriska.",
    service4Title: "Waxay Qaaddaa ilaa 1,000 Qof",
    service4Desc:
      "Naqshad laba heer ah oo qaadi karta ilaa 1,000 qof, kuna soo dhawayneysa aqoonyahannada iyo dadweynaha maalin kasta.",

    catalogKicker: "Ururinta Tusaalaha ah",
    catalogHeading: "Raadinta Buugaagta",
    catalogSubtitle:
      "Ka raadi buugaagta tusaalaha ah cinwaan, qoraa, ama qayb. Guji buug kasta si aad u aragto meesha uu yaal ama aad u codsato.",
    catalogSearchPlaceholder: "Ku raadi cinwaan, qoraa, ama qayb...",
    catalogSearchLabel: "Raadi buugaag",
    catalogClearSearch: "Nadiifi raadinta",
    catalogVoiceBtn: "Ku raadi cod",
    catalogVoiceListening: "Dhageysanaya... Ku hadal cinwaan buug ama magaca qoraaga.",
    catalogVoiceOmNotice:
      "Baraawsarradu ma taageeraan codka Afaan Oromoo; waxaa lagu raadinayaa Ingiriisi.",
    catalogVoiceSoUnsupported:
      "Baraawsarkaagu ma taageero raadinta codka Af-Soomaaliga. Fadlan qor raadintaada.",
    catalogVoiceNoSpeech: "Wax cod ah lama maqal. Fadlan mar kale isku day.",
    catalogVoiceDenied: "Oggolaanshaha makarafoonka waa la diiday.",
    catalogVoiceNetwork: "Raadinta codku waxay u baahan tahay xiriir internet.",
    catalogVoiceError: "Raadinta codka lama bilaabi karin. Fadlan qor raadintaada.",
    catalogCategoryAll: "Dhammaan Qaybaha",
    catalogLangLabel: "Luqadda",
    catalogLangAll: "Dhammaan Luqadaha",
    catalogStatusLabel: "Helitaanka",
    catalogStatusAll: "Dhammaan Xaaladaha",
    catalogSortLabel: "U kala horreysii",
    catalogSortTitle: "Cinwaan (A–Z)",
    catalogSortAuthor: "Qoraa (A–Z)",
    catalogSortYearDesc: "Sanad (Ugu cusub)",
    catalogSortYearAsc: "Sanad (Ugu duqsan)",
    catalogResultCount: "Waxaa la muujinayaa {shown} ka mid ah {total} buug",
    catalogResultSingle: "Waxaa la helay 1 buug",
    catalogEmptyTitle: "Buug ku habboon lama helin",
    catalogEmptyDesc:
      "Isku day inaad beddesho shaandhada ama soo jeedi buuggan si shaqaaluhu u tixgeliyaan.",
    catalogSuggestBtn: "Soo jeedi buuggan",
    catalogLoadMore: "Soo Bandhig Buugaag Dheeraad ah",
    catalogShelf: "Khaannadda",
    catalogStatusAvailable: "Waa la heli karaa",
    catalogStatusBorrowed: "Waa la amaahday",
    catalogStatusReference: "Gudaha Lagu Akhriyo Kaliya",
    catalogViewDetails: "Eeg faahfaahinta",
    catalogModalRequest: "Codso buuggan",
    catalogModalClose: "Xir faahfaahinta buugga",

    catFiction: "Sheeko Faneed",
    catHistory: "Taariikh",
    catScience: "Saynis",
    catTechnology: "Tiknoolajiyad",
    catEducation: "Waxbarasho & Diyaarinta Imtixaanka",
    catChildren: "Carruurta",
    catReligion: "Diin",
    catReference: "Tixraac",
    catPolitics: "Siyaasadda & Dhaqaalaha",

    langAmharic: "Axmaari",
    langOromoo: "Afaan Oromoo",
    langSomali: "Soomaali",
    langTigrinya: "Tigrinya",
    langEnglish: "Ingiriisi",

    requestKicker: "Codsiyada Buugaagta",
    requestHeading: "Soo Jeedi ama Codso Buug",
    requestSubtitle:
      "Ma raadineysaa buug aan weli ku jirin khaannadahayaga ama ma rabtaa inaad buug u qabsato akhriska gudaha?",
    reqNameLabel: "Magacaaga",
    reqNamePlaceholder: "Magaca oo buuxa",
    reqContactLabel: "Iimeel ama Lambarka Taleefanka",
    reqContactPlaceholder: "email@example.com ama +251 9...",
    reqTypeLabel: "Nooca Codsiga",
    reqTypeSuggest: "Soo jeedi buug cusub",
    reqTypeRequest: "Codso buug jira",
    reqTitleLabel: "Cinwaanka Buugga",
    reqTitlePlaceholder: "Geli cinwaanka buugga",
    reqAuthorLabel: "Qoraaga (ikhtiyaari)",
    reqAuthorPlaceholder: "Magaca qoraaga",
    reqLangLabel: "Luqadda Buugga",
    reqCatLabel: "Qaybta",
    reqNotesLabel: "Sababta ama Faallo (ikhtiyaari)",
    reqNotesPlaceholder: "Daabacaadda, maadada, ama sababta uu buuggan u caawinayo akhristayaasha...",
    reqConsentLabel: "Waxaan oggolahay in shaqaalaha Maktabadda Emerta ila soo xiriiraan.",
    reqSubmitBtn: "Dir Codsiga Buugga",
    reqSendingBtn: "Waa la dirayaa...",
    reqSuccess:
      "Codsiga waa la diray! Tixraac #{ref}. Shaqaalaheenna waxay heleen codsigaaga wayna kula soo xiriiri doonaan.",
    errReqSubmit:
      "Codsigaaga lama diri karo hadda. Xogtaada waxaa lagu keydiyay qalabkan si aanay u lumin—fadlan cabbaar kaddib mar kale isku day.",
    errReqName: "Fadlan geli magacaaga (ugu yaraan 2 xaraf).",
    errReqContact: "Fadlan geli iimeel ama lambar taleefan oo sax ah.",
    errReqTitle: "Fadlan geli cinwaanka buugga.",
    errReqConsent: "Fadlan xaqiiji inaan kula soo xiriiri karno.",
    errSpamBlocked: "Codsiga waxaa xannibay hubinta spam-ka. Fadlan sug daqiiqad oo mar kale isku day.",

    hoursKicker: "Qorshee Booqashadaada",
    hoursHeading: "Saacadaha Shaqada",
    hoursIntro:
      "Waxay furan tahay Isniin ilaa Axad subaxdii ({open} – {lunchStart}) iyo galabtii ({lunchEnd} – {close}). Nasashada qadada waa {lunchStart} – {lunchEnd} maalin kasta.",
    statusOpenNow: "Hadda Waa Furan Tahay",
    statusClosed: "Waa Xiran Tahay",
    statusClosedHoliday: "Maanta Waa Xiran Tahay: {holiday}",
    detailMorningOpen: "Kalfadhiga subaxda · Waxay xirmaan {lunchStart}",
    detailAfternoonOpen: "Kalfadhiga galabta · Waxay xirmaan {close}",
    detailBeforeOpen: "Waxay maanta furmaysaa {open}",
    detailLunchBreak: "Nasashada qadada ({lunchStart} – {lunchEnd}) · Waxay dib u furmaysaa {lunchEnd}",
    detailAfterClose: "Maanta waa la xiray · Waxay berri furmaysaa {open}",
    detailHoliday: "Ciid guud · Waxay berri furmaysaa {open}",
    upcomingHolidayBanner: "Xiritaanka soo socda: {name}, {greg} ({eth})",
    upcomingClosuresTitle: "Xiritaanada Soo Socda",
    holidayConfirmNote:
      "Fadlan kala xaqiiji shaqaalaha Maktabadda Emerta ciidaha ay maktabaddu xirnaato.",
    hoursEveryDay: "Furan maalin kasta, Isniin ilaa Axad",
    hoursOpeningLabel: "Waqtiga furitaanka",
    hoursLunchLabel: "Nasashada qadada",
    hoursClosingLabel: "Waqtiga xiritaanka",
    hoursSessionsNote:
      "Kalfadhiga subaxda {morningStart} – {morningEnd}, kalfadhiga galabta {afternoonStart} – {afternoonEnd}",
    footerHoursLabel:
      "Maalin kasta furan (Isniin–Axad): {morningStart} – {morningEnd} & {afternoonStart} – {afternoonEnd}",
    contactHoursValue:
      "Isniin – Axad: {morningStart} – {morningEnd} & {afternoonStart} – {afternoonEnd}",

    eventsKicker: "Jadwalka Bulshada",
    eventsHeading: "Wararka & Dhacdooyinka",
    eventsSubtitle:
      "Aqoon-is-weydaarsiyo, kooxo akhris, diyaarinta imtixaannada, iyo ogeysiisyada Maktabadda Emerta.",
    tabUpcoming: "Soo Socda",
    tabPast: "Hore u Dhacay",
    tabNews: "Wararka",
    featuredBadge: "La Soo Xulay",
    eventAddCalendar: "Ku dar Jadwalka (.ics)",
    eventShare: "Wadaag",
    eventCopied: "Xiriiriyaha waa la koobiyay!",
    eventRegister: "Faahfaahin / Isdiiwaangeli",
    eventsEmpty: "Ma jiraan dhacdooyin soo socda hadda. Mar dhow dib u soo eeg.",
    eventTypeEvent: "Dhacdo",
    eventTypeNews: "War",
    eventTypeWorkshop: "Aqoon-is-weydaarsi",
    eventTypeClub: "Kooxda Akhriska",
    eventTypeFair: "Carwada Buugaagta",
    eventTypeExam: "Diyaarinta Imtixaanka",

    addressKicker: "Na Hel",
    addressHeading: "Goobta & Tilmaamaha",
    addressLead:
      "Waxay ku taal Waddada Sabiyan ee Diridhaba, daqiiqado u jirta Jaamacadda Diridhaba. Isticmaal Plus Code-ka hoose.",
    labelPlusCode: "Plus Code",
    labelStreet: "Waddada & Astaanta",
    valueStreet: "Waddada Sabiyan, agagaarka Jaamacadda Diridhaba",
    labelCity: "Magaalada & Dalka",
    valueCity: "Diridhaba, Itoobiya",
    getDirections: "Hel Tilmaamaha",
    openInMaps: "Ka fur Google Maps",
    mapUnavailable: "Khariidadda lama heli karo. Plus Code: JR5Q+X6W, Dire Dawa",

    historyKicker: "Sheekadeena",
    historyHeading: "Asalka & Dhaxalka",
    history1Title: "Waxaa Lagu Dhisay Dakhliga “Medemer”",
    history1Desc:
      "Maktabadda Emerta waxaa lagu dhisay lacag laga ururiyey iibka buugga “Medemer” ee uu qoray Ra'iisul Wasaare Dr. Abiy Axmed, taasoo dakhligii buugga u beddeshay maalgashi waxbarasho oo waara.",
    history2Title: "La Dhammeeyey 2017",
    history2Desc:
      "Waxaa laga dhisay Waddada Sabiyan agagaarka Jaamacadda Diridhaba, dhismahan laba dabaq ah wuxuu qaadaa in ka badan hal milyan oo buug iyo qolal akhris oo deggan.",
    history3Title: "Xarun u Adeegta Diridhaba",
    history3Desc:
      "Maanta Maktabadda Emerta waxay soo dhoweysaa ilaa 1,000 akhriste markiiba—iyadoo ardayda iyo cilmi-baarayaasha Diridhaba siisa aqoon bilaash ah.",
    historyQuote:
      "Iyadoo laga dhisay dakhliga buugga Ra'iisul Wasaare Dr. Abiy Axmed ee Medemer, Maktabadda Emerta waxay awoodda hal buug u beddeshay hoy waxbarasho oo jiilasha Diridhaba ah.",

    rulesKicker: "Anshaxa & Daryeelka",
    rulesHeading: "Shuruucda & Anshaxa Maktabadda",
    rulesSubtitle:
      "Tilmaamo fudud oo Maktabadda Emerta ka dhigaya mid deggan, nadiif ah, oo soo dhoweysa ilaa 1,000 akhriste maalin kasta.",
    rulesDoTitle: "Samee — Caadooyinka Wanaagsan",
    rulesDontTitle: "Ha Samayn — Fadlan Ka Fogow",
    ruleDoBadge: "Samee",
    ruleDontBadge: "Ha Samayn",

    testimonialsKicker: "Codka Bulshada",
    testimonialsHeading: "Waxay Akhristayaashu Yiraahdeen",
    testimonialsSubtitle:
      "Ardayda, cilmi-baarayaasha, iyo akhristayaasha joogtada ah oo la wadaagaya khibraddooda Maktabadda Emerta.",
    prevTestimonial: "Aragtida hore",
    nextTestimonial: "Aragtida xigta",

    faqKicker: "Hagaha Booqdayaasha",
    faqHeading: "Su'aalaha Inta Badan La Isweydiiyo",
    faqSubtitle:
      "Jawaabo degdeg ah oo ku saabsan gelitaanka, saacadaha shaqada, agabka waxbarashada, iyo booqashada Maktabadda Emerta.",
    faqOpenRequestForm: "Fur Foomka Codsiga Buugga",

    galleryKicker: "Gudaha & Dibadda",
    galleryHeading: "Sawirrada Dhismaha",
    gallerySubtitle:
      "Sahmi dhismaha dibadda, hoolalka akhriska, iyo goobaha waxbarashada ee Maktabadda Emerta.",

    contactKicker: "Nala Soo Xiriir",
    contactHeading: "Nala Soo Xiriir",
    contactLead:
      "Ma qabtaa su'aal ku saabsan qolalka waxbarashada, deeqaha buugaagta, ama booqashooyinka dugsiyada? Noo soo dir fariin.",
    contactLocLabel: "Goobta",
    contactHoursLabel: "Saacadaha",
    formNameLabel: "Magaca",
    formNamePlaceholder: "Magacaaga oo buuxa",
    formEmailLabel: "Iimeelka",
    formEmailPlaceholder: "you@example.com",
    formMessageLabel: "Fariinta",
    formMessagePlaceholder: "Qor su'aashaada ama fariintaada...",
    sendMessage: "Dir Fariinta",
    errContactName: "Fadlan geli magacaaga (ugu yaraan 2 xaraf).",
    errContactEmail: "Fadlan geli cinwaan iimeel oo sax ah.",
    errContactMessage: "Fariintu waa inay ahaataa ugu yaraan 10 xaraf.",
    errContactSubmit: "Fariintaada lama diri karo hadda. Fadlan cabbaar kaddib mar kale isku day.",
    contactSuccess: "Mahadsanid, {name}! Fariintaada waa la helay.",

    partnersKicker: "Bulshada & Taageerada",
    partnersHeading: "Bahwadaagta & Taageerayaasha",
    partnersSubtitle:
      "Hay'ado waxbarasho iyo bulsho oo iska kaashanaya xoojinta dhaqanka akhriska ee Diridhaba.",
    partnersCtaTitle: "Noqo Bahwadaag",
    partnersCtaDesc: "Kala shaqee Maktabadda Emerta barnaamijyada buugaagta iyo ardayda.",

    footerDesc: "Xarunta Aqoonta iyo Waxbarashada ee Waddada Sabiyan, Diridhaba, Itoobiya.",
    footerLinksTitle: "Xiriiriyeyaal Degdeg ah",
    footerPrivacyNote:
      "Waxaan isticmaalnaa xog-ururin ilaalisa asturnaanta oo aan isticmaalin cookies ama aan si gaar ah kuula socon.",
    footerTodayLabel: "Maanta Diridhaba: {date}",
    backToTop: "Ku laabo kor",
    introLiveWelcome: "Ku soo dhawoow Maktabadda Emerta",

    chatOpenLabel: "Fur kaaliyaha AI ee Maktabadda Emerta",
    chatCloseLabel: "Xir wada-sheekeysiga",
    chatClearLabel: "Nadiifi wada-sheekeysiga",
    chatTitle: "Kaaliyaha Maktabadda Emerta",
    chatSubtitle: "Wax kasta i weydii",
    chatGreeting:
      "Salaan! Waxaan ahay kaaliyaha Maktabadda Emerta. Wax kasta i weydii: caawinta waxbarashada, shaqo-guri, su'aalo guud, ama saacadaha, tilmaanta iyo shuruucda maktabadda.",
    chatInputPlaceholder: "Wax kasta weydii...",
    chatSendLabel: "Dir fariinta",
    chatTypingLabel: "Kaaliyuhu wuu qorayaa...",
    chatDisclaimer: "AI wuu khaldami karaa. Fadlan hubi xogta muhiimka ah, faahfaahinta maktabaddana kala xaqiiji shaqaalaha.",
    chatErrorGeneric: "Waan ka xumahay, hadda jawaab lama heli karo. Fadlan mar kale isku day ama isticmaal qaybta Nala Soo Xiriir ee hoose.",
    chatErrorTooLong: "Fadlan ka dhig fariintaada wax ka yar 500 xaraf.",
    chatErrorRateLimit: "Fariimo badan ayaa la diray hadda. Fadlan sug daqiiqad oo mar kale isku day.",
    chatErrorNotConfigured:
      "Kaaliyuhu si ku-meel-gaar ah uma shaqaynayo (habaynta server-ka ayaa maqan). Fadlan isticmaal qaybta Nala Soo Xiriir ee hoose.",
    chatErrorNetwork: "Cilad shabakad — lama gaari karo kaaliyaha. Fadlan hubi khadkaaga oo mar kale isku day.",
    chatChipHours: "Waa maxay saacadaha furitaanka?",
    chatChipFind: "Sideen ku helaa maktabadda?",
    chatChipHomework: "Iga caawi shaqo-gurigayga",
    chatChipExplain: "Wax si fudud ii sharax",
    chatChipRecommend: "Ii soo jeedi buugaag la akhriyo",
    chatChipStudyPlan: "Ii samee qorshe waxbarasho",
    chatStarterHomework: "Iga caawi shaqo-gurigayga ku saabsan: ",
    chatStarterExplain: "Si fudud ii sharax: ",
    chatStarterStudyPlan: "Ii samee qorshe waxbarasho oo ku saabsan: "
  }
};

export const SUPPORTED_LANGS = ["en", "am", "om", "so"];

export const LANG_LABELS = {
  en: "English",
  am: "አማርኛ",
  om: "Afaan Oromoo",
  so: "Soomaali"
};
