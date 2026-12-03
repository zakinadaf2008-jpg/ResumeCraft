import { prepareClassicResumeData } from './classicViewModel';
import type { ResumeContent } from './types';

interface ClassicPreviewProps {
  content: ResumeContent;
  title?: string;
}

export function ClassicPreview({ content }: ClassicPreviewProps) {
  const view = prepareClassicResumeData(content);

  return (
    <article
      aria-label="Classic resume preview"
      className="mx-auto w-full max-w-[794px] min-w-0 overflow-hidden rounded-md border border-divider bg-paper p-5 text-aubergine shadow-lg sm:p-10"
    >
      <header className="border-b border-divider pb-4">
        <h2 className="break-words text-2xl font-bold tracking-tight text-aubergine sm:text-3xl">
          {view.displayName}
        </h2>
        {(view.contactItems.length > 0 || view.portfolioUrl) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-ink sm:text-sm">
            {view.contactItems.map((item, index) => (
              <span key={`${item}-${index}`} className="break-words">
                {item}
              </span>
            ))}
            {view.portfolioUrl ? (
              <a
                href={view.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all underline decoration-divider underline-offset-2 hover:text-aubergine"
              >
                {view.portfolioUrl.replace(/^https?:\/\//, '')}
              </a>
            ) : null}
          </div>
        )}
      </header>

      <div className="mt-5 space-y-5 text-sm leading-relaxed">
        {view.summary ? (
          <section aria-label="Professional summary">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Professional Summary
            </h3>
            <p className="mt-2 whitespace-pre-line break-words text-aubergine">{view.summary}</p>
          </section>
        ) : null}

        {view.education.length > 0 ? (
          <section aria-label="Education">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Education
            </h3>
            <ul className="mt-2 space-y-2.5">
              {view.education.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="break-words font-semibold text-aubergine">
                      {entry.institution || 'Institution'}
                    </p>
                    {entry.degree ? (
                      <p className="break-words text-muted-ink">{entry.degree}</p>
                    ) : null}
                  </div>
                  {entry.graduationYear ? (
                    <span className="shrink-0 text-xs font-medium text-muted-ink sm:text-sm">
                      {entry.graduationYear}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {view.skills.length > 0 ? (
          <section aria-label="Skills">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Skills
            </h3>
            <p className="mt-2 break-words text-aubergine">{view.skills.join(' · ')}</p>
          </section>
        ) : null}

        {view.projects.length > 0 ? (
          <section aria-label="Projects">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Projects
            </h3>
            <ul className="mt-2 space-y-3">
              {view.projects.map((project) => (
                <li key={project.id} className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="break-words font-semibold text-aubergine">
                      {project.name || 'Untitled project'}
                    </p>
                    {project.displayUrl ? (
                      <a
                        href={project.displayUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-xs text-muted-ink underline decoration-divider underline-offset-2 hover:text-aubergine"
                      >
                        {project.displayUrl.replace(/^https?:\/\//, '')}
                      </a>
                    ) : null}
                  </div>
                  {project.description ? (
                    <p className="mt-1 whitespace-pre-line break-words text-muted-ink">
                      {project.description}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
