import { useMemo, useState } from "react";
import { EVENTS } from "../data/events.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useNow } from "../hooks/useNow.js";
import { useInView } from "../hooks/useInView.js";
import {
  GREG_MONTHS_SHORT,
  formatEventDualDate,
  getNairobiNow
} from "../utils/ethiopianDate.js";
import { downloadEventIcs } from "../utils/ics.js";
import { track } from "../utils/analytics.js";
import "./NewsEvents.css";

const TYPE_KEY_MAP = {
  event: "eventTypeEvent",
  news: "eventTypeNews",
  workshop: "eventTypeWorkshop",
  "reading club": "eventTypeClub",
  "book fair": "eventTypeFair",
  "exam prep": "eventTypeExam"
};

export default function NewsEvents() {
  const { language, t } = useLanguage();
  const now = useNow(60000);
  const [headerRef, headerVisible] = useInView({ threshold: 0.1 });
  const [activeTab, setActiveTab] = useState("upcoming");
  const [copiedId, setCopiedId] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const todayIso = getNairobiNow(now).isoDate;

  const { upcoming, past, news } = useMemo(() => {
    const up = EVENTS.filter((ev) => ev.type !== "news" && (ev.endDate || ev.date) >= todayIso).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
    const pa = EVENTS.filter((ev) => ev.type !== "news" && (ev.endDate || ev.date) < todayIso).sort((a, b) =>
      b.date.localeCompare(a.date)
    );
    const nw = EVENTS.filter((ev) => ev.type === "news").sort((a, b) => b.date.localeCompare(a.date));
    return { upcoming: up, past: pa, news: nw };
  }, [todayIso]);

  const list = activeTab === "past" ? past : activeTab === "news" ? news : upcoming;
  const featured = activeTab === "upcoming" ? list.find((ev) => ev.featured) : null;
  const rest = featured ? list.filter((ev) => ev.id !== featured.id) : list;

  const eventsJsonLd = useMemo(
    () =>
      upcoming.map((ev) => ({
        "@context": "https://schema.org",
        "@type": "Event",
        name: ev.title.en,
        startDate: ev.date,
        endDate: ev.endDate || ev.date,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: ev.location.en,
          address: "Sabiyan Road, Dire Dawa, Ethiopia"
        },
        description: ev.description.en
      })),
    [upcoming]
  );

  const handleShare = (ev) => {
    const title = ev.title[language] || ev.title.en;
    const desc = ev.description[language] || ev.description.en;
    const shareUrl = `${window.location.origin}${window.location.pathname}#events`;
    track("event_share", { id: ev.id });
    if (navigator.share) {
      navigator.share({ title, text: desc, url: shareUrl }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard
        .writeText(`${title} — ${shareUrl}`)
        .then(() => {
          setCopiedId(ev.id);
          setTimeout(() => setCopiedId((prev) => (prev === ev.id ? null : prev)), 1800);
        })
        .catch(() => {});
    }
  };

  return (
    <section className="section surface--base" id="events" aria-labelledby="events-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header section-header--center reveal${headerVisible ? " is-visible" : ""}`}
        >
          <span className="section-kicker">{t("eventsKicker")}</span>
          <h2 className="section-title" id="events-heading">
            {t("eventsHeading")}
          </h2>
          <p className="section-subtitle">{t("eventsSubtitle")}</p>
        </div>

        <div className="tabs-bar" role="tablist" aria-label="Events and news filter">
          <button
            type="button"
            className={`tab-btn${activeTab === "upcoming" ? " is-active" : ""}`}
            role="tab"
            aria-selected={activeTab === "upcoming"}
            onClick={() => setActiveTab("upcoming")}
          >
            {t("tabUpcoming")}
          </button>
          <button
            type="button"
            className={`tab-btn${activeTab === "past" ? " is-active" : ""}`}
            role="tab"
            aria-selected={activeTab === "past"}
            onClick={() => setActiveTab("past")}
          >
            {t("tabPast")}
          </button>
          <button
            type="button"
            className={`tab-btn${activeTab === "news" ? " is-active" : ""}`}
            role="tab"
            aria-selected={activeTab === "news"}
            onClick={() => setActiveTab("news")}
          >
            {t("tabNews")}
          </button>
        </div>

        {featured && (
          <article className="event-featured hover-card">
            <div className="event-featured__img">
              {!failedImages[featured.id] ? (
                <img
                  src={featured.image}
                  width="800"
                  height="500"
                  alt={featured.title[language] || featured.title.en}
                  loading="lazy"
                  onError={() => setFailedImages((prev) => ({ ...prev, [featured.id]: true }))}
                />
              ) : (
                <div className="img-placeholder-fallback" aria-hidden="true">
                  {featured.image}
                </div>
              )}
            </div>
            <div>
              <span className="event-tag">
                {t("featuredBadge")} · {t(TYPE_KEY_MAP[featured.type] || "eventTypeEvent")}
              </span>
              <h3 className="event-card__title" style={{ fontSize: "1.35rem", marginBottom: "0.5rem" }}>
                {featured.title[language] || featured.title.en}
              </h3>
              <p className="body-text">{featured.description[language] || featured.description.en}</p>
              <div className="event-card__meta" style={{ marginBottom: "1rem" }}>
                <span>
                  {formatEventDualDate(featured.date, language)}
                  {featured.time ? ` · ${featured.time}` : ""}
                </span>
                <span>{featured.location[language] || featured.location.en}</span>
              </div>
              <div className="event-card__actions" style={{ borderTop: 0, paddingTop: 0 }}>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => downloadEventIcs(featured, language)}
                >
                  {t("eventAddCalendar")}
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => handleShare(featured)}
                >
                  {copiedId === featured.id ? t("eventCopied") : t("eventShare")}
                </button>
                {featured.registrationUrl && (
                  <a className="btn btn--ghost btn--sm" href={featured.registrationUrl}>
                    {t("eventRegister")}
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        <div className="events-grid">
          {rest.map((ev) => {
            const [, m, d] = ev.date.split("-").map(Number);
            return (
              <article className="event-card hover-card" key={ev.id}>
                <div>
                  <div className="event-card__header">
                    <div className="date-badge">
                      <span className="date-badge__day">{d}</span>
                      <span className="date-badge__month">{GREG_MONTHS_SHORT[m - 1]}</span>
                    </div>
                    <div>
                      <span className="event-tag">{t(TYPE_KEY_MAP[ev.type] || "eventTypeEvent")}</span>
                      <h3 className="event-card__title">{ev.title[language] || ev.title.en}</h3>
                    </div>
                  </div>
                  <p className="body-text" style={{ marginTop: "0.85rem", fontSize: "0.92rem" }}>
                    {ev.description[language] || ev.description.en}
                  </p>
                  <div className="event-card__meta">
                    <span>
                      {formatEventDualDate(ev.date, language)}
                      {ev.time ? ` · ${ev.time}` : ""}
                    </span>
                    <span>{ev.location[language] || ev.location.en}</span>
                  </div>
                </div>
                <div className="event-card__actions">
                  {ev.type !== "news" && (
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => downloadEventIcs(ev, language)}
                    >
                      {t("eventAddCalendar")}
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => handleShare(ev)}
                  >
                    {copiedId === ev.id ? t("eventCopied") : t("eventShare")}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {!featured && rest.length === 0 && <p className="events-empty">{t("eventsEmpty")}</p>}
      </div>
    </section>
  );
}
