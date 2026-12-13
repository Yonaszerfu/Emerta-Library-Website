import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useClickOutside } from "../hooks/useClickOutside.js";
import "./LanguageDropdown.css";

export default function LanguageDropdown({ openUp = false, className = "", onOpen }) {
  const { language, setLanguage, t, supportedLangs, langLabels } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  useClickOutside(wrapRef, () => closeMenu(false), isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    function onGlobalEsc(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      }
    }
    document.addEventListener("keydown", onGlobalEsc);
    return () => document.removeEventListener("keydown", onGlobalEsc);
  }, [isOpen, closeMenu]);

  const openAndFocus = (mode = "current") => {
    if (onOpen) onOpen();
    setIsOpen(true);
    requestAnimationFrame(() => {
      const items = itemRefs.current.filter(Boolean);
      if (!items.length) return;
      if (mode === "last") {
        items[items.length - 1].focus();
      } else if (mode === "first") {
        items[0].focus();
      } else {
        const idx = supportedLangs.indexOf(language);
        (items[idx] || items[0]).focus();
      }
    });
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      openAndFocus("current");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openAndFocus("last");
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault();
      closeMenu(true);
    }
  };

  const handleItemKeyDown = (e, idx) => {
    const count = supportedLangs.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      itemRefs.current[(idx + 1) % count]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      itemRefs.current[(idx - 1 + count) % count]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      itemRefs.current[count - 1]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const chosen = supportedLangs[idx];
      if (chosen) {
        setLanguage(chosen);
        closeMenu(true);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeMenu(true);
    } else if (e.key === "Tab") {
      closeMenu(false);
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`lang-dropdown${openUp ? " lang-dropdown--up" : ""}${className ? ` ${className}` : ""}`}
      data-lang-dropdown
    >
      <button
        type="button"
        ref={triggerRef}
        className="lang-dropdown__btn"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={t("langMenuLabel")}
        onClick={() => {
          if (isOpen) closeMenu(false);
          else openAndFocus("current");
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        <svg className="lang-dropdown__globe" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span className="lang-dropdown__label">{langLabels[language] || langLabels.en}</span>
        <svg className="lang-dropdown__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <ul
        id={menuId}
        className="lang-dropdown__menu"
        role="menu"
        aria-label={t("langMenuLabel")}
        hidden={!isOpen}
      >
        {supportedLangs.map((code, idx) => {
          const active = code === language;
          return (
            <li role="none" key={code}>
              <button
                type="button"
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className={`lang-dropdown__item${active ? " is-active" : ""}`}
                role="menuitemradio"
                aria-checked={active}
                lang={code === "am" ? "am" : undefined}
                onClick={() => {
                  setLanguage(code);
                  closeMenu(true);
                }}
                onKeyDown={(e) => handleItemKeyDown(e, idx)}
              >
                <span>{langLabels[code]}</span>
                <svg className="lang-dropdown__check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
