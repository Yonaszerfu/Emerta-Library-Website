/* ==========================================================================
   CATALOG UNICODE SEARCH, FILTERING & HIGHLIGHTING UTILITIES
   ========================================================================== */

export const CATEGORY_KEYS = [
  ["Fiction", "catFiction"],
  ["History", "catHistory"],
  ["Science", "catScience"],
  ["Technology", "catTechnology"],
  ["Education and Exam Prep", "catEducation"],
  ["Children", "catChildren"],
  ["Religion", "catReligion"],
  ["Reference", "catReference"],
  ["Politics and Economics", "catPolitics"]
];

export const BOOK_LANG_KEYS = [
  ["Amharic", "langAmharic"],
  ["Afaan Oromoo", "langOromoo"],
  ["Somali", "langSomali"],
  ["Tigrinya", "langTigrinya"],
  ["English", "langEnglish"]
];

export function normStr(str) {
  return String(str || "").normalize("NFC").toLocaleLowerCase();
}

export function splitHighlightParts(text, rawQuery) {
  const str = String(text || "");
  const q = String(rawQuery || "").trim().normalize("NFC");
  if (!q) return [{ text: str, match: false }];

  const normText = str.normalize("NFC");
  const lowerText = normText.toLocaleLowerCase();
  const lowerQ = q.toLocaleLowerCase();
  const parts = [];
  let idx = 0;
  let pos = lowerText.indexOf(lowerQ);

  if (pos === -1) return [{ text: str, match: false }];

  while (pos !== -1) {
    if (pos > idx) parts.push({ text: normText.slice(idx, pos), match: false });
    parts.push({ text: normText.slice(pos, pos + q.length), match: true });
    idx = pos + q.length;
    pos = lowerText.indexOf(lowerQ, idx);
  }
  if (idx < normText.length) parts.push({ text: normText.slice(idx), match: false });
  return parts;
}

export function getCategoryKey(category) {
  const found = CATEGORY_KEYS.find(([val]) => val === category);
  return found ? found[1] : null;
}

export function getBookLangKey(lang) {
  const found = BOOK_LANG_KEYS.find(([val]) => val === lang);
  return found ? found[1] : null;
}

export function filterAndSortBooks(books, state, currentLang, t) {
  const q = normStr(state.query).trim();
  const filtered = books.filter((book) => {
    if (state.category !== "all" && book.category !== state.category) return false;
    if (state.language !== "all" && book.language !== state.language) return false;
    if (state.status !== "all" && book.status !== state.status) return false;
    if (!q) return true;
    const catKey = getCategoryKey(book.category);
    const catTranslated = catKey ? t(catKey) : book.category;
    const haystack = `${normStr(book.title)} ${normStr(book.author)} ${normStr(book.category)} ${normStr(catTranslated)}`;
    return haystack.includes(q);
  });

  const collatorLocale = currentLang === "am" ? "am" : "en";
  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (state.sort === "author") {
      return a.author.normalize("NFC").localeCompare(b.author.normalize("NFC"), collatorLocale, { sensitivity: "base" });
    }
    if (state.sort === "year-desc") return b.year - a.year;
    if (state.sort === "year-asc") return a.year - b.year;
    return a.title.normalize("NFC").localeCompare(b.title.normalize("NFC"), collatorLocale, { sensitivity: "base" });
  });
  return sorted;
}
