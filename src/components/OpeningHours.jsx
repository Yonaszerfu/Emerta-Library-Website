import { useMemo } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useNow } from "../hooks/useNow.js";
import { useInView } from "../hooks/useInView.js";
import {
  formatDualDates,
  formatGregorianShort,
  getEthMonthName
} from "../utils/ethiopianDate.js";
import { findUpcomingHolidays, matchHolidayForDate } from "../utils/holidays.js";
import {
  LIBRARY_HOURS,
  evaluateLiveStatus,
  getFormattedHoursVars
} from "../utils/openingHours.js";
import "./OpeningHours.css";

export default function OpeningHours() {
  const { language, t } = useLanguage();
  const now = useNow(60000);
  const [introRef, introVisible] = useInView({ threshold: 0.1 });
  const [cardRef, cardVisible] = useInView({ threshold: 0.1 });

  const hoursVars = useMemo(() => getFormattedHoursVars(language), [language]);
  const { g, e } = useMemo(() => formatDualDates(now, language), [now, language]);
  const todayHoliday = useMemo(() => matchHolidayForDate(g, e), [g, e]);
  const upcoming = useMemo(() => findUpcomingHolidays(g, 3), [g]);
  const liveStatus = useMemo(() => evaluateLiveStatus(g, todayHoliday), [g, todayHoliday]);
  const soonHoliday = useMemo(() => upcoming.find((u) => u.daysAway <= 7), [upcoming]);

  const badgeText = todayHoliday
    ? t("statusClosedHoliday", { holiday: todayHoliday.name[language] || todayHoliday.name.en })
    : t(liveStatus.isOpen ? "statusOpenNow" : "statusClosed");

  const detailText = todayHoliday
    ? t("detailHoliday", hoursVars)
    : t(liveStatus.detailKey, hoursVars);

  const libraryJsonLd = useMemo(() => {
    const days = [
      "https://schema.org/Monday",
      "https://schema.org/Tuesday",
      "https://schema.org/Wednesday",
      "https://schema.org/Thursday",
      "https://schema.org/Friday",
      "https://schema.org/Saturday",
      "https://schema.org/Sunday"
    ];
    return {
      "@context": "https://schema.org",
      "@type": "Library",
      name: "Emerta Library (እመርታ ቤተ መጽሐፍት)",
      description: "Public library on Sabiyan Road near Dire Dawa University in Dire Dawa, Ethiopia.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sabiyan Road, near Dire Dawa University (Plus Code: JR5Q+X6W)",
        addressLocality: "Dire Dawa",
        addressCountry: "ET"
      },
      openingHours: `Mo-Su ${LIBRARY_HOURS.openTime}-${LIBRARY_HOURS.lunchStart}, ${LIBRARY_HOURS.lunchEnd}-${LIBRARY_HOURS.closeTime}`,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: days,
          opens: LIBRARY_HOURS.openTime,
          closes: LIBRARY_HOURS.lunchStart
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: days,
          opens: LIBRARY_HOURS.lunchEnd,
          closes: LIBRARY_HOURS.closeTime
        }
      ]
    };
  }, []);

  return (
    <section className="section surface--deep" id="hours" aria-labelledby="hours-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(libraryJsonLd) }}
      />
      <div className="container">
        <div className="hours-layout">
          <div ref={introRef} className={`hours-intro reveal${introVisible ? " is-visible" : ""}`}>
            <span className="section-kicker">{t("hoursKicker")}</span>
            <h2 className="section-title" id="hours-heading">
              {t("hoursHeading")}
            </h2>
            <p className="body-text">{t("hoursIntro", hoursVars)}</p>

            <div className={`live-status ${liveStatus.isOpen ? "is-open" : "is-closed"}`} aria-live="polite">
              <div className="live-status__header">
                <span className="status-dot" aria-hidden="true" />
                <span className="status-badge">{badgeText}</span>
              </div>
              <p className="live-status__detail">{detailText}</p>
            </div>

            {soonHoliday && (
              <div className="holiday-alert" role="status" aria-live="polite">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>
                  {t("upcomingHolidayBanner", {
                    name: soonHoliday.holiday.name[language] || soonHoliday.holiday.name.en,
                    greg: formatGregorianShort(soonHoliday.g.year, soonHoliday.g.month, soonHoliday.g.day, false, language),
                    eth: `${getEthMonthName(soonHoliday.e.month, language)} ${soonHoliday.e.day}`
                  })}
                </span>
              </div>
            )}

            {/* Confirm observed holidays with library administration */}
            <div className="upcoming-closures">
              <h3 className="upcoming-closures__title">{t("upcomingClosuresTitle")}</h3>
              <ul className="upcoming-closures__list">
                {upcoming.map((item) => (
                  <li className="upcoming-closures__item" key={`${item.holiday.id}-${item.daysAway}`}>
                    <span>{item.holiday.name[language] || item.holiday.name.en}</span>
                    <span className="upcoming-closures__date">
                      {`${formatGregorianShort(item.g.year, item.g.month, item.g.day, true, language)} (${getEthMonthName(item.e.month, language)} ${item.e.day})`}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="upcoming-closures__note">{t("holidayConfirmNote")}</p>
            </div>
          </div>

          <div ref={cardRef} className={`hours-schedule reveal${cardVisible ? " is-visible" : ""}`}>
            <p className="hours-schedule__lead">{t("hoursEveryDay")}</p>

            <div className="hours-card" aria-label={t("hoursHeading")}>
              <ul className="hours-schedule__list">
                <li className="hours-schedule__row">
                  <span className="hours-schedule__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                    </svg>
                  </span>
                  <span className="hours-schedule__label">{t("hoursOpeningLabel")}</span>
                  <span className="hours-schedule__value">{hoursVars.open}</span>
                </li>

                <li className="hours-schedule__row">
                  <span className="hours-schedule__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                      <line x1="6" y1="2" x2="6" y2="4" />
                      <line x1="10" y1="2" x2="10" y2="4" />
                      <line x1="14" y1="2" x2="14" y2="4" />
                    </svg>
                  </span>
                  <span className="hours-schedule__label">{t("hoursLunchLabel")}</span>
                  <span className="hours-schedule__value">
                    {hoursVars.lunchStart} – {hoursVars.lunchEnd}
                  </span>
                </li>

                <li className="hours-schedule__row">
                  <span className="hours-schedule__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                    </svg>
                  </span>
                  <span className="hours-schedule__label">{t("hoursClosingLabel")}</span>
                  <span className="hours-schedule__value">{hoursVars.close}</span>
                </li>
              </ul>
            </div>

            <p className="hours-schedule__sessions">{t("hoursSessionsNote", hoursVars)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
