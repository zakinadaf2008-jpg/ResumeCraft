import { FileDown, Save } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useForm, useWatch, type FieldPath } from 'react-hook-form';
import { Link, useBlocker, useNavigate, useParams } from 'react-router-dom';
import { AppLayout } from '../app/AppLayout';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { StatusBanner } from '../components/StatusBanner';
import { ClassicPreview } from '../features/resumes/ClassicPreview';
import {
  serializeEditorSnapshot,
  toEditorFormValues,
  toResumeContent,
  type EditorFormValues,
} from '../features/resumes/editorForm';
import {
  ResumeEditorForm,
  type EditorSectionKey,
} from '../features/resumes/ResumeEditorForm';
import {
  createEmptyResumeContent,
  exportContentSchema,
  resumeTitleSchema,
} from '../features/resumes/schemas';
import { createDraftId, getResume, saveResume } from '../features/resumes/storage';

type LoadState = 'ready' | 'unavailable' | 'error';

const INITIAL_FORM_VALUES = toEditorFormValues('Untitled resume', createEmptyResumeContent());
const INITIAL_EMPTY_SNAPSHOT = serializeEditorSnapshot(INITIAL_FORM_VALUES);
const AUTO_SAVE_DELAY_MS = 300;

const DEFAULT_OPEN_SECTIONS: Record<EditorSectionKey, boolean> = {
  personalInfo: true,
  summary: true,
  education: true,
  skills: true,
  projects: true,
};

