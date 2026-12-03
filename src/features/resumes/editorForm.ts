import {
  createEmptyResumeContent,
  formatSkillsInput,
  normalizeSkillsInput,
  resumeTitleSchema,
} from './schemas';
import type { EducationEntry, PersonalInfo, ProjectEntry, ResumeContent } from './types';

export interface EditorFormValues {
  title: string;
  personalInfo: PersonalInfo;
  summary: string;
  education: EducationEntry[];
  skillsInput: string;
  projects: ProjectEntry[];
}

export function createEntryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `entry-${Math.random().toString(36).slice(2, 10)}`;
}

export function createEmptyEducationEntry(): EducationEntry {
  return {
    id: createEntryId(),
    institution: '',
    degree: '',
    graduationYear: '',
  };
}

export function createEmptyProjectEntry(): ProjectEntry {
  return {
    id: createEntryId(),
    name: '',
    description: '',
    url: '',
  };
}

export function toEditorFormValues(
  title: string,
  content: ResumeContent = createEmptyResumeContent(),
): EditorFormValues {
  return {
    title,
    personalInfo: { ...content.personalInfo },
    summary: content.summary,
    education: content.education.map((entry) => ({ ...entry })),
    skillsInput: formatSkillsInput(content.skills),
    projects: content.projects.map((entry) => ({ ...entry })),
  };
}

export function toResumeContent(values: EditorFormValues): ResumeContent {
  return {
    personalInfo: {
      fullName: values.personalInfo.fullName.trim(),
      contactEmail: values.personalInfo.contactEmail.trim(),
      phone: values.personalInfo.phone.trim(),
      location: values.personalInfo.location.trim(),
      portfolioUrl: values.personalInfo.portfolioUrl.trim(),
    },
    summary: values.summary.trim(),
    education: values.education.map((entry) => ({
      id: entry.id || createEntryId(),
      institution: entry.institution.trim(),
      degree: entry.degree.trim(),
      graduationYear: entry.graduationYear.trim(),
    })),
    skills: normalizeSkillsInput(values.skillsInput),
    projects: values.projects.map((entry) => ({
      id: entry.id || createEntryId(),
      name: entry.name.trim(),
      description: entry.description.trim(),
      url: entry.url.trim(),
    })),
  };
}

export function serializeEditorSnapshot(values: EditorFormValues): string {
  return JSON.stringify({
    title: resumeTitleSchema.parse(values.title),
    content: toResumeContent(values),
  });
}
