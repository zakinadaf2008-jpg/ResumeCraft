import { draftContentSchema } from './schemas';
import type { ResumeContent, ResumeRecord, ResumeSummary, TemplateId } from './types';

export interface SaveResumeInput {
  id: string;
  title: string;
  template: TemplateId;
  content: ResumeContent;
}

export function normalizeResumeContent(raw: unknown): ResumeContent {
  return draftContentSchema.parse(raw ?? {});
}

export function createDraftId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return '00000000-0000-4000-8000-000000000000';
}

export type { ResumeRecord, ResumeSummary };
