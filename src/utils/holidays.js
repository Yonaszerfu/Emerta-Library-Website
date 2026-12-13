import { CONTENT } from "../data/content.js";
import { gregorianToEthiopianManual, gregorianToJdn, jdnToGregorian, toIsoDate } from "./ethiopianDate.js";

export function matchHolidayForDate(g, e, holidays = CONTENT.holidays || []) {
  const enabled = holidays.filter((h) => h.enabled !== false);
  const iso = toIsoDate(g.year, g.month, g.day);
  for (const h of enabled) {
    if (h.type === "fixed" && h.calendar === "ethiopian" && e.month === h.month && e.day === h.day) return h;
    if (h.type === "fixed" && h.calendar === "gregorian" && g.month === h.month && g.day === h.day) return h;
    if (h.type === "movable" && Array.isArray(h.dates) && h.dates.includes(iso)) return h;
  }
  return null;
}

export function findUpcomingHolidays(startGreg, count = 3, holidays = CONTENT.holidays || []) {
  const startJdn = gregorianToJdn(startGreg.year, startGreg.month, startGreg.day);
  const out = [];
  for (let offset = 1; offset <= 366 && out.length < count; offset++) {
    const g = jdnToGregorian(startJdn + offset);
    const e = gregorianToEthiopianManual(g.year, g.month, g.day);
    const holiday = matchHolidayForDate(g, e, holidays);
    if (holiday) out.push({ holiday, g, e, daysAway: offset });
  }
  return out;
}
