import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useNow } from "../hooks/useNow.js";
import { formatDualDates } from "../utils/ethiopianDate.js";
import "./Hero.css";

/**
 * Hero entrance animation settings synchronized with the opening intro curtain lift.
 */
export const HERO_ENTRANCE_SETTINGS = {
  ease: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  textStartSec: 0.15,
  textStepSec: 0.12,
  textDurationSec: 1.0,
  navDelaySec: 0.2,
  navDurationSec: 0.9,
  imgDelaySec: 0.35,
  imgDurationSec: 1.3,
  glowDurationSec: 1.6,
  lightStartSec: 1.55,
  lightStepSec: 0.12,
};

const LIGHT_COUNT = [0, 1, 2, 3, 4];

export default function Hero({ pre = false, animReady = false }) {
  const { language, t } = useLanguage();
  const now = useNow(60000);
  const [imgError, setImgError] = useState(false);

  const dualDates = formatDualDates(now, language);

  const heroClass = [
    "hero",
    animReady ? "hero-anim-ready" : "",
    pre ? "pre" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const timingStyle = animReady
    ? {
        "--hero-ease": HERO_ENTRANCE_SETTINGS.ease,
        "--hero-text-start": `${HERO_ENTRANCE_SETTINGS.textStartSec}s`,
        "--hero-text-step": `${HERO_ENTRANCE_SETTINGS.textStepSec}s`,
        "--hero-text-dur": `${HERO_ENTRANCE_SETTINGS.textDurationSec}s`,
        "--hero-nav-delay": `${HERO_ENTRANCE_SETTINGS.navDelaySec}s`,
        "--hero-nav-dur": `${HERO_ENTRANCE_SETTINGS.navDurationSec}s`,
        "--hero-img-delay": `${HERO_ENTRANCE_SETTINGS.imgDelaySec}s`,
        "--hero-img-dur": `${HERO_ENTRANCE_SETTINGS.imgDurationSec}s`,
        "--hero-glow-dur": `${HERO_ENTRANCE_SETTINGS.glowDurationSec}s`,
        "--hero-light-start": `${HERO_ENTRANCE_SETTINGS.lightStartSec}s`,
        "--hero-light-step": `${HERO_ENTRANCE_SETTINGS.lightStepSec}s`,
      }
    : undefined;

  return (
    <section
      className={heroClass}
      id="hero"
      aria-labelledby="hero-title"
      style={timingStyle}
    >
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__media" aria-hidden="true">
        {!imgError ? (
          <img
            src="images/hero.jpg"
            alt=""
            className="hero__image"
            width="1600"
            height="1000"
            fetchPriority="high"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="img-placeholder-fallback">
            <span>images/hero.jpg</span>
          </div>
        )}

        <div className="hero__lights" aria-hidden="true">
          {LIGHT_COUNT.map((w) => (
            <span key={w} className="hero__light" style={{ "--w": w }} />
          ))}
        </div>

        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        {/* Dual Gregorian + Ethiopian calendar chip */}
        <div
          className="date-chip hero-stagger"
          id="hero-date-chip"
          aria-live="polite"
          style={{ "--i": 0 }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span id="dual-date-text">{`${dualDates.gregStr} | ${dualDates.ethStr}`}</span>
        </div>

        <p className="hero__eyebrow hero-stagger" style={{ "--i": 1 }}>
          <span className="accent-rule" aria-hidden="true" />
          <span>{t("heroLocation")}</span>
          <span className="accent-rule" aria-hidden="true" />
        </p>

        <h1 className="hero__title" id="hero-title">
          <span className="hero-stagger" style={{ "--i": 2 }}>
            {t("heroTitle")}
          </span>
          <span
            className="hero__subtitle hero-stagger"
            style={{ "--i": 3 }}
            lang={language === "am" ? "am" : undefined}
          >
            {t("heroSubtitle")}
          </span>
        </h1>

        <p
          className="hero__tagline hero-stagger"
          style={{ "--i": 4 }}
          aria-label={t("heroTagline")}
        >
          {t("heroTaglineBefore") && <span aria-hidden="true">{t("heroTaglineBefore")}</span>}
          <span className="hero__rotator" aria-hidden="true">
            <span className="hero__rotator-list" aria-hidden="true">
              <span className="hero__rotator-word">{t("heroTaglineWord1")}</span>
              <span className="hero__rotator-word">{t("heroTaglineWord2")}</span>
              <span className="hero__rotator-word">{t("heroTaglineWord3")}</span>
              <span className="hero__rotator-word">{t("heroTaglineWord4")}</span>
              <span className="hero__rotator-word">{t("heroTaglineWord1")}</span>
            </span>
          </span>
          {t("heroTaglineAfter") && <span aria-hidden="true">{t("heroTaglineAfter")}</span>}
        </p>

        <div className="hero__actions hero-stagger" style={{ "--i": 5 }}>
          <a href="#address" className="btn btn--primary hover-btn">
            {t("ctaVisit")}
          </a>
          <a href="#about" className="btn btn--outline hover-btn">
            {t("ctaLearn")}
          </a>
          <a href="#catalog" className="btn btn--ghost hover-btn">
            {t("ctaSearchBooks")}
          </a>
        </div>
      </div>
    </section>
  );
}
