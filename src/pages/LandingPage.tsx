import { ArrowRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { BrandWordmark } from '../components/BrandWordmark';
import { ClassicPreview } from '../features/resumes/ClassicPreview';
import { SAMPLE_RESUME_CONTENT, SAMPLE_RESUME_TITLE } from '../features/resumes/sampleResume';

export function LandingPage() {
  const { session } = useAuth();
  const createHref = session ? '/resumes/new' : '/register';

  function handleFocusSample() {
    const sampleSection = document.getElementById('sample-resume');
    if (sampleSection) {
      sampleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      sampleSection.focus({ preventScroll: true });
    }
  }

  return (
    <div className="min-h-screen bg-aubergine text-warm-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <Link
          to="/"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-white"
        >
          <BrandWordmark tone="light" />
        </Link>

        <nav aria-label="Landing navigation" className="flex items-center gap-3">
          {session ? (
            <Link
              to="/resumes"
              className="inline-flex min-h-11 items-center rounded-lg border border-warm-white/30 px-4 py-2 text-sm font-medium text-warm-white transition hover:bg-warm-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-white"
            >
              My resumes
            </Link>
          ) : (
            <Link
              to="/login"
              className="inline-flex min-h-11 items-center rounded-lg border border-warm-white/30 px-4 py-2 text-sm font-medium text-warm-white transition hover:bg-warm-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-white"
            >
              Log in
            </Link>
          )}
          <Link
            to={createHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-coral px-4 py-2 text-sm font-semibold text-aubergine transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-white"
          >
            Create a resume
          </Link>
        </nav>
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-6 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pt-12">
        <section className="space-y-6 lg:col-span-5 lg:pt-4">
          <h1 className="font-display text-[42px] font-bold leading-[1.06] tracking-tight text-warm-white sm:text-5xl lg:text-[72px]">
            Turn coursework and projects into a clear resume.
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-warm-white/85 sm:text-lg">
            Organize your education, skills, and student projects in one place. Keep separate
            versions for every internship application and export a clean A4 PDF when you are ready.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to={createHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-coral px-5 py-3 text-sm font-semibold text-aubergine transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-white"
            >
              <span>Create a resume</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#sample-resume"
              onClick={(event) => {
                event.preventDefault();
                handleFocusSample();
              }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-warm-white/35 px-5 py-3 text-sm font-medium text-warm-white transition hover:bg-warm-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-white"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>See a sample</span>
            </a>
          </div>
        </section>

        <section
          id="sample-resume"
          tabIndex={-1}
          aria-label="Public sample student resume"
          className="rounded-xl bg-coral p-4 shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-white sm:p-6 lg:col-span-7"
        >
          <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-aubergine">
            <span>Sample · {SAMPLE_RESUME_TITLE}</span>
            <span>Classic template</span>
          </div>
          <ClassicPreview content={SAMPLE_RESUME_CONTENT} title={SAMPLE_RESUME_TITLE} />
        </section>
      </main>
    </div>
  );
}
