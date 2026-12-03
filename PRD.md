# ResumeCraft — Product Requirements Document

| Item | Detail |
|---|---|
| Audience for this document | First-semester engineering students and project contributors |
| Delivery target | Standalone frontend-only resume builder deployed on Vercel |
| Core completion gate (P0) | A visitor can open the builder directly from the landing page, create, edit, duplicate, and delete resumes persisted automatically in `localStorage`, preview edits live, and download a selectable-text A4 PDF. |
| Product MVP (P1) | The P0 workflow plus all seven editor sections and two professional templates. |

## 1. Product overview

ResumeCraft is a standalone web application that helps students and freshers create professional resumes without design or coding experience and without creating an account. Users open the builder directly from the landing page, manage multiple resumes from their browser dashboard, and complete a guided editor with a real-time preview. Resume drafts save automatically to browser `localStorage`, stay strictly on the user's device, and export to selectable-text A4 PDFs on demand.

## 2. Problem statement

Students applying for their first internships or jobs often start with limited experience and a blank document. They spend time deciding what belongs on a resume, correcting inconsistent formatting, and maintaining separate copies for different roles. They need a fast, zero-signup tool to organize their education, skills, and projects and produce a resume they can confidently submit.

## 3. Product objectives

- Let a first-time user open the editor immediately with zero login friction.
- Give users a dashboard to create, edit, duplicate, and delete multiple resume versions in their browser.
- Turn structured information into a readable, downloadable A4 PDF with minimal formatting effort.
- Keep all user resume data local to the user's browser with zero external backend dependencies.

## 4. Target audience

| Audience | Main need |
|---|---|
| College students applying for internships | Present education, skills, coursework, and projects even when they have no formal work experience. |
| Recent graduates applying for entry-level roles | Maintain several tailored resume copies and include relevant internships, work experience, and certifications. |

## 5. User stories

| ID | As a user, I want to… | So I can… |
|---|---|---|
| US-01 | Open the resume dashboard and editor directly without signing in | Start writing my resume immediately. |
| US-02 | Create, duplicate, and see multiple resumes in a dashboard | Keep and adapt versions for each role I'm applying for. |
| US-03 | Edit or delete a resume | Update my information and remove old versions. |
| US-04 | Fill out guided resume sections and leave irrelevant ones blank | Build a credible resume with the experience I have. |
| US-05 | See edits immediately and switch between templates | Check how my resume reads and choose a layout. |
| US-06 | Have my changes saved automatically in my browser and download a PDF | Reopen my resumes after refreshing and submit a clean PDF. |
| US-07 | Complete the same workflow on phone and desktop | Edit and export a resume from the device I have. |

## 6. Functional requirements

**P0** is required for the standalone release. **P1** completes the extended product MVP.

| ID | Priority | Requirement |
|---|---|---|
| FR-01 | P0 | Provide direct, unauthenticated access to `/resumes`, `/resumes/new`, and `/resumes/:resumeId` from the landing page and navigation links. |
| FR-02 | P0 | Show the browser's saved resumes on `/resumes`, most recently updated first. Each item displays its title, update time, and actions to **Edit**, **Duplicate**, or **Delete**. An empty dashboard offers **New resume**. |
| FR-03 | P0 | Create multiple independent resumes and duplicate existing ones into independent copies (`<Title> (Copy)`). Use an internal title, defaulting to **Untitled resume**, to distinguish versions. Open an existing resume by its ID and show a clear message if it is missing. |
| FR-04 | P0 | Edit personal information, professional summary, education, skills, and projects. Support adding and removing education and project entries through reusable controls. |
| FR-05 | P1 | Add work experience and certifications using the same entry controls. Omit empty optional sections from preview and PDF. |
| FR-06 | P0 | Update the resume preview as the user types. Show editor and preview side by side on wider screens and provide Edit/Preview tabs on narrow screens. |
| FR-07 | P0 / P1 | Ship **Classic**, a single-column layout, as P0. Add **Modern**, a layout with distinct section styling and a skills sidebar, as P1. Both use the same content and persist the selected template in `localStorage`. |
| FR-08 | P0 | Save automatically to browser `localStorage` as the user edits (and allow manual **Save draft** confirmation/flush). Restore saved resumes across page reloads. Show saving, saved locally, and recoverable storage error states. |
| FR-09 | P0 | Ask for confirmation before deleting a resume. After success, remove the item from the list and `localStorage`. If deletion fails, keep the record visible and show an error. |
| FR-10 | P0 | Generate and download a text-based A4 PDF from the current editor content and selected template through React PDF. Show progress (`Preparing PDF…`) and a retryable error. Export performs no storage write. |
| FR-11 | P0 | Require a nonblank full name and valid contact email to export. Allow incomplete drafts to auto-save in `localStorage`. |

