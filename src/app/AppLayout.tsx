import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BrandWordmark } from '../components/BrandWordmark';
import { useAuth } from './AuthContext';

interface AppLayoutProps {
  children: ReactNode;
  headerActions?: ReactNode;
}

export function AppLayout({ children, headerActions }: AppLayoutProps) {
  const { session } = useAuth();

  return (
    <div className="min-h-screen bg-warm-white text-aubergine">
      <header className="border-b border-divider bg-paper/90 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Link
            to={session ? '/resumes' : '/'}
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
          >
            <BrandWordmark tone="dark" />
          </Link>
          <nav aria-label="Primary" className="flex items-center gap-3">
            {headerActions}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}
