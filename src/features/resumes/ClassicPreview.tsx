import { isSafeHttpUrl } from './schemas';
import type { ResumeContent } from './types';

interface ClassicPreviewProps {
  content: ResumeContent;
  title?: string;
}

export function ClassicPreview({ content }: ClassicPreviewProps) {
  const { personalInfo, summary, education, skills, projects } = content;

  const contactItems = [
    personalInfo.contactEmail.trim(),
    personalInfo.phone.trim(),
    personalInfo.location.trim(),
  ].filter(Boolean);

  const portfolioUrl = personalInfo.portfolioUrl.trim();
  const hasSafePortfolio = portfolioUrl.length > 0 && isSafeHttpUrl(portfolioUrl);

  const visibleEducation = education.filter(
    (entry) =>
      entry.institution.trim() || entry.degree.trim() || entry.graduationYear.trim(),
  );
  const visibleSkills = skills.map((skill) => skill.trim()).filter(Boolean);
  const visibleProjects = projects.filter(
    (entry) => entry.name.trim() || entry.description.trim() || entry.url.trim(),
  );

  const displayName = personalInfo.fullName.trim() || 'Your Name';

  return (
    <article
      aria-label="Classic resume preview"
      className="mx-auto w-full max-w-[794px] rounded-md border border-divider bg-paper p-6 text-aubergine shadow-lg sm:p-10"
    >
      <header className="border-b border-divider pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-aubergine sm:text-3xl">
          {displayName}
        </h2>
        {(contactItems.length > 0 || hasSafePortfolio) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-ink sm:text-sm">
            {contactItems.map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
            {hasSafePortfolio ? (
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-divider underline-offset-2 hover:text-aubergine"
              >
                {portfolioUrl.replace(/^https?:\/\//, '')}
              </a>
            ) : null}
          </div>
        )}
      </header>

      <div className="mt-5 space-y-5 text-sm leading-relaxed">
        {summary.trim() ? (
          <section aria-label="Professional summary">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Professional Summary
            </h3>
            <p className="mt-2 whitespace-pre-line text-aubergine">{summary.trim()}</p>
          </section>
        ) : null}

        {visibleEducation.length > 0 ? (
          <section aria-label="Education">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Education
            </h3>
            <ul className="mt-2 space-y-2.5">
              {visibleEducation.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-aubergine">
                      {entry.institution.trim() || 'Institution'}
                    </p>
                    {entry.degree.trim() ? (
                      <p className="text-muted-ink">{entry.degree.trim()}</p>
                    ) : null}
                  </div>
                  {entry.graduationYear.trim() ? (
                    <span className="text-xs font-medium text-muted-ink sm:text-sm">
                      {entry.graduationYear.trim()}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {visibleSkills.length > 0 ? (
          <section aria-label="Skills">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Skills
            </h3>
            <p className="mt-2 text-aubergine">{visibleSkills.join(' · ')}</p>
          </section>
        ) : null}

        {visibleProjects.length > 0 ? (
          <section aria-label="Projects">
            <h3 className="border-b border-divider pb-1 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Projects
            </h3>
            <ul className="mt-2 space-y-3">
              {visibleProjects.map((project) => {
                const projectUrl = project.url.trim();
                const safeProjectUrl =
                  projectUrl.length > 0 && isSafeHttpUrl(projectUrl);

                return (
                  <li key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-aubergine">
                        {project.name.trim() || 'Untitled project'}
                      </p>
                      {safeProjectUrl ? (
                        <a
                          href={projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-muted-ink underline decoration-divider underline-offset-2 hover:text-aubergine"
                        >
                          {projectUrl.replace(/^https?:\/\//, '')}
                        </a>
                      ) : null}
                    </div>
                    {project.description.trim() ? (
                      <p className="mt-1 whitespace-pre-line text-muted-ink">
                        {project.description.trim()}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
