/* ==========================================================================
   ETHIOPIAN & GREGORIAN CALENDAR UTILITIES (Africa/Nairobi UTC+3)
   ========================================================================== */

export const NAIROBI_TZ = "Africa/Nairobi";

export const ETH_MONTHS = {
  am: ["መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜን"],
  en: ["Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit", "Megabit", "Miazia", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"],
  om: ["Fuulbana", "Onkoloolessa", "Sadaasa", "Muddee", "Amajjii", "Guraandhala", "Bitootessa", "Ebla", "Caamsaa", "Waxabajjii", "Adoolessa", "Hagayya", "Qaammee"]
};

export const WEEKDAYS = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  am: ["እሁድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "አርብ", "ቅዳሜ"],
  om: ["Dilbata", "Wiixata", "Kibxata", "Roobii", "Kamiisa", "Jimaata", "Sanbata"]
};

export const GREG_MONTHS_LONG = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  am: ["ጃንዋሪ", "ፌብሩዋሪ", "ማርች", "ኤፕሪል", "ሜይ", "ጁን", "ጁላይ", "ኦገስት", "ሴፕቴምበር", "ኦክቶበር", "ኖቬምበር", "ዲሴምበር"],
  om: ["Amajjii", "Guraandhala", "Bitootessa", "Ebla", "Caamsaa", "Waxabajjii", "Adoolessa", "Hagayya", "Fuulbana", "Onkoloolessa", "Sadaasa", "Muddee"]
};

export const GREG_MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const ETHIOPIC_BASE_EPOCH = 1723856;

export function pad2(n) {
  return String(n).padStart(2, "0");
}

export function toIsoDate(y, m, d) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

export function gregorianToJdn(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

export function jdnToGregorian(jdn) {
  const l = jdn + 68569;
  const n = Math.floor((4 * l) / 146097);
  const l1 = l - Math.floor((146097 * n + 3) / 4);
  const i = Math.floor((4000 * (l1 + 1)) / 1461001);
  const l2 = l1 - Math.floor((1461 * i) / 4) + 31;
  const j = Math.floor((80 * l2) / 2447);
  const day = l2 - Math.floor((2447 * j) / 80);
  const l3 = Math.floor(j / 11);
  const month = j + 2 - 12 * l3;
  const year = 100 * (n - 49) + i + l3;
  return { year, month, day };
}

export function gregorianToEthiopianManual(gYear, gMonth, gDay) {
  const diff = gregorianToJdn(gYear, gMonth, gDay) - ETHIOPIC_BASE_EPOCH;
  const r = ((diff % 1461) + 1461) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  return {
    year: 4 * Math.floor(diff / 1461) + Math.floor(r / 365) - Math.floor(r / 1460),
    month: Math.floor(n / 30) + 1,
    day: (n % 30) + 1
  };
}

export function getNairobiNow(date = new Date()) {
  try {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: NAIROBI_TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      weekday: "short"
    });
    const parts = {};
    fmt.formatToParts(date).forEach((p) => {
      if (p.type !== "literal") parts[p.type] = p.value;
    });
    const wMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const year = Number(parts.year);
    const month = Number(parts.month);
    const day = Number(parts.day);
    return {
      year,
      month,
      day,
      hour: Number(parts.hour) % 24,
      minute: Number(parts.minute),
      second: Number(parts.second),
      dayOfWeek: wMap[parts.weekday] ?? date.getUTCDay(),
      isoDate: toIsoDate(year, month, day)
    };
  } catch {
    const d = new Date(date.getTime() + 3 * 3600 * 1000);
    const year = d.getUTCFullYear();
    const month = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    return {
      year,
      month,
      day,
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      second: d.getUTCSeconds(),
      dayOfWeek: d.getUTCDay(),
      isoDate: toIsoDate(year, month, day)
    };
  }
}

