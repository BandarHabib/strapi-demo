# Strapi × Angular 17 Demo

A minimal end-to-end demo to evaluate **Strapi v5** as a replacement for the
**Kentico-based EtimadPortal** (legacy .NET CMS), wired into an Angular 17 app
that mirrors the same toolchain/versions as `ncgr.subscriptions-frontend`.

```
strapi-demo/
├── backend/    # Strapi v5 (TypeScript, SQLite, content types + seed data)
└── frontend/   # Angular 17.3 (standalone, RxJS, ngx-translate)
```

---

## 1. Run the Strapi backend

```bash
cd backend
npm install
npm run develop
```

- Admin panel: <http://localhost:1337/admin> (create your admin user on first run)
- REST API:   <http://localhost:1337/api>
- Database:   SQLite at `backend/.tmp/data.db` (zero setup)

On first boot the app's `bootstrap()` (in `backend/src/index.ts`) will:

1. Open **public read permissions** on the demo content types, so the Angular
   app can call the API without auth.
2. **Seed sample content**: 2 pages, 1 service category, 2 services, 2 FAQs,
   4 menu items — so the frontend has something to render immediately.

### Content types (Strapi side)

| Content type      | Mirrors EtimadPortal feature        |
|-------------------|-------------------------------------|
| `page`            | `SimplePage`, `LandingPage`, `AboutEtimad`, `PoliciesAndStrategies`, `Release` |
| `service-category`| `ServiceCategoriesController`       |
| `service-item`    | `ServicesController`                |
| `faq`             | `FAQController`                     |
| `menu-item`       | `NavigationController`              |

Each type has `draftAndPublish` + i18n localization enabled — the two Kentico
features you'll want to compare head-to-head.

---

## 2. Run the Angular frontend

```bash
cd frontend
npm install
npm start          # serves on http://localhost:4200
```

Routes:

- `/` — Home (featured services pulled from Strapi)
- `/services` — Categories + nested services
- `/faq` — Collapsible FAQ list
- `/pages/:slug` — Generic CMS page (try `/pages/about-etimad`)

The top navigation itself is fetched from Strapi (`/api/menu-items`), so you
can add/reorder menu items from the admin panel and see them appear after a
refresh — exactly the kind of editorial workflow Kentico provides today.

### Versions (mirrored from `ncgr.subscriptions-frontend`)

| Package                         | Version    |
|---------------------------------|------------|
| `@angular/*`                    | `^17.3.12` |
| `@angular/cdk`                  | `^17.3.10` |
| `@angular-devkit/build-angular` | `^17.3.15` |
| `@angular/cli`                  | `^17.3.15` |
| `rxjs`                          | `~7.5.0`   |
| `zone.js`                       | `~0.14.10` |
| `typescript`                    | `~5.4.5`   |
| `@ngx-translate/core`           | `^16.0.4`  |

> **NCL note**: the real NCGR Component Library (`@ncgr-ui/*`, `@ncgr-shared/*`)
> lives on a private registry (`http://10.13.98.7:8081/...`). This demo uses
> plain HTML so it can be installed/run anywhere. Once you point this app at
> the NCGR registry, the same components you use in `subscriptions-frontend`
> drop in unchanged — the only thing the demo proves out is the Strapi data
> binding.

---

## 3. Strapi vs Kentico — feature checklist

A pragmatic comparison against what EtimadPortal uses today.

| Concern                              | Kentico (current EtimadPortal) | Strapi v5 (this demo)                       |
|--------------------------------------|--------------------------------|---------------------------------------------|
| Visual content editing               | Yes — Page Builder/MVC widgets | Yes — Content Manager (Block-style editor)  |
| Custom content types / page types    | Yes                            | Yes (`schema.json` per content type)        |
| Draft / publish workflow             | Yes                            | Yes (`draftAndPublish: true`)               |
| Versioning / version history         | Yes                            | Yes (history plugin, EE; CE has draft only) |
| Internationalization                 | Yes (Kentico Localization)     | Yes (`i18n` plugin, built in)               |
| Media library                        | Yes (Media Library)            | Yes (built-in, S3/Cloudinary providers)     |
| Role-based access control            | Yes                            | Yes (Users & Permissions plugin)            |
| Forms                                | Yes (Form Builder)             | Partial — use a custom content type or [forms plugin](https://market.strapi.io) |
| Webhooks / integrations              | Yes                            | Yes (built-in webhooks UI)                  |
| Headless REST + GraphQL              | Partial (REST only by default) | **Yes** — REST + GraphQL out of the box     |
| Search                               | Yes (built-in Smart Search)    | Plugin (Meilisearch / Algolia / typesense)  |
| Page URL routing / aliases           | Yes                            | Yes via `slug` field + Angular `:slug` route |
| Caching / output cache               | Yes                            | Strapi cache plugin; CDN/edge typical       |
| Hosting / cost                       | Windows + SQL Server + license | Node + any RDBMS, OSS (CE free; cloud opt.) |
| Stack                                | .NET Framework + Razor + jQuery| Node 20+ + TypeScript + React admin         |
| Live preview                         | Yes                            | Yes (Preview feature, v5)                   |
| Programmable lifecycle hooks         | Yes (Global events)            | Yes (lifecycle hooks per content type)      |
| Mobile-ready admin                   | Limited                        | Yes (admin is responsive React SPA)         |

### Things to specifically test in the admin

1. **Create a new `Page`** in `Content Manager → Page`, fill body, publish, and
   refresh `/pages/<slug>` in the Angular app.
2. **Add a locale** under `Settings → Internationalization` (e.g. `ar`), then
   translate the seeded About page and verify a `?locale=ar` API call returns it.
3. **Reorder menu items** by editing the `order` field and confirm the Angular
   top nav re-renders.
4. **Tweak permissions** under `Settings → Users & Permissions → Roles → Public`
   to see how granular per-action ACL is compared to Kentico role permissions.
5. **Add a webhook** under `Settings → Webhooks` to push to a placeholder URL
   on publish — the equivalent of Kentico's event handlers.

---

## 4. Next steps

- Swap the SQLite db for PostgreSQL (edit `backend/config/database.ts` +
  `.env`) to mirror EtimadPortal's SQL Server posture.
- Drop in the `@ncgr-ui/*` packages by adding the same `.npmrc` you have in
  `ncgr.subscriptions-frontend`, then replace the plain HTML in
  `frontend/src/app/features/**` with NCL components.
- Generate strongly typed API clients with `@strapi/types-generator` if you
  want full DTO parity with what the EF models gave you in Kentico.
