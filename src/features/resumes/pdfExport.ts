import { pdf } from '@react-pdf/renderer';
import { createElement } from 'react';
import { ClassicPdfDocument } from './ClassicPdfDocument';
import type { ResumeContent } from './types';

export function buildSafePdfFilename(rawTitle: string): string {
  const cleaned = rawTitle
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const base = cleaned || 'resume';
  return `${base}.pdf`;
}

export async function downloadClassicResumePdf(
  title: string,
  content: ResumeContent,
): Promise<void> {
  const documentElement = createElement(ClassicPdfDocument, { title, content });
  const blob = await pdf(documentElement).toBlob();
  const blobUrl = URL.createObjectURL(blob);

  try {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = buildSafePdfFilename(title);
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 1000);
  }
}
