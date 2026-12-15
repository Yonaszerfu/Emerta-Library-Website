import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import "./Intro.css";

/**
 * Edit timing values here (in milliseconds) to tune the opening intro pace.
 * All CSS animation delays read from this settings object.
 */
export const INTRO_SETTINGS = {
  sessionStorageKey: "emerta-intro-seen",
  replayQueryParam: "intro",
  lineDelayMs: 0,
  lineDurationMs: 550,
  lettersStartMs: 500,
  letterStaggerMs: 50,
  amharicDelayMs: 1400,
  taglineDelayMs: 1800,
  holdBeforeExitMs: 3300,
  exitSlideDurationMs: 900,
  reducedMotionHoldMs: 1200,
  reducedMotionFadeMs: 350,
};

const INTRO_TITLE_TEXT = "Emerta Library";

export function shouldShowIntroOnBoot() {
  if (typeof window === "undefined") return false;

  const params = new URLSearchParams(window.location.search);
  const forceReplay = params.get(INTRO_SETTINGS.replayQueryParam) === "1";

  const hash = window.location.hash || "";
  const pointsToSection = hash.length > 1 && hash !== "#top" && hash !== "#";

  let seenThisSession = false;
  try {
    seenThisSession = window.sessionStorage.getItem(INTRO_SETTINGS.sessionStorageKey) === "1";
  } catch {
    seenThisSession = false;
  }

  return !pointsToSection && (forceReplay || !seenThisSession);
}

/**
 * Opening Intro Screen
 * Controlled in React while syncing scroll lock and triggering `onLiftStart`
 * so the Hero & Navbar entrance animations start the moment the curtain lifts.
 */
export default function Intro({ active, onLiftStart, onFinish }) {
  const { language, t } = useLanguage();
  const [exiting, setExiting] = useState(false);
  const closedRef = useRef(false);
  const holdTimerRef = useRef(null);
  const exitTimerRef = useRef(null);

  const letters = useMemo(() => INTRO_TITLE_TEXT.split(""), []);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!active) return undefined;

    closedRef.current = false;
    setExiting(false);

    // Mark seen for this session (wrapped in try/catch for privacy modes)
    try {
      window.sessionStorage.setItem(INTRO_SETTINGS.sessionStorageKey, "1");
    } catch {
      /* ignore storage errors */
    }

    document.documentElement.classList.add("intro-active");

    const triggerDismiss = () => {
      if (closedRef.current) return;
      closedRef.current = true;

      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);

      setExiting(true);
      if (onLiftStart) onLiftStart();

      const cleanupDelay = prefersReduced
        ? INTRO_SETTINGS.reducedMotionFadeMs
        : INTRO_SETTINGS.exitSlideDurationMs;

      exitTimerRef.current = window.setTimeout(() => {
        document.documentElement.classList.remove("intro-active");
        if (onFinish) onFinish();
      }, cleanupDelay + 30);
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        triggerDismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const holdTime = prefersReduced
      ? INTRO_SETTINGS.reducedMotionHoldMs
      : INTRO_SETTINGS.holdBeforeExitMs;

    holdTimerRef.current = window.setTimeout(triggerDismiss, holdTime);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      document.documentElement.classList.remove("intro-active");
    };
  }, [active, prefersReduced, onLiftStart, onFinish]);

  if (!active) return null;

  const handleOverlayClick = () => {
    if (closedRef.current) return;
    closedRef.current = true;
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);

    setExiting(true);
    if (onLiftStart) onLiftStart();

    const cleanupDelay = prefersReduced
      ? INTRO_SETTINGS.reducedMotionFadeMs
      : INTRO_SETTINGS.exitSlideDurationMs;

    exitTimerRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove("intro-active");
      if (onFinish) onFinish();
    }, cleanupDelay + 30);
  };

  const styleVars = {
    "--intro-line-delay": `${INTRO_SETTINGS.lineDelayMs}ms`,
    "--intro-line-dur": `${INTRO_SETTINGS.lineDurationMs}ms`,
    "--intro-am-delay": `${INTRO_SETTINGS.amharicDelayMs}ms`,
    "--intro-tag-delay": `${INTRO_SETTINGS.taglineDelayMs}ms`,
    "--intro-exit-dur": `${INTRO_SETTINGS.exitSlideDurationMs}ms`,
  };

  return (
    <div
      id="intro-overlay"
      className={`intro-overlay is-playing${exiting ? " is-exiting" : ""}`}
      role="presentation"
      style={styleVars}
      onClick={handleOverlayClick}
    >
      {/* Screen-reader announcement */}
      <div className="intro-sr-announce" role="status" aria-live="polite">
        {t("introLiveWelcome")}
      </div>

      {/* Visual stage hidden from AT to avoid duplicating main H1 */}
      <div className="intro-stage" aria-hidden="true">
        <span className="intro-rule" />
        <p className="intro-title">
          {letters.map((ch, idx) => (
            <span
              key={idx}
              className={`intro-letter${ch === " " ? " intro-letter--space" : ""}`}
              style={{
                "--letter-delay": `${INTRO_SETTINGS.lettersStartMs + idx * INTRO_SETTINGS.letterStaggerMs}ms`,
              }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </p>
        <p className="intro-subtitle" lang={language === "am" ? "am" : undefined}>
          {t("heroSubtitle")}
        </p>
        <p className="intro-tagline" aria-label={t("heroTagline")}>
          {t("heroTaglineBefore")}
          <span className="intro-tagline__accent">{t("heroTaglineWord1")}</span>
          {t("heroTaglineAfter")}
        </p>
      </div>
    </div>
  );
}
