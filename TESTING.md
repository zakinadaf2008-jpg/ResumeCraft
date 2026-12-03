# ResumeCraft test plan

Run these checks locally (`npm run dev` / `npm run preview`) and repeat smoke checks on the hosted Vercel URL using fictional sample data (`Frontend Internship`, `Campus Placement`). Record build/URL, viewport, result, and any issue.

| ID | Priority | Area and steps | Pass condition |
|---|---|---|---|
| T01 | P0 | **Landing & direct access.** Open `/` at 360 px and 1280 px, click **See a sample**, **My resumes**, and **Create a resume**. | Public sample is visible with zero horizontal scroll. **My resumes** opens `/resumes` and **Create a resume** opens `/resumes/new` with no login required. |
| T02 | P0 | **Create, auto-save, and reload.** On `/resumes/new`, enter title **Frontend Internship** and edit personal info, skills, and projects. Wait for auto-save status, then refresh the browser. | URL promotes to `/resumes/:id`, status reports saved locally, and refreshing restores all typed content from `localStorage`. |
| T03 | P0 | **Multiple resumes & duplicate.** Return to `/resumes`, create or duplicate a resume to produce **Frontend Internship (Copy)**, rename to **Campus Placement**, edit it, and reload. | Both independent resumes appear on `/resumes` sorted newest-updated first; editing one leaves the other intact. |
| T04 | P0 | **Live preview & validation.** Edit skills and projects, leave optional entries empty, click **Download PDF** with missing name or invalid email, then fix and verify. | Preview updates as you type and omits blank sections. Invalid export focuses and explains the first invalid field while auto-save keeps working for incomplete drafts. |
| T05 | P0 | **Delete.** On `/resumes`, click **Delete**, cancel once, then confirm deletion. Visit the deleted `/resumes/:id` URL directly. | Cancel keeps the resume. Confirm removes only the selected resume from `localStorage`; its direct URL shows **This resume is unavailable**. |
| T06 | P0 | **Storage error recovery.** Simulate corrupted `localStorage` JSON or quota error and reload `/resumes`. | App does not crash and displays a recoverable error banner without losing UI navigation. |
| T07 | P0 | **Classic A4 PDF export.** Download a valid Classic PDF after editing, inspect selectable text and layout, and test multi-page long content plus retry on error. | PDF is selectable-text A4, matches preview order, fits sample on 1 page (< 5s), and flows multi-page content cleanly without modifying saved data. |
| T08 | P0 | **Responsive & keyboard.** Complete create, duplicate, edit, preview, and export at 360 px and 1280 px using keyboard navigation and mobile **Edit** / **Preview** tabs. Refresh a direct `/resumes/:id` URL on Vercel. | No horizontal page scroll, visible focus rings, trapped dialog focus, and direct-link refresh works on Vercel. |
| T09 | P1 | **Extended sections & Modern template.** Add work experience, certifications, and switch to Modern template. | Entries persist in `localStorage` and match both HTML preview and A4 PDF. |
