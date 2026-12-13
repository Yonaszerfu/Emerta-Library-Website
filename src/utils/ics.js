import { gregorianToJdn, jdnToGregorian, pad2 } from "./ethiopianDate.js";
import { track } from "./analytics.js";

export function downloadEventIcs(ev, lang = "en") {
  const title = ev.title[lang] || ev.title.en;
  const desc = ev.description[lang] || ev.description.en;
  const loc = ev.location[lang] || ev.location.en;
  const dtStart = ev.date.replace(/-/g, "");
  const endIso = ev.endDate || ev.date;
  const [ey, em, ed] = endIso.split("-").map(Number);
  const nextGreg = jdnToGregorian(gregorianToJdn(ey, em, ed) + 1);
  const dtEnd = `${nextGreg.year}${pad2(nextGreg.month)}${pad2(nextGreg.day)}`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Emerta Library//Dire Dawa//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@emertalibrary`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${desc}`,
    `LOCATION:${loc}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ev.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  track("event_add_to_calendar", { id: ev.id });
}
