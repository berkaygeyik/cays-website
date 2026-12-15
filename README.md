# Cays

A static marketing website for **Cays**, a café/breakfast restaurant in
Lörrach-Brombach, Germany. Bilingual (English/German), no backend of its own —
all content (menu, images, translations) is hardcoded in `src/data` and
`src/i18n`, and the contact/reservation forms are delivered by email through
[Web3Forms](https://web3forms.com/).

![Cays homepage screenshot](./.github/screenshot.jpg)

## Screenshots

| Menu overview | Menu category |
| --- | --- |
| ![Menu overview](./.github/screenshot-menu.jpg) | ![Breakfast menu category](./.github/screenshot-menu-category.jpg) |
| **Table reservation form** | **Mobile** |
| ![Table reservation](./.github/screenshot-reservation.jpg) | <img src="./.github/screenshot-mobile.jpg" alt="Mobile homepage" width="240" /> |

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for the dev server and build
- [React Router v7](https://reactrouter.com/) for routing, with route-based
  code splitting via `React.lazy`
- [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first config, no
  `tailwind.config.js`)
- Self-hosted variable font via `@fontsource-variable/inter`
- [react-icons](https://react-icons.github.io/react-icons/) for icons

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173` by default.

## Scripts

```bash
npm run dev       # start the Vite dev server
npm run build     # type-check (tsc -b) and build for production
npm run lint      # run ESLint
npm run preview   # preview a production build locally
```

There is no test suite configured in this repo.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/menu` | Menu overview |
| `/menu/:slug` | Menu category — slugs: `breakfast`, `pfannen`, `toasts`, `waffles`, `cakes`, `hot-drinks`, `cold-drinks`, `alcohol` |
| `/about` | About |
| `/gallery` | Gallery |
| `/contact` | Contact |
| `/reservations/table` | Table reservation |
| `/reservations/events` | Event reservation |
| `/impressum` | Legal notice (German Impressumspflicht) |
| `/datenschutz` | Privacy policy |
| `*` | 404 |

## Project structure

```
src/
  components/   # shared UI components
  pages/        # one component per route
  layouts/      # MainLayout (Navbar + Outlet + Footer)
  router/       # route definitions
  data/         # hardcoded menu/category/image data
  i18n/         # translations + language context (en/de)
  hooks/        # shared hooks (scroll tracking, page <title>/meta, in-view)
  utils/        # form submission (Web3Forms), German email formatting
  types/        # shared TypeScript types
public/images/  # served as-is, referenced by plain string paths
public/robots.txt, public/sitemap.xml  # SEO
```

## Forms

The contact, table-reservation and event-reservation forms post to Web3Forms
(`src/utils/web3forms.ts`) from the browser, so submissions arrive by email
without a page reload. Email field labels are always built in German
(`src/utils/formMessages.ts`), regardless of the site language; free text the
visitor types is passed through unchanged. The Web3Forms access key is a
public, client-side key by design.

There are two delivery modes, picked when the site is built
(`src/utils/formApi.ts`):

- **Default (Vercel):** everything goes through Web3Forms as described above.
- **`VITE_BACKEND=hetzner` (own web server with PHP):** the forms post to
  `/api/reservation.php` (`server/api/`). Table and event requests reach the
  café as a mail with "confirm" and "decline" buttons; one tap on the button and
  one confirm tap on a small page sends the guest an automatic mail (German or
  English). The privacy page switches to the matching text. Setup and test steps
  are in `server/README.md`.

## Deployment

The site is a static build (`npm run build` → `dist/`) and runs on Vercel and on
a regular web server from the same code. Both need one thing: every route that
is not a real file (`/menu`, `/contact`, …) must be answered with `index.html`,
otherwise a direct visit or a page refresh returns 404.

- **Vercel:** `vercel.json` contains that rewrite. Every push to `main` deploys
  automatically; other branches get a preview URL.
- **Regular web server:** upload the *contents* of `dist/` to the web root.
  - Apache: `public/.htaccess` is copied into `dist/` by the build and does the
    rewrite (needs `mod_rewrite` and `AllowOverride FileInfo` or `All`).
  - nginx: use `deploy/nginx.conf.example` as a starting point.
- **Own server with the reservation backend:** build with
  `VITE_BACKEND=hetzner npm run build`, upload `dist/` and `server/api/` (as
  `api/`), and follow `server/README.md`. Keep the Vercel build without that
  variable until the new server has proven stable.
- The site expects to live at the **root of its domain** (asset and image paths
  start with `/`). Serving it from a sub-folder needs `base` set in
  `vite.config.ts`.

Large images should be committed as WebP and kept out of `public/` unless the
site actually references them, since everything in `public/` ships to production.

## "New at Cays" poster strip

The home page shows a swipeable strip of announcement posters (`src/components/NewsStripSection.tsx`).
To add, change or remove a poster, edit `src/data/news.ts` and put the image (WebP, ~1024 px wide) into `public/images/news/`.
The poster stays as designed; only the title and caption below it follow the selected language (EN/DE).

## i18n

Language is stored in `src/i18n/translations.ts` (one object per language) and
persisted to `localStorage`. When adding UI copy, add the key to **both** the
`en` and `de` blocks in the same nested location.

## SEO

`index.html` includes Open Graph/Twitter meta tags and `CafeOrCoffeeShop`
JSON-LD structured data, and `public/robots.txt` / `public/sitemap.xml` list
the site. They all point at the production domain `https://cays-brombach.de`.
If the domain ever changes, update it in those three files (and `server_name`
in `deploy/nginx.conf.example`).

## Known TODOs

- `src/pages/ImpressumPage.tsx` and the privacy policy (`privacyPage` in
  `src/i18n/translations.ts`) are generic texts and have not had a legal
  review. The Hosting and Forms sections have a Hetzner variant that is shown
  automatically with `VITE_BACKEND=hetzner`; it claims a data processing
  agreement, so accept Hetzner's AVV before going live.

## License & content

No license is granted: all rights reserved. The café's photos, logo and menu
belong to their owners; some category photos are Unsplash stock images
(free to use under the Unsplash License).
