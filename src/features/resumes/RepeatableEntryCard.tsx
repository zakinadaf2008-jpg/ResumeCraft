import { Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '../../components/Button';

interface RepeatableEntryCardProps {
  label: string;
  index: number;
  onRemove: () => void;
  children: ReactNode;
}

export function RepeatableEntryCard({
  label,
  index,
  onRemove,
  children,
}: RepeatableEntryCardProps) {
  return (
    <div className="rounded-lg border border-divider bg-warm-white/40 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-aubergine">
          {label} #{index + 1}
        </h3>
        <Button
          variant="ghost"
          onClick={onRemove}
          aria-label={`Remove ${label} ${index + 1}`}
          className="min-h-11 px-3 text-error hover:bg-error/10"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          <span>Remove</span>
        </Button>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
