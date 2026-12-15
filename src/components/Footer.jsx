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
            <LanguageDropdown openUp className="footer-lang" />
          </nav>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Emerta Library (እመርታ ቤተ መጽሐፍት) Built By Girum Alemayew, Dire Dawa.</p>
          <p className="footer-plus-code">Plus Code: JR5Q+X6W, Dire Dawa</p>
        </div>
      </div>
    </footer>
  );
}
