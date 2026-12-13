import { useMemo, useRef, useState } from "react";
import { CONTENT } from "../data/content.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { getFormattedHoursVars, interpolateTemplate } from "../utils/openingHours.js";
import { track } from "../utils/analytics.js";
import "./FAQ.css";

export default function FAQ() {
  const { language, t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [openIdx, setOpenIdx] = useState(0);
  const triggerRefs = useRef([]);

  const faqs = CONTENT.faqs || [];
  const hoursVars = useMemo(() => getFormattedHoursVars(language), [language]);
  const enHoursVars = useMemo(() => getFormattedHoursVars("en"), []);

  const faqJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => {
        let answerEn = faq.answer.en;
        if (faq.id === "faq-hours") {
          answerEn = interpolateTemplate(answerEn, enHoursVars);
        }
        return {
          "@type": "Question",
          name: faq.question.en,
          acceptedAnswer: {
            "@type": "Answer",
            text: answerEn
          }
        };
      })
    }),
    [faqs, enHoursVars]
  );

  const handleKeyDown = (e, idx) => {
    if (!faqs.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      triggerRefs.current[(idx + 1) % faqs.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      triggerRefs.current[(idx - 1 + faqs.length) % faqs.length]?.focus();
    }
  };

  return (
    <section className="section surface--base" id="faq" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container container--narrow">
        <div ref={headRef} className={`section-header section-header--center reveal${headVisible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("faqKicker")}</span>
          <h2 className="section-title" id="faq-heading">
            {t("faqHeading")}
          </h2>
          <p className="section-subtitle">{t("faqSubtitle")}</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const btnId = `faq-btn-${faq.id}`;
            const panelId = `faq-panel-${faq.id}`;
            let answerText = faq.answer[language] || faq.answer.en;
            if (faq.id === "faq-hours") {
              answerText = interpolateTemplate(answerText, hoursVars);
            }

            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={faq.id}>
                <button
                  type="button"
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  className="faq-trigger"
                  id={btnId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    const willOpen = openIdx !== idx;
                    setOpenIdx(willOpen ? idx : -1);
                    if (willOpen) track("faq_open", { id: faq.id });
                  }}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span>{faq.question[language] || faq.question.en}</span>
                  <span className="faq-trigger__icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                <div className="faq-panel" id={panelId} role="region" aria-labelledby={btnId}>
                  <div className="faq-panel__inner">
                    <div className="faq-panel__content">
                      <p>{answerText}</p>
                      {faq.linkTarget && (
                        <a href={faq.linkTarget} className="faq-link">
                          {t("faqOpenRequestForm")}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
