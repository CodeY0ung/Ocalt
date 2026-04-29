# Task Plan

## Done

- [x] Copied `Brief.md` and `Agents.md` into the project root.
- [x] Created `KEYS_NEEDED.md` and `.env.example`.
- [x] Scaffolded a Next.js 14 TypeScript app.
- [x] Implemented the ARCANUM community homepage.
- [x] Added mock boards, posts, tags, categories, country badges, and search ranking.
- [x] Added protected modal flows for sign-in, writing, and board creation.
- [x] Added mock `/api/search` and `/api/geo` endpoints.
- [x] Added Supabase schema and RLS draft.
- [x] Added country/language viewing for Korean, English, Japanese, and Portuguese.
- [x] Localized UI labels, board descriptions, post titles, post bodies, dates, and search results.
- [x] Stored provided Supabase credentials in ignored `.env.local`.
- [x] Connected email/password and OAuth buttons to Supabase Auth client.

## Pending With Real Keys

- [ ] Enable and configure Google OAuth and Apple OAuth providers in the Supabase dashboard.
- [ ] Replace mock CRUD with Supabase mutations.
- [ ] Replace mock geo detection with ip-api.com or ipinfo.io plus server-side caching.
- [ ] Store user language preference in profile settings after real auth is connected.
- [ ] Add Playwright E2E tests after the real auth callback URLs are configured.
- [ ] Configure Vercel deployment and production domain.

## Blockers

- Supabase project credentials are needed for real persistence and OAuth.
- Apple OAuth requires Apple Developer configuration.
