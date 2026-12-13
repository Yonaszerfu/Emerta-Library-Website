/* ==========================================================================
   LIBRARY OPENING HOURS SETTINGS (Edit here to change hours site-wide)
   - Use 24-hour "HH:MM" strings in Africa/Nairobi time (UTC+3).
   - The OpeningHours card, live Open/Closed badge & helper messages, Contact,
     Footer, FAQ opening-hours answer, and SEO JSON-LD all read from here.
   ========================================================================== */

export const LIBRARY_HOURS = {
  openTime: "08:00",
  lunchStart: "12:00",
  lunchEnd: "14:00",
  closeTime: "18:00"
};

export function parseTimeMinutes(hhmm) {
  const [h, m] = String(hhmm).split(":").map(Number);
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
}

export function formatTimeLocalized(hhmm, lang = "en") {
  const [h, m] = String(hhmm).split(":").map(Number);
  const localeMap = { en: "en-US", am: "am-ET", om: "om-ET", so: "so-SO" };
  try {
    const ref = new Date(Date.UTC(2026, 0, 1, h, m, 0));
    const fmt = new Intl.DateTimeFormat(localeMap[lang] || "en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC"
    });
    return fmt.format(ref);
  } catch {
    const suffix = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }
}

export function getFormattedHoursVars(lang = "en") {
  const open = formatTimeLocalized(LIBRARY_HOURS.openTime, lang);
  const lunchStart = formatTimeLocalized(LIBRARY_HOURS.lunchStart, lang);
  const lunchEnd = formatTimeLocalized(LIBRARY_HOURS.lunchEnd, lang);
  const close = formatTimeLocalized(LIBRARY_HOURS.closeTime, lang);
  return {
    open,
    lunchStart,
    lunchEnd,
    close,
    morningStart: open,
    morningEnd: lunchStart,
    afternoonStart: lunchEnd,
    afternoonEnd: close
  };
}

export function interpolateTemplate(str, vars = {}) {
  let out = String(str || "");
  Object.keys(vars).forEach((k) => {
    out = out.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
  });
  return out;
}

export function evaluateLiveStatus(gNow, todayHoliday) {
  if (todayHoliday) {
    return { isOpen: false, stateKey: "holiday" };
  }
  const mins = gNow.hour * 60 + gNow.minute;
  const openMins = parseTimeMinutes(LIBRARY_HOURS.openTime);
  const lunchStartMins = parseTimeMinutes(LIBRARY_HOURS.lunchStart);
  const lunchEndMins = parseTimeMinutes(LIBRARY_HOURS.lunchEnd);
  const closeMins = parseTimeMinutes(LIBRARY_HOURS.closeTime);

  const inMorning = mins >= openMins && mins < lunchStartMins;
  const inAfternoon = mins >= lunchEndMins && mins < closeMins;
  const isOpen = inMorning || inAfternoon;

  let detailKey = "detailAfterClose";
  if (inMorning) detailKey = "detailMorningOpen";
  else if (inAfternoon) detailKey = "detailAfternoonOpen";
  else if (mins < openMins) detailKey = "detailBeforeOpen";
  else if (mins < lunchEndMins) detailKey = "detailLunchBreak";

  return { isOpen, detailKey };
}
