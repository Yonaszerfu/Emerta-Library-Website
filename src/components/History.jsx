import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import "./History.css";

const TIMELINE_STEPS = [
  { num: "01", titleKey: "history1Title", descKey: "history1Desc" },
  { num: "02", titleKey: "history2Title", descKey: "history2Desc" },
  { num: "03", titleKey: "history3Title", descKey: "history3Desc" }
];

export default function History() {
  const { t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [quoteRef, quoteVisible] = useInView({ threshold: 0.1 });

  return (
    <section className="section surface--deep" id="history" aria-labelledby="history-heading">
      <div className="container">
        <div ref={headRef} className={`section-header reveal${headVisible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("historyKicker")}</span>
          <h2 className="section-title" id="history-heading">
            {t("historyHeading")}
          </h2>
        </div>

        <div className="history-layout">
          <ol className="timeline">
            {TIMELINE_STEPS.map((step) => (
              <li className="timeline__item" key={step.num}>
                <span className="timeline__marker" aria-hidden="true">
                  {step.num}
                </span>
                <div className="timeline__content">
                  <h3>{t(step.titleKey)}</h3>
                  <p>{t(step.descKey)}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside ref={quoteRef} className={`history-quote reveal${quoteVisible ? " is-visible" : ""}`} aria-label="Historical highlight">
            <blockquote className="quote-card hover-card">
              <span className="quote-card__mark" aria-hidden="true">
                &ldquo;
              </span>
              <p className="quote-card__text">{t("historyQuote")}</p>
              <footer className="quote-card__footer">
                <span className="quote-card__line" aria-hidden="true" />
                <span>Emerta Library · እመርታ ቤተ መጽሐፍት</span>
              </footer>
            </blockquote>
          </aside>
        </div>
      </div>
    </section>
  );
}
