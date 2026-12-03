# ResumeCraft technology stack

| Approved tool | Responsibility |
|---|---|
| React and TypeScript | Build UI and define typed contracts for routes, forms, and resume data. |
| Vite | Run the local development server and build the static frontend. |
| Tailwind CSS | Implement responsive layouts, design tokens, and component styles. |
| React Router | Handle landing, dashboard, editor, and fallback routes. |
| React Hook Form | Hold editor form values, dirty state, and repeatable entries. |
| Zod | Validate `localStorage` data, normalize draft data, and enforce export requirements. |
| Browser `localStorage` | Persist resume records locally in the user's browser without any backend. |
| React PDF (`@react-pdf/renderer`) | Generate selectable-text A4 PDFs in the browser on demand. |
| Lucide React | Provide icons for common actions, paired with accessible names. |
| Vercel | Build and host the standalone Vite SPA with deep-link support. |
| GitHub | Version the project and lockfile. Trigger Vercel builds. |

Keep one standalone React SPA with React Hook Form, Zod, and browser `localStorage`. Any additional runtime dependency or architectural change requires a concrete need tied to the PRD.
