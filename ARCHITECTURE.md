# ResumeCraft system architecture

Implement ResumeCraft as a standalone React single-page application hosted on Vercel. All resume persistence lives in browser `localStorage` with zero external backend, database, or authentication dependencies. The browser renders the live editor preview and generates downloadable A4 PDFs on demand.

## 1. System architecture

```mermaid
flowchart LR
    V["Vercel static hosting"] -->|"Serves React SPA"| B["Browser"]
    B -->|"Reads and writes JSON"| L["Browser localStorage"]
    B -->|"Generates A4 PDF locally"| F["PDF download"]
```

Vercel serves the static Vite bundle. The browser is the complete runtime for UI state, Zod validation, `localStorage` persistence, and PDF generation.

## 2. Frontend architecture

Use Vite and TypeScript for the React application, React Router for navigation, Tailwind CSS for layout and styling, React Hook Form + Zod for form state and validation, React PDF for A4 PDF export, and Lucide React for icons. Pair icon-only controls with accessible labels.

| Route | Screen or responsibility |
|---|---|
| `/` | Aubergine-and-coral landing page showing the static public sample resume, **See a sample**, **My resumes** (`/resumes`), and **Create a resume** (`/resumes/new`). |
| `/resumes` | Dashboard with locally saved resume cards, **New resume**, **Edit**, **Duplicate**, and **Delete**. |
| `/resumes/new`, `/resumes/:resumeId` | Shared editor with blank defaults or a loaded local resume. Desktop split view and mobile Edit/Preview tabs. |
| Unmatched route | Not-found message and link back to home or dashboard. |

Use React Hook Form in the editor. Define Zod validation for `localStorage` normalization (`draftContentSchema`, `storedResumeSchema`) and stricter export rules (`exportContentSchema`). Drafts allow incomplete content; PDF export requires a nonblank full name and valid contact email.

## 3. Local storage schema

All resumes are stored under a versioned `localStorage` key (`resumecraft.resumes.v1`) as a JSON array of resume records validated with Zod on read and write.

| Field | Type | Rule |
|---|---|---|
| `id` | UUID string | Primary key generated when a new draft or duplicate is created. |
| `title` | String | Nonblank after trimming. Defaults to `"Untitled resume"`. |
| `template` | String | Defaults to `"classic"`. (`"modern"` added in P1). |
| `content` | Object | Structured resume JSON validated by `draftContentSchema`. |
| `createdAt` | ISO-8601 string | Set on creation and preserved across updates. |
| `updatedAt` | ISO-8601 string | Updated on every create, duplicate, or save. |

## 4. Storage operations (`src/features/resumes/storage.ts`)

| Operation | Behavior |
|---|---|
| List | Read `resumecraft.resumes.v1`, validate entries safely with Zod, and return metadata sorted by `updatedAt` descending. Handle corrupt JSON or unavailable storage with a recoverable error state. |
| Read | Look up a resume by `id` from `localStorage`. Treat missing or invalid IDs as `unavailable`. |
| Create / Update (Auto-save & Save draft) | Persist `id`, normalized `title`, `template`, and `content` into `localStorage`, updating `updatedAt`. Promote `/resumes/new` to `/resumes/:id` without unmounting the editor on first save. |
| Duplicate | Clone an existing resume into a new UUID with title `<original.title> (Copy)` and fresh entry IDs, saving immediately to `localStorage`. |
| Delete | Confirm the named resume, remove it by `id` from `localStorage`, and update the dashboard list. |

## 5. State management and auto-save

- **Active screen and resume ID:** React Router.
- **Editor draft and validation:** React Hook Form (`useForm`, `useFieldArray`, `useWatch`).
- **Auto-save:** Editor edits trigger a short debounced write (~300 ms) to `localStorage`, flushed immediately on **Save draft**, route unmount, or `beforeunload`.
- **Live preview:** Subscribes to current form values via `useWatch` so updates render immediately.

## 6. PDF generation workflow

1. On **Download PDF**, validate the current draft with `exportContentSchema`, expand any section containing errors, and focus the first invalid field.
2. Take a snapshot of the current content and selected template. Share section order and empty-section filtering via `prepareClassicResumeData`.
3. Generate a selectable-text A4 document in the browser using `@react-pdf/renderer` (lazy-loaded on demand).
4. Download with a safe filename derived from the resume title. Show **Preparing PDF…** during generation and offer retry on failure. Export performs no storage write.

## 7. Folder structure

| Path | Responsibility |
|---|---|
| `src/app/` | Router and shared app layout (`App.tsx`, `AppLayout.tsx`, `router.tsx`) |
| `src/pages/` | Landing, dashboard, editor, and not-found screens |
| `src/components/` | Shared UI primitives, status banners, form fields, and confirmation dialog |
| `src/features/resumes/` | `localStorage` CRUD module (`storage.ts`), types, Zod schemas, editor sections, preview, and PDF renderer |
| `vercel.json` | Standalone SPA routing configuration |
