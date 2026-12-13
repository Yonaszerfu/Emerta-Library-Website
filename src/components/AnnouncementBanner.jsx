import { useEffect, useState } from "react";
import { CONTENT } from "../data/content.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getNairobiNow } from "../utils/ethiopianDate.js";
import { useNow } from "../hooks/useNow.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import "./AnnouncementBanner.css";

const TYPE_KEYS = {
  info: "bannerNotice",
  warning: "bannerWarning",
  holiday: "bannerHoliday"
};

export default function AnnouncementBanner() {
  const { language, t } = useLanguage();
  const now = useNow(60000);
  const todayIso = getNairobiNow(now).isoDate;
  const [dismissed, setDismissed] = useLocalStorage(`emerta-banner-dismissed-${todayIso}`, "0");
  const [idx, setIdx] = useState(0);

  const items = (CONTENT.announcements || []).filter((a) => a.active !== false);

  useEffect(() => {
    if (dismissed === "1" || items.length <= 1) return undefined;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [dismissed, items.length]);

  if (!items.length || dismissed === "1") return null;

  const item = items[idx % items.length];
  const type = item.type || "info";
  const text = (item.text && (item.text[language] || item.text.en)) || "";

  return (
    <div
      className="announcement-banner"
      id="announcement-banner"
      role="region"
      aria-label={t("bannerNotice")}
      data-type={type}
    >
      <div className="container announcement-banner__inner">
        <span className="announcement-banner__tag" aria-hidden="true">
          {t(TYPE_KEYS[type] || "bannerNotice")}
        </span>
        <p className="announcement-banner__text" aria-live="polite">
          {text}
        </p>
        <div className="announcement-banner__controls">
          {items.length > 1 && (
            <span className="announcement-banner__counter" aria-hidden="true">
              {(idx % items.length) + 1}/{items.length}
            </span>
          )}
          <button
            type="button"
            className="announcement-banner__close"
            aria-label={t("bannerDismiss")}
            onClick={() => setDismissed("1")}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
