import { useState } from "react";
import { PARTNERS } from "../data/partners.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { track } from "../utils/analytics.js";
import "./Partners.css";

function PartnerCard({ partner, isClone = false, language }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const name = partner.name[language] || partner.name.en;
  const desc = partner.description[language] || partner.description.en;
  const isExternal = partner.url.startsWith("http");
  const showLogo = Boolean(partner.logo) && !logoFailed;

  return (
    <a
      className={`partner-card hover-card${partner.isPlaceholderCta ? " partner-card--cta" : ""}${isClone ? " is-clone" : ""}`}
      href={partner.url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-hidden={isClone ? "true" : undefined}
      tabIndex={isClone ? -1 : undefined}
      onClick={() => track("partner_click", { id: partner.id })}
    >
      <div className="partner-card__logo-box">
        {!showLogo ? (
          <span className="partner-card__mark" aria-hidden="true">
            {partner.isPlaceholderCta ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 21h18" />
                <path d="M5 21V7l8-4v18" />
                <path d="M19 21V11l-6-4" />
                <path d="M9 9v.01" />
                <path d="M9 12v.01" />
                <path d="M9 15v.01" />
                <path d="M9 18v.01" />
              </svg>
            )}
          </span>
        ) : (
          <img
            src={partner.logo}
            width="48"
            height="48"
            alt={name}
            loading="lazy"
            onError={() => setLogoFailed(true)}
          />
        )}
        <span className="partner-card__name">{name}</span>
      </div>
      <p className="partner-card__desc">{desc}</p>
    </a>
  );
}

export default function Partners() {
  const { language, t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [marqueeRef, marqueeVisible] = useInView({ threshold: 0.1 });

  return (
    <section className="section surface--elevated" id="partners" aria-labelledby="partners-heading">
      <div className="container">
        <div ref={headRef} className={`section-header section-header--center reveal${headVisible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("partnersKicker")}</span>
          <h2 className="section-title" id="partners-heading">
            {t("partnersHeading")}
          </h2>
          <p className="section-subtitle">{t("partnersSubtitle")}</p>
        </div>

        {/* Permission required before displaying real organization logos */}
        <div ref={marqueeRef} className={`partners-marquee reveal${marqueeVisible ? " is-visible" : ""}`}>
          <div className="partners-track">
            {PARTNERS.map((p) => (
              <PartnerCard key={p.id} partner={p} language={language} />
            ))}
            {PARTNERS.map((p) => (
              <PartnerCard key={`${p.id}-clone`} partner={p} isClone language={language} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
