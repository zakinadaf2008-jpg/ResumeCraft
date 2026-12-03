import { Copy, FileText, Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../app/AppLayout';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { StatusBanner } from '../components/StatusBanner';
import {
  deleteResume,
  duplicateResume,
  listResumes,
  RESUMES_STORAGE_KEY,
  type ResumeSummary,
} from '../features/resumes/storage';

function formatUpdatedDate(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return 'Recently updated';
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function DashboardPage() {
  const [resumes, setResumes] = useState<ResumeSummary[]>([]);
  const [loadState, setLoadState] = useState<'ready' | 'error'>('ready');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<ResumeSummary | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const refreshResumes = useCallback(() => {
    const result = listResumes();
    if (result.status === 'ok') {
      setResumes(result.resumes);
      setLoadError(null);
      setLoadState('ready');
      return;
    }

    setLoadError(result.message);
    setLoadState('error');
  }, []);

  useEffect(() => {
    refreshResumes();

    function handleStorageChange(event: StorageEvent) {
      if (event.key === null || event.key === RESUMES_STORAGE_KEY) {
        refreshResumes();
      }
    }

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [refreshResumes]);

  function handleDuplicate(resume: ResumeSummary) {
    setStatusMessage(null);
    setActionError(null);

    const result = duplicateResume(resume.id);
    if (result.status === 'ok') {
      refreshResumes();
      setStatusMessage(`Duplicated "${resume.title}" as "${result.resume.title}".`);
      return;
    }

    setActionError(result.message);
  }

  function openDeleteDialog(resume: ResumeSummary) {
    setDeleteError(null);
    setStatusMessage(null);
    setActionError(null);
    setDeleteTarget(resume);
  }

  function closeDeleteDialog() {
    setDeleteError(null);
    setDeleteTarget(null);
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setDeleteError(null);

    const result = deleteResume(target.id);
    if (result.status === 'ok') {
      refreshResumes();
      setDeleteTarget(null);
      setStatusMessage(`Deleted "${target.title}".`);
      return;
    }

    setDeleteError(result.message);
    refreshResumes();
  }

  return (
    <AppLayout
      headerActions={
        <Link
          to="/resumes/new"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-coral px-4 py-2 text-sm font-semibold text-aubergine transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New resume</span>
        </Link>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-aubergine sm:text-3xl">My resumes</h1>
            <p className="mt-1 text-sm text-muted-ink">
              Saved locally in your browser. Create, duplicate, and tailor versions anytime.
            </p>
          </div>
          {loadState === 'ready' && resumes.length > 0 ? (
            <Button variant="outline" onClick={refreshResumes}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Refresh</span>
            </Button>
          ) : null}
        </div>

        {statusMessage ? <StatusBanner tone="success">{statusMessage}</StatusBanner> : null}

        {actionError ? <StatusBanner tone="error">{actionError}</StatusBanner> : null}

        {loadState === 'error' ? (
          <StatusBanner
            tone="error"
            title="Unable to read browser storage"
            action={
              <Button variant="outline" onClick={refreshResumes}>
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Retry</span>
              </Button>
            }
          >
            {loadError ?? 'Something went wrong while reading saved resumes.'}
          </StatusBanner>
        ) : null}

        {loadState === 'ready' && resumes.length === 0 ? (
          <div className="rounded-xl border border-divider bg-paper p-8 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-coral/20 text-aubergine">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-aubergine">No resumes yet</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted-ink">
              Create your first student resume to organize your education, skills, and projects.
              Drafts save automatically in your browser.
            </p>
            <div className="mt-6">
              <Link
                to="/resumes/new"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-coral px-5 py-2.5 text-sm font-semibold text-aubergine transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>New resume</span>
              </Link>
            </div>
          </div>
        ) : null}

        {loadState === 'ready' && resumes.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Saved resumes">
            {resumes.map((resume) => (
              <li
                key={resume.id}
                className="flex flex-col justify-between rounded-xl border border-divider bg-paper p-5 shadow-xs"
              >
                <div>
                  <h2 className="break-words text-lg font-semibold text-aubergine">
                    {resume.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-ink">
                    Updated {formatUpdatedDate(resume.updatedAt)}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-divider pt-4">
                  <Link
                    to={`/resumes/${resume.id}`}
                    aria-label={`Edit ${resume.title}`}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-aubergine px-3 py-2 text-sm font-semibold text-warm-white transition hover:bg-aubergine/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span>Edit</span>
                  </Link>
                  <Button
                    variant="outline"
                    onClick={() => handleDuplicate(resume)}
                    aria-label={`Duplicate ${resume.title}`}
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Duplicate</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => openDeleteDialog(resume)}
                    aria-label={`Delete ${resume.title}`}
                    className="text-error hover:bg-error/5"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Delete</span>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={deleteTarget ? `Delete "${deleteTarget.title}"?` : 'Delete resume?'}
        description={
          deleteTarget
            ? `This permanently deletes "${deleteTarget.title}" from this browser. This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete resume"
        cancelLabel="Cancel"
        confirmTone="danger"
        errorMessage={deleteError}
        onConfirm={handleConfirmDelete}
        onCancel={closeDeleteDialog}
      />
    </AppLayout>
  );
}
