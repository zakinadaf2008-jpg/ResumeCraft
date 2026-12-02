import { z } from 'zod';
import type { ResumeContent } from './types';

function createEntryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `entry-${Math.random().toString(36).slice(2, 10)}`;
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const safeOptionalUrlSchema = z
  .string()
  .trim()
  .refine(isSafeHttpUrl, 'Enter a valid http:// or https:// URL');

export const personalInfoSchema = z.object({
  fullName: z.string().trim().default(''),
  contactEmail: z.string().trim().default(''),
  phone: z.string().trim().default(''),
  location: z.string().trim().default(''),
  portfolioUrl: z.string().trim().default(''),
});

export const educationEntrySchema = z.object({
  id: z.string().min(1).default(createEntryId),
  institution: z.string().trim().default(''),
  degree: z.string().trim().default(''),
  graduationYear: z.string().trim().default(''),
});

export const projectEntrySchema = z.object({
  id: z.string().min(1).default(createEntryId),
  name: z.string().trim().default(''),
  description: z.string().trim().default(''),
  url: z.string().trim().default(''),
});

export const draftContentSchema = z.object({
  personalInfo: personalInfoSchema.default({
    fullName: '',
    contactEmail: '',
    phone: '',
    location: '',
    portfolioUrl: '',
  }),
  summary: z.string().trim().default(''),
  education: z.array(educationEntrySchema).default([]),
  skills: z.array(z.string().trim()).default([]),
  projects: z.array(projectEntrySchema).default([]),
});

export const exportContentSchema = draftContentSchema.extend({
  personalInfo: personalInfoSchema.extend({
    fullName: z.string().trim().min(1, 'Enter your full name before exporting.'),
    contactEmail: z
      .string()
      .trim()
      .min(1, 'Enter a contact email before exporting.')
      .email('Enter a valid contact email address.'),
    portfolioUrl: safeOptionalUrlSchema,
  }),
  projects: z.array(
    projectEntrySchema.extend({
      url: safeOptionalUrlSchema,
    }),
  ),
});

export const resumeTitleSchema = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? value : 'Untitled resume'));

export function createEmptyResumeContent(): ResumeContent {
  return {
    personalInfo: {
      fullName: '',
      contactEmail: '',
      phone: '',
      location: '',
      portfolioUrl: '',
    },
    summary: '',
    education: [],
    skills: [],
    projects: [],
  };
}

export function normalizeSkillsInput(rawSkills: string): string[] {
  return rawSkills
    .split(',')
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0);
}

export function formatSkillsInput(skills: string[]): string {
  return skills.join(', ');
}
