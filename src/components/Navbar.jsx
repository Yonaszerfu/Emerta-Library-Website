import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useClickOutside } from "../hooks/useClickOutside.js";
import LanguageDropdown from "./LanguageDropdown.jsx";
import "./Navbar.css";

const PRIMARY_LINKS = [
  { href: "#about", key: "navAbout" },
  { href: "#services", key: "navServices" },
  { href: "#catalog", key: "navCatalog" },
  { href: "#hours", key: "navHours" },
  { href: "#events", key: "navEvents" }
];

const MORE_LINKS = [
  { href: "#address", key: "navAddress" },
  { href: "#history", key: "navHistory" },
  { href: "#rules", key: "navRules" },
  { href: "#testimonials", key: "navTestimonials" },
  { href: "#faq", key: "navFaq" },
  { href: "#gallery", key: "navGallery" },
  { href: "#book-request", key: "navRequest" },
  { href: "#partners", key: "navPartners" },
  { href: "#contact", key: "navContact" }
];

export default function Navbar({ pre = false, animReady = false, activeSection = "hero" }) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleBtnRef = useRef(null);
  const moreRef = useRef(null);
  const progressBarRef = useRef(null);

  useClickOutside(moreRef, () => setMoreOpen(false), moreOpen);

  useEffect(() => {
    let rafId = null;

    const updateHeaderOnScroll = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      setIsScrolled(scrollTop > 80);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateHeaderOnScroll);
    };

    updateHeaderOnScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") {
        if (mobileOpen) {
          setMobileOpen(false);
          requestAnimationFrame(() => toggleBtnRef.current?.focus());
        }
        setMoreOpen(false);
      }
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.classList.add("is-nav-open");

    const mq = window.matchMedia ? window.matchMedia("(min-width: 1080px)") : null;
    const handleDesktopResize = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    mq?.addEventListener?.("change", handleDesktopResize);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.classList.remove("is-nav-open");
      mq?.removeEventListener?.("change", handleDesktopResize);
    };
  }, [mobileOpen]);

  const headerClasses = [
    "site-header",
    isScrolled ? "header--scrolled" : "",
    mobileOpen ? "is-menu-open" : "",
    animReady ? "hero-anim-ready" : "",
    pre ? "pre" : ""
  ]
    .filter(Boolean)
    .join(" ");

  const closeMenus = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <>
      <header className={headerClasses} id="top">
        <nav className="navbar container" aria-label="Primary Navigation">
          <a className="brand" href="#hero" aria-label="Emerta Library Home" onClick={closeMenus}>
            <span className="brand__mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.2 3C6.8 3 9.5 3.9 11.2 5.6V19.2C9.5 17.5 6.8 16.9 4.2 16.9C3.4 16.9 2.8 16.3 2.8 15.5V4.4C2.8 3.6 3.4 3 4.2 3ZM19.8 3C20.6 3 21.2 3.6 21.2 4.4V15.5C21.2 16.3 20.6 16.9 19.8 16.9C17.2 16.9 14.5 17.5 12.8 19.2V5.6C14.5 3.9 17.2 3 19.8 3ZM0.6 6.5C0.6 6 1 5.6 1.5 5.6H1.8V15.7C1.8 17.1 2.8 18.1 4.2 18.1C6.6 18.1 8.7 18.8 10.4 20.4C7.4 19.7 4.4 19.7 1.7 20.5C1 20.7 0.6 20.2 0.6 19.5V6.5ZM23.4 6.5V19.5C23.4 20.2 23 20.7 22.3 20.5C19.6 19.7 16.6 19.7 13.6 20.4C15.3 18.8 17.4 18.1 19.8 18.1C21.2 18.1 22.2 17.1 22.2 15.7V5.6H22.5C23 5.6 23.4 6 23.4 6.5Z" />
              </svg>
            </span>
            <span className="brand__text">
              <span className="brand__title">Emerta Library</span>
            </span>
          </a>

          <div className="nav-menu" id="primary-nav">
            <ul className="nav-links">
              {PRIMARY_LINKS.map((item) => {
                const id = item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      className={`nav-link${activeSection === id ? " is-active" : ""}`}
                      href={item.href}
                      onClick={closeMenus}
                    >
                      {t(item.key)}
                    </a>
                  </li>
                );
              })}

              <li className={`nav-more${moreOpen ? " is-open" : ""}`} ref={moreRef}>
                <button
                  type="button"
                  className="nav-link nav-more__btn"
                  id="nav-more-btn"
                  aria-expanded={moreOpen}
                  aria-controls="nav-more-menu"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMoreOpen((v) => !v);
                  }}
                >
                  <span>{t("navMore")}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <ul className="nav-more__menu" id="nav-more-menu">
                  {MORE_LINKS.map((item) => {
                    const id = item.href.slice(1);
                    return (
                      <li key={item.href}>
                        <a
                          className={`nav-link${activeSection === id ? " is-active" : ""}`}
                          href={item.href}
                          onClick={closeMenus}
                        >
                          {t(item.key)}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            </ul>
          </div>

          <div className="nav-controls">
            <LanguageDropdown
              onOpen={() => {
                setMoreOpen(false);
                setMobileOpen(false);
              }}
            />

            <button
              ref={toggleBtnRef}
              type="button"
              className="nav-burger"
              id="nav-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => {
                setMoreOpen(false);
                setMobileOpen((v) => !v);
              }}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </nav>

        <div className="header-progress" aria-hidden="true">
          <div className="header-progress__bar" ref={progressBarRef} />
        </div>
      </header>

      <div
        className={`mobile-backdrop${mobileOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      <aside
        id="mobile-drawer"
        className={`mobile-drawer${mobileOpen ? " is-open" : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer__content">
          <ul className="mobile-drawer__list">
            {PRIMARY_LINKS.map((item) => {
              const id = item.href.slice(1);
              return (
                <li className="mobile-drawer__item" key={item.href}>
                  <a
                    className={`mobile-drawer__link${activeSection === id ? " is-active" : ""}`}
                    href={item.href}
                    tabIndex={mobileOpen ? undefined : -1}
                    onClick={closeMenus}
                  >
                    {t(item.key)}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mobile-drawer__more">
            <p className="mobile-drawer__more-label">{t("navMore")}</p>
            <ul className="mobile-drawer__more-list">
              {MORE_LINKS.map((item) => {
                const id = item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      className={`mobile-drawer__more-link${activeSection === id ? " is-active" : ""}`}
                      href={item.href}
                      tabIndex={mobileOpen ? undefined : -1}
                      onClick={closeMenus}
                    >
                      {t(item.key)}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="mobile-drawer__note">Dire Dawa, Ethiopia · Yemedemer Tewled Library</p>
      </aside>
    </>
  );
}
