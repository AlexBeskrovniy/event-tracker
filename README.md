# Event Tracker

A full-stack personal calendar and event tracking web application built with **Next.js 16**, **React 19**, **Drizzle ORM**, **Neon Postgres**, and **Neon Auth** (Managed Better Auth).

## Features

- **Month & Day Views** — Interactive 7-column calendar grid with weekend/today highlights, event indicators, and a dedicated day view for managing daily tasks.
- **Event Management** — Create, edit, delete, and toggle completion status of events via a shared native `<dialog>` modal and Server Actions.
- **Priority Levels** — Categorize events as `Low`, `Medium`, or `High` with visual priority badges.
- **Authentication** — Email/password registration & sign-in plus **Google OAuth**, with route protection handled at the network boundary via Next.js 16 `proxy.ts`.
- **Dark Theme UI** — Custom dark palette built with Tailwind CSS v4 theme tokens, smooth micro-interactions, and loading skeletons (`<Suspense>`).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components `'use cache'`, `updateTag`, `proxy.ts`)
- **UI:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Database & ORM:** Neon Serverless Postgres (`@neondatabase/serverless`), Drizzle ORM (`drizzle-orm/neon-http`)
- **Auth & Validation:** Neon Auth (`@neon/auth`), Zod v4, Day.js

## Architecture Highlights

- **URL-driven navigation:** Month and day state live in route segments (`/app/[calendar]/[month]` and `/app/[calendar]/[month]/[day]`), enabling automatic prefetching, browser history, and reload persistence.
- **Month-level server caching:** `[calendar]/[month]/layout.tsx` loads and caches a full month's events once via `'use cache'` with per-user cache tags (`calendar:${userId}`), while the nested `[day]` page filters events client-side with zero extra database queries.
- **Secure mutations:** Server Actions validate inputs with Zod, verify calendar/event ownership against the authenticated user, and trigger instant read-your-own-writes UI updates with `updateTag`.

## Getting Started

### Prerequisites

- Node.js 20+
- A [Neon](https://neon.tech) Postgres database with **Neon Auth** enabled

### Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   Required variables:
   - `DATABASE_URL` — Neon Postgres connection string
   - `NEON_AUTH_BASE_URL` — Neon Auth endpoint URL
   - `NEON_AUTH_COOKIE_SECRET` — Secret key (32+ characters) for signing session cookies

3. **Apply database schema:**
   ```bash
   npx drizzle-kit push
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Deployment (Vercel)

1. Connect the repository to **Vercel** (or link via the **Neon–Vercel Integration** with Auth enabled).
2. Add `DATABASE_URL`, `NEON_AUTH_BASE_URL`, and `NEON_AUTH_COOKIE_SECRET` in **Vercel → Project Settings → Environment Variables**.
3. Add your Vercel domain (`https://<your-app>.vercel.app`) to **Trusted Domains** in the Neon Auth console.
4. For **Google OAuth**, register `{NEON_AUTH_BASE_URL}/callback/google` as an **Authorized redirect URI** in Google Cloud Console.
