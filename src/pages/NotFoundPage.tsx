import { Link } from 'react-router-dom';
import { AppLayout } from '../app/AppLayout';

export function NotFoundPage() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-md rounded-xl border border-divider bg-paper p-8 text-center">
        <h1 className="text-2xl font-bold text-aubergine">Page not found</h1>
        <p className="mt-2 text-sm text-muted-ink">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/resumes"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-coral px-5 py-2.5 text-sm font-semibold text-aubergine transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
          >
            Go to My resumes
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-control-border bg-paper px-5 py-2.5 text-sm font-medium text-aubergine transition hover:bg-warm-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
          >
            Back to home
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