### Editor fields

| Section | Fields |
|---|---|
| Personal information | Full name, contact email, optional phone, location, and portfolio or LinkedIn URL |
| Professional summary | Short plain-text paragraph |
| Education | Institution, degree or course, and graduation year or expected year |
| Skills | Comma-separated skill names |
| Projects | Project name, short description, and optional URL |
| Work experience (P1) | Organization, role, dates, and short description |
| Certifications (P1) | Certification name, issuer, year, and optional URL |

Education, projects, work experience, and certifications are repeatable. Blank entries are omitted from preview and export.

## 7. Non-functional requirements

| Area | Requirement |
|---|---|
| Privacy and local isolation | Keep all user resume data strictly in browser `localStorage`. Make zero external API or database calls for resume content. |
| Accessibility | Use visible form labels, keyboard-operable controls, visible focus indicators, readable contrast, and status text for errors and saves. |
| Responsiveness | Check the full workflow at 360 px and 1280 px. Keep main actions accessible with no horizontal page scrolling. |
| Performance | Keep preview updates responsive by rendering from local form state. Generate the PDF on demand within five seconds for the sample resume. |
| Reliability | Handle corrupted `localStorage` JSON or storage quota errors gracefully without crashing, preserving typed input. |
| PDF quality | Make text selectable and readable. A typical sample fits one A4 page. Longer resumes flow across pages without clipping or overlapping. Preview and export show the same section order, content, and template. |

## 8. Application screens

| Screen | Main elements and states |
|---|---|
| Landing | Wordmark, **My resumes**, **Create a resume**, **See a sample**, and public sample student resume on a coral panel |
| Dashboard | **My resumes**, **New resume**, resume cards with title, updated date, **Edit**, **Duplicate**, and **Delete**, plus empty and storage-error recovery states |
| Resume editor | Internal title, five core sections, live preview, local save status, **Save draft**, and **Download PDF**. On small screens, switch between **Edit** and **Preview** in the same editor. |
| Delete confirmation | Resume title, **Cancel** and **Delete resume** actions, and focus restoration |

## 9. User flows

1. **Start immediately.** Open `/` and click **Create a resume** (opens `/resumes/new`) or **My resumes** (opens `/resumes`).
2. **Create and auto-save.** Fill in the resume title and applicable sections, review the live preview, and verify changes save automatically to `localStorage`. Refresh the browser to confirm the resume persists.
3. **Duplicate and adapt.** From `/resumes`, click **Duplicate** on an existing resume to create an independent copy, open it, and tailor it for another application.
4. **Download.** Open a resume, enter a valid name and contact email, review the preview, and select **Download PDF**.
5. **Delete.** Select **Delete** on the dashboard, check the resume title, and confirm. Cancel keeps the resume intact.

## 10. Acceptance criteria

| ID | Priority | Pass condition |
|---|---|---|
| AC-01 | P0 | Visitors can navigate directly from `/` to `/resumes` and `/resumes/new` with no login wall or backend calls. |
| AC-02 | P0 | Multiple resumes can be created, duplicated, edited, and deleted. All persisted resumes appear on `/resumes` sorted newest-updated first and survive browser reload. |
| AC-03 | P0 | Editing any section updates the Classic preview immediately and auto-saves to `localStorage`; reopening or refreshing restores the latest values. |
| AC-04 | P0 | Canceling deletion keeps the resume. Confirming removes only that resume from `localStorage` and makes its direct `/resumes/:resumeId` URL show unavailable. |
| AC-05 | P0 | A valid sample downloads as a readable A4 PDF containing the current editor content. Missing name or invalid contact email displays inline validation and focuses the first invalid field. |
| AC-06 | P0 | The user can navigate by keyboard and complete create, duplicate, edit, save, and export at 360 px and 1280 px viewports. Refreshing a saved resume URL on Vercel loads the editor cleanly. |
| AC-07 | P1 | Work experience, certifications, and the Modern template work across editor, preview, `localStorage`, and PDF export. |

## 11. Out-of-scope features

- User authentication, accounts, sessions, and cloud/database sync.
- AI writing, resume scoring, and job-description matching.
- Resume imports, profile photos, file uploads, and public share links.
- Custom template design, drag-and-drop editing, Word export, and analytics.
