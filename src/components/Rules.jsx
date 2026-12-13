import { CONTENT } from "../data/content.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import "./Rules.css";

function RuleIcon({ name }) {
  switch (name) {
    case "volume-off":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      );
    case "bag":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
        </svg>
      );
    case "users":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
        </svg>
      );
    case "flag":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
      );
    case "sparkle":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2l2.4 7.4L22 12l-7.6 2.6L12 22l-2.4-7.4L2 12l7.6-2.6z" />
        </svg>
      );
    case "phone-off":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07" />
          <line x1="23" y1="1" x2="1" y2="23" />
        </svg>
      );
    case "no-food":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
  }
}

const CHECK_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CROSS_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function Rules() {
  const { language, t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [splitRef, splitVisible] = useInView({ threshold: 0.1 });

  const rules = CONTENT.rules || [];
  const doRules = rules.filter((r) => r.category === "do");
  const dontRules = rules.filter((r) => r.category !== "do");

  return (
    <section className="section surface--base" id="rules" aria-labelledby="rules-heading">
      <div className="container">
        <div ref={headRef} className={`section-header section-header--center reveal${headVisible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("rulesKicker")}</span>
          <h2 className="section-title" id="rules-heading">
            {t("rulesHeading")}
          </h2>
          <p className="section-subtitle">{t("rulesSubtitle")}</p>
        </div>

        <div ref={splitRef} className={`rules-split reveal${splitVisible ? " is-visible" : ""}`} aria-label="Do and Don't quick guide">
          <div className="rules-split__col rules-split__col--do">
            <div className="rules-split__header">
              <span className="badge-icon badge-icon--do" aria-hidden="true">
                {CHECK_ICON}
              </span>
              <h3>{t("rulesDoTitle")}</h3>
            </div>
            <ul className="rules-split__list">
              {doRules.map((rule) => (
                <li key={rule.id}>
                  {CHECK_ICON}
                  <span>{rule.title[language] || rule.title.en}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rules-split__col rules-split__col--dont">
            <div className="rules-split__header">
              <span className="badge-icon badge-icon--dont" aria-hidden="true">
                {CROSS_ICON}
              </span>
              <h3>{t("rulesDontTitle")}</h3>
            </div>
            <ul className="rules-split__list">
              {dontRules.map((rule) => (
                <li key={rule.id}>
                  {CROSS_ICON}
                  <span>{rule.title[language] || rule.title.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rules-grid">
          {rules.map((rule) => {
            const isDo = rule.category === "do";
            return (
              <article className="rule-card hover-card" key={rule.id}>
                <div className="rule-card__top">
                  <div className="rule-card__icon" aria-hidden="true">
                    <RuleIcon name={rule.icon} />
                  </div>
                  <span className={`rule-card__badge ${isDo ? "rule-card__badge--do" : "rule-card__badge--dont"}`}>
                    {isDo ? CHECK_ICON : CROSS_ICON}
                    <span>{t(isDo ? "ruleDoBadge" : "ruleDontBadge")}</span>
                  </span>
                </div>
                <h3 className="rule-card__title">{rule.title[language] || rule.title.en}</h3>
                <p className="rule-card__desc">{rule.desc[language] || rule.desc.en}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
