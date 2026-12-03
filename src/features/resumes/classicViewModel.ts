import { isSafeHttpUrl } from './schemas';
import type { EducationEntry, ProjectEntry, ResumeContent } from './types';

export interface ClassicProjectView extends ProjectEntry {
  displayUrl: string | null;
}

export interface ClassicResumeViewModel {
  displayName: string;
  contactItems: string[];
  portfolioUrl: string | null;
  summary: string;
  education: EducationEntry[];
  skills: string[];
  projects: ClassicProjectView[];
}

export function prepareClassicResumeData(content: ResumeContent): ClassicResumeViewModel {
  const { personalInfo, summary, education, skills, projects } = content;

  const contactItems = [
    personalInfo.contactEmail.trim(),
    personalInfo.phone.trim(),
    personalInfo.location.trim(),
  ].filter(Boolean);

  const rawPortfolioUrl = personalInfo.portfolioUrl.trim();
  const portfolioUrl =
    rawPortfolioUrl.length > 0 && isSafeHttpUrl(rawPortfolioUrl) ? rawPortfolioUrl : null;

  const visibleEducation = education
    .map((entry) => ({
      id: entry.id,
      institution: entry.institution.trim(),
      degree: entry.degree.trim(),
      graduationYear: entry.graduationYear.trim(),
    }))
    .filter((entry) => entry.institution || entry.degree || entry.graduationYear);

  const visibleSkills = skills.map((skill) => skill.trim()).filter(Boolean);

  const visibleProjects: ClassicProjectView[] = projects
    .map((entry) => {
      const url = entry.url.trim();
      return {
        id: entry.id,
        name: entry.name.trim(),
        description: entry.description.trim(),
        url,
        displayUrl: url.length > 0 && isSafeHttpUrl(url) ? url : null,
      };
    })
    .filter((entry) => entry.name || entry.description || entry.url);

  return {
    displayName: personalInfo.fullName.trim() || 'Your Name',
    contactItems,
    portfolioUrl,
    summary: summary.trim(),
    education: visibleEducation,
    skills: visibleSkills,
    projects: visibleProjects,
  };
}
