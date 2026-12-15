# Emerta Library (እመርታ ቤተ መጽሐፍት) — React + Vite Website

Official website for **Emerta Library (እመርታ ቤተ መጽሐፍት)** in Dire Dawa, Ethiopia, built with **React 18** and **Vite** (`react` and `react-dom` only, zero UI/animation/state frameworks).

---

## Running & Building

Make sure Node.js (v18+) and npm are installed, then run:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production into dist/
npm run build

# Preview the production build locally
npm run preview
```

### Static Hosting & Viewing `dist/index.html`

`vite.config.js` sets `base: "./"` so the built `dist/` folder works when deployed to any static web host or subfolder (GitHub Pages, Netlify, Cloudflare Pages, cPanel subfolder, etc.).

> **Important:** You cannot open `dist/index.html` directly by double-clicking it in your file manager (`file://` URL), because modern browsers block ES `<script type="module">` requests over `file://` due to CORS.

To view the built site locally, choose one of these options:

1. **Recommended:** Run `npm run preview` (or serve `dist/` with any static HTTP server such as `npx serve dist`).
2. **Single-file offline bundle (optional):** If staff need a standalone HTML file that opens directly from disk, install `vite-plugin-singlefile` as a dev dependency and add it to `vite.config.js` before running `npm run build`.

---

## Project Structure

```text
public/images/          Hero, About, Gallery, and optional Cover/Partner images
src/
  main.jsx              Entry point (imports global styles, App, then hover rules)
  App.jsx               Root layout, intro gate, scrollspy, section_view tracking
  styles/
    global.css          True-black tokens (#000000, --accent: #d4ad57), typography, shared layout
    hover.css           Unified yellow hover, :focus-visible, :active, reduced-motion styles
  data/                 Plain ES modules staff can edit directly (no build code changes needed):
    content.js          Banners, Ethiopian/Gregorian holidays, library rules, testimonials, FAQs
    books.js            Searchable book catalog entries
    events.js           News, workshops, reading clubs, upcoming & past events
    partners.js         Partner organizations (only include organizations with permission)
  i18n/
    translations.js     Full UI translations for English ("en"), Amharic ("am"),
                        Afaan Oromoo ("om"), and Somali ("so")
    LanguageContext.jsx Context provider syncing localStorage, ?lang=, <html lang>, and meta tags
  hooks/                useLocalStorage, useSessionStorage, useInView, useCountUp, useNow,
                        useDebounce, useClickOutside, useSpeechRecognition
  utils/                ethiopianDate.js, holidays.js, openingHours.js, search.js, ics.js, analytics.js
  components/           Modular section & UI components, each paired with its own .css file
```

---

## Staff Content Updates

1. **Opening Hours (`src/utils/openingHours.js`)**: Update `LIBRARY_HOURS` (`openTime`, `lunchStart`, `lunchEnd`, `closeTime`) in one place; the Hours card, live `Africa/Nairobi` Open/Closed badge, FAQ answer, Footer summary, and `Library` JSON-LD update automatically.
2. **Holidays (`src/data/content.js`)**: Confirm which national/religious holidays the library observes, and update movable holiday Gregorian dates once a year in `CONTENT.holidays`.
3. **Announcements, Rules, Testimonials, FAQs (`src/data/content.js`)**: Edit entries with translations in `en`, `am`, `om`, and `so`. Replace sample rules and placeholder testimonials with real approved quotes.
4. **Books, Events, Partners (`src/data/books.js`, `src/data/events.js`, `src/data/partners.js`)**: Follow the instructions at the top of each file.
5. **Images (`public/images/`)**: Replace `hero.jpg`, `about.jpg`, `gallery-1.jpg`..`gallery-4.jpg` (plus optional `gallery-5.jpg`..`gallery-8.jpg`, partner logos, or book covers) with optimized JPG/WebP files.
6. **Forms (`src/components/BookRequestForm.jsx`, `src/components/Contact.jsx`)**: Connect Formspree, EmailJS, or Google Forms at the marked comments (currently both fall back to `mailto:` / Telegram links and `localStorage`).
7. **Analytics (`index.html`, `src/utils/analytics.js`)**: Set `enabled: true` and update `domain` in `window.EMERTA_ANALYTICS_CONFIG` to enable cookie-free Plausible analytics (Do Not Track is respected automatically).
8. **Intro Replay**: Press `Esc` or click anywhere on `#intro-overlay` to dismiss it; append `?intro=1` to the URL to replay the intro on subsequent visits in the same session.
9. **Translations (`src/i18n/translations.js`)**: All Amharic (`am`), Afaan Oromoo (`om`), and Somali (`so`) strings are drafts and should be reviewed by native speakers before launch.

---

## AI Library Assistant (`POST /api/chat`)

The site includes a multilingual AI assistant (`src/components/Chatbot.jsx`) powered by Gemini Flash via `server/chatHandler.js` and grounded in `src/data/libraryKnowledge.js`.

### Running Locally

1. Add your Gemini API key to `.env` in the project root (without a `VITE_` prefix so it stays server-side):

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

2. Make sure `.env` is listed in `.gitignore` and never commit it.
3. Start the Vite development server:

   ```bash
   npm run dev
   ```

   `vite.config.js` loads `.env` on the server and mounts `/api/chat` via `server/chatHandler.js`, so plain `npm run dev` serves both the React app and `POST /api/chat`.

### Deploying on Vercel

1. Push the repository (without `.env`) to GitHub/GitLab/Bitbucket and import the project into Vercel (Framework Preset: **Vite**).
2. In Vercel **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` = your Gemini API key (for Production, Preview, and Development as needed).
   - `VITE_WEB3FORMS_KEY` = your Web3Forms key (if using the Book Request and Contact forms).
3. Deploy. Vercel automatically serves `api/chat.js` as a serverless function at `/api/chat`, sharing `server/chatHandler.js`.
