import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { useCountUp } from "../hooks/useCountUp.js";
import "./About.css";

function StatCard({ count, suffix = "", noComma = false, label }) {
  const [ref, inView] = useInView({ threshold: 0.45 });
  const formatted = useCountUp(count, inView, { suffix, noComma });

  return (
    <article className="stat-card hover-card" ref={ref}>
      <span className="stat-card__value">{formatted}</span>
      <span className="stat-card__label">{label}</span>
    </article>
  );
}

export default function About() {
  const { t } = useLanguage();
  const [mediaRef, mediaVisible] = useInView({ threshold: 0.1 });
  const [leadRef, leadVisible] = useInView({ threshold: 0.1 });
  const [body1Ref, body1Visible] = useInView({ threshold: 0.1 });
  const [body2Ref, body2Visible] = useInView({ threshold: 0.1 });
  const [imgError, setImgError] = useState(false);

  return (
    <section className="section surface--base" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{t("aboutKicker")}</span>
          <h2 className="section-title" id="about-heading">
            {t("aboutHeading")}
          </h2>
        </div>

        <div className="about-grid">
          <figure ref={mediaRef} className={`about-media reveal${mediaVisible ? " is-visible" : ""}`}>
            <div className="image-frame">
              {!imgError ? (
                <img
                  src="images/about.jpg"
                  width="800"
                  height="600"
                  alt="Evening illuminated view of the two-story Emerta Library building with warm arch and rooftop lighting"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="img-placeholder-fallback" aria-hidden="true">
                  images/about.jpg — 2-Story Library Building
                </div>
              )}
            </div>
            <figcaption className="about-media__caption">{t("aboutCaption")}</figcaption>
          </figure>

          <div className="about-body">
            <p ref={leadRef} className={`lead-text reveal${leadVisible ? " is-visible" : ""}`}>
              {t("aboutLead")}
            </p>
            <p ref={body1Ref} className={`body-text reveal${body1Visible ? " is-visible" : ""}`}>
              {t("aboutBody1")}
            </p>
            <p ref={body2Ref} className={`body-text reveal${body2Visible ? " is-visible" : ""}`}>
              {t("aboutBody2")}
            </p>

            <div className="stats-grid" aria-label="Library key statistics">
              <StatCard count={2017} noComma label={t("statCompleted")} />
              <StatCard count={2} label={t("statFloors")} />
              <StatCard count={1000} suffix="+" label={t("statCapacity")} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
