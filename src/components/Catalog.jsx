import { useEffect, useMemo, useRef, useState } from "react";
import { BOOKS } from "../data/books.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition.js";
import { track } from "../utils/analytics.js";
import {
  BOOK_LANG_KEYS,
  CATEGORY_KEYS,
  filterAndSortBooks,
  getBookLangKey,
  getCategoryKey,
  splitHighlightParts
} from "../utils/search.js";
import Modal from "./Modal.jsx";
import "./Catalog.css";

const PAGE_SIZE = 12;

function readInitialHashState() {
  if (typeof window === "undefined") {
    return { query: "", category: "all", language: "all", status: "all", sort: "title" };
  }
  const h = window.location.hash || "";
  if (!h.startsWith("#catalog?")) {
    return { query: "", category: "all", language: "all", status: "all", sort: "title" };
  }
  const params = new URLSearchParams(h.slice("#catalog?".length));
  return {
    query: params.get("q") || "",
    category: params.get("cat") || "all",
    language: params.get("blang") || "all",
    status: params.get("status") || "all",
    sort: params.get("sort") || "title"
  };
}

function HighlightText({ text, query }) {
  const parts = splitHighlightParts(text, query);
  return parts.map((p, idx) =>
    p.match ? (
      <mark className="hl" key={idx}>
        {p.text}
      </mark>
    ) : (
      <span key={idx}>{p.text}</span>
    )
  );
}

