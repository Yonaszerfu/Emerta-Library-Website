import { CONTENT } from "./content.js";
import { EVENTS } from "./events.js";
import { PARTNERS } from "./partners.js";
import { LIBRARY_HOURS, formatTimeLocalized, interpolateTemplate } from "../utils/openingHours.js";

const hoursVars = {
  open: formatTimeLocalized(LIBRARY_HOURS.openTime, "en"),
  lunchStart: formatTimeLocalized(LIBRARY_HOURS.lunchStart, "en"),
  lunchEnd: formatTimeLocalized(LIBRARY_HOURS.lunchEnd, "en"),
  close: formatTimeLocalized(LIBRARY_HOURS.closeTime, "en")
};

export const CORE_KNOWLEDGE = [
  "Library Name: Emerta Library (እመርታ ቤተ መጽሐፍት).",
  "Location: Sabiyan Road, near Dire Dawa University, Dire Dawa, Ethiopia (Google Maps Plus Code: JR5Q+X6W, Dire Dawa).",
  `Opening Hours (Africa/Nairobi, UTC+3): Open Monday–Sunday, morning ${hoursVars.open} – ${hoursVars.lunchStart}, closed ${hoursVars.lunchStart} – ${hoursVars.lunchEnd} for lunch, afternoon ${hoursVars.lunchEnd} – ${hoursVars.close}. Closed on observed public holidays.`
].join("\n");

const holidaysText = (CONTENT.holidays || [])
  .filter((h) => h.enabled !== false)
  .map((h) => {
    if (h.type === "fixed") {
      const cal = h.calendar === "ethiopian" ? "Ethiopian calendar" : "Gregorian calendar";
      return `- ${h.name.en} (${cal}, month ${h.month}, day ${h.day})`;
    }
    return `- ${h.name.en} (movable dates: ${(h.dates || []).join(", ")})`;
  })
  .join("\n");

const rulesText = (CONTENT.rules || [])
  .map((r) => `- [${r.category === "dont" ? "Don't" : "Do"}] ${r.title.en}: ${r.desc.en}`)
  .join("\n");

const faqText = (CONTENT.faqs || [])
  .map((f) => `Q: ${f.question.en}\nA: ${interpolateTemplate(f.answer.en, hoursVars)}`)
  .join("\n\n");

const eventsText = (EVENTS || [])
  .map(
    (ev) =>
      `- ${ev.title.en} (${ev.type}, ${ev.date}${ev.endDate ? ` to ${ev.endDate}` : ""}${ev.time ? `, ${ev.time}` : ""}, Location: ${ev.location.en}): ${ev.description.en}`
  )
  .join("\n");

const partnersText = (PARTNERS || [])
  .filter((p) => !p.isPlaceholderCta)
  .map((p) => `- ${p.name.en}: ${p.description.en}`)
  .join("\n");

