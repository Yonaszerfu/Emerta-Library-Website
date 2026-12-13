import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { track } from "../utils/analytics.js";
import "./Address.css";

const MAP_EMBED_URL = "https://www.google.com/maps?q=JR5Q%2BX6W%20Dire%20Dawa&z=17&output=embed";
const MAP_SEARCH_URL = "https://www.google.com/maps/search/?api=1&query=JR5Q%2BX6W%20Dire%20Dawa";
const DIRECTIONS_URL = "https://www.google.com/maps/search/?api=1&query=JR5Q%2BX6W%2C+Dire+Dawa";

export default function Address() {
  const { t } = useLanguage();
  const [infoRef, infoVisible] = useInView({ threshold: 0.1 });
  const [mapRef, mapVisible] = useInView({ threshold: 0.05 });
  const [isFallback, setIsFallback] = useState(
    () => typeof navigator !== "undefined" && navigator.onLine === false
  );
  const loadedRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!mapVisible || loadedRef.current) return undefined;
    if (navigator.onLine === false) {
      setIsFallback(true);
      return undefined;
    }
    timerRef.current = setTimeout(() => {
      if (!loadedRef.current) setIsFallback(true);
    }, 9000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [mapVisible]);

  useEffect(() => {
    function handleOffline() {
      setIsFallback(true);
    }
    function handleOnline() {
      setIsFallback(false);
    }
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const copyPlusCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("JR5Q+X6W, Dire Dawa").catch(() => {});
    }
  };

  return (
    <section className="section surface--elevated" id="address" aria-labelledby="address-heading">
      <div className="container">
        <div className="address-grid">
          <div ref={infoRef} className={`address-info reveal${infoVisible ? " is-visible" : ""}`}>
            <span className="section-kicker">{t("addressKicker")}</span>
            <h2 className="section-title" id="address-heading">
              {t("addressHeading")}
            </h2>
            <p className="body-text">{t("addressLead")}</p>

            <dl className="address-list">
              <div className="address-item hover-card">
                <dt>{t("labelPlusCode")}</dt>
                <dd>
                  <button
                    type="button"
                    className="plus-code-btn"
                    id="plus-code-btn"
                    aria-label="JR5Q+X6W, Dire Dawa"
                    onClick={copyPlusCode}
                  >
                    <strong>JR5Q+X6W, Dire Dawa</strong>
                  </button>
                </dd>
              </div>
              <div className="address-item hover-card">
                <dt>{t("labelStreet")}</dt>
                <dd>{t("valueStreet")}</dd>
              </div>
              <div className="address-item hover-card">
                <dt>{t("labelCity")}</dt>
                <dd>{t("valueCity")}</dd>
              </div>
            </dl>

            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              id="directions-btn"
              onClick={() => track("directions_click")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              <span>{t("getDirections")}</span>
            </a>
          </div>

          <div
            ref={mapRef}
            className={`map-box reveal${mapVisible ? " is-visible" : ""}${isFallback ? " is-fallback" : ""}`}
            id="map-box"
            role="region"
            aria-label="Map location of Emerta Library"
          >
            {/*
              GOOGLE MAPS EMBED: Requires an active internet connection to load.
              To get a more precise embed link:
              1. Open Google Maps and search "JR5Q+X6W Dire Dawa"
              2. Click Share, then choose "Embed a map"
              3. Copy the src URL from the generated <iframe> code and paste it below.
            */}
            <iframe
              id="library-map-iframe"
              className="map-iframe"
              src={MAP_EMBED_URL}
              title="Emerta Library location on Google Maps"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              tabIndex={0}
              onLoad={() => {
                if (navigator.onLine === false) {
                  setIsFallback(true);
                  return;
                }
                loadedRef.current = true;
                if (timerRef.current) clearTimeout(timerRef.current);
                setIsFallback(false);
              }}
              onError={() => {
                if (timerRef.current) clearTimeout(timerRef.current);
                setIsFallback(true);
              }}
            />

            <a
              href={MAP_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="map-box__open-link"
            >
              {t("openInMaps")}
            </a>

            {isFallback && (
              <div className="map-fallback" id="map-fallback" role="status">
                <div className="map-fallback__pin" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <p className="map-fallback__text">{t("mapUnavailable")}</p>
                <a
                  href={MAP_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-fallback__link"
                >
                  {t("openInMaps")}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