export default function Catalog({ onPrefillRequest }) {
  const { language, t } = useLanguage();
  const initial = useMemo(() => readInitialHashState(), []);

  const [query, setQuery] = useState(initial.query);
  const [category, setCategory] = useState(initial.category);
  const [bookLang, setBookLang] = useState(initial.language);
  const [status, setStatus] = useState(initial.status);
  const [sort, setSort] = useState(initial.sort);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedBook, setSelectedBook] = useState(null);

  const searchInputRef = useRef(null);
  const debouncedQuery = useDebounce(query, 180);

  const { isSupported: voiceSupported, isListening, statusMessage: voiceMessage, toggleListening } =
    useSpeechRecognition({
      language,
      t,
      onResult: (transcript) => {
        setQuery(transcript);
        setVisibleCount(PAGE_SIZE);
      }
    });

  // Sync catalog filters into URL hash so results can be shared
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (category !== "all") params.set("cat", category);
    if (bookLang !== "all") params.set("blang", bookLang);
    if (status !== "all") params.set("status", status);
    if (sort !== "title") params.set("sort", sort);
    const qs = params.toString();

    if (qs) {
      window.history.replaceState(null, "", `#catalog?${qs}`);
    } else if (window.location.hash.startsWith("#catalog?")) {
      window.history.replaceState(null, "", "#catalog");
    }
  }, [debouncedQuery, category, bookLang, status, sort]);

  useEffect(() => {
    if (debouncedQuery.trim()) {
      track("catalog_search", { length: debouncedQuery.trim().length, lang: language });
    }
  }, [debouncedQuery, language]);

  const filteredBooks = useMemo(
    () =>
      filterAndSortBooks(
        BOOKS,
        { query: debouncedQuery, category, language: bookLang, status, sort },
        language,
        t
      ),
    [debouncedQuery, category, bookLang, status, sort, language, t]
  );

  const visibleBooks = useMemo(
    () => filteredBooks.slice(0, visibleCount),
    [filteredBooks, visibleCount]
  );

  const translateCategory = (cat) => {
    const k = getCategoryKey(cat);
    return k ? t(k) : cat;
  };

  const translateBookLang = (langVal) => {
    const k = getBookLangKey(langVal);
    return k ? t(k) : langVal;
  };

  const translateStatus = (st) => {
    if (st === "available") return t("catalogStatusAvailable");
    if (st === "borrowed") return t("catalogStatusBorrowed");
    return t("catalogStatusReference");
  };

  const resultLabel =
    filteredBooks.length === 1
      ? t("catalogResultSingle")
      : t("catalogResultCount", { shown: visibleBooks.length, total: filteredBooks.length });

  return (
    <section className="section surface--base" id="catalog" aria-labelledby="catalog-heading">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">{t("catalogKicker")}</span>
          <h2 className="section-title" id="catalog-heading">
            {t("catalogHeading")}
          </h2>
          <p className="section-subtitle">{t("catalogSubtitle")}</p>
        </div>

        <div className="catalog-controls">
          <div className="search-box">
            <svg className="search-box__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <label className="visually-hidden" htmlFor="catalog-search">
              {t("catalogSearchLabel")}
            </label>
            <input
              ref={searchInputRef}
              type="search"
              id="catalog-search"
              className="search-box__input"
              placeholder={t("catalogSearchPlaceholder")}
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
            />
            {query && (
              <button
                type="button"
                className="search-box__clear"
                aria-label={t("catalogClearSearch")}
                onClick={() => {
                  setQuery("");
                  setVisibleCount(PAGE_SIZE);
                  searchInputRef.current?.focus();
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
            {voiceSupported && (
              <button
                type="button"
                className={`search-box__mic${isListening ? " is-listening" : ""}`}
                id="voice-search-btn"
                aria-label={t("catalogVoiceBtn")}
                aria-pressed={isListening}
                onClick={toggleListening}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
              </button>
            )}
          </div>

          <p className="voice-status" id="voice-status" aria-live="polite" hidden={!voiceMessage}>
            {voiceMessage}
          </p>

          <div className="filter-chips" role="group" aria-label="Category filter">
            <button
              type="button"
              className={`chip-btn${category === "all" ? " is-active" : ""}`}
              onClick={() => {
                setCategory("all");
                setVisibleCount(PAGE_SIZE);
                track("catalog_filter", { filter: "category", value: "all" });
              }}
            >
              {t("catalogCategoryAll")}
            </button>
            {CATEGORY_KEYS.map(([val, key]) => (
              <button
                type="button"
                key={val}
                className={`chip-btn${category === val ? " is-active" : ""}`}
                onClick={() => {
                  setCategory(val);
                  setVisibleCount(PAGE_SIZE);
                  track("catalog_filter", { filter: "category", value: val });
                }}
              >
                {t(key)}
              </button>
            ))}
          </div>

          <div className="filter-row">
            <div className="filter-field">
              <label htmlFor="catalog-lang">{t("catalogLangLabel")}</label>
              <select
                id="catalog-lang"
                className="filter-select"
                value={bookLang}
                onChange={(e) => {
                  setBookLang(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                  track("catalog_filter", { filter: "language", value: e.target.value });
                }}
              >
                <option value="all">{t("catalogLangAll")}</option>
                {BOOK_LANG_KEYS.map(([val, key]) => (
                  <option value={val} key={val}>
                    {t(key)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="catalog-status">{t("catalogStatusLabel")}</label>
              <select
                id="catalog-status"
                className="filter-select"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                  track("catalog_filter", { filter: "status", value: e.target.value });
                }}
              >
                <option value="all">{t("catalogStatusAll")}</option>
                <option value="available">{t("catalogStatusAvailable")}</option>
                <option value="borrowed">{t("catalogStatusBorrowed")}</option>
                <option value="reference">{t("catalogStatusReference")}</option>
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="catalog-sort">{t("catalogSortLabel")}</label>
              <select
                id="catalog-sort"
                className="filter-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="title">{t("catalogSortTitle")}</option>
                <option value="author">{t("catalogSortAuthor")}</option>
                <option value="year-desc">{t("catalogSortYearDesc")}</option>
                <option value="year-asc">{t("catalogSortYearAsc")}</option>
              </select>
            </div>
          </div>

          <p className="catalog-count" aria-live="polite">
            {resultLabel}
          </p>
        </div>

        <div className="catalog-grid">
          {visibleBooks.map((book) => (
            <button
              type="button"
              key={book.id}
              className="book-card hover-card"
              aria-label={`${book.title} — ${t("catalogViewDetails")}`}
              onClick={() => {
                setSelectedBook(book);
                track("book_modal_open", { category: book.category, language: book.language });
              }}
            >
              <div className="book-card__top">
                <span className="book-card__cat">
                  <HighlightText text={translateCategory(book.category)} query={debouncedQuery} />
                </span>
                <span className={`status-pill status-pill--${book.status}`}>
                  {translateStatus(book.status)}
                </span>
              </div>
              <div>
                <h3 className="book-card__title">
                  <HighlightText text={book.title} query={debouncedQuery} />
                </h3>
                <p className="book-card__author">
                  <HighlightText text={book.author} query={debouncedQuery} />
                </p>
              </div>
              <div className="book-card__meta">
                <span>{translateBookLang(book.language)}</span>
                <span>{book.year}</span>
                <span>
                  {t("catalogShelf")}: <strong>{book.shelf}</strong>
                </span>
              </div>
            </button>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="catalog-empty">
            <h3>{t("catalogEmptyTitle")}</h3>
            <p>{t("catalogEmptyDesc")}</p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onPrefillRequest({ type: "suggest", title: query.trim() })}
            >
              {t("catalogSuggestBtn")}
            </button>
          </div>
        )}

        {visibleBooks.length < filteredBooks.length && (
          <div className="catalog-pagination">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            >
              {t("catalogLoadMore")}
            </button>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedBook)}
        onClose={() => setSelectedBook(null)}
        titleId="book-modal-title"
        closeAriaLabel={t("catalogModalClose")}
      >
        {selectedBook && (
          <>
            <span className={`status-pill status-pill--${selectedBook.status}`}>
              {translateStatus(selectedBook.status)}
            </span>
            <h3 className="section-title" id="book-modal-title" style={{ marginTop: "0.7rem", fontSize: "1.45rem" }}>
              {selectedBook.title}
            </h3>
            <p className="body-text" style={{ marginTop: "0.3rem" }}>
              {selectedBook.author}
            </p>
            <div className="modal__meta-grid">
              <div>
                <span className="modal__meta-label">{t("reqCatLabel")}</span>
                <strong>{translateCategory(selectedBook.category)}</strong>
              </div>
              <div>
                <span className="modal__meta-label">{t("reqLangLabel")}</span>
                <strong>{translateBookLang(selectedBook.language)}</strong>
              </div>
              <div>
                <span className="modal__meta-label">{t("catalogShelf")}</span>
                <strong>{selectedBook.shelf}</strong>
              </div>
              <div>
                <span className="modal__meta-label">ID / Year</span>
                <strong>
                  {selectedBook.id} · {selectedBook.year}
                </strong>
              </div>
            </div>
            <p className="body-text">{selectedBook.description}</p>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => {
                const b = selectedBook;
                setSelectedBook(null);
                onPrefillRequest({
                  type: "request",
                  title: b.title,
                  author: b.author,
                  language: b.language,
                  category: b.category
                });
              }}
            >
              {t("catalogModalRequest")}
            </button>
          </>
        )}
      </Modal>
    </section>
  );
}
