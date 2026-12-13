import { useMemo } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useNow } from "../hooks/useNow.js";
import { formatDualDates, getNairobiNow } from "../utils/ethiopianDate.js";
import { getFormattedHoursVars } from "../utils/openingHours.js";
import LanguageDropdown from "./LanguageDropdown.jsx";
import "./Footer.css";

const QUICK_LINKS = [
  { href: "#about", key: "navAbout" },
  { href: "#services", key: "navServices" },
  { href: "#catalog", key: "navCatalog" },
  { href: "#hours", key: "navHours" },
  { href: "#events", key: "navEvents" },
  { href: "#address", key: "navAddress" },
  { href: "#history", key: "navHistory" },
  { href: "#rules", key: "navRules" },
  { href: "#faq", key: "navFaq" },
  { href: "#gallery", key: "navGallery" },
  { href: "#book-request", key: "navRequest" },
  { href: "#contact", key: "navContact" }
];

export default function Footer() {
  const { language, t } = useLanguage();
  const now = useNow(60000);

  const currentYear = getNairobiNow(now).year;
  const { ethStr } = useMemo(() => formatDualDates(now, language), [now, language]);
  const hoursVars = useMemo(() => getFormattedHoursVars(language), [language]);

  return (
    <footer className="site-footer surface--deep">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-brand__title">
              Emerta Library <span lang="am">· እመርታ ቤተ መጽሐፍት</span>
            </p>
            <p className="footer-brand__desc">{t("footerDesc")}</p>
            <p className="footer-eth-date">{t("footerTodayLabel", { date: ethStr })}</p>
            <p className="footer-hours">{t("footerHoursLabel", hoursVars)}</p>
            <p className="footer-privacy">{t("footerPrivacyNote")}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer Quick Links">
            <h3 className="footer-heading">{t("footerLinksTitle")}</h3>
            <ul className="footer-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{t(item.key)}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-social">
            <h3 className="footer-heading">{t("footerSocialTitle")}</h3>
            <div className="social-links">
              <a href="#contact" className="social-link" aria-label="Facebook (placeholder)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="Telegram (placeholder)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="Instagram (placeholder)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="YouTube (placeholder)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>

            <LanguageDropdown openUp className="footer-lang" />
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Emerta Library (እመርታ ቤተ መጽሐፍት) Built By Girum Alemayew, Dire Dawa.</p>
          <p className="footer-plus-code">Plus Code: JR5Q+X6W, Dire Dawa</p>
        </div>
      </div>
    </footer>
  );
}
