import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppLayout } from '../app/AppLayout';
import { Button } from '../components/Button';
import { ClassicPreview } from '../features/resumes/ClassicPreview';
import { createEmptyResumeContent } from '../features/resumes/schemas';

export function EditorPage() {
  const { resumeId } = useParams<{ resumeId: string }>();
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [title, setTitle] = useState('Untitled resume');
  const [previewContent] = useState(createEmptyResumeContent);

  return (
    <AppLayout
      headerActions={
        <Link
          to="/resumes"
          className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-aubergine hover:bg-aubergine/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
        >
          My resumes
        </Link>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-xl border border-divider bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <label htmlFor="resume-internal-title" className="block text-xs font-medium text-muted-ink">
              Internal resume title
            </label>
            <input
              id="resume-internal-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-1 min-h-11 w-full max-w-md rounded-lg border border-control-border bg-paper px-3 py-2 text-base font-semibold text-aubergine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span role="status" className="text-sm text-muted-ink">
              {resumeId ? `Draft ${resumeId.slice(0, 8)}` : 'New draft'}
            </span>
            <Button variant="primary" disabled>
              Save draft
            </Button>
            <Button variant="secondary" disabled>
              Download PDF
            </Button>
          </div>
        </div>

        <div className="flex gap-2 lg:hidden" role="tablist" aria-label="Editor views">
          <Button
            role="tab"
            aria-selected={mobileTab === 'edit'}
            variant={mobileTab === 'edit' ? 'secondary' : 'outline'}
            className="flex-1"
            onClick={() => setMobileTab('edit')}
          >
            Edit
          </Button>
          <Button
            role="tab"
            aria-selected={mobileTab === 'preview'}
            variant={mobileTab === 'preview' ? 'secondary' : 'outline'}
            className="flex-1"
            onClick={() => setMobileTab('preview')}
          >
            Preview
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <section
            aria-label="Resume sections"
            className={`rounded-xl border border-divider bg-paper p-6 lg:col-span-6 ${
              mobileTab === 'edit' ? 'block' : 'hidden lg:block'
            }`}
          >
            <h2 className="text-lg font-semibold text-aubergine">Core sections (Phase 3)</h2>
            <p className="mt-2 text-sm text-muted-ink">
              Personal information, Professional summary, Education, Skills, and Projects will be
              wired in Phase 3.
            </p>
          </section>

          <section
            aria-label="Live resume preview"
            className={`space-y-3 lg:col-span-6 ${
              mobileTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-aubergine">Preview · Classic</h2>
              <span className="text-xs text-muted-ink">A4 single-column layout</span>
            </div>
            <ClassicPreview content={previewContent} title={title} />
          </section>
        </div>
      </div>
    </AppLayout>
  );
}
