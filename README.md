# PAMIDOR Export Platform — Project Skeleton

Own-farm tomato exporter platform: international B2B website + FastAPI backend + PostgreSQL,
built as independent services (frontend / backend / database).

This is the **foundation layer**. It is not yet feature-complete against the full master
spec — see "What's scaffolded" vs "What's next" below.

## Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, next-intl (en / ru / uz)
- **Backend**: FastAPI, SQLAlchemy 2.0, Alembic, JWT auth (access + refresh), Pydantic v2
- **Database**: PostgreSQL 16
- **Infra**: Docker Compose, independent services, env-based config (no hardcoded secrets)

## Project layout

```
backend/            FastAPI app
  app/
    core/            settings, JWT, password hashing
    db/              SQLAlchemy session, declarative base
    models/          User, Buyer, Product, Inquiry, Quotation, ExportOrder
    schemas/         Pydantic request/response models
    api/v1/          versioned REST endpoints
  alembic/           DB migrations
  seed.py            creates the initial super admin user

frontend/            Next.js app
  src/
    app/[locale]/    localized routes: home, products, product detail,
                      request-quote, about, contact
    components/      Header, Footer, Hero, ProductCard, RequestQuoteForm
    i18n/, messages/ next-intl config + en/ru/uz translation files
    lib/api.ts       typed fetch client for the backend API

docker-compose.yml   db + backend + frontend
```

## Running locally

1. Copy env files:
   ```
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
   Set `JWT_SECRET_KEY` in `backend/.env` to a real random value before anything but local dev.

2. Start everything:
   ```
   docker compose up --build
   ```
   - Backend: http://localhost:8000 (docs at `/docs`)
   - Frontend: http://localhost:3000
   - Postgres: localhost:5432

3. Run migrations (first time, and after model changes):
   ```
   docker compose exec backend alembic revision --autogenerate -m "init"
   docker compose exec backend alembic upgrade head
   ```

4. Create the first admin login:
   ```
   docker compose exec backend python -m app.seed
   ```
   Override `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` env vars to set credentials.

## What's scaffolded now

- Core data model: `User` (admin roles), `Buyer`, `Product` (+ categories/images), `Inquiry`
  (quick "Request a Quote"), `Quotation` (+ line items, Incoterms, totals), `ExportOrder`.
- JWT auth for internal staff (`/api/v1/auth/login`, `/refresh`) with role-based access control.
- Public product catalog API (published products only) + admin CRUD for products.
- Public inquiry submission with auto-generated `PAM-REQ-YYYY-NNNN` numbers.
- Admin quotation builder API with auto-generated `PAM-QUO-YYYY-NNNN` numbers and computed totals.
- Buyer self-registration endpoint (email verification flow not yet implemented).
- Public website: Home, Products, Product detail (with quote form), Request a Quote,
  About, Contact — in English, Russian and Uzbek, architecture open to more languages.
- Brand design system wired into Tailwind (colors, fonts) per the brand guidelines.

## What's next (not built yet)

These are real modules from the full spec, intentionally left out of this first skeleton
so it stays reviewable — pick order of priority:

- **Admin dashboard UI** (`/admin` frontend app) — the backend API exists, there is no
  admin frontend yet.
- Buyer account portal (login, inquiry/order history, document downloads).
- PDF commercial offer generation (WeasyPrint is in `requirements.txt`, not wired up).
- Email notifications (SMTP) and Telegram notifications to the Export Manager.
- Farm management, harvest management, quality control, inventory/warehouse modules.
- Buyer CRM beyond the basic `Buyer` record.
- Export order lifecycle beyond the status field (logistics, documentation).
- Financial management and analytics/reporting (KPI dashboard).
- S3-compatible object storage wiring for product images and documents.
- CMS-style content management so non-coded page content (About, Farm, Quality sections)
  is editable from the Admin Panel rather than hardcoded in translation files.
- Nginx + HTTPS + deployment configuration for a production VPS.

No company facts (capacity, certificates, customer references, export history) have been
invented anywhere in the code or copy — placeholders are left for real content to be filled
in via the Admin Panel once it exists.

## UX/UI audit pass (frontend)

A full accessibility/responsive/conversion audit was applied on top of the skeleton above.
Summary in-repo; ask for the full write-up if needed. Highlights:

- Mobile navigation: accessible hamburger + drawer (focus trap, Escape, focus restore,
  `inert` background, portal-rendered so it isn't clipped by the header's `backdrop-blur`).
- Public product section is hidden entirely when empty on the homepage, and shows a
  branded "catalog is being updated" state (never a dev message) on `/products`.
- Brand palette updated to verified-contrast values (tomato `#B83227`, secondary text
  `#59645D`) — see audit notes for the computed WCAG ratios.
- Request a Quote is now a 2-step wizard (contact info → order details) with inline
  validation, autocomplete attributes, and idle/submitting/success/error states tied to
  the real backend response.
- Footer rebuilt as 4 columns + bottom bar (nav, business links, privacy/terms placeholders,
  language switcher); no invented contact details — a "contact on request" fallback links
  to Request a Quote instead.
- SEO: per-page metadata, hreflang alternates, `sitemap.xml`, `robots.txt`, static favicon.
- `next` pinned to the latest `14.2.x` patch and `lucide-react` added for icons. Note:
  `npm audit` still reports Next.js/next-intl advisories only fixed by major-version
  upgrades (Next 16 / next-intl 4) — out of scope here since it would break the current
  App Router setup; a dedicated upgrade pass is recommended separately.
