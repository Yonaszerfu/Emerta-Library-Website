import { useCallback, useEffect, useRef, useState } from "react";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext.jsx";
import { track } from "./utils/analytics.js";

import Intro, { shouldShowIntroOnBoot } from "./components/Intro.jsx";
import SnowCanvas from "./components/SnowCanvas.jsx";
import AnnouncementBanner from "./components/AnnouncementBanner.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Catalog from "./components/Catalog.jsx";
import OpeningHours from "./components/OpeningHours.jsx";
import NewsEvents from "./components/NewsEvents.jsx";
import Address from "./components/Address.jsx";
import History from "./components/History.jsx";
import Rules from "./components/Rules.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import Gallery from "./components/Gallery.jsx";
import BookRequestForm from "./components/BookRequestForm.jsx";
import Contact from "./components/Contact.jsx";
import Partners from "./components/Partners.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";
import Chatbot from "./components/Chatbot.jsx";

function AppShell() {
  const { t } = useLanguage();
  const mainRef = useRef(null);
  const [pageLoadTs] = useState(() => Date.now());

  // Determine intro eligibility once on mount before rendering Hero/Navbar
  const [bootWithIntro] = useState(() => shouldShowIntroOnBoot());
  const [introActive, setIntroActive] = useState(bootWithIntro);
  const [heroPre, setHeroPre] = useState(bootWithIntro);
  const [heroAnimReady] = useState(bootWithIntro);

  const [activeSection, setActiveSection] = useState("hero");
  const [requestPrefill, setRequestPrefill] = useState(null);

  const handleIntroLiftStart = useCallback(() => {
    setHeroPre(false);
  }, []);

  const handleIntroFinish = useCallback(() => {
    setIntroActive(false);
    if (mainRef.current) {
      mainRef.current.focus({ preventScroll: true });
    }
  }, []);

  const handlePrefillRequest = useCallback((data) => {
    setRequestPrefill({ ...data, _ts: Date.now() });
    const el = document.getElementById("book-request");
    if (el) {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }, []);

  // Scrollspy & first-visit section_view tracking across main sections
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const trackedSections = new Set();
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (!id) return;
          setActiveSection(id);
          if (!trackedSections.has(id)) {
            trackedSections.add(id);
            track("section_view", { id });
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Intro
        active={introActive}
        onLiftStart={handleIntroLiftStart}
        onFinish={handleIntroFinish}
      />

      <SnowCanvas />

      <a href="#main-content" className="skip-link">
        {t("skipLink")}
      </a>

      <AnnouncementBanner />

      <Navbar
        pre={heroPre}
        animReady={heroAnimReady}
        activeSection={activeSection}
      />

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Hero pre={heroPre} animReady={heroAnimReady} />
        <About />
        <Services />
        <Catalog onPrefillRequest={handlePrefillRequest} />
        <OpeningHours />
        <NewsEvents />
        <Address />
        <History />
        <Rules />
        <Testimonials />
        <FAQ />
        <Gallery />
        <BookRequestForm prefillData={requestPrefill} pageLoadTs={pageLoadTs} />
        <Contact />
        <Partners />
      </main>

      <Footer />
      <BackToTop />
      <Chatbot />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
