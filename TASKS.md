# Task Plan

## Done

- [x] Removed the previous ARCANUM/Next.js implementation.
- [x] Copied the new OCCULTRY `BRIEF.md` into the project root.
- [x] Created a React Vite frontend structure.
- [x] Created a Spring Boot backend skeleton.
- [x] Added PostgreSQL schema draft for books, forum, feed, tags, notes, and search logs.
- [x] Added mock-first Library, Forum, and Feed UI.

## Next

- [ ] Connect frontend API calls to Spring Boot endpoints.
- [ ] Implement JWT auth with Spring Security.
- [ ] Apply PostgreSQL schema and add JPA entities/repositories.
- [ ] Add book popularity and search scoring API.
- [ ] Add book-linked forum post creation.
- [ ] Add private/public feed profile behavior.
- [ ] Add Vercel frontend deployment and Railway/Render backend deployment.

## Blockers

- OAuth provider credentials are needed for Google and Apple sign-in.
- PostgreSQL connection details are needed before backend persistence can run.
