import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../app/AppLayout';
import { useAuth } from '../app/AuthContext';
import { Button } from '../components/Button';
import { StatusBanner } from '../components/StatusBanner';

interface AuthPageProps {
  mode: 'login' | 'register';
}

export function AuthPage({ mode }: AuthPageProps) {
  const { isConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailId = useId();
  const passwordId = useId();

  const isRegister = mode === 'register';

  return (
    <AppLayout
      headerActions={
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-aubergine hover:bg-aubergine/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
        >
          Back to sample
        </Link>
      }
    >
      <div className="mx-auto max-w-md py-4 sm:py-8">
        <div className="rounded-xl border border-divider bg-paper p-6 shadow-xs sm:p-8">
          <h1 className="text-2xl font-bold text-aubergine sm:text-3xl">
            {isRegister ? 'Create your account' : 'Log in to ResumeCraft'}
          </h1>
          <p className="mt-2 text-sm text-muted-ink">
            {isRegister
              ? 'Save private resume drafts and access them from any device.'
              : 'Sign in with your email and password to manage your resumes.'}
          </p>

          {!isConfigured ? (
            <div className="mt-4">
              <StatusBanner tone="info" title="Supabase environment pending">
                Copy <code>.env.example</code> to <code>.env.local</code> with your Supabase URL and
                publishable key before wiring Phase 1 authentication.
              </StatusBanner>
            </div>
          ) : null}

          <form
            className="mt-6 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <div>
              <label htmlFor={emailId} className="block text-sm font-medium text-aubergine">
                Email
              </label>
              <input
                id={emailId}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="student@example.edu"
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-control-border bg-paper px-3 py-2 text-sm text-aubergine placeholder:text-muted-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
              />
            </div>

            <div>
              <label htmlFor={passwordId} className="block text-sm font-medium text-aubergine">
                Password
              </label>
              <input
                id={passwordId}
                type="password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters"
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-control-border bg-paper px-3 py-2 text-sm text-aubergine placeholder:text-muted-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
              />
            </div>

            <Button type="submit" className="w-full" disabled={!isConfigured}>
              {isRegister ? 'Create account' : 'Log in'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-ink">
            {isRegister ? (
              <>
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-aubergine underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
                >
                  Log in
                </Link>
              </>
            ) : (
              <>
                Need an account?{' '}
                <Link
                  to="/register"
                  className="font-semibold text-aubergine underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
                >
                  Create an account
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
