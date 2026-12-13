import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import "./Services.css";

const SERVICE_ITEMS = [
  {
    id: "reading-space",
    titleKey: "service1Title",
    descKey: "service1Desc",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    )
  },
  {
    id: "books-collection",
    titleKey: "service2Title",
    descKey: "service2Desc",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    )
  },
  {
    id: "quiet-study",
    titleKey: "service3Title",
    descKey: "service3Desc",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    )
  },
  {
    id: "capacity",
    titleKey: "service4Title",
    descKey: "service4Desc",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  }
];

export default function Services() {
  const { t } = useLanguage();
  const [ref, visible] = useInView({ threshold: 0.1 });

  return (
    <section className="section surface--elevated" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div ref={ref} className={`section-header section-header--center reveal${visible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("servicesKicker")}</span>
          <h2 className="section-title" id="services-heading">
            {t("servicesHeading")}
          </h2>
          <p className="section-subtitle">{t("servicesSubtitle")}</p>
        </div>

        <div className="services-grid">
          {SERVICE_ITEMS.map((item) => (
            <article className="service-card hover-card" key={item.id}>
              <div className="service-card__icon" aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="service-card__title">{t(item.titleKey)}</h3>
              <p className="service-card__desc">{t(item.descKey)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
