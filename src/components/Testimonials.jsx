import { useCallback, useEffect, useRef, useState } from "react";
import { CONTENT } from "../data/content.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import "./Testimonials.css";

export default function Testimonials() {
  const { language, t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [sliderRef, sliderVisible] = useInView({ threshold: 0.1 });
  const viewportRef = useRef(null);
  const scrollSyncRef = useRef(null);

  const items = CONTENT.testimonials || [];
  const total = items.length;
  const [sliderIndex, setSliderIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const goToSlide = useCallback(
    (next) => {
      if (!total) return;
      const wrapped = ((next % total) + total) % total;
      setSliderIndex(wrapped);
      const vp = viewportRef.current;
      if (vp) {
        vp.scrollTo({
          left: wrapped * vp.clientWidth,
          behavior: prefersReduced ? "auto" : "smooth"
        });
      }
    },
    [total, prefersReduced]
  );

  useEffect(() => {
    if (prefersReduced || total <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setSliderIndex((prev) => {
        const next = (prev + 1) % total;
        const vp = viewportRef.current;
        if (vp) {
          vp.scrollTo({ left: next * vp.clientWidth, behavior: "smooth" });
        }
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [prefersReduced, total, paused]);

  useEffect(() => {
    return () => {
      if (scrollSyncRef.current) clearTimeout(scrollSyncRef.current);
    };
  }, []);

  const handleViewportScroll = () => {
    if (scrollSyncRef.current) clearTimeout(scrollSyncRef.current);
    scrollSyncRef.current = setTimeout(() => {
      const vp = viewportRef.current;
      if (!vp || !vp.clientWidth) return;
      const nextIdx = Math.round(vp.scrollLeft / vp.clientWidth);
      if (total && nextIdx !== sliderIndex) {
        setSliderIndex(Math.max(0, Math.min(total - 1, nextIdx)));
      }
    }, 80);
  };

  return (
    <section className="section surface--elevated" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div ref={headRef} className={`section-header section-header--center reveal${headVisible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("testimonialsKicker")}</span>
          <h2 className="section-title" id="testimonials-heading">
            {t("testimonialsHeading")}
          </h2>
          <p className="section-subtitle">{t("testimonialsSubtitle")}</p>
        </div>

        {/* Sample placeholder testimonials loaded from src/data/content.js */}
        <div
          ref={sliderRef}
          className={`slider reveal${sliderVisible ? " is-visible" : ""}`}
          id="testimonials-slider"
          role="region"
          aria-roledescription="carousel"
          aria-label="Reader testimonials"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              goToSlide(sliderIndex - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              goToSlide(sliderIndex + 1);
            }
          }}
        >
          <div className="slider__viewport hover-card" ref={viewportRef} onScroll={handleViewportScroll}>
            <div className="slider__track" aria-live="polite">
              {items.map((item, idx) => (
                <article
                  className="testimonial-card"
                  key={item.id}
                  role="group"
                  aria-label={`${idx + 1} / ${total}`}
                >
                  <p className="testimonial-card__quote">{item.quote[language] || item.quote.en}</p>
                  <div className="testimonial-card__author">
                    <span className="testimonial-card__avatar" aria-hidden="true">
                      {item.initials}
                    </span>
                    <div>
                      <p className="testimonial-card__name">{item.name}</p>
                      <p className="testimonial-card__role">{item.role[language] || item.role.en}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="slider__controls">
            <button
              type="button"
              className="slider__btn"
              aria-label={t("prevTestimonial")}
              onClick={() => goToSlide(sliderIndex - 1)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="slider__dots" role="tablist" aria-label="Choose a testimonial">
              {items.map((item, idx) => (
                <button
                  type="button"
                  key={item.id}
                  className="slider__dot"
                  role="tab"
                  aria-selected={idx === sliderIndex}
                  aria-label={`${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="slider__btn"
              aria-label={t("nextTestimonial")}
              onClick={() => goToSlide(sliderIndex + 1)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
