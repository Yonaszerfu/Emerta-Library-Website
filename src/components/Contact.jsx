import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useInView } from "../hooks/useInView.js";
import { getFormattedHoursVars } from "../utils/openingHours.js";
import { track } from "../utils/analytics.js";
import { submitToWeb3Forms } from "../utils/web3forms.js";
import "./Contact.css";

export default function Contact() {
  const { language, t } = useLanguage();
  const [introRef, introVisible] = useInView({ threshold: 0.1 });
  const [formRef, formVisible] = useInView({ threshold: 0.1 });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ message: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hoursVars = useMemo(() => getFormattedHoursVars(language), [language]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const visitorName = name.trim();
    const visitorEmail = email.trim();
    const visitorMessage = message.trim();

    const nextErrors = {
      name: visitorName.length >= 2 ? "" : t("errContactName"),
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail) ? "" : t("errContactEmail"),
      message: visitorMessage.length >= 10 ? "" : t("errContactMessage")
    };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email || nextErrors.message) return;

    setIsSubmitting(true);
    setStatus({ message: "", type: "" });

    try {
      await submitToWeb3Forms(
        {
          subject: "New Contact Message - Emerta Library",
          from_name: visitorName,
          name: visitorName,
          email: visitorEmail,
          replyto: visitorEmail,
          message: visitorMessage
        },
        "contact"
      );

      setName("");
      setEmail("");
      setMessage("");
      setErrors({ name: "", email: "", message: "" });
      setStatus({ message: t("contactSuccess", { name: visitorName }), type: "success" });
      track("contact_submit", { lang: language });
    } catch (err) {
      console.error("Web3Forms [contact] error:", err);
      try {
        localStorage.setItem(
          "emerta-last-contact-message",
          JSON.stringify({
            name: visitorName,
            email: visitorEmail,
            message: visitorMessage,
            submittedAt: new Date().toISOString()
          })
        );
      } catch {
        /* ignore */
      }
      const serverMsg = err?.message ? ` (${err.message})` : "";
      setStatus({ message: `${t("errContactSubmit")}${serverMsg}`, type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section surface--base" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <div ref={introRef} className={`contact-intro reveal${introVisible ? " is-visible" : ""}`}>
            <span className="section-kicker">{t("contactKicker")}</span>
            <h2 className="section-title" id="contact-heading">
              {t("contactHeading")}
            </h2>
            <p className="body-text">{t("contactLead")}</p>

            <div className="contact-details">
              <div className="contact-detail hover-card">
                <span className="contact-detail__label">{t("contactLocLabel")}</span>
                <span>Sabiyan Road, near Dire Dawa University (JR5Q+X6W)</span>
              </div>
              <div className="contact-detail hover-card">
                <span className="contact-detail__label">{t("contactHoursLabel")}</span>
                <span id="contact-hours-value">{t("contactHoursValue", hoursVars)}</span>
              </div>
            </div>
          </div>

          {/* Connect Formspree (action="https://formspree.io/f/YOUR_ID" method="POST") or EmailJS */}
          <form
            ref={formRef}
            className={`form-card reveal${formVisible ? " is-visible" : ""}`}
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">
                <span>{t("formNameLabel")}</span> <span className="required-mark">*</span>
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                className="form-input"
                placeholder={t("formNamePlaceholder")}
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby="error-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <span className="form-error" id="error-name" role="alert">
                {errors.name}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">
                <span>{t("formEmailLabel")}</span> <span className="required-mark">*</span>
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                className="form-input"
                placeholder={t("formEmailPlaceholder")}
                autoComplete="email"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby="error-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <span className="form-error" id="error-email" role="alert">
                {errors.email}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-message">
                <span>{t("formMessageLabel")}</span> <span className="required-mark">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-input form-textarea"
                rows={5}
                placeholder={t("formMessagePlaceholder")}
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby="error-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <span className="form-error" id="error-message" role="alert">
                {errors.message}
              </span>
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--full"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? t("reqSendingBtn") : t("sendMessage")}
            </button>
            <div
              className={`form-status${status.type === "success" ? " is-success" : status.type === "error" ? " is-error" : ""}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
