import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../app/AppLayout';
import { StatusBanner } from '../components/StatusBanner';

export function DashboardPage() {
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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-aubergine sm:text-3xl">My resumes</h1>
            <p className="mt-1 text-sm text-muted-ink">
              Keep tailored versions for internships and campus placements.
            </p>
          </div>
          <Link
            to="/resumes/new"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-coral px-4 py-2 text-sm font-semibold text-aubergine transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine sm:hidden"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New resume</span>
          </Link>
        </div>

        <StatusBanner tone="info" title="Dashboard scaffold ready">
          Dashboard list, edit, and delete requests will be connected in Phase 2 after authentication
          is verified.
        </StatusBanner>
      </div>
    </AppLayout>
  );
}
