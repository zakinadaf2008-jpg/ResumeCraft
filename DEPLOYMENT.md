# ResumeCraft deployment

ResumeCraft is a standalone frontend Vite SPA with zero backend dependencies, zero API keys, and zero environment variables.

## 1. GitHub

1. Push the application source, documentation, npm lockfile, and `vercel.json` to the repository (`main` branch).
2. Ensure no `.env`, `.env.local`, or secret files exist or are tracked in Git.
3. Verify the app builds cleanly locally (`npm run build`) before deploying.

## 2. Vercel

1. Import the GitHub repository (`zakinadaf2008-jpg/ResumeCraft`) in Vercel and select the Vite framework preset.
2. Use the Node.js major version from `.nvmrc` (`22`), set `npm run build` as the build command, and `dist` as the output directory.
3. No environment variables are required.
4. Keep [vercel.json](vercel.json) in the repository root so React Router handles direct routes like `/resumes` and `/resumes/:resumeId` while static assets still load.
5. Test the hosted URL using [TESTING.md](TESTING.md): verify landing navigation, direct-link refresh, creating/editing/duplicating/deleting resumes in `localStorage`, persistence across reload, and Classic A4 PDF download on desktop and mobile.

[Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