export function getEthiopianDateFor(date, gParts) {
  try {
    const fmt = new Intl.DateTimeFormat("am-ET-u-ca-ethiopic", {
      timeZone: NAIROBI_TZ,
      year: "numeric",
      month: "numeric",
      day: "numeric"
    });
    const cal = fmt.resolvedOptions().calendar;
    if (cal && cal.toLowerCase().includes("ethiopic")) {
      const parts = {};
      fmt.formatToParts(date).forEach((p) => {
        if (p.type !== "literal") parts[p.type] = p.value;
      });
      const year = parseInt(parts.year, 10);
      const month = parseInt(parts.month, 10);
      const day = parseInt(parts.day, 10);
      if (Number.isFinite(year) && year < gParts.year - 5 && month >= 1 && month <= 13 && day >= 1 && day <= 30) {
        return { year, month, day };
      }
    }
  } catch {
    /* fall back to manual calculation */
  }
  return gregorianToEthiopianManual(gParts.year, gParts.month, gParts.day);
}

export function formatGregorianFull(date, g, lang = "en") {
  if (lang === "so") {
    try {
      const fmt = new Intl.DateTimeFormat("so-SO", {
        timeZone: NAIROBI_TZ,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      if (fmt.resolvedOptions().locale.toLowerCase().startsWith("so")) {
        return fmt.format(date);
      }
    } catch {
      /* fall back to English */
    }
    return `${WEEKDAYS.en[g.dayOfWeek]}, ${GREG_MONTHS_LONG.en[g.month - 1]} ${g.day}, ${g.year}`;
  }
  const wdays = WEEKDAYS[lang] || WEEKDAYS.en;
  const months = GREG_MONTHS_LONG[lang] || GREG_MONTHS_LONG.en;
  return `${wdays[g.dayOfWeek]}, ${months[g.month - 1]} ${g.day}, ${g.year}`;
}

export function formatGregorianShort(y, m, d, includeYear = false, lang = "en") {
  if (lang === "so") {
    try {
      const dt = new Date(Date.UTC(y, m - 1, d, 9, 0, 0));
      const fmt = new Intl.DateTimeFormat(
        "so-SO",
        includeYear
          ? { timeZone: NAIROBI_TZ, month: "short", day: "numeric", year: "numeric" }
          : { timeZone: NAIROBI_TZ, month: "short", day: "numeric" }
      );
      if (fmt.resolvedOptions().locale.toLowerCase().startsWith("so")) {
        return fmt.format(dt);
      }
    } catch {
      /* fall back to English */
    }
  }
  return includeYear ? `${GREG_MONTHS_SHORT[m - 1]} ${d}, ${y}` : `${GREG_MONTHS_SHORT[m - 1]} ${d}`;
}

export function formatDualDates(date = new Date(), lang = "en") {
  const g = getNairobiNow(date);
  const e = getEthiopianDateFor(date, g);
  const gregStr = formatGregorianFull(date, g, lang);
  // For Somali ("so") as well as Amharic/English, display Ethiopian date with Amharic month names
  const ethMonthList = lang === "om" ? ETH_MONTHS.om : ETH_MONTHS.am;
  const ethWeekday = lang === "om" ? WEEKDAYS.om[g.dayOfWeek] : WEEKDAYS.am[g.dayOfWeek];
  const ethSuffix = lang === "om" ? "B.I." : "ዓ.ም";
  const ethStr = `${ethWeekday} ${ethMonthList[e.month - 1]} ${e.day}, ${e.year} ${ethSuffix}`;
  return { g, e, gregStr, ethStr };
}

export function getEthMonthName(ethMonth, lang = "en") {
  const list = lang === "om" ? ETH_MONTHS.om : lang === "am" || lang === "so" ? ETH_MONTHS.am : ETH_MONTHS.en;
  return list[ethMonth - 1] || ETH_MONTHS.en[ethMonth - 1] || "";
}

export function formatEventDualDate(isoStr, lang = "en") {
  const [y, m, d] = isoStr.split("-").map(Number);
  const e = gregorianToEthiopianManual(y, m, d);
  const ethM = getEthMonthName(e.month, lang);
  return `${formatGregorianShort(y, m, d, true, lang)} · ${ethM} ${e.day}, ${e.year}`;
}