export const KNOWLEDGE_ENTRIES = [
  {
    id: "hours",
    topic: "Opening Hours & Lunch Break",
    keywords: [
      "open", "hours", "time", "schedule", "close", "closed", "lunch", "morning", "afternoon", "weekend", "sunday", "saturday", "monday", "today",
      "ሰዓት", "የሥራ ሰዓት", "ክፍት", "ዝግ", "ምሳ", "እረፍት", "ቅዳሜ", "እሁድ", "ጠዋት", "ከሰዓት",
      "sa'aatii", "banaa", "cufaa", "laaqana", "boqonnaa", "sanbata", "dilbata", "wiixata", "ganama",
      "saacado", "saacadaha", "furan", "xiran", "qado", "nasasho", "subax", "galab", "axad", "isniin"
    ],
    content: `Open Monday through Sunday (7 days a week, except observed public holidays) in Africa/Nairobi time (UTC+3):
- Morning session: ${hoursVars.open} – ${hoursVars.lunchStart}
- Daily lunch break (closed): ${hoursVars.lunchStart} – ${hoursVars.lunchEnd}
- Afternoon session: ${hoursVars.lunchEnd} – ${hoursVars.close}
The live Open/Closed status badge on the website tracks current Nairobi time and observed holidays.`
  },
  {
    id: "holidays",
    topic: "Observed Public Holidays & Closures",
    keywords: [
      "holiday", "holidays", "closure", "closures", "enkutatash", "meskel", "genna", "timkat", "adwa", "eid", "fasika", "easter", "mawlid", "labour", "patriots",
      "በዓል", "በዓላት", "ዝግ", "እንቁጣጣሽ", "መስቀል", "ገና", "ጥምቀት", "ዓድዋ", "ፋሲካ", "ኢድ", "መውሊድ",
      "ayyaana", "ayyaanota", "cufiinsa", "inquxaaxaash", "masqala", "gannaa", "faasikaa", "iid", "mawliida",
      "ciid", "ciidaha", "xiritaan", "enkutatash", "fasika", "ciid al-fitr", "ciid al-adha"
    ],
    content: `Emerta Library closes on observed Ethiopian and Gregorian public holidays listed on the site:\n${holidaysText}`
  },
  {
    id: "location",
    topic: "Location & Directions",
    keywords: [
      "where", "location", "address", "directions", "map", "sabiyan", "university", "ddu", "dire dawa", "plus code", "jr5q", "find",
      "አድራሻ", "የት", "ሳቢያን", "ዩኒቨርሲቲ", "ድሬዳዋ", "ካርታ", "አቅጣጫ",
      "eessa", "teessoo", "argama", "daandii", "saabiyaan", "yuunivarsiitii", "dirree dhawaa", "kaappii",
      "xaggee", "goobta", "cinwaan", "tilmaan", "waddada", "sabiyan", "jaamacadda", "diridhaba", "khariidad"
    ],
    content: `Located on Sabiyan Road in Dire Dawa, Ethiopia, near Dire Dawa University.
- Google Maps Plus Code: JR5Q+X6W, Dire Dawa.
- The Location & Directions section (#address) includes an embedded Google Map and "Get Directions" / "Open in Google Maps" links.`
  },
  {
    id: "services",
    topic: "Services & Facilities",
    keywords: [
      "service", "services", "facility", "facilities", "study", "space", "quiet", "desk", "table", "laptop", "books", "million", "languages", "catalog", "search",
      "አገልግሎት", "አገልግሎቶች", "ጥናት", "ንባብ", "ቦታ", "ጠረጴዛ", "ላፕቶፕ", "መጻሕፍት", "ካታሎግ",
      "tajaajila", "tajaajiloota", "qo'annoo", "dubbisaa", "minjaala", "laaptooppii", "kitaabota", "kaataalogii",
      "adeeg", "adeegyada", "waxbarasho", "akhris", "miis", "laabtoob", "buugaag", "kaataloog"
    ],
    content: `- Reading Space for Students: Dedicated desks, wide reading tables, and bright study zones for university and high school students.
- Over 1 Million Books: More than 1,000,000 volumes spanning academic textbooks, literature, reference works, and multilingual publications (Amharic, Afaan Oromoo, Somali, Tigrinya, English).
- Quiet Study Environment: Acoustically calm reading rooms across two floors; visitors may bring personal notebooks, textbooks, and muted laptops.
- Capacity: Up to 1,000 readers across its quiet study wings and reading rooms.
- Website Catalog Search (#catalog): A sample collection searchable by title, author, category, language, and status (exact current shelf availability must be confirmed with staff).`
  },
  {
    id: "membership",
    topic: "Membership, Access & Registration",
    keywords: [
      "free", "cost", "fee", "price", "pay", "member", "membership", "card", "register", "registration", "id", "student id", "kebele", "check-in",
      "ነፃ", "ክፍያ", "ዋጋ", "አባልነት", "ካርድ", "መታወቂያ", "መመዝገብ",
      "bilisa", "kaffaltii", "gatii", "miseensummaa", "waraqaa eenyummaa", "galmaa'uu",
      "bilaash", "qiimo", "lacag", "xubinimo", "kaadh", "aqoonsi", "isdiiwaangelin"
    ],
    content: `- Free Public Access: Emerta Library is a public library serving Dire Dawa and provides free access to its reading halls and in-house book collections for students and residents.
- ID & Check-in: Visitors are encouraged to carry a valid student ID or national/kebele ID for check-in at reception, especially when requesting reference materials.
- Not listed on the site: Specific membership card application procedures or any card/registration fees are not stated on the site; ask staff via the Contact section (#contact).`
  },
  {
    id: "borrowing-rules",
    topic: "Borrowing Policy & Reading-Room Rules",
    keywords: [
      "borrow", "loan", "take home", "return", "fine", "fines", "rule", "rules", "etiquette", "silence", "quiet", "phone", "call", "food", "drink", "water", "bag", "clean", "damage",
      "መዋስ", "ውሰት", "ደንብ", "ደንቦች", "ጸጥታ", "ስልክ", "ምግብ", "መጠጥ", "ንጽሕና", "ቅጣት",
      "ergifachuu", "seera", "seerota", "callisa", "bilbila", "nyaata", "dhugaatii", "qulqullina", "adabbii",
      "amaahasho", "amaahan", "shuruuc", "shuruucda", "aamusnaan", "taleefan", "cunto", "cabitaan", "nadaafad", "ganaax"
    ],
    content: `- Borrowing Policy: Most titles are read inside the library's reading halls so all visitors can share collections; select items may have borrowing policies (confirm with staff or check catalog status). Loan duration and overdue fine amounts are not listed on the site.
- Library Rules & Etiquette (note: marked on the site as sample guidelines to confirm with administration):
${rulesText}`
  },
  {
    id: "book-request",
    topic: "Suggesting or Requesting a Book",
    keywords: [
      "request", "suggest", "suggestion", "recommend", "missing book", "reserve", "form", "order", "new book",
      "መጠየቅ", "ጥያቄ", "መጠቆም", "ጥቆማ", "ቅጽ", "አዲስ መጽሐፍ",
      "gaafachuu", "gaaffii", "yaada", "unka", "kitaaba haaraa",
      "codso", "codsi", "soo jeedi", "foom", "buug cusub"
    ],
    content: `Visitors can use the "Suggest or Request a Book" form (#book-request) on the website to suggest a new book for the library or request an existing title for in-library reading.
- Required fields: Your Name, Email or Phone Number, Request Type (suggest new / request existing), Book Title, and contact consent checkbox.
- Optional fields: Author, Book Language, Category, and Reason/Notes.
- On submission, the form assigns a reference number (#EMR-...) and emails the request to library staff.`
  },
  {
    id: "events",
    topic: "News & Events",
    keywords: [
      "event", "events", "news", "workshop", "club", "reading club", "exam", "book fair", "calendar", "upcoming", "past",
      "ዝግጅት", "ዝግጅቶች", "ዜና", "ሥልጠና", "ክበብ", "ፈተና",
      "sagantaa", "sagantaalee", "oduu", "leenjii", "kilabii", "qormaata",
      "dhacdo", "dhacdooyinka", "war", "aqoon-is-weydaarsi", "imtixaan"
    ],
    content: `The News & Events section (#events) lists Upcoming, Past, and News items (marked on the site as sample placeholders):
${eventsText}`
  },
  {
    id: "building-gallery",
    topic: "Building Architecture & Gallery",
    keywords: [
      "building", "architecture", "story", "stories", "floor", "floors", "capacity", "1000", "2017", "gallery", "photo", "photos", "facade", "entrance", "plaza", "pillars", "evening",
      "ሕንፃ", "ፎቅ", "አቅም", "ስዕል", "ስዕሎች", "ፎቶ", "መግቢያ",
      "gamoo", "fooqii", "dandeettii", "suuraa", "suuraalee", "ijaarsa",
      "dhisme", "dabaq", "qaad", "sawir", "sawirrada", "albaab"
    ],
    content: `- Architecture: A spacious 2-story public library building completed in 2017 with clean geometry, tall white arches, decorative heritage frieze, multilingual entrance pillars, paved plaza, and abundant natural daylight.
- Capacity: Accommodates hundreds of users at once and serves up to 1,000 readers across its quiet reading halls and study wings.
- Architectural Gallery (#gallery): Displays 4 photos — Main Exterior Facade, Entrance Gate & Plaza, Multilingual Entrance Pillars, and Evening Illuminated View.`
  },
  {
    id: "history",
    topic: "History & Origin (Medemer)",
    keywords: [
      "history", "origin", "legacy", "medemer", "abiy", "abiy ahmed", "funded", "built", "who built", "started", "when",
      "ታሪክ", "መደመር", "አብይ", "መቼ", "ተገነባ", "ገቢ",
      "seenaa", "madaamar", "abiy", "yoom", "ijaarame", "galii",
      "taariikh", "medemer", "abiy", "goorma", "la dhisay", "dakhli"
    ],
    content: `- Funded by "Medemer": Emerta Library was built using funds collected from the sale of the book "Medemer", written by Prime Minister Dr. Abiy Ahmed.
- Completed in 2017 on Sabiyan Road near Dire Dawa University.
- Serves as an accessible civic hub in Dire Dawa welcoming up to 1,000 readers with free access to knowledge.`
  },
  {
    id: "faq",
    topic: "Frequently Asked Questions (FAQ)",
    keywords: [
      "faq", "question", "questions", "free", "id", "borrow", "laptop", "capacity", "how many", "contact",
      "ጥያቄ", "ጥያቄዎች", "ላፕቶፕ", "ስንት", "ነፃ",
      "gaaffii", "gaaffilee", "laaptooppii", "meeqa", "bilisa",
      "su'aal", "su'aalo", "su'aalaha", "laabtoob", "immisa", "bilaash"
    ],
    content: `Visitor Guide FAQs (note: marked on the site to verify with library administration):\n${faqText}`
  },
  {
    id: "partners",
    topic: "Partners & Supporters",
    keywords: [
      "partner", "partners", "supporter", "supporters", "collaborate", "donate", "donation", "book drive", "school", "administration",
      "አጋር", "አጋሮች", "ደጋፊ", "ልገሳ", "ትብብር",
      "michuu", "michoota", "deeggartoota", "arjooma",
      "bahwadaag", "taageerayaasha", "deeq", "wada-shaqeyn"
    ],
    content: `Sample community and academic partners listed in the Partners section (#partners):\n${partnersText}\nOrganizations interested in partnering on book drives or student programs can reach out via the Contact section (#contact).`
  },
  {
    id: "contact",
    topic: "Contacting Library Staff",
    keywords: [
      "contact", "email", "phone", "call", "number", "message", "staff", "help", "visit", "school visit", "donate", "membership inquiry",
      "ያግኙን", "መልዕክት", "ኢሜይል", "ስልክ", "ቁጥር", "ሠራተኞች",
      "quunnamuu", "quunnamaa", "ergaa", "imeelii", "bilbila", "hojjettoota",
      "xiriir", "fariin", "iimeel", "taleefan", "lambar", "shaqaale"
    ],
    content: `Visitors can contact library staff for questions about study rooms, book donations, school visits, or memberships using the Contact Us form (#contact) on the website (requires Name, Email, and Message).
- Note: A direct public phone number or public email address is not displayed on the site.`
  }
];

