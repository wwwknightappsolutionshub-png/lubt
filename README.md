# Let Us Bloom Together — Production Website

Modern, mobile-first website and CMS for **Let Us Bloom Together CIC**, built with **Payload CMS 3** + **Next.js 15** + **PostgreSQL**.

## Stack

| Layer | Technology |
|-------|------------|
| CMS / Admin | Payload CMS 3 (`/admin`) |
| Frontend | Next.js 15 App Router |
| Database | PostgreSQL 16 |
| API | Payload REST + GraphQL at `/api` |
| Styling | Tailwind CSS 4 |
| Fonts | Anek Bangla (display), Montserrat (UI), system sans (body) |

## Extracted legacy content

Content from https://www.letusbloomtogether.co.uk is in `extracted/`:

- `extracted/pages/all-pages.json` — 15 WordPress pages
- `extracted/posts/all-posts.json` — 13 blog posts
- `extracted/media/files/` — 84 media uploads
- `extracted/media/gallery/` — 9 event gallery images
- `extracted/pages/html/` — rendered HTML for main routes
- `extracted/content-manifest.json` — structured seed data

## Setup

```bash
cd "C:\Users\Knight Hub\Desktop\Products\new_lubt"
copy .env.example .env
docker compose up -d
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

- Website: http://localhost:3000
- CMS Admin: http://localhost:3000/admin
- Default admin: `admin@letusbloomtogether.co.uk` / `ChangeMeNow!2026`

## Production

```bash
npm run build
npm run start
```

Set `PAYLOAD_SECRET`, `DATABASE_URI`, and `NEXT_PUBLIC_SERVER_URL` in production.
