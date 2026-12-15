import { CONTENT } from "./content.js";
import { EVENTS } from "./events.js";
import { LIBRARY_HOURS, formatTimeLocalized, interpolateTemplate } from "../utils/openingHours.js";

function buildKnowledgeBase() {
  const hoursVars = {
    open: formatTimeLocalized(LIBRARY_HOURS.openTime, "en"),
    lunchStart: formatTimeLocalized(LIBRARY_HOURS.lunchStart, "en"),
    lunchEnd: formatTimeLocalized(LIBRARY_HOURS.lunchEnd, "en"),
    close: formatTimeLocalized(LIBRARY_HOURS.closeTime, "en")
  };

  const rulesText = (CONTENT.rules || [])
    .map((r) => `- [${r.category === "dont" ? "Don't" : "Do"}] ${r.title.en}: ${r.desc.en}`)
    .join("\n");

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

  const faqText = (CONTENT.faqs || [])
    .map((f) => `Q: ${f.question.en}\nA: ${interpolateTemplate(f.answer.en, hoursVars)}`)
    .join("\n\n");

  const eventsText = (EVENTS || [])
    .map(
      (ev) =>
        `- ${ev.title.en} (${ev.type}, ${ev.date}${ev.endDate ? ` to ${ev.endDate}` : ""}${ev.time ? `, ${ev.time}` : ""}, Location: ${ev.location.en}): ${ev.description.en}`
    )
    .join("\n");

  return `EMERTA LIBRARY (እመርታ ቤተ መጽሐፍት) — OFFICIAL SITE KNOWLEDGE BASE

OVERVIEW & HISTORY
- Name: Emerta Library (እመርታ ቤተ መጽሐፍት)
- Tagline: A Center of Knowledge and Learning
- Origin: Built using funds collected from the sale of the book "Medemer", written by Prime Minister Dr. Abiy Ahmed.
- Completed: 2017
- Building: Modern 2-story public library with clean geometry, natural daylight, quiet reading halls, and study wings.
- Collection size: Over 1,000,000 volumes spanning academic textbooks, literature, reference works, and multilingual publications (Amharic, Afaan Oromoo, Somali, Tigrinya, English).
- Capacity: Accommodates hundreds of users at a time and serves up to 1,000 readers.
- Cost / Access: Free public access to reading halls and in-house book collections for students and residents.

LOCATION & DIRECTIONS
- Street & Landmark: Sabiyan Road, near Dire Dawa University
- City & Country: Dire Dawa, Ethiopia
- Google Maps Plus Code: JR5Q+X6W, Dire Dawa
- Inquiries: Visitors can send messages via the Contact section on the website or request/suggest titles via the Suggest or Request a Book form on the website.

OPENING HOURS (Africa/Nairobi time, UTC+3)
- Days open: Monday through Sunday (7 days a week, except observed public holidays).
- Morning session: ${hoursVars.open} – ${hoursVars.lunchStart}
- Daily lunch break (closed): ${hoursVars.lunchStart} – ${hoursVars.lunchEnd}
- Afternoon session: ${hoursVars.lunchEnd} – ${hoursVars.close}

OBSERVED PUBLIC HOLIDAYS (CLOSED)
${holidaysText}

SERVICES & FACILITIES
- Reading Space for Students: Dedicated desks, wide reading tables, and bright study zones for university and high school students.
- Over 1 Million Books: Academic textbooks, literature, reference works, and multilingual publications.
- Quiet Study Environment: Acoustically calm reading rooms across two floors.
- Large Capacity: Two-level floor plan hosting up to 1,000 visitors.
- Online Catalog & Requests: Visitors can search a sample book catalog on the website (with availability indicators: Available, Borrowed, Reference Only), and submit book requests or suggestions via the online Book Request form. Exact current shelf availability must be confirmed with library staff.

LIBRARY RULES & ETIQUETTE
${rulesText}

FREQUENTLY ASKED QUESTIONS
${faqText}

NEWS & EVENTS (SAMPLE SCHEDULED LISTINGS ON SITE)
${eventsText}`;
}

export const LIBRARY_KNOWLEDGE = buildKnowledgeBase();
