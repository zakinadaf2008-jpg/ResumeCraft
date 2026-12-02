export type TemplateId = 'classic';

export interface PersonalInfo {
  fullName: string;
  contactEmail: string;
  phone: string;
  location: string;
  portfolioUrl: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  graduationYear: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  url: string;
}

export interface ResumeContent {
  personalInfo: PersonalInfo;
  summary: string;
  education: EducationEntry[];
  skills: string[];
  projects: ProjectEntry[];
}

export interface ResumeSummary {
  id: string;
  title: string;
  template: TemplateId;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeRecord extends ResumeSummary {
  content: ResumeContent;
}
