import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useSessionStorage } from "../hooks/useSessionStorage.js";
import "./Chatbot.css";

const MAX_INPUT_CHARS = 500;
const MAX_STORED_MESSAGES = 20;

const CHIPS = [
  { labelKey: "chatChipHours", mode: "send" },
  { labelKey: "chatChipFind", mode: "send" },
  { labelKey: "chatChipHomework", mode: "prefill", starterKey: "chatStarterHomework" },
  { labelKey: "chatChipExplain", mode: "prefill", starterKey: "chatStarterExplain" },
  { labelKey: "chatChipRecommend", mode: "send" },
  { labelKey: "chatChipStudyPlan", mode: "prefill", starterKey: "chatStarterStudyPlan" }
];

function renderInlineBold(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={`${keyPrefix}-b-${idx}`}>{part.slice(2, -2)}</strong>;
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

function renderFormattedMessage(text) {
  const lines = String(text || "").split(/\r?\n/);
  const blocks = [];
  let listItems = [];

  const flushList = (keySeed) => {
    if (!listItems.length) return;
    blocks.push(
      <ul className="chatbot-list" key={`ul-${keySeed}`}>
        {listItems.map((item, idx) => (
          <li key={`li-${keySeed}-${idx}`}>{renderInlineBold(item, `li-${keySeed}-${idx}`)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }
    flushList(idx);
    if (!trimmed) return;
    blocks.push(
      <p className="chatbot-p" key={`p-${idx}`}>
        {renderInlineBold(trimmed, `p-${idx}`)}
      </p>
    );
  });

  flushList(lines.length);
  return blocks.length ? blocks : <p className="chatbot-p">{text}</p>;
}

export default function Chatbot() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [storedMessages, setStoredMessages] = useSessionStorage("emerta-chat-history", []);

  const messages = Array.isArray(storedMessages) ? storedMessages : [];

  const toggleBtnRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    requestAnimationFrame(() => toggleBtnRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = requestAnimationFrame(() => inputRef.current?.focus());

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeChat();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeChat]);

  useEffect(() => {
    if (!isOpen) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    messagesEndRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "end" });
  }, [isOpen, messages, isLoading, errorMsg]);

  const sendMessage = async (rawText) => {
    const trimmed = String(rawText || "").trim();
    if (!trimmed || isLoading) return;

    if (trimmed.length > MAX_INPUT_CHARS) {
      setErrorMsg(t("chatErrorTooLong"));
      return;
    }

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed
    };

    const nextMessages = [...messages, userMsg].slice(-MAX_STORED_MESSAGES);
    setStoredMessages(nextMessages);
    setInput("");
    setErrorMsg("");
    setIsLoading(true);

    try {
      const apiMessages = nextMessages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          messages: apiMessages,
          lang: language
        })
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || typeof data?.reply !== "string" || !data.reply.trim()) {
        const code = data?.errorCode;
        if (res.status === 429 || code === "rate_limit") {
          setErrorMsg(t("chatErrorRateLimit"));
        } else if (res.status === 500 || code === "server_unconfigured") {
          setErrorMsg(t("chatErrorNotConfigured"));
        } else if (code === "network_error") {
          setErrorMsg(t("chatErrorNetwork"));
        } else {
          setErrorMsg(t("chatErrorGeneric"));
        }
        return;
      }

      const botMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.reply.trim()
      };

      setStoredMessages((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        return [...list, botMsg].slice(-MAX_STORED_MESSAGES);
      });
    } catch {
      setErrorMsg(t("chatErrorNetwork"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = () => {
    if (isLoading) return;
    setStoredMessages([]);
    setErrorMsg("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <div className="chatbot-root" lang={language === "am" ? "am" : undefined}>
      {isOpen && (
        <section
          id="emerta-chatbot-window"
          className="chatbot-window"
          role="dialog"
          aria-modal="false"
          aria-labelledby="chatbot-title"
        >
          <header className="chatbot-header">
            <div className="chatbot-header__brand">
              <span className="chatbot-header__avatar" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2a2 2 0 0 1 2 2v1h3a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h3V4a2 2 0 0 1 2-2z" />
                  <circle cx="9.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
                  <circle cx="14.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
                  <path d="M9 15h6" />
                </svg>
              </span>
              <div className="chatbot-header__titles">
                <h2 className="chatbot-header__title" id="chatbot-title">
                  {t("chatTitle")}
                </h2>
                <p className="chatbot-header__subtitle">{t("chatSubtitle")}</p>
              </div>
            </div>

            <div className="chatbot-header__actions">
              <button
                type="button"
                className="chatbot-icon-btn"
                aria-label={t("chatClearLabel")}
                title={t("chatClearLabel")}
                onClick={handleClear}
                disabled={isLoading || messages.length === 0}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              </button>

              <button
                type="button"
                className="chatbot-icon-btn"
                aria-label={t("chatCloseLabel")}
                title={t("chatCloseLabel")}
                onClick={closeChat}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </header>

          <div className="chatbot-messages" role="log" aria-live="polite" aria-relevant="additions">
            <div className="chatbot-bubble chatbot-bubble--assistant">
              <p className="chatbot-p">{t("chatGreeting")}</p>
            </div>

            {messages.length === 0 && (
              <div className="chatbot-chips" aria-label={t("chatSubtitle")}>
                {CHIPS.map((chip) => (
                  <button
                    key={chip.labelKey}
                    type="button"
                    className="chatbot-chip"
                    disabled={isLoading}
                    onClick={() => {
                      if (chip.mode === "prefill") {
                        setInput(t(chip.starterKey));
                        requestAnimationFrame(() => {
                          const el = inputRef.current;
                          if (!el) return;
                          el.focus();
                          const len = el.value.length;
                          el.setSelectionRange?.(len, len);
                        });
                      } else {
                        sendMessage(t(chip.labelKey));
                      }
                    }}
                  >
                    {t(chip.labelKey)}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chatbot-bubble chatbot-bubble--${msg.role === "user" ? "user" : "assistant"}`}
              >
                {msg.role === "user" ? (
                  <p className="chatbot-p">{msg.content}</p>
                ) : (
                  renderFormattedMessage(msg.content)
                )}
              </div>
            ))}

            {isLoading && (
              <div className="chatbot-bubble chatbot-bubble--assistant chatbot-typing" aria-label={t("chatTypingLabel")}>
                <span className="chatbot-dot" />
                <span className="chatbot-dot" />
                <span className="chatbot-dot" />
              </div>
            )}

            {errorMsg && (
              <div className="chatbot-error" role="alert">
                {errorMsg}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <footer className="chatbot-footer">
            <form className="chatbot-form" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                className="chatbot-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("chatInputPlaceholder")}
                aria-label={t("chatInputPlaceholder")}
                maxLength={MAX_INPUT_CHARS}
                disabled={isLoading}
              />
              <button
                type="submit"
                className="chatbot-send"
                aria-label={t("chatSendLabel")}
                title={t("chatSendLabel")}
                disabled={isLoading || !input.trim()}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
            <p className="chatbot-disclaimer">{t("chatDisclaimer")}</p>
          </footer>
        </section>
      )}

      <button
        ref={toggleBtnRef}
        type="button"
        className={`chatbot-fab${isOpen ? " is-open" : ""}`}
        aria-label={isOpen ? t("chatCloseLabel") : t("chatOpenLabel")}
        aria-expanded={isOpen}
        aria-controls="emerta-chatbot-window"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg className="chatbot-fab__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        )}
      </button>
    </div>
  );
}
