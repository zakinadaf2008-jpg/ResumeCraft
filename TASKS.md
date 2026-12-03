# ResumeCraft implementation checklist

Standalone frontend-only architecture using browser `localStorage`, React Hook Form, Zod, Tailwind CSS, and `@react-pdf/renderer`. Use [TESTING.md](TESTING.md) as verification gates.

| Phase | Scope | Completion gate |
|---|---|---|
| 1. Documentation pivot | All project docs | `AGENTS.md`, `PRD.md`, `ARCHITECTURE.md`, `TECH_STACK.md`, `DESIGN_SYSTEM.md`, `TASKS.md`, `TESTING.md`, `DEPLOYMENT.md`, and `README.md` reflect standalone `localStorage` architecture. |
| 2. Remove auth | Routes & landing | Login, register, email confirmation, sign-out, and route guards removed. Landing links directly to `/resumes` and `/resumes/new`. |
| 3. Remove Supabase | Dependencies & env | `@supabase/supabase-js`, Supabase client, env config, and unused migration files removed from the app. |
| 4. LocalStorage CRUD | Persistence & duplicate | Resumes auto-save to `localStorage`, restore on reload, and support create, edit, duplicate, delete, live Classic preview, and A4 PDF export. |
| 5. Testing & cleanup | Build & QA | Unused files/deps removed, `npm install` and `npm run build` pass, and standalone checks (`T01`–`T09`) are verified. |
| 6. Deployment | GitHub & Vercel | Standalone `vercel.json` verified, no `.env.local` or secrets committed, pushed to GitHub, and deployed to Vercel. |
| 7. Extended MVP (P1) | Extra sections & Modern | Work experience, certifications, and Modern template added after standalone P0 deployment passes. |

## Phase checklist

- [x] **Phase 1 — Documentation:** Update all docs for standalone `localStorage` architecture.
- [x] **Phase 2 — Remove auth:** Remove login/register/guards and link directly from landing to builder.
- [x] **Phase 3 — Remove Supabase:** Remove `@supabase/supabase-js`, client/env modules, and unused integration files.
- [x] **Phase 4 — LocalStorage:** Implement `localStorage` storage module, auto-save, duplicate resume action, and preserve preview/PDF export.
- [ ] **Phase 5 — Testing & cleanup:** Run `npm install`, `npm run build`, credential check, and standalone workflow verification. *(Build, lockfile, credential scan, and `localStorage`/PDF checks passed; interactive browser responsiveness at 360 px / 1280 px pending in your browser.)*
- [ ] **Phase 6 — Deployment:** Commit and push to GitHub, deploy standalone Vite SPA to Vercel, and run hosted smoke checks.
- [ ] **Phase 7 — P1 (Optional later):** Add work experience, certifications, and Modern template.
