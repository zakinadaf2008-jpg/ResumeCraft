import { z } from 'zod';
import { createEntryId } from './editorForm';
import { draftContentSchema, resumeTitleSchema } from './schemas';
import type { ResumeContent, ResumeRecord, ResumeSummary, TemplateId } from './types';

export const RESUMES_STORAGE_KEY = 'resumecraft.resumes.v1';

export interface SaveResumeInput {
  id: string;
  title: string;
  template: TemplateId;
  content: ResumeContent;
}

export type ListResumesResult =
  | { status: 'ok'; resumes: ResumeSummary[] }
  | { status: 'error'; message: string };

export type GetResumeResult =
  | { status: 'ok'; resume: ResumeRecord }
  | { status: 'unavailable'; message: string }
  | { status: 'error'; message: string };

export type SaveResumeResult =
  | { status: 'ok'; resume: ResumeRecord }
  | { status: 'error'; message: string };

export type DuplicateResumeResult =
  | { status: 'ok'; resume: ResumeRecord }
  | { status: 'unavailable'; message: string }
  | { status: 'error'; message: string };

export type DeleteResumeResult =
  | { status: 'ok'; id: string }
  | { status: 'unavailable'; message: string }
  | { status: 'error'; message: string };

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const storedResumeSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  template: z.literal('classic').catch('classic'),
  content: draftContentSchema,
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

const storedResumesArraySchema = z.array(storedResumeSchema);

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

export function createDraftId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return '00000000-0000-4000-8000-000000000000';
}

function readAllStoredResumes():
  | { ok: true; records: ResumeRecord[] }
  | { ok: false; message: string } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return {
        ok: false,
        message: 'Browser localStorage is unavailable in this environment.',
      };
    }

    const raw = window.localStorage.getItem(RESUMES_STORAGE_KEY);
    if (!raw) {
      return { ok: true, records: [] };
    }

    const parsedJson: unknown = JSON.parse(raw);
    const parsedRecords = storedResumesArraySchema.safeParse(parsedJson);
    if (!parsedRecords.success) {
      return {
        ok: false,
        message: 'Saved browser resume data appears corrupted and could not be loaded.',
      };
    }

    const records: ResumeRecord[] = parsedRecords.data.map((item) => ({
      id: item.id,
      title: resumeTitleSchema.parse(item.title),
      template: item.template,
      content: item.content,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

    records.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return { ok: true, records };
  } catch {
    return {
      ok: false,
      message: 'Could not read resumes from browser localStorage.',
    };
  }
}

function writeAllStoredResumes(
  records: ResumeRecord[],
): { ok: true } | { ok: false; message: string } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return {
        ok: false,
        message: 'Browser localStorage is unavailable in this environment.',
      };
    }

    const sorted = [...records].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    window.localStorage.setItem(RESUMES_STORAGE_KEY, JSON.stringify(sorted));
    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        'Could not save to browser localStorage (storage may be full or restricted). Your draft stays open here.',
    };
  }
}

function toSummary(record: ResumeRecord): ResumeSummary {
  return {
    id: record.id,
    title: record.title,
    template: record.template,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function listResumes(): ListResumesResult {
  const read = readAllStoredResumes();
  if (!read.ok) {
    return { status: 'error', message: read.message };
  }

  return {
    status: 'ok',
    resumes: read.records.map(toSummary),
  };
}

export function getResume(resumeId: string): GetResumeResult {
  if (!isValidUuid(resumeId)) {
    return {
      status: 'unavailable',
      message: 'This resume is unavailable.',
    };
  }

  const read = readAllStoredResumes();
  if (!read.ok) {
    return { status: 'error', message: read.message };
  }

  const found = read.records.find((record) => record.id === resumeId);
  if (!found) {
    return {
      status: 'unavailable',
      message: 'This resume is unavailable.',
    };
  }

  return {
    status: 'ok',
    resume: found,
  };
}

export function saveResume(input: SaveResumeInput): SaveResumeResult {
  const read = readAllStoredResumes();
  if (!read.ok) {
    return { status: 'error', message: read.message };
  }

  const normalizedTitle = resumeTitleSchema.parse(input.title);
  const normalizedContent = draftContentSchema.parse(input.content);
  const now = new Date().toISOString();

  const existingIndex = read.records.findIndex((record) => record.id === input.id);
  const nextRecord: ResumeRecord =
    existingIndex >= 0
      ? {
          id: input.id,
          title: normalizedTitle,
          template: input.template,
          content: normalizedContent,
          createdAt: read.records[existingIndex].createdAt,
          updatedAt: now,
        }
      : {
          id: input.id,
          title: normalizedTitle,
          template: input.template,
          content: normalizedContent,
          createdAt: now,
          updatedAt: now,
        };

  const nextRecords =
    existingIndex >= 0
      ? read.records.map((record, index) => (index === existingIndex ? nextRecord : record))
      : [nextRecord, ...read.records];

  const write = writeAllStoredResumes(nextRecords);
  if (!write.ok) {
    return { status: 'error', message: write.message };
  }

  return {
    status: 'ok',
    resume: nextRecord,
  };
}

export function duplicateResume(resumeId: string): DuplicateResumeResult {
  const read = readAllStoredResumes();
  if (!read.ok) {
    return { status: 'error', message: read.message };
  }

  const source = read.records.find((record) => record.id === resumeId);
  if (!source) {
    return {
      status: 'unavailable',
      message: 'This resume could not be found to duplicate.',
    };
  }

  const now = new Date().toISOString();
  const copyTitle = `${source.title} (Copy)`;
  const clonedContent: ResumeContent = {
    personalInfo: { ...source.content.personalInfo },
    summary: source.content.summary,
    education: source.content.education.map((entry) => ({
      ...entry,
      id: createEntryId(),
    })),
    skills: [...source.content.skills],
    projects: source.content.projects.map((entry) => ({
      ...entry,
      id: createEntryId(),
    })),
  };

  const copyRecord: ResumeRecord = {
    id: createDraftId(),
    title: copyTitle,
    template: source.template,
    content: clonedContent,
    createdAt: now,
    updatedAt: now,
  };

  const write = writeAllStoredResumes([copyRecord, ...read.records]);
  if (!write.ok) {
    return { status: 'error', message: write.message };
  }

  return {
    status: 'ok',
    resume: copyRecord,
  };
}

export function deleteResume(resumeId: string): DeleteResumeResult {
  const read = readAllStoredResumes();
  if (!read.ok) {
    return { status: 'error', message: read.message };
  }

  const exists = read.records.some((record) => record.id === resumeId);
  if (!exists) {
    return {
      status: 'unavailable',
      message: 'This resume could not be deleted or is no longer available.',
    };
  }

  const nextRecords = read.records.filter((record) => record.id !== resumeId);
  const write = writeAllStoredResumes(nextRecords);
  if (!write.ok) {
    return { status: 'error', message: write.message };
  }

  return {
    status: 'ok',
    id: resumeId,
  };
}

export type { ResumeRecord, ResumeSummary };
