# PASAZOO — setup notes for agents

Persian (RTL) marketing site for «پاسازو», a mall management brand. React + Vite SPA with a
small Express API that stores content in a JSON file. No external services are required.

## Stack and layout

- `src/` — React app. Routes: `/`, `/about`, `/services`, `/portfolio`, `/contact`, `/admin`.
- `src/styles/global.css` — design tokens (`--purple-*`, `--lilac-*`), typography (Vazirmatn, self-hosted
  in `public/fonts`), buttons, form fields, reveal animation.
- `src/styles/site.css` — header, hero slider, services, projects, managers, closing band, footer.
- `src/styles/pages.css` — inner pages. `src/styles/admin.css` — the `/admin` panel.
- `server/index.js` — API: `GET /api/site`, `POST /api/contact`, admin auth + content CRUD + uploads.
- `server/seed.js` — first-run content (services, projects, managers, texts, contact details).

## Running in the sandbox

```sh
docker compose --project-name app -f docker-compose.base44.yml up -d
```

- Image: `pasazoo-app:latest`. **Rebuild with `docker build -t pasazoo-app:latest .`** — plain
  `docker compose build` fails here because buildx bake cannot read `/run/base44/app.env`
  (`additional privileges requested: pass "--allow=fs.read=../run/base44"`). `up -d` itself is fine.
- `web` (Vite dev server, host port 3000) proxies `/api` and `/uploads` to `api` (Express, port 4000).
- `api` watches `server/` with `node --watch`; the web container hot-reloads `src/`, `public/`,
  `index.html` and `vite.config.js` from bind mounts. Dependency changes need an image rebuild.
- `BASE44_PREVIEW_MODE=1` widens Vite's `allowedHosts` to the sandbox wildcard host (see
  `vite.config.js`); unset it and Vite only accepts localhost.

## Data

- Content lives in the named volume `app_pz-data` (`/data/db.json`), seeded from `server/seed.js`
  on first boot. Editing `seed.js` does **not** change an existing volume — update content through
  `/admin` (or `PUT /api/admin/content/:key`) instead, and keep `seed.js` in sync for fresh installs.
- Uploaded images go to the `app_pz-uploads` volume and are served at `/uploads/...`.
- To start over: `docker compose ... down -v` (deletes content and uploads).

## Admin panel

- `/admin`, password from `ADMIN_PASSWORD`. Local default is `pasazoo`
  (`.env.base44-defaults`, loaded first so a real value in `/run/base44/app.env` always wins).
- `SESSION_SECRET` signs the session cookie; the local default is a development placeholder.
- Tabs: contact messages, hero slider, services, projects, managers, why-us, CTA banner, site settings.

## Verifying

```sh
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
curl -s http://localhost:3000/api/site | head -c 200
curl -s -X POST http://localhost:3000/api/contact -H 'Content-Type: application/json' \
  -d '{"name":"آزمون","phone":"09120000000","message":"پیام آزمایشی برای بررسی فرم"}'
```

The contact endpoint validates name/phone/message and returns `422` with `errors` on failure.

## Notes

- The site is fully RTL (`html dir="rtl"`); use logical CSS properties (`inset-inline`, `margin-inline`).
- Persian digits are used in copy; keep numerals in the same style when adding content.
- Images live in `public/images` and are referenced from `server/seed.js` (`/images/...`).
