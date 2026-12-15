import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import "./Gallery.css";

const GALLERY_ITEMS = [
  {
    src: "images/gallery-1.jpg",
    alt: "Front facade of Emerta Library featuring tall white arches, signage, and heritage frieze",
    caption: "Main Exterior Facade",
    placeholder: "images/gallery-1.jpg — Main Exterior Facade"
  },
  {
    src: "images/gallery-2.jpg",
    alt: "Main entrance gate, tactile walkway, and paved plaza of Emerta Library",
    caption: "Entrance Gate & Plaza",
    placeholder: "images/gallery-2.jpg — Entrance Gate & Plaza"
  },
  {
    src: "images/gallery-3.jpg",
    alt: "Sabiyan Road street view showing multilingual entrance pillars and decorative frieze",
    caption: "Multilingual Entrance Pillars",
    placeholder: "images/gallery-3.jpg — Multilingual Entrance Pillars"
  },
  {
    src: "images/gallery-4.jpg",
    alt: "Evening illuminated view of Emerta Library with warm arch and rooftop lighting",
    caption: "Evening Illuminated View",
    placeholder: "images/gallery-4.jpg — Evening Illuminated View"
  }
];

export default function Gallery() {
  const { t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [failedThumb, setFailedThumb] = useState({});

  return (
    <section className="section surface--elevated" id="gallery" aria-labelledby="gallery-heading">
      <div className="container">
        <div ref={headRef} className={`section-header section-header--center reveal${headVisible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("galleryKicker")}</span>
          <h2 className="section-title" id="gallery-heading">
            {t("galleryHeading")}
          </h2>
          <p className="section-subtitle">{t("gallerySubtitle")}</p>
        </div>

        <div className="gallery-grid" id="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <figure className="gallery-item" key={item.src}>
              <div className="gallery-media">
                {!failedThumb[item.src] ? (
                  <img
                    src={item.src}
                    width="800"
                    height="600"
                    alt={item.alt}
                    loading="lazy"
                    onError={() => setFailedThumb((prev) => ({ ...prev, [item.src]: true }))}
                  />
                ) : (
                  <div className="img-placeholder-fallback" aria-hidden="true">
                    {item.placeholder}
                  </div>
                )}
              </div>
              <figcaption className="gallery-caption">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
