# Zuheir Realty

A Next.js marketing website with a file-based admin CMS. Public content, admin users, blog posts, news posts, services, projects, and inbound submissions are stored in `data/db.json`.

## Quick Start

```bash
npm install
npm run seed
npm run dev
```

Open:

- Public site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`

## Demo Accounts

Run `npm run seed` first. It resets `data/db.json` to a clean demo state, including sample content and submissions.

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@zuheir.com` | `admin123` |
| Content Editor | `content@zuheir.com` | `welcome123` |
| Marketing Manager | `marketing@zuheir.com` | `welcome123` |
| Contact Manager | `contact@zuheir.com` | `welcome123` |
| Projects Editor | `projects@zuheir.com` | `welcome123` |
| Blog Editor | `blog@zuheir.com` | `welcome123` |
| News Editor | `news@zuheir.com` | `welcome123` |

## How To Test The Project

1. Start the app with `npm run dev`.
2. Visit the public pages: `/`, `/about`, `/services`, `/projects`, `/blog`, `/news`, `/contact`.
3. Sign in at `/admin/login` with the admin account.
4. Confirm the dashboard shows demo contact messages and project inquiries.
5. Edit homepage, services, projects, blog, or news content from the admin area and refresh the public site to verify changes.
6. Log in with a non-admin account to verify role-based access is working.
7. Submit the public contact form or a project inquiry and confirm it appears in the admin submissions pages.

## Seed Data

- Source of truth: `data/seed.json`
- Runtime database: `data/db.json`
- Reset command: `npm run seed`

`npm run seed` overwrites `data/db.json`. Use it anytime you want to restore the project to a known demo state.

If `data/db.json` is missing, the app recreates it from `data/seed.json` on startup.

## Project Structure

- `src/app/(public)` public-facing pages
- `src/app/admin` admin dashboard and editors
- `src/lib/actions.ts` server actions for CRUD and form submissions
- `src/lib/auth.ts` cookie-based authentication and permissions
- `src/lib/db.ts` JSON database loader and persistence
- `data/seed.json` committed demo dataset
- `data/db.json` active local database

## Scripts

- `npm run dev` start the development server
- `npm run build` build the production app
- `npm run start` start the production server
- `npm run lint` run ESLint
- `npm run seed` restore demo data