function formatSavedTime(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return 'just now';
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function toFieldPath(path: (string | number)[]): FieldPath<EditorFormValues> | null {
  if (path[0] === 'personalInfo' && typeof path[1] === 'string') {
    return `personalInfo.${path[1]}` as FieldPath<EditorFormValues>;
  }
  if (path[0] === 'projects' && typeof path[1] === 'number' && typeof path[2] === 'string') {
    return `projects.${path[1]}.${path[2]}` as FieldPath<EditorFormValues>;
  }
  return null;
}

export function EditorPage() {
  const { resumeId } = useParams<{ resumeId: string }>();
  const navigate = useNavigate();

  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [draftId, setDraftId] = useState<string>(() => resumeId ?? createDraftId());
  const [isPersisted, setIsPersisted] = useState<boolean>(Boolean(resumeId));
  const [openSections, setOpenSections] =
    useState<Record<EditorSectionKey, boolean>>(DEFAULT_OPEN_SECTIONS);

  const [loadState, setLoadState] = useState<LoadState>('ready');
  const [loadError, setLoadError] = useState<string | null>(null);

  const [saveError, setSaveError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(INITIAL_EMPTY_SNAPSHOT);
  const [isExporting, setIsExporting] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<{
    tone: 'info' | 'success' | 'error';
    message: string;
    canRetry?: boolean;
  } | null>(null);

  const {
    control,
    register,
    reset,
    getValues,
    setError,
    clearErrors,
    setFocus,
    formState: { errors },
  } = useForm<EditorFormValues>({
    defaultValues: INITIAL_FORM_VALUES,
  });

  const watchedValues = useWatch({ control }) as EditorFormValues;
  const liveValues: EditorFormValues = {
    ...INITIAL_FORM_VALUES,
    ...watchedValues,
    personalInfo: {
      ...INITIAL_FORM_VALUES.personalInfo,
      ...watchedValues?.personalInfo,
    },
    education: watchedValues?.education ?? [],
    projects: watchedValues?.projects ?? [],
  };

  const liveContent = toResumeContent(liveValues);
  const currentSnapshot = serializeEditorSnapshot(liveValues);
  const hasUnsavedChanges = isPersisted
    ? currentSnapshot !== savedSnapshot
    : currentSnapshot !== INITIAL_EMPTY_SNAPSHOT;

  // Prevents resetting when the first save promotes /resumes/new -> /resumes/:id
  const justCreatedIdRef = useRef<string | null>(null);
  const autoSaveTimerRef = useRef<number | null>(null);
  const draftStateRef = useRef({
    draftId,
    isPersisted,
    loadState,
    hasUnsavedChanges,
  });
  draftStateRef.current = {
    draftId,
    isPersisted,
    loadState,
    hasUnsavedChanges,
  };

  const loadExistingResume = useCallback(
    (id: string) => {
      setLoadError(null);
      setSaveError(null);
      setExportFeedback(null);

      const result = getResume(id);
      if (result.status === 'ok') {
        const nextValues = toEditorFormValues(result.resume.title, result.resume.content);
        setDraftId(result.resume.id);
        setIsPersisted(true);
        reset(nextValues);
        setLastSavedAt(result.resume.updatedAt);
        setSavedSnapshot(serializeEditorSnapshot(nextValues));
        setLoadState('ready');
        return;
      }

      setLoadError(result.message);
      setLoadState(result.status);
    },
    [reset],
  );

  useEffect(() => {
    if (autoSaveTimerRef.current !== null) {
      window.clearTimeout(autoSaveTimerRef.current);
      autoSaveTimerRef.current = null;
    }

    if (!resumeId) {
      justCreatedIdRef.current = null;
      const freshId = createDraftId();
      const freshValues = toEditorFormValues('Untitled resume', createEmptyResumeContent());
      setDraftId(freshId);
      setIsPersisted(false);
      reset(freshValues);
      setLastSavedAt(null);
      setSaveError(null);
      setLoadError(null);
      setExportFeedback(null);
      setSavedSnapshot(serializeEditorSnapshot(freshValues));
      setLoadState('ready');
      return;
    }

    if (justCreatedIdRef.current === resumeId) {
      justCreatedIdRef.current = null;
      return;
    }

    loadExistingResume(resumeId);
  }, [loadExistingResume, reset, resumeId]);

  const persistCurrentDraft = useCallback(
    (promoteRoute: boolean) => {
      const state = draftStateRef.current;
      if (state.loadState !== 'ready') return false;

      const formValues = getValues();
      const normalizedTitle = resumeTitleSchema.parse(formValues.title);
      const normalizedContent = toResumeContent(formValues);
      const sentSnapshot = JSON.stringify({
        title: normalizedTitle,
        content: normalizedContent,
      });

      if (!state.isPersisted && sentSnapshot === INITIAL_EMPTY_SNAPSHOT) {
        return true;
      }

      const result = saveResume({
        id: state.draftId,
        title: normalizedTitle,
        template: 'classic',
        content: normalizedContent,
      });

      if (result.status === 'ok') {
        setSaveError(null);
        setLastSavedAt(result.resume.updatedAt);
        setSavedSnapshot(sentSnapshot);

        if (!state.isPersisted) {
          setIsPersisted(true);
          if (promoteRoute) {
            justCreatedIdRef.current = result.resume.id;
            navigate(`/resumes/${result.resume.id}`, { replace: true });
          }
        }
        return true;
      }

      setSaveError(result.message);
      return false;
    },
    [getValues, navigate],
  );

  // Automatic localStorage persistence as the user edits.
  useEffect(() => {
    if (loadState !== 'ready' || !hasUnsavedChanges) return;

    if (autoSaveTimerRef.current !== null) {
      window.clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = window.setTimeout(() => {
      autoSaveTimerRef.current = null;
      persistCurrentDraft(true);
    }, AUTO_SAVE_DELAY_MS);

    return () => {
      if (autoSaveTimerRef.current !== null) {
        window.clearTimeout(autoSaveTimerRef.current);
        autoSaveTimerRef.current = null;
      }
    };
  }, [currentSnapshot, hasUnsavedChanges, loadState, persistCurrentDraft]);

  // Flush pending edits when hiding or closing the tab.
  useEffect(() => {
    function flushIfNeeded() {
      const state = draftStateRef.current;
      if (state.loadState === 'ready' && state.hasUnsavedChanges) {
        if (autoSaveTimerRef.current !== null) {
          window.clearTimeout(autoSaveTimerRef.current);
          autoSaveTimerRef.current = null;
        }
        persistCurrentDraft(false);
      }
    }

    function handleVisibilityChange() {
      if (document.visibilityState === 'hidden') {
        flushIfNeeded();
      }
    }

    window.addEventListener('beforeunload', flushIfNeeded);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('beforeunload', flushIfNeeded);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      flushIfNeeded();
    };
  }, [persistCurrentDraft]);

  // Block navigation only if localStorage write failed and unsaved edits would be lost.
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    if (loadState !== 'ready') return false;
    if (
      justCreatedIdRef.current &&
      nextLocation.pathname === `/resumes/${justCreatedIdRef.current}`
    ) {
      return false;
    }
    if (currentLocation.pathname === nextLocation.pathname) return false;

    if (hasUnsavedChanges) {
      if (autoSaveTimerRef.current !== null) {
        window.clearTimeout(autoSaveTimerRef.current);
        autoSaveTimerRef.current = null;
      }
      const savedOk = persistCurrentDraft(false);
      return !savedOk;
    }

    return Boolean(saveError);
  });

  function handleToggleSection(section: EditorSectionKey) {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }

  function handleSaveDraft() {
    if (autoSaveTimerRef.current !== null) {
      window.clearTimeout(autoSaveTimerRef.current);
      autoSaveTimerRef.current = null;
    }
    persistCurrentDraft(true);
  }

  async function handleDownloadPdf() {
    if (loadState !== 'ready' || isExporting) return;

    clearErrors();
    setExportFeedback(null);

    const formValues = getValues();
    const exportTitle = resumeTitleSchema.parse(formValues.title);
    const candidateContent = toResumeContent(formValues);
    const parsed = exportContentSchema.safeParse(candidateContent);

    if (!parsed.success) {
      let firstFieldPath: FieldPath<EditorFormValues> | null = null;
      let firstSection: EditorSectionKey | null = null;

      for (const issue of parsed.error.issues) {
        const fieldPath = toFieldPath(issue.path);
        if (!fieldPath) continue;
        setError(fieldPath, {
          type: 'manual',
          message: issue.message,
        });

        if (!firstFieldPath) {
          firstFieldPath = fieldPath;
          if (issue.path[0] === 'personalInfo') {
            firstSection = 'personalInfo';
          } else if (issue.path[0] === 'projects') {
            firstSection = 'projects';
          }
        }
      }

      if (firstSection) {
        setOpenSections((prev) => ({
          ...prev,
          [firstSection]: true,
        }));
      }

      setMobileTab('edit');
      setExportFeedback({
        tone: 'error',
        message: 'Fix the highlighted contact or URL fields before downloading your PDF.',
      });

      if (firstFieldPath) {
        const targetField = firstFieldPath;
        window.requestAnimationFrame(() => {
          setFocus(targetField);
        });
      }
      return;
    }

    setIsExporting(true);
    try {
      const { downloadClassicResumePdf } = await import('../features/resumes/pdfExport');
      await downloadClassicResumePdf(exportTitle, parsed.data);
      setExportFeedback({
        tone: 'success',
        message: 'PDF downloaded from your current draft.',
      });
    } catch {
      setExportFeedback({
        tone: 'error',
        message: 'Could not generate your PDF right now. Your draft is safe—please retry.',
        canRetry: true,
      });
    } finally {
      setIsExporting(false);
    }
  }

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
      {loadState === 'unavailable' ? (
        <div className="mx-auto max-w-lg py-6">
          <StatusBanner
            tone="error"
            title="This resume is unavailable"
            action={
              <Link
                to="/resumes"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-coral px-4 py-2 text-sm font-semibold text-aubergine transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
              >
                Back to My resumes
              </Link>
            }
          >
            {loadError ?? 'This resume is unavailable.'}
          </StatusBanner>
        </div>
      ) : null}

      {loadState === 'error' ? (
        <div className="mx-auto max-w-lg py-6">
          <StatusBanner
            tone="error"
            title="Could not read browser storage"
            action={
              resumeId ? (
                <Button variant="outline" onClick={() => loadExistingResume(resumeId)}>
                  Retry
                </Button>
              ) : null
            }
          >
            {loadError ?? 'Please check browser storage settings and try again.'}
          </StatusBanner>
        </div>
      ) : null}

      {loadState === 'ready' ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 rounded-xl border border-divider bg-paper p-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex-1">
              <label
                htmlFor="resume-internal-title"
                className="block text-xs font-medium text-muted-ink"
              >
                Internal resume title
              </label>
              <input
                id="resume-internal-title"
                type="text"
                placeholder="Untitled resume"
                className="mt-1 min-h-11 w-full max-w-md rounded-lg border border-control-border bg-paper px-3 py-2 text-base font-semibold text-aubergine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
                {...register('title')}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                role="status"
                className={`text-sm font-medium ${
                  saveError
                    ? 'text-error'
                    : hasUnsavedChanges
                      ? 'text-muted-ink'
                      : 'text-success'
                }`}
              >
                {saveError
                  ? 'Save failed'
                  : hasUnsavedChanges
                    ? 'Saving locally…'
                    : !isPersisted
                      ? 'Ready (auto-saves locally)'
                      : lastSavedAt
                        ? `Saved locally at ${formatSavedTime(lastSavedAt)}`
                        : 'Saved locally'}
              </span>
              <Button variant="primary" onClick={handleSaveDraft}>
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>Save draft</span>
              </Button>
              <Button
                variant="secondary"
                onClick={() => void handleDownloadPdf()}
                disabled={isExporting}
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>{isExporting ? 'Preparing PDF…' : 'Download PDF'}</span>
              </Button>
            </div>
          </div>

          {saveError ? (
            <StatusBanner
              tone="error"
              action={
                <Button variant="outline" onClick={handleSaveDraft}>
                  Retry save
                </Button>
              }
            >
              {saveError}
            </StatusBanner>
          ) : null}

          {isExporting ? <StatusBanner tone="info">Preparing PDF…</StatusBanner> : null}

          {exportFeedback && !isExporting ? (
            <StatusBanner
              tone={exportFeedback.tone}
              action={
                exportFeedback.canRetry ? (
                  <Button
                    variant="outline"
                    onClick={() => void handleDownloadPdf()}
                    disabled={isExporting}
                  >
                    Retry download
                  </Button>
                ) : null
              }
            >
              {exportFeedback.message}
            </StatusBanner>
          ) : null}

          <div className="flex gap-2 lg:hidden" role="tablist" aria-label="Editor views">
            <Button
              id="editor-tab-edit"
              role="tab"
              aria-selected={mobileTab === 'edit'}
              aria-controls="editor-panel-edit"
              variant={mobileTab === 'edit' ? 'secondary' : 'outline'}
              className="flex-1"
              onClick={() => setMobileTab('edit')}
            >
              Edit
            </Button>
            <Button
              id="editor-tab-preview"
              role="tab"
              aria-selected={mobileTab === 'preview'}
              aria-controls="editor-panel-preview"
              variant={mobileTab === 'preview' ? 'secondary' : 'outline'}
              className="flex-1"
              onClick={() => setMobileTab('preview')}
            >
              Preview
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <section
              id="editor-panel-edit"
              aria-label="Resume sections"
              className={`min-w-0 lg:col-span-6 ${mobileTab === 'edit' ? 'block' : 'hidden lg:block'}`}
            >
              <ResumeEditorForm
                control={control}
                register={register}
                errors={errors}
                openSections={openSections}
                onToggleSection={handleToggleSection}
              />
            </section>

            <section
              id="editor-panel-preview"
              aria-label="Live resume preview"
              className={`min-w-0 space-y-3 lg:sticky lg:top-6 lg:col-span-6 ${
                mobileTab === 'preview' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-aubergine">Preview · Classic</h2>
                <span className="text-xs text-muted-ink">A4 single-column layout</span>
              </div>
              <ClassicPreview content={liveContent} title={liveValues.title} />
            </section>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={blocker.state === 'blocked'}
        title="Discard unsaved changes?"
        description="Browser storage could not save your latest edits. Leaving now will discard those changes."
        confirmLabel="Discard changes"
        cancelLabel="Keep editing"
        confirmTone="danger"
        onConfirm={() => blocker.proceed?.()}
        onCancel={() => blocker.reset?.()}
      />
    </AppLayout>
  );
}
