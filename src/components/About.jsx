import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { useCountUp } from "../hooks/useCountUp.js";
import "./About.css";

const ABOUT_SLIDES = [
  {
    src: "images/about.jpg",
    alt: "Evening illuminated view of the two-story Emerta Library building with warm arch and rooftop lighting"
  },
  {
    src: "images/gallery-1.jpg",
    alt: "Front facade of Emerta Library featuring tall white arches, signage, and heritage frieze"
  },
  {
    src: "images/gallery-2.jpg",
    alt: "Main entrance gate, tactile walkway, and paved plaza of Emerta Library"
  },
  {
    src: "images/gallery-3.jpg",
    alt: "Sabiyan Road street view showing multilingual entrance pillars and decorative frieze"
  },
  {
    src: "images/gallery-4.jpg",
    alt: "Evening illuminated view of Emerta Library with warm arch and rooftop lighting"
  }
];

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState({});

  useEffect(() => {
    ABOUT_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });

    const motionQuery =
      typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    if (motionQuery?.matches) {
      setActiveIndex(0);
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 2000);

    const handleMotionChange = (e) => {
      if (e.matches) {
        window.clearInterval(timer);
        setActiveIndex(0);
      }
    };
    motionQuery?.addEventListener?.("change", handleMotionChange);

    return () => {
      window.clearInterval(timer);
      motionQuery?.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

  const allFailed = ABOUT_SLIDES.every((slide) => failedSlides[slide.src]);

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
              {!allFailed ? (
                ABOUT_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    width="800"
                    height="600"
                    alt={slide.alt}
                    className={`about-slide${idx === activeIndex ? " is-active" : ""}`}
                    aria-hidden={idx !== activeIndex}
                    onError={() => setFailedSlides((prev) => ({ ...prev, [slide.src]: true }))}
                  />
                ))
              ) : (
                <div className="img-placeholder-fallback" aria-hidden="true">
                  images/about.jpg — 2-Story Library Building
                </div>
              )}

              <div className="about-dots" aria-hidden="true">
                {ABOUT_SLIDES.map((slide, idx) => (
                  <span
                    key={slide.src}
                    className={`about-dot${idx === activeIndex ? " is-active" : ""}`}
                  />
                ))}
              </div>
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
