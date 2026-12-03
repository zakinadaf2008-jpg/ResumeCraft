# ResumeCraft development rules

## Before coding

1. Read [README.md](README.md), [PRD.md](PRD.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [TECH_STACK.md](TECH_STACK.md), [ARCHITECTURE.md](ARCHITECTURE.md), [TASKS.md](TASKS.md), [TESTING.md](TESTING.md), and [DEPLOYMENT.md](DEPLOYMENT.md). Read any scoped repository instructions that apply to the files you will change.
2. Identify the active phase, its prerequisites, and the acceptance criteria it serves. Use the PRD for required behavior, the design system for UI, and the architecture for boundaries and data contracts. Surface a conflict before making a change that would alter one of those contracts.
3. Finish each phase and its verification before moving on.

## While coding

- Keep one standalone React SPA with browser `localStorage` persistence. Reuse React Hook Form, Zod, existing components, and the shared preview/export data model.
- Keep changes within the active phase. Add a dependency or feature only when the approved requirements call for it.
- Use the approved design tokens, accessible labels, focus behavior, mobile layouts, and shared feedback components. Keep `localStorage` auto-save responsive and keep PDF export read-only against the current draft.
- Keep secrets and backend credentials out of source, commits, and frontend bundles. Use fictional resume data for samples and tests.
- Ensure all resume data stays strictly in the user's browser `localStorage` with resilient validation and recovery for corrupted or unavailable storage.
- Keep error states recoverable. Preserve typed fields on storage errors and require confirmation before deletion.

## Before marking a phase complete

Run the checks listed in [TASKS.md](TASKS.md) and [TESTING.md](TESTING.md). Verify the normal UI path and failure/edge paths (such as invalid export fields and storage recovery). Record the environment, result, and any failed or pending checks. Mark a phase complete only when its gate passes. Keep documentation current when an approved decision changes a contract.
