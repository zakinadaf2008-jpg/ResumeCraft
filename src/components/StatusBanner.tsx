import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { ReactNode } from 'react';

type BannerTone = 'info' | 'success' | 'error';

interface StatusBannerProps {
  tone: BannerTone;
  title?: string;
  children: ReactNode;
  action?: ReactNode;
}

const TONE_STYLES: Record<BannerTone, string> = {
  info: 'border-divider bg-paper text-aubergine',
  success: 'border-success/40 bg-paper text-success',
  error: 'border-error/40 bg-paper text-error',
};

export function StatusBanner({ tone, title, children, action }: StatusBannerProps) {
  const Icon = tone === 'error' ? AlertCircle : tone === 'success' ? CheckCircle2 : Info;
  const role = tone === 'error' ? 'alert' : 'status';

  return (
    <div
      role={role}
      className={`flex flex-col gap-3 rounded-xl border p-4 text-sm sm:flex-row sm:items-center sm:justify-between ${TONE_STYLES[tone]}`}
    >
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div className="space-y-1">
          {title ? <p className="font-semibold text-aubergine">{title}</p> : null}
          <div className={tone === 'info' ? 'text-muted-ink' : 'font-medium'}>{children}</div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