export function selectRelevantEntries(query, limit = 5) {
  const normalizedQuery = String(query || "").toLowerCase().trim();
  const tokens = normalizedQuery
    .split(/[\s,.;:!?'"()\-/\\|]+/)
    .filter((token) => token.length >= 2);

  const scored = KNOWLEDGE_ENTRIES.map((entry, idx) => {
    let score = 0;

    if (normalizedQuery) {
      for (const rawKw of entry.keywords) {
        const kw = rawKw.toLowerCase();
        if (normalizedQuery.includes(kw)) {
          score += 3;
        } else if (
          tokens.some(
            (tok) => tok.length >= 3 && (kw.includes(tok) || (kw.length >= 3 && tok.includes(kw)))
          )
        ) {
          score += 1;
        }
      }

      const topicWords = entry.topic.toLowerCase().split(/\s+/);
      for (const tok of tokens) {
        if (tok.length >= 3 && topicWords.some((w) => w.includes(tok))) {
          score += 1;
        }
      }
    }

    return { entry, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);

  const matched = scored.filter((item) => item.score > 0).slice(0, limit).map((item) => item.entry);
  if (matched.length > 0) {
    return matched;
  }

  // Fallback compact default topics when no specific keywords match (e.g. a greeting)
  const defaultIds = new Set(["services", "membership", "borrowing-rules", "book-request", "contact"]);
  return KNOWLEDGE_ENTRIES.filter((entry) => defaultIds.has(entry.id)).slice(0, limit);
}

export function buildKnowledgeContext(messages = []) {
  const userQueries = (Array.isArray(messages) ? messages : [])
    .filter((m) => m?.role === "user" && typeof m?.text === "string")
    .slice(-2)
    .map((m) => m.text);

  const query = userQueries.join(" ");
  const selected = selectRelevantEntries(query, 5);
  const entriesText = selected.map((e) => `### ${e.topic}\n${e.content}`).join("\n\n");

  return `CORE LIBRARY FACTS:\n${CORE_KNOWLEDGE}\n\nRELEVANT KNOWLEDGE ENTRIES:\n${entriesText}`;
}
