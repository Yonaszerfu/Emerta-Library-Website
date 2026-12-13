/* ==========================================================================
   ANALYTICS WRAPPER (Plausible / Umami — Cookie-Free, Respects DNT)
   HOW TO VIEW RESULTS & KEY METRICS:
   - Log into your Plausible or Umami dashboard once `enabled: true` is set
     in index.html (`window.EMERTA_ANALYTICS_CONFIG`).
   - Key library events to watch: `catalog_search`, `catalog_filter`,
     `book_modal_open`, `book_request_submit`, `voice_search_start`,
     `event_add_to_calendar`, `directions_click`, `language_change`, and `section_view`.
   - Never send names, emails, phone numbers, or message text to analytics.
   ========================================================================== */

export function track(eventName, props = {}) {
  try {
    const cfg = window.EMERTA_ANALYTICS_CONFIG || {};
    const dnt = navigator.doNotTrack === "1" || window.doNotTrack === "1";
    if (!cfg.enabled || dnt) return;
    if (typeof window.plausible === "function") {
      window.plausible(eventName, { props });
    }
  } catch {
    // Fail silently if analytics is blocked or not configured
  }
}
