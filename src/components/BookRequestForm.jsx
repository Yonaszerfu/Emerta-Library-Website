import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { BOOK_LANG_KEYS, CATEGORY_KEYS } from "../utils/search.js";
import { getNairobiNow } from "../utils/ethiopianDate.js";
import { track } from "../utils/analytics.js";
import "./BookRequestForm.css";

export default function BookRequestForm({ prefillData, pageLoadTs }) {
  const { t } = useLanguage();
  const [headRef, headVisible] = useInView({ threshold: 0.1 });
  const [formRef, formVisible] = useInView({ threshold: 0.1 });
  const nameInputRef = useRef(null);
  const titleInputRef = useRef(null);

  const [honeypot, setHoneypot] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [reqType, setReqType] = useState("suggest");
  const [bookTitle, setBookTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [bookLang, setBookLang] = useState(BOOK_LANG_KEYS[0][0]);
  const [category, setCategory] = useState(CATEGORY_KEYS[0][0]);
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState({ name: "", contact: "", title: "", consent: "" });
  const [status, setStatus] = useState({ message: "", type: "" });
  const [fallbackLinks, setFallbackLinks] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!prefillData) return;
    if (prefillData.type) setReqType(prefillData.type);
    if (prefillData.title !== undefined) setBookTitle(prefillData.title);
    if (prefillData.author !== undefined) setAuthor(prefillData.author);
    if (prefillData.language) setBookLang(prefillData.language);
    if (prefillData.category) setCategory(prefillData.category);

    const timer = setTimeout(() => {
      if (!prefillData.title) titleInputRef.current?.focus();
      else nameInputRef.current?.focus();
    }, 350);
    return () => clearTimeout(timer);
  }, [prefillData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (honeypot.trim() !== "") return;

    if (Date.now() - pageLoadTs < 2500) {
      setStatus({ message: t("errSpamBlocked"), type: "error" });
      return;
    }

    const nameVal = name.trim();
    const contactVal = contact.trim();
    const titleVal = bookTitle.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const phoneOk = /^\+?[\d\s\-()]{7,18}$/.test(contactVal);

    const nextErrors = {
      name: nameVal.length >= 2 ? "" : t("errReqName"),
      contact: emailOk || phoneOk ? "" : t("errReqContact"),
      title: titleVal.length >= 1 ? "" : t("errReqTitle"),
      consent: consent ? "" : t("errReqConsent")
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.contact || nextErrors.title || nextErrors.consent) return;

    const todayIso = getNairobiNow().isoDate.replace(/-/g, "");
    const rand = Math.floor(1000 + Math.random() * 9000);
    const ref = `EMR-${todayIso}-${rand}`;
    const authorVal = author.trim();
    const notesVal = notes.trim();

    const payload = {
      ref,
      reqType,
      title: titleVal,
      author: authorVal,
      language: bookLang,
      category,
      notes: notesVal,
      submittedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem("emerta-last-book-request", JSON.stringify(payload));
    } catch {
      /* ignore */
    }

    const summary = `Emerta Library Book ${reqType === "suggest" ? "Suggestion" : "Request"} (${ref})\nTitle: ${payload.title}\nAuthor: ${payload.author || "N/A"}\nLanguage: ${payload.language}\nCategory: ${payload.category}`;
    setFallbackLinks({
      mailto: `mailto:alemayehugirum291@gmail.com?subject=${encodeURIComponent(`Book Request ${ref}`)}&body=${encodeURIComponent(summary)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(summary)}`
    });

    setIsSubmitting(true);
    setStatus({ message: "", type: "" });

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
      if (!accessKey) {
        throw new Error("Missing Web3Forms access key");
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "New Book Request - Emerta Library",
          from_name: nameVal,
          reference: `#${ref}`,
          name: nameVal,
          contact: contactVal,
          request_type: reqType === "suggest" ? "Suggest a new book" : "Request an existing book",
          book_title: titleVal,
          author: authorVal || "N/A",
          book_language: bookLang,
          category,
          notes: notesVal || "N/A"
        })
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Failed to send request");
      }

      setName("");
      setContact("");
      setReqType("suggest");
      setBookTitle("");
      setAuthor("");
      setBookLang(BOOK_LANG_KEYS[0][0]);
      setCategory(CATEGORY_KEYS[0][0]);
      setNotes("");
      setConsent(false);
      setErrors({ name: "", contact: "", title: "", consent: "" });
      setStatus({ message: t("reqSuccess", { ref }), type: "success" });

      track("book_request_submit", { type: reqType, language: payload.language, category: payload.category });
    } catch {
      setStatus({ message: t("errReqSubmit"), type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section surface--deep" id="book-request" aria-labelledby="request-heading">
      <div className="container container--narrow">
        <div ref={headRef} className={`section-header section-header--center reveal${headVisible ? " is-visible" : ""}`}>
          <span className="section-kicker">{t("requestKicker")}</span>
          <h2 className="section-title" id="request-heading">
            {t("requestHeading")}
          </h2>
          <p className="section-subtitle">{t("requestSubtitle")}</p>
        </div>

        {/*
          BACKEND INTEGRATION OPTIONS (Book Request Form):
          - Formspree: fetch("https://formspree.io/f/YOUR_ID", { method: "POST", ... })
          - EmailJS: call emailjs.send(...) inside handleSubmit
          - Google Forms: POST form fields via your Google Form endpoint
          Currently saves the latest submission in localStorage and offers mailto/Telegram fallbacks.
        */}
        <form
          ref={formRef}
          className={`form-card reveal${formVisible ? " is-visible" : ""}`}
          id="book-request-form"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="req-website">Website</label>
            <input
              type="text"
              id="req-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="req-name">
                <span>{t("reqNameLabel")}</span> <span className="required-mark">*</span>
              </label>
              <input
                ref={nameInputRef}
                type="text"
                id="req-name"
                className="form-input"
                placeholder={t("reqNamePlaceholder")}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby="err-req-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <span className="form-error" id="err-req-name" role="alert">
                {errors.name}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="req-contact">
                <span>{t("reqContactLabel")}</span> <span className="required-mark">*</span>
              </label>
              <input
                type="text"
                id="req-contact"
                className="form-input"
                placeholder={t("reqContactPlaceholder")}
                required
                aria-invalid={Boolean(errors.contact)}
                aria-describedby="err-req-contact"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
              <span className="form-error" id="err-req-contact" role="alert">
                {errors.contact}
              </span>
            </div>
          </div>

          <fieldset className="form-group form-fieldset">
            <legend className="form-label">{t("reqTypeLabel")}</legend>
            <div className="radio-row">
              <label className="radio-pill">
                <input
                  type="radio"
                  name="reqType"
                  value="suggest"
                  checked={reqType === "suggest"}
                  onChange={() => setReqType("suggest")}
                />
                <span>{t("reqTypeSuggest")}</span>
              </label>
              <label className="radio-pill">
                <input
                  type="radio"
                  name="reqType"
                  value="request"
                  checked={reqType === "request"}
                  onChange={() => setReqType("request")}
                />
                <span>{t("reqTypeRequest")}</span>
              </label>
            </div>
          </fieldset>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="req-title">
                <span>{t("reqTitleLabel")}</span> <span className="required-mark">*</span>
              </label>
              <input
                ref={titleInputRef}
                type="text"
                id="req-title"
                className="form-input"
                placeholder={t("reqTitlePlaceholder")}
                required
                aria-invalid={Boolean(errors.title)}
                aria-describedby="err-req-title"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
              />
              <span className="form-error" id="err-req-title" role="alert">
                {errors.title}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="req-author">
                {t("reqAuthorLabel")}
              </label>
              <input
                type="text"
                id="req-author"
                className="form-input"
                placeholder={t("reqAuthorPlaceholder")}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="req-lang">
                {t("reqLangLabel")}
              </label>
              <select
                id="req-lang"
                className="form-input"
                value={bookLang}
                onChange={(e) => setBookLang(e.target.value)}
              >
                {BOOK_LANG_KEYS.map(([val, key]) => (
                  <option value={val} key={val}>
                    {t(key)}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="req-category">
                {t("reqCatLabel")}
              </label>
              <select
                id="req-category"
                className="form-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORY_KEYS.map(([val, key]) => (
                  <option value={val} key={val}>
                    {t(key)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="req-notes">
              {t("reqNotesLabel")}
            </label>
            <textarea
              id="req-notes"
              className="form-input form-textarea"
              rows={3}
              placeholder={t("reqNotesPlaceholder")}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="checkbox-row">
              <input
                type="checkbox"
                id="req-consent"
                aria-describedby="err-req-consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>{t("reqConsentLabel")}</span>
            </label>
            <span className="form-error" id="err-req-consent" role="alert">
              {errors.consent}
            </span>
          </div>

          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? t("reqSendingBtn") : t("reqSubmitBtn")}
          </button>

          <div
            className={`form-status${status.type === "success" ? " is-success" : status.type === "error" ? " is-error" : ""}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </div>

          {fallbackLinks && (
            <div className="form-fallbacks">
              <a className="btn btn--outline" href={fallbackLinks.mailto}>
                {t("reqFallbackMailto")}
              </a>
              <a
                className="btn btn--outline"
                href={fallbackLinks.telegram}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("reqFallbackTelegram")}
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
