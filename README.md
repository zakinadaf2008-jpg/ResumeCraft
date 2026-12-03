# ResumeCraft

ResumeCraft helps college students and fresh graduates turn coursework, skills, and projects into a professional resume. Users can create, edit, duplicate, and delete multiple resume versions directly in their browser, see edits in a live preview, persist drafts automatically via `localStorage`, and download a selectable-text A4 PDF—with no login or backend required.

## Scope

- **Core standalone builder (P0):** Public landing page with a sample resume, direct access to the dashboard and editor without authentication, create/edit/duplicate/delete resumes, automatic `localStorage` persistence, five core editor sections, Classic template, responsive live preview, and A4 PDF download.
- **Extended MVP (P1):** Work experience, certifications, and Modern template (added after P0 standalone checks pass).

## Local setup

1. Install Node.js 20.19+ (see `.nvmrc`). Clone the repository and open its root.
2. Run `npm install` (or `npm ci` with the lockfile), then `npm run dev`.
3. Open the URL printed by Vite. No environment variables, API keys, or database setup are required.

| Command | Purpose |
|---|---|
| `npm ci` | Install the dependencies pinned in the lockfile. |
| `npm run dev` | Run the Vite development server. |
| `npm run build` | Run the production build, including the TypeScript check (`tsc -b && vite build`). |
| `npm run preview` | Serve the built `dist/` bundle locally for a production-build smoke test. |

## Project documents

| Document | Purpose |
|---|---|
| [PRD.md](PRD.md) | Scope and acceptance criteria |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Visual tokens, screen patterns, and accessibility |
| [TECH_STACK.md](TECH_STACK.md) | Approved frontend tools and responsibilities |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Routes, `localStorage` persistence, and PDF flow |
| [AGENTS.md](AGENTS.md) | Development rules for contributors and coding agents |
| [TASKS.md](TASKS.md) | Implementation order and phase gates |
| [TESTING.md](TESTING.md) | Test cases and release checks |
| [DEPLOYMENT.md](DEPLOYMENT.md) | GitHub and standalone Vercel deployment setup |
