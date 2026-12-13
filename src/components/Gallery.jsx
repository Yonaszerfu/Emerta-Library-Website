import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { track } from "../utils/analytics.js";
import "./Gallery.css";

const GALLERY_ITEMS = [
  {
    src: "images/gallery-1.jpg",
    alt: "Front facade of Emerta Library featuring tall white arches, signage, and heritage frieze",
    caption: "Main Exterior Facade",
    placeholder: "images/gallery-1.jpg — Main Exterior Facade",
    aria: "View photo 1: Main exterior facade and arches"
  },
  {
    src: "images/gallery-2.jpg",
    alt: "Main entrance gate, tactile walkway, and paved plaza of Emerta Library",
    caption: "Entrance Gate & Plaza",
    placeholder: "images/gallery-2.jpg — Entrance Gate & Plaza",
    aria: "View photo 2: Entrance gate and plaza"
  },
  {
    src: "images/gallery-3.jpg",
    alt: "Sabiyan Road street view showing multilingual entrance pillars and decorative frieze",
    caption: "Multilingual Entrance Pillars",
    placeholder: "images/gallery-3.jpg — Multilingual Entrance Pillars",
    aria: "View photo 3: Street view and multilingual pillars"
  },
  {
    src: "images/gallery-4.jpg",
    alt: "Evening illuminated view of Emerta Library with warm arch and rooftop lighting",
    caption: "Evening Illuminated View",
    placeholder: "images/gallery-4.jpg — Evening Illuminated View",
    aria: "View photo 4: Evening illuminated exterior"
  },
  {
    src: "images/gallery-5.jpg",
    alt: "Second floor quiet study wing",
    caption: "Second Floor Study Wing",
    placeholder: "images/gallery-5.jpg — Second Floor Wing",
    aria: "View photo 5: Second floor study wing"
  },
  {
    src: "images/gallery-6.jpg",
    alt: "Modern two-story interior staircase",
    caption: "Two-Story Staircase",
    placeholder: "images/gallery-6.jpg — Interior Staircase",
    aria: "View photo 6: Two-story staircase"
  },
  {
    src: "images/gallery-7.jpg",
    alt: "Students studying quietly inside Emerta Library",
    caption: "Quiet Study Space",
    placeholder: "images/gallery-7.jpg — Quiet Study Space",
    aria: "View photo 7: Quiet study space"
  },
  {
    src: "images/gallery-8.jpg",
    alt: "Ground floor reading hall and bookshelves",
    caption: "Ground Floor Reading Hall",
    placeholder: "images/gallery-8.jpg — Ground Floor Reading Hall",
    aria: "View photo 8: Ground floor reading hall"
  }
];

export default function Gallery() {
  const { t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [failedThumb, setFailedThumb] = useState({});
  const [failedLightbox, setFailedLightbox] = useState(false);

  const closeBtnRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const lastFocusRef = useRef(null);

  const isOpen = lightboxIdx !== null;
  const activeItem = isOpen ? GALLERY_ITEMS[lightboxIdx] : null;

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    setFailedLightbox(false);
    document.body.style.overflow = "";
    if (lastFocusRef.current && typeof lastFocusRef.current.focus === "function") {
      lastFocusRef.current.focus();
    }
  }, []);

  const stepLightbox = useCallback((delta) => {
    setFailedLightbox(false);
    setLightboxIdx((prev) => (prev === null ? null : (prev + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === "Tab") {
        const btns = [closeBtnRef.current, prevBtnRef.current, nextBtnRef.current].filter(Boolean);
        if (!btns.length) return;
        const first = btns[0];
        const last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeLightbox, stepLightbox]);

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
          {GALLERY_ITEMS.map((item, idx) => (
            <figure className="gallery-item" key={item.src}>
              <button
                type="button"
                className="gallery-trigger"
                aria-label={item.aria}
                onClick={(e) => {
                  lastFocusRef.current = e.currentTarget;
                  setFailedLightbox(false);
                  setLightboxIdx(idx);
                  track("gallery_open", { index: idx });
                }}
              >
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
                <span className="gallery-overlay" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </span>
                <span className="gallery-caption">{item.caption}</span>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {isOpen && activeItem && (
        <div className="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-caption">
          <div className="lightbox__backdrop" onClick={closeLightbox} />
          <div className="lightbox__dialog">
            <button
              type="button"
              ref={closeBtnRef}
              className="lightbox__close"
              aria-label="Close image viewer"
              onClick={closeLightbox}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <button
              type="button"
              ref={prevBtnRef}
              className="lightbox__nav lightbox__nav--prev"
              aria-label="Previous image"
              onClick={() => stepLightbox(-1)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <figure className="lightbox__figure">
              {!failedLightbox ? (
                <img
                  src={activeItem.src}
                  width="800"
                  height="600"
                  alt={activeItem.alt}
                  onError={() => setFailedLightbox(true)}
                />
              ) : (
                <div className="img-placeholder-fallback">
                  {`${activeItem.src} — ${activeItem.caption}`}
                </div>
              )}
              <figcaption className="lightbox__meta">
                <span id="lightbox-caption">{activeItem.caption}</span>
                <span className="lightbox__counter">
                  {lightboxIdx + 1} / {GALLERY_ITEMS.length}
                </span>
              </figcaption>
            </figure>
            <button
              type="button"
              ref={nextBtnRef}
              className="lightbox__nav lightbox__nav--next"
              aria-label="Next image"
              onClick={() => stepLightbox(1)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
